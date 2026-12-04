#!/usr/bin/env node
// Deterministic gate for the read-only FSE pattern linter of sc-php:audit.

import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const failures = [];
const fail = (message) => failures.push(message);
const report = () => {
  if (!failures.length) return;
  for (const message of failures) console.error(`✗ sc-php-fse-lint — ${message}`);
  process.exit(1);
};

let lint;
try {
  ({ lint } = await import('../../plugins/sc-php/skills/audit/tools/fse-lint.mjs'));
} catch (error) {
  fail(`module fse-lint.mjs non chargé (${error.code ?? error.message})`);
  report();
}

const project = 'plugins/sc-php/skills/audit/evals/fixtures/fse-lint';
const themes = ['themes/lint-demo', 'themes/lint-child'];
const demo = (name) => `wp-content/themes/lint-demo/patterns/${name}.php`;

const patterns = [
  'wp-content/themes/lint-child/patterns/conforme.php',
  ...['conforme', 'doublon', 'html-decoratif', 'html-texte', 'json-invalide', 'liste-conforme',
    'liste-nue', 'mal-imbrique', 'non-ferme-else', 'non-ferme', 'php-branches', 'php-entete',
    'php-json', 'php-texte', 'sans-categories', 'sans-inserter', 'sans-slug', 'sans-title',
    'slug-autre-nom', 'sous-dossier/doublon', 'sous-dossier/imbrique'].map(demo),
];
const findings = [
  [demo('html-texte'), 10, 'html-text', 'error'],
  [demo('json-invalide'), 9, 'attr-json', 'error'],
  [demo('liste-nue'), 11, 'bare-list', 'minor'],
  [demo('mal-imbrique'), 13, 'delimiter', 'error'],
  [demo('non-ferme-else'), 10, 'delimiter', 'error'],
  [demo('non-ferme'), 9, 'delimiter', 'error'],
  [demo('sans-categories'), 1, 'header-categories', 'minor'],
  [demo('sans-inserter'), 1, 'header-inserter', 'minor'],
  [demo('sans-slug'), 1, 'header-slug', 'error'],
  [demo('sans-title'), 1, 'header-title', 'error'],
  [demo('slug-autre-nom'), 4, 'slug-filename', 'error'],
  [demo('sous-dossier/doublon'), 4, 'slug-duplicate', 'error'],
];
const unverified = [
  [demo('non-ferme-else'), 9],
  [demo('php-branches'), 10],
  [demo('php-entete'), 8],
  [demo('php-json'), 9],
  [demo('php-texte'), 10],
];

const same = (label, actual, expected) => {
  const a = actual.map((row) => JSON.stringify(row));
  const e = expected.map((row) => JSON.stringify(row));
  for (const row of e.filter((row) => !a.includes(row))) fail(`${label} : attendu et absent ${row}`);
  for (const row of a.filter((row) => !e.includes(row))) fail(`${label} : inattendu ${row}`);
  if (a.join('\n') !== e.join('\n') && a.length === e.length && a.every((row) => e.includes(row)))
    fail(`${label} : ordre différent de l'attendu`);
};
const findingKeys = (result) => result.findings.map((f) => [f.file, f.line, f.check, f.level]);
const unverifiedKeys = (result) => result.unverified.map((u) => [u.file, u.line]);

const walk = (dir) => readdirSync(dir).sort().flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? walk(path) : [path];
});
const fingerprint = () => walk(project)
  .map((path) => `${path} ${createHash('sha256').update(readFileSync(path)).digest('hex')}`)
  .join('\n');

const before = fingerprint();
const result = lint(project, themes);

same('files', result.files, patterns);
same('findings', findingKeys(result), findings);
same('unverified', unverifiedKeys(result), unverified);
for (const entry of result.unverified)
  if (!entry.reason) fail(`unverified sans raison : ${entry.file}:${entry.line}`);

for (const finding of result.findings) {
  const where = `${finding.file}:${finding.line}`;
  const cells = String(finding.row).split(/(?<!\\)\|/).slice(1, -1).map((cell) => cell.trim());
  if (cells.length !== 6) fail(`row : ${cells.length} colonnes au lieu de 6 (${where})`);
  else {
    const [sev, category, location, issue, fix, effort] = cells;
    if (sev !== (finding.level === 'error' ? '🟡' : '🟢')) fail(`row : sévérité ${sev} (${where})`);
    if (category !== 'code-quality') fail(`row : catégorie ${category} (${where})`);
    if (location !== `\`${where}\``) fail(`row : emplacement ${location} (${where})`);
    if (!issue.startsWith(`${finding.check} : `)) fail(`row : Issue ne commence pas par ${finding.check} (${where})`);
    if (!fix || effort !== 'S') fail(`row : correctif ou effort manquant (${where})`);
  }
  if (!finding.message || /[\r\n]/.test(finding.message)) fail(`message absent ou sur plusieurs lignes (${where})`);
}

if (JSON.stringify(lint(project, themes)) !== JSON.stringify(result))
  fail('deux appels ne rendent pas la même sortie');
if (fingerprint() !== before) fail('la fixture a été modifiée par le linter');

const unreadable = demo('json-invalide');
const partial = lint(project, themes, {
  readFile: (path, encoding) => {
    if (path.replaceAll('\\', '/').endsWith(unreadable)) throw new Error('EACCES simulé');
    return readFileSync(path, encoding);
  },
});
same('findings avec un fichier illisible', findingKeys(partial),
  findings.filter(([file]) => file !== unreadable));
same('unverified avec un fichier illisible', unverifiedKeys(partial),
  [[unreadable, 1], ...unverified]);

const classic = lint(project, ['themes/lint-classic']);
if (classic.files.length || classic.findings.length || classic.unverified.length)
  fail('un thème sans patterns/ doit rendre trois listes vides');

report();
console.log(`✓ sc-php-fse-lint — ${findings.length} constats et ${unverified.length} parties non vérifiées sur ${patterns.length} patterns, sortie stable, aucune écriture`);
