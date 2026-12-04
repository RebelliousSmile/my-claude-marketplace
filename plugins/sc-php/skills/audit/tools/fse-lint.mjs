#!/usr/bin/env node
// Read-only linter for the block pattern files of WordPress themes. Writes to stdout only.
// Usage: node fse-lint.mjs --project <dir> themes/<slug> [themes/<slug> ...]

import { readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const CHECKS = {
  'header-title': ['error', 'Ajouter l\'en-tête `Title:`'],
  'header-slug': ['error', 'Ajouter l\'en-tête `Slug:`'],
  'header-categories': ['minor', 'Ajouter l\'en-tête `Categories:`'],
  'header-inserter': ['minor', 'Écrire `Inserter: yes` ou `Inserter: no`'],
  'slug-filename': ['error', 'Aligner le dernier segment du slug sur le nom du fichier'],
  'slug-duplicate': ['error', 'Donner à ce fichier un slug propre'],
  delimiter: ['error', 'Corriger le délimiteur et fermer les blocs dans l\'ordre inverse d\'ouverture'],
  'attr-json': ['error', 'Écrire les attributs en JSON valide'],
  'html-text': ['error', 'Porter le texte par des blocs éditables'],
  'bare-list': ['minor', 'Placer chaque `li` dans un bloc `wp:list-item`'],
};
const PRODUCED = '\u0001';
const SKIPPED_ENTRIES = new Set(['CVS', 'node_modules', 'vendor', 'bower_components']);
const compare = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// ---------------------------------------------------------------------------
// PHP segments

const OPEN_TAG = /<\?(?:php(?=\s|$)|=|(?=\s))/gi;

function endOfString(source, from, quote) {
  for (let i = from + 1; i < source.length; i += 1) {
    if (source[i] === '\\') i += 1;
    else if (source[i] === quote) return i + 1;
  }
  return source.length;
}

function endOfHeredoc(source, from) {
  const opening = /<<<[ \t]*(["']?)([A-Za-z_]\w*)\1\n/y;
  opening.lastIndex = from;
  const match = opening.exec(source);
  if (!match) return null;
  const closing = new RegExp(`^[ \\t]*${match[2]}(?!\\w)`, 'gm');
  closing.lastIndex = opening.lastIndex;
  return closing.exec(source) ? closing.lastIndex : source.length;
}

function scanSegment(source, start, bodyStart) {
  const tokens = [];
  const word = /\$?[A-Za-z_\u0080-\uffff][\w\u0080-\uffff]*|\d[\w.]*/y;
  let i = bodyStart;
  const push = (type, end) => {
    tokens.push({ type, value: source.slice(i, end), offset: i });
    i = end;
  };
  while (i < source.length) {
    const two = source.slice(i, i + 2);
    const char = source[i];
    if (two === '?>') return { start, end: i + 2, tokens };
    if (/\s/.test(char)) i += 1;
    else if (two === '/*') {
      const end = source.indexOf('*/', i + 2);
      i = end < 0 ? source.length : end + 2;
    } else if (two === '//' || (char === '#' && two !== '#[')) {
      while (i < source.length && source[i] !== '\n' && source.slice(i, i + 2) !== '?>') i += 1;
    } else if (char === '\'' || char === '"' || char === '`') push('string', endOfString(source, i, char));
    else if (source.startsWith('<<<', i) && endOfHeredoc(source, i) !== null) push('string', endOfHeredoc(source, i));
    else {
      word.lastIndex = i;
      if (word.exec(source)) {
        const member = /(?:->|::)\s*$/.test(source.slice(Math.max(0, i - 8), i));
        push(member || char === '$' ? 'name' : 'word', word.lastIndex);
      } else push('punct', i + 1);
    }
  }
  return { start, end: source.length, tokens };
}

function phpSegments(source) {
  const segments = [];
  const opening = new RegExp(OPEN_TAG);
  let match = opening.exec(source);
  while (match) {
    const segment = scanSegment(source, match.index, opening.lastIndex);
    segment.echo = match[0] === '<?=';
    segments.push(segment);
    opening.lastIndex = segment.end;
    match = opening.exec(source);
  }
  return segments;
}

const keyword = (token) => (token?.type === 'word' ? token.value.toLowerCase() : null);

function afterParentheses(tokens, from) {
  if (tokens[from]?.value !== '(') return from;
  let depth = 0;
  for (let i = from; i < tokens.length; i += 1) {
    if (tokens[i].type !== 'punct') continue;
    if (tokens[i].value === '(') depth += 1;
    else if (tokens[i].value === ')' && (depth -= 1) === 0) return i + 1;
  }
  return tokens.length;
}

// Offset of the first token that is neither a comment nor pure control syntax, or null.
function firstCodeOffset({ tokens, echo, start }) {
  if (echo) return start;
  const conditional = new Set(['if', 'elseif', 'foreach', 'for', 'while', 'switch', 'declare']);
  const bare = new Set(['else', 'endif', 'endforeach', 'endfor', 'endwhile', 'endswitch', 'enddeclare', 'do']);
  const jumps = new Set(['break', 'continue', 'return', 'exit', 'die']);
  let i = 0;
  while (i < tokens.length) {
    const token = tokens[i];
    const name = keyword(token);
    const next = tokens[i + 1];
    if (token.type === 'punct' && '{}:;'.includes(token.value)) i += 1;
    else if (conditional.has(name) && next?.value === '(') i = afterParentheses(tokens, i + 1);
    else if (bare.has(name)) i += 1;
    else if (jumps.has(name) && (!next || next.value === ';' || /^\d+$/.test(next.value))) i += next && next.value !== ';' ? 2 : 1;
    else if (name === 'case' || (name === 'default' && next?.value === ':')) {
      while (i < tokens.length && !(tokens[i].value === ':' && tokens[i + 1]?.value !== ':') && tokens[i].value !== ';') i += 1;
    } else return token.offset;
  }
  return null;
}

// Source ranges of the conditional chains that choose between alternatives (else, elseif, switch).
function branchingRanges(segments) {
  const tokens = segments.flatMap((segment) => segment.tokens);
  const ranges = [];
  const stack = [];
  const close = (entry, end) => {
    if (entry?.branches) ranges.push([entry.start, end]);
  };
  for (let i = 0; i < tokens.length; i += 1) {
    const name = keyword(tokens[i]);
    const { value, offset } = tokens[i];
    if (name === 'if' || name === 'switch') {
      const after = afterParentheses(tokens, i + 1);
      const opener = tokens[after]?.value;
      if (opener === '{' || opener === ':') {
        stack.push({ kind: name, alternative: opener === ':', start: offset, branches: name === 'switch' });
        i = after;
      }
    } else if ((name === 'else' || name === 'elseif') && stack.at(-1)?.alternative && stack.at(-1).kind === 'if') {
      stack.at(-1).branches = true;
    } else if (name === 'endif' || name === 'endswitch') {
      close(stack.pop(), offset);
    } else if (value === '{' && tokens[i].type === 'punct') {
      stack.push({ kind: 'brace' });
    } else if (value === '}' && tokens[i].type === 'punct') {
      const entry = stack.pop();
      const following = keyword(tokens[i + 1]);
      if (entry?.kind === 'if' && (following === 'else' || following === 'elseif')) {
        let after = i + 2;
        if (following === 'else' && keyword(tokens[after]) === 'if') after += 1;
        after = afterParentheses(tokens, after);
        entry.branches = true;
        if (tokens[after]?.value === '{') {
          stack.push(entry);
          i = after;
        } else close(entry, offset);
      } else close(entry, offset);
    }
  }
  for (const entry of stack) close(entry, Number.MAX_SAFE_INTEGER);
  return ranges;
}

// Same length and line breaks as the source, with every PHP character marked as produced.
function maskPhp(source, segments) {
  let masked = '';
  let from = 0;
  for (const { start, end } of segments) {
    masked += source.slice(from, start) + source.slice(start, end).replace(/[^\n]/g, PRODUCED);
    from = end;
  }
  return masked + source.slice(from);
}

// ---------------------------------------------------------------------------
// Block delimiters

const BLOCK_COMMENT = /^<!--\s*(\/)?\s*wp:((?:[a-z][a-z0-9_-]*\/)?[a-z][a-z0-9_-]*)?/;

// Reads the comment starting at `from`, following the grammar of the WordPress block parser.
function readComment(html, from) {
  const commentEnd = html.indexOf('-->', from + 4);
  const end = commentEnd < 0 ? html.length : commentEnd + 3;
  const loose = BLOCK_COMMENT.exec(html.slice(from, end));
  if (!loose) return { end };
  const name = loose[2]?.replace(/^core\//, '');
  const malformed = { end, malformed: true, closer: Boolean(loose[1]), name };
  const head = /<!--\s+(\/)?wp:((?:[a-z][a-z0-9_-]*\/)?[a-z][a-z0-9_-]*)\s+/y;
  head.lastIndex = from;
  const opening = head.exec(html);
  if (!opening) return html.slice(from, end).includes(PRODUCED) ? { end, produced: true } : malformed;

  let cursor = head.lastIndex;
  let attributes = null;
  if (html[cursor] === '{') {
    const closing = /\}\s+\/?-->/g;
    closing.lastIndex = cursor;
    const found = closing.exec(html);
    if (!found || html.slice(cursor, found.index).includes('<!--')) return malformed;
    attributes = html.slice(cursor, found.index + 1);
    cursor = found.index + 1;
    while (/\s/.test(html[cursor])) cursor += 1;
  }
  const tail = /(\/)?-->/y;
  tail.lastIndex = cursor;
  const closed = tail.exec(html);
  if (!closed) return html.slice(from, end).includes(PRODUCED) ? { end, produced: true } : malformed;
  return {
    end: tail.lastIndex,
    block: { name, closer: Boolean(opening[1]), selfClosing: Boolean(closed[1]), attributes },
  };
}

const blank = (text) => text.replace(/[^\n]/g, ' ');

// Offset, within the content of a wp:html block, of the first letter or digit a visitor would read.
function firstText(content) {
  const text = [
    /<!--[\s\S]*?-->/g,
    /<svg\b(?:"[^"]*"|'[^']*'|[^'">])*\/>/gi,
    /<(svg|style|script)\b[\s\S]*?<\/\1\s*>/gi,
    /<[/!]?[A-Za-z](?:"[^"]*"|'[^']*'|[^'">])*>/g,
    /&(?:#\d+|#x[\da-f]+|[a-z][a-z\d]*);/gi,
  ].reduce((rest, pattern) => rest.replace(pattern, blank), content);
  const found = /[\p{L}\p{N}]/u.exec(text);
  return found ? found.index : null;
}

function checkBlocks(html, report) {
  const stack = [];
  const orphans = [];
  const failures = [];
  const delimiterOffsets = [];
  let produced = false;
  const forget = (name) => {
    const index = orphans.indexOf(name);
    if (index < 0) return false;
    orphans.splice(index, 1);
    return true;
  };
  const next = /<!--|<li(?=[\s/>])/gi;
  let match = next.exec(html);
  while (match) {
    const from = match.index;
    if (match[0] !== '<!--') {
      const list = stack.findLast((entry) => entry.name === 'list' || entry.name === 'list-item');
      if (list?.name === 'list' && !list.reported) {
        list.reported = true;
        report('bare-list', from, '`li` écrit dans `wp:list` hors d\'un bloc `wp:list-item`');
      }
    } else {
      const comment = readComment(html, from);
      next.lastIndex = comment.end;
      if (comment.produced) {
        produced = true;
      } else if (comment.malformed) {
        delimiterOffsets.push(from);
        report('delimiter', from, 'commentaire `wp:` mal formé');
        if (!comment.closer) orphans.push(comment.name);
        else if (stack.at(-1)?.name === comment.name) stack.pop();
      } else if (comment.block) {
        const { name, closer, selfClosing, attributes } = comment.block;
        delimiterOffsets.push(from);
        if (attributes !== null && !attributes.includes(PRODUCED)) {
          try {
            JSON.parse(attributes);
          } catch {
            report('attr-json', from, `attributs de \`wp:${name}\` en JSON invalide`);
          }
        }
        if (!closer) {
          if (!selfClosing) stack.push({ name, from, content: comment.end });
        } else if (stack.at(-1)?.name === name) {
          const entry = stack.pop();
          if (name === 'html') {
            const text = firstText(html.slice(entry.content, from));
            if (text !== null) report('html-text', entry.content + text, 'texte écrit en dur dans un bloc `wp:html`');
          }
        } else if (stack.some((entry) => entry.name === name)) {
          const inner = stack.at(-1);
          failures.push({ offset: from, inner, message: `\`/wp:${name}\` ferme un bloc alors que \`wp:${inner.name}\` est encore ouvert` });
          while (stack.at(-1).name !== name) orphans.push(stack.pop().name);
          stack.pop();
        } else if (!forget(name)) {
          failures.push({ offset: from, message: `\`/wp:${name}\` sans ouverture` });
        }
      }
    }
    match = next.exec(html);
  }
  for (const entry of stack) failures.push({ offset: entry.from, message: `\`wp:${entry.name}\` jamais fermé` });
  return { failures, delimiterOffsets, produced };
}

// ---------------------------------------------------------------------------
// One file

// WordPress get_file_data(): first 8 KiB, one header per line.
function fileHeaders(content) {
  const head = Buffer.from(content, 'utf8').subarray(0, 8192).toString('utf8').replace(/\r\n?/g, '\n');
  return Object.fromEntries(['Title', 'Slug', 'Categories', 'Inserter'].map((header) => {
    const match = new RegExp(`^(?:[ \\t]*<\\?(?:php)?)?[ \\t/*#@]*${header}:(.*)$`, 'mi').exec(head);
    const value = match?.[1].replace(/\s*(?:\*\/|\?>).*/, '').trim();
    return [header, value ? { value, line: head.slice(0, match.index).split('\n').length } : null];
  }));
}

function lintFile(content, file) {
  const findings = [];
  const unverified = [];
  const headers = fileHeaders(content);
  const source = content.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replaceAll(PRODUCED, ' ');
  const lineOf = (offset) => source.slice(0, offset).split('\n').length;
  const add = (check, line, message) => findings.push({ file, line, check, message });

  if (!headers.Title) add('header-title', 1, 'en-tête `Title` absent : WordPress n\'enregistre pas le pattern');
  if (!headers.Slug) add('header-slug', 1, 'en-tête `Slug` absent : WordPress n\'enregistre pas le pattern');
  if (!headers.Categories) add('header-categories', 1, 'en-tête `Categories` absent');
  if (!headers.Inserter) add('header-inserter', 1, 'en-tête `Inserter` absent');
  if (headers.Slug) {
    const { value, line } = headers.Slug;
    const name = basename(file, '.php');
    if (value.split('/').at(-1) !== name)
      add('slug-filename', line, `le slug \`${value}\` ne reprend pas le nom du fichier \`${name}\``);
  }

  const segments = phpSegments(source);
  for (const segment of segments) {
    const offset = firstCodeOffset(segment);
    if (offset !== null) unverified.push({ file, line: lineOf(offset), reason: 'code PHP : ce qu\'il produit n\'est pas vérifié' });
  }

  const { failures, delimiterOffsets, produced } = checkBlocks(
    maskPhp(source, segments),
    (check, offset, message) => add(check, lineOf(offset), message),
  );
  const ranges = branchingRanges(segments);
  const dependsOnPhp = produced
    || segments.some(({ tokens }) => tokens.some((token) => token.type === 'string' && /<!--\s*\/?wp:/.test(token.value)))
    || delimiterOffsets.some((offset) => ranges.some(([start, end]) => offset > start && offset < end));
  for (const { offset, inner, message } of failures) {
    const where = inner ? `${message} (ouvert ligne ${lineOf(inner.from)})` : message;
    if (dependsOnPhp)
      unverified.push({ file, line: lineOf(offset), reason: 'imbrication des blocs : des délimiteurs dépendent de PHP' });
    else add('delimiter', lineOf(offset), where);
  }
  return { findings, unverified, slug: headers.Slug };
}

// ---------------------------------------------------------------------------
// Themes

// The walk of WordPress for `patterns/`: any depth, hidden and tooling entries skipped.
function patternFiles(directory, relative, unverified) {
  let names;
  try {
    names = readdirSync(directory);
  } catch (error) {
    if (error.code !== 'ENOENT') unverified.push({ file: relative, line: 1, reason: `dossier illisible (${error.code})` });
    return [];
  }
  return names.flatMap((name) => {
    if (name.startsWith('.') || SKIPPED_ENTRIES.has(name)) return [];
    const path = join(directory, name);
    let stats;
    try {
      stats = statSync(path);
    } catch (error) {
      unverified.push({ file: `${relative}/${name}`, line: 1, reason: `entrée illisible (${error.code})` });
      return [];
    }
    if (stats.isDirectory()) return patternFiles(path, `${relative}/${name}`, unverified);
    return name.endsWith('.php') ? [{ path, file: `${relative}/${name}` }] : [];
  });
}

const cell = (text) => text.replaceAll('|', '\\|');

function withRow({ file, line, check, message }) {
  const [level, fix] = CHECKS[check];
  const severity = level === 'error' ? '🟡' : '🟢';
  const row = `| ${severity} | code-quality | \`${cell(file)}:${line}\` | ${check} : ${cell(message)} | ${fix} | S |`;
  return { file, line, check, level, message, row };
}

export function lint(project, themes, { readFile = readFileSync } = {}) {
  const files = [];
  const findings = [];
  const unverified = [];
  for (const theme of [...new Set(themes.map((name) => name.replace(/\/$/, '')))].sort(compare)) {
    if (!/^themes\/[^/\\]+$/.test(theme) || theme.endsWith('/..') || theme.endsWith('/.'))
      throw new Error(`élément attendu sous la forme themes/<slug> : ${theme}`);
    const directory = resolve(project, 'wp-content', theme);
    if (!statSync(directory, { throwIfNoEntry: false })?.isDirectory())
      throw new Error(`thème introuvable : wp-content/${theme}`);

    const slugs = new Map();
    const patterns = patternFiles(join(directory, 'patterns'), `wp-content/${theme}/patterns`, unverified)
      .sort((a, b) => compare(a.file, b.file));
    for (const { path, file } of patterns) {
      files.push(file);
      let content;
      try {
        content = String(readFile(path, 'utf8'));
      } catch (error) {
        unverified.push({ file, line: 1, reason: `fichier illisible (${error.code ?? 'erreur de lecture'})` });
        continue;
      }
      const result = lintFile(content, file);
      findings.push(...result.findings);
      unverified.push(...result.unverified);
      if (!result.slug) continue;
      const { value, line } = result.slug;
      if (slugs.has(value))
        findings.push({ file, line, check: 'slug-duplicate', message: `slug \`${value}\` déjà pris par \`${slugs.get(value)}\`` });
      else slugs.set(value, file);
    }
  }
  const order = (key) => (a, b) => compare(a.file, b.file) || a.line - b.line || compare(a[key], b[key]);
  const distinct = new Map(unverified.map((entry) => [JSON.stringify(entry), entry]));
  return {
    files: files.sort(compare),
    findings: findings.sort(order('check')).map(withRow),
    unverified: [...distinct.values()].sort(order('reason')),
  };
}

function main(args) {
  const at = args.indexOf('--project');
  const project = at < 0 ? undefined : args[at + 1];
  const themes = args.filter((_, index) => at < 0 || (index !== at && index !== at + 1));
  if (!project || !themes.length) throw new Error('usage : fse-lint.mjs --project <projet> themes/<slug> …');
  process.stdout.write(`${JSON.stringify(lint(project, themes), null, 2)}\n`);
}

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`fse-lint : ${error.message}\n`);
    process.exitCode = 2;
  }
}
