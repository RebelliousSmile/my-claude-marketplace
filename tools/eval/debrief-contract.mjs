#!/usr/bin/env node

import { mkdirSync, mkdtempSync, readFileSync, rmSync, utimesSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const actionPath = 'plugins/overcode/skills/alias/actions/07-debrief.md';
const templatePath = 'plugins/overcode/skills/alias/assets/debrief.md';
const routerPath = 'plugins/overcode/skills/alias/SKILL.md';
const scenariosPath = 'plugins/overcode/skills/alias/evals/scenarios.json';
const tokenScenariosPath = 'plugins/overcode/skills/alias/evals/debrief-token-scenarios.md';
const read = (path) => readFileSync(path, 'utf8');
const action = read(actionPath);
const template = read(templatePath);
const router = read(routerPath);
const scenarios = JSON.parse(read(scenariosPath));
const tokenScenarios = read(tokenScenariosPath);
const failures = [];
// The digest runs under the Windows locale (cp1252), not the UTF-8 one the host may inherit.
const digestEnv = (home) => {
  const env = { ...process.env, HOME: home, USERPROFILE: home };
  delete env.PYTHONUTF8;
  delete env.PYTHONIOENCODING;
  return { ...env, PYTHONUTF8: '0', PYTHONIOENCODING: 'cp1252', LC_ALL: 'C', PYTHONCOERCECLOCALE: '0' };
};
const requireText = (body, needle, label) => {
  if (!body.includes(needle)) failures.push(`${label}: missing ${needle}`);
};

for (const needle of [
  '--focus frictions|skills|skill-quality|prompts|plugins|tokens',
  '--skill <plugin:skill>',
  'at most three candidates',
  'plugin id ending in `@my-marketplace`',
  'potentially editable in its canonical source repository',
  'sessions without prompt skipped',
  'errors other than environment',
  'never a contract defect by itself',
  'not corrections',
  'every other marketplace, built-in or unresolved skill → `external`',
  'never recommend changing its wording, action files, or implementation in this repository',
  'installed cache path is always an inspection source, never an edit target',
  'telemetry only`, `contract inspected`, and `reproduced',
  'absence of correction means `no correction observed`, never `successful execution`',
  '`aidd-telemetry:01-usage` must be present',
  'continue only when it says this clone is measured',
  'timeout 10 aidd telemetry status',
  'timeout 10 aidd telemetry report --from <yyyy-mm-dd> --to <yyyy-mm-dd> --axis model --json',
  'its `version` is `2`',
  'The CLI is the only source of exact token figures',
  '`aidd-context:12-cook` `token-optimization` recipe',
  'Cache volume is a distribution, not waste by itself',
  'PreToolUse:<Tool> hook error: [<command>]: <reason>',
  'enters neither the skill chain, the sub-agents nor an episode',
  'A hook refusal is not a sandbox refusal',
  'it is never classed as environment',
  'The `Hook refusals` rubric stays under `--focus frictions`',
  '`Coverage` carries the refusal count',
  "a hook refusal's reason, shown whole, is the one exception",
]) requireText(action, needle, 'action');

for (const needle of [
  '## Skill quality',
  '| Skill | Ownership | Evidence | Contract finding | Allowed action |',
  '## Token use',
  '`exact via aidd-telemetry` / `partial via aidd-telemetry` / `contextual proxies only',
  '### Hook refusals',
  '| Tool | Skill | Count | Motif |',
  '+ <n> autres refus',
  '<n> hook refusals',
])
  requireText(template, needle, 'template');
for (const needle of ['qualité', '`--skill`', 'usage des tokens']) requireText(router, needle, 'router');

const qualityScenario = scenarios.find((row) => row.prompt
  === 'debrief --focus skill-quality --skill overcode:alias');
if (qualityScenario?.expect_action !== 'debrief')
  failures.push('scenarios: targeted skill-quality route is absent');
const tokensScenario = scenarios.find((row) => row.prompt === 'debrief --focus tokens');
if (tokensScenario?.expect_action !== 'debrief')
  failures.push('scenarios: targeted tokens route is absent');
for (const needle of [
  'aidd-telemetry unavailable',
  'measurement disabled',
  'aidd CLI unavailable',
  'report version 2',
  'unsupported `version`',
  'Do not probe telemetry',
  'never zero',
  'contextual proxies',
  'external AIDD skill',
]) requireText(tokenScenarios, needle, 'token scenarios');

const python = action.match(/<<'PY'\n([\s\S]*?)\nPY\n```/)?.[1];
if (!python) failures.push('action: embedded digest extractor not found');
else {
  const syntax = spawnSync('python3', [
    '-c', 'import sys; compile(sys.argv[1], "debrief", "exec")', python,
  ], {
    encoding: 'utf8',
    timeout: 5000,
  });
  if (syntax.status !== 0) failures.push(`extractor: invalid Python (${syntax.stderr.trim()})`);
  for (const needle of [
    '"correction": None', '"reads": []', 'emit("skill episodes:")',
    'active_episode = None', 'HOOK_REFUSAL', 'launched',
  ])
    requireText(python, needle, 'extractor');

  const temp = mkdtempSync(join(tmpdir(), 'debrief-contract-'));
  try {
    const scriptPath = join(temp, 'debrief-digest.py');
    writeFileSync(scriptPath, python);
    const transcriptDir = join(temp, '.claude/projects/-work-project');
    mkdirSync(transcriptDir, { recursive: true });
    const rows = [
      { type: 'user', timestamp: '2026-09-23T08:00:00Z', message: { content: 'analyse la qualité de cette skill' } },
      { type: 'assistant', timestamp: '2026-09-23T08:00:01Z', message: { content: [{
        type: 'tool_use', id: 'skill-1', name: 'Skill', input: { skill: 'overcode:alias' },
      }] } },
      { type: 'assistant', timestamp: '2026-09-23T08:00:02Z', message: { content: [{
        type: 'tool_use', id: 'read-1', name: 'Read',
        input: { file_path: '/repo/plugins/overcode/skills/alias/actions/07-debrief.md' },
      }] } },
      { type: 'user', timestamp: '2026-09-23T08:00:03Z', message: { content: [{
        type: 'tool_result', tool_use_id: 'read-1', is_error: true, content: 'temporary read error',
      }] } },
      { type: 'user', timestamp: '2026-09-23T08:00:04Z', message: { content: 'non, analyse aussi sa rédaction' } },
    ];
    writeFileSync(join(transcriptDir, 'session.jsonl'), `${rows.map(JSON.stringify).join('\n')}\n`);
    const run = spawnSync('python3', [scriptPath, '/work/project', '30', '8', 'project'], {
      encoding: 'utf8',
      env: digestEnv(temp),
      timeout: 5000,
    });
    if (run.status !== 0) failures.push(`extractor: fixture exit ${run.status} (${run.stderr.trim()})`);
    for (const needle of [
      'overcode:alias | prompt=analyse la qualité de cette skill',
      'errors=1',
      'correction=non, analyse aussi sa rédaction',
      'reads=alias/actions/07-debrief.md',
    ]) requireText(run.stdout, needle, 'extractor fixture');
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}

// Fixtures: each runs the extractor on its own transcripts directory, removed afterwards.
const stamp = (n) => `2026-09-23T08:00:${String(n).padStart(2, '0')}Z`;
const row = {
  prompt: (n, text) => ({ type: 'user', timestamp: stamp(n), message: { content: text } }),
  tool: (n, id, name, input) => ({ type: 'assistant', timestamp: stamp(n), message: { content: [{
    type: 'tool_use', id, name, input,
  }] } }),
  result: (n, id, text, isError = true) => ({ type: 'user', timestamp: stamp(n), message: { content: [{
    type: 'tool_result', tool_use_id: id, is_error: isError, content: text,
  }] } }),
  said: (n, text) => ({ type: 'assistant', timestamp: stamp(n), message: { content: [{ type: 'text', text }] } }),
  skill: (n, id, skill) => row.tool(n, id, 'Skill', { skill }),
  // The result a hook leaves when it refuses a call: tool_use_error, `PreToolUse:<tool> hook error: [<command>]: <reason>`.
  refusal: (n, id, tool, reason, hook = 'node C:/hooks/guard.cjs') => row.result(
    n, id, `<tool_use_error>PreToolUse:${tool} hook error: [${hook}]: ${reason}\n</tool_use_error>`),
};
// A real transcript answers every call: one left without a result here gets a successful one right after it.
// A call whose result comes later in the rows stays waiting until then.
const settle = (rows) => {
  const answered = new Set(rows.flatMap((r) => (Array.isArray(r.message?.content) ? r.message.content : [])
    .filter((b) => b.type === 'tool_result').map((b) => b.tool_use_id)));
  return rows.flatMap((r, i) => (Array.isArray(r.message?.content) ? r.message.content : [])
    .filter((b) => b.type === 'tool_use' && !answered.has(b.id))
    .reduce((out, b) => [...out, { type: 'user', timestamp: r.timestamp, message: { content: [{
      type: 'tool_result', tool_use_id: b.id, is_error: false, content: 'ok',
    }] } }], [r]));
};
const runFixture = (label, sessions, depth = '8') => {
  const temp = mkdtempSync(join(tmpdir(), 'debrief-contract-'));
  try {
    const scriptPath = join(temp, 'debrief-digest.py');
    writeFileSync(scriptPath, python);
    const dir = join(temp, '.claude/projects/-work-project');
    mkdirSync(dir, { recursive: true });
    sessions.forEach(({ name, rows, mtime }) => {
      const file = join(dir, `${name}.jsonl`);
      writeFileSync(file, `${settle(rows).map(JSON.stringify).join('\n')}\n`);
      if (mtime) utimesSync(file, mtime, mtime);
    });
    const done = spawnSync('python3', [scriptPath, '/work/project', '30', depth, 'project'], {
      encoding: 'utf8',
      env: digestEnv(temp),
      timeout: 5000,
    });
    if (done.status !== 0) failures.push(`${label}: fixture exit ${done.status} (${done.stderr.trim()})`);
    return (done.stdout ?? '').replace(/\r\n/g, '\n');
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
};
const episode = (id, steps, extra = []) => [
  row.prompt(0, 'lis la skill'),
  row.skill(1, `${id}-skill`, 'overcode:alias'),
  ...steps,
  ...extra,
];
const expectIn = (out, needles, label) => needles.forEach((needle) => requireText(out, needle, label));
const forbidIn = (out, needle, label) => {
  if (out.includes(needle)) failures.push(`${label}: unexpected ${needle}`);
};

if (python) {
  const windowsRead = runFixture('windows read', [{ name: 'win', rows: episode('w', [
    row.tool(2, 'w-read', 'Read', { file_path: 'C:\\repo\\plugins\\overcode\\skills\\alias\\actions\\07-debrief.md' }),
  ]) }]);
  expectIn(windowsRead, ['reads=alias/actions/07-debrief.md\n'], 'fixture windows read');

  const shellRead = runFixture('shell read', [{ name: 'sh', rows: episode('s', [
    row.tool(2, 's-cat', 'Bash', { command: 'cat plugins/overcode/skills/alias/SKILL.md' }),
    row.tool(3, 's-gc', 'PowerShell', {
      command: 'Get-Content C:\\repo\\plugins\\overcode\\skills\\alias\\SKILL.md',
    }),
    row.tool(4, 's-cd', 'Bash', { command: 'cd plugins && sed -n 1,5p overcode/skills/alias/SKILL.md' }),
  ]) }]);
  expectIn(shellRead, ['reads=alias/SKILL.md\n'], 'fixture shell read');

  const notRead = runFixture('shell non-read', [{ name: 'nr', rows: episode('n', [
    row.tool(2, 'n-diff', 'Bash', { command: 'git diff -- plugins/overcode/skills/alias/actions/07-debrief.md | head -50' }),
    row.tool(3, 'n-cat', 'Bash', { command: "cat > plugins/overcode/skills/alias/actions/new.md <<'EOF'" }),
    row.tool(4, 'n-sed', 'Bash', { command: "sed -i 's/a/b/' plugins/overcode/skills/alias/actions/07-debrief.md" }),
  ]) }]);
  expectIn(notRead, ['reads=none\n'], 'fixture shell non-read');

  const day = 86_400_000;
  const old = new Date(Date.now() - 3 * day);
  const recent = new Date(Date.now() - day);
  const emptyFirst = runFixture('empty session', [
    { name: 'full', mtime: old, rows: [row.prompt(0, 'prompt de la session pleine'), row.said(1, 'ok')] },
    { name: 'empty', mtime: recent, rows: [{ type: 'ai-title', aiTitle: 'session vide' }] },
  ], '1');
  expectIn(emptyFirst, [
    'sessions: 1\n', 'sessions without prompt skipped: 1', 'prompts: 1',
  ], 'fixture empty session');
  forbidIn(emptyFirst, 'prompts: 0', 'fixture empty session');

  // Corrections: one prompt after an optional assistant turn, on a one-episode session.
  const answered = (label, said, text) => runFixture(label, [{ name: 'c', rows: episode(
    'c', said ? [row.said(2, said)] : [], [row.prompt(3, text)]) }]);
  const corrected = (label, said, text) => {
    const out = answered(label, said, text);
    expectIn(out, [`correction=${text} |`, 'correction-shaped prompts: 1'], `fixture ${label}`);
  };
  const notCorrected = (label, said, text) => {
    const out = answered(label, said, text);
    expectIn(out, ['correction=none |'], `fixture ${label}`);
    forbidIn(out, 'correction-shaped prompts', `fixture ${label}`);
  };
  corrected('correction head non', null, 'non, analyse aussi sa rédaction');
  notCorrected('numbered answer', null, '1. ok 2. non 3. ok');
  notCorrected('refusal after question', 'On commite ?', 'non pas la peine, commite');
  notCorrected('refusal after invitation', 'Je peux te préparer le message, si tu veux.',
    "non j'imagine que le module fonctionne ainsi");
  corrected('numbered answer with a correction', null, '1. ok 2. refais la mise à plat');
  notCorrected('non inside a sentence', null, 'le bundle est non commité');
  corrected('number without list mark', null, '3 fichiers sont faux, refais');

  // `asked` is reset by a typed prompt: the second episode answers an assistant turn with no text.
  const reset = runFixture('asked reset', [{ name: 'r', rows: [
    row.prompt(0, 'lis la skill'), row.skill(1, 'r1', 'overcode:alias'), row.said(2, 'On commite ?'),
    row.prompt(3, 'oui'), row.skill(4, 'r2', 'overcode:alias'),
    row.prompt(5, 'non, analyse aussi sa rédaction'),
  ] }]);
  expectIn(reset, ['correction=non, analyse aussi sa rédaction |'], 'fixture asked reset');

  // Environment errors are counted apart.
  const env = runFixture('environment errors', [{ name: 'env', rows: episode('e', [
    row.tool(2, 'e1', 'mcp__x__call', {}), row.result(3, 'e1', 'MCP error -32001: Request timed out'),
    row.tool(4, 'e2', 'Bash', { command: 'ls' }),
    row.result(5, 'e2', 'Permission for this action was denied by the auto mode classifier'),
    row.tool(6, 'e3', 'Bash', { command: 'node scripts/validate-plan.cjs plan' }),
    row.result(7, 'e3', 'plan: missing section'),
    row.tool(8, 'e4', 'Bash', { command: 'false' }), row.result(9, 'e4', 'boom'),
  ]) }]);
  expectIn(env, ['errors=1 | env=3'], 'fixture environment errors');

  // Ranking: environment errors do not lift an episode into the six printed.
  const crowded = [row.prompt(0, 'lis la skill'), row.skill(1, 'k0', 'overcode:first')];
  for (let i = 0; i < 3; i += 1) {
    crowded.push(row.tool(2 + 2 * i, `ke${i}`, 'mcp__x__call', {}),
      row.result(3 + 2 * i, `ke${i}`, 'Request timed out'));
  }
  for (let i = 1; i <= 6; i += 1) {
    crowded.push(row.skill(7 + 4 * i, `k${i}`, 'overcode:other'),
      row.tool(8 + 4 * i, `ko${i}`, 'Bash', { command: 'false' }), row.result(9 + 4 * i, `ko${i}`, 'boom'));
  }
  const ranking = runFixture('ranking', [{ name: 'rank', rows: crowded }]);
  expectIn(ranking, ['overcode:other | prompt='], 'fixture ranking');
  forbidIn(ranking, 'overcode:first | prompt=', 'fixture ranking');

  // A permission refusal naming a deny rule is an environment error too.
  const denyText = "cat reads 'SKILL.md' after a cd whose target cannot be resolved, and a deny rule (**/secrets/**) names that file under a directory it may run in";
  const denied = runFixture('deny rule', [{ name: 'deny', rows: episode('d', [
    row.tool(2, 'd1', 'Bash', { command: 'cd x && cat SKILL.md' }), row.result(3, 'd1', denyText),
  ]) }]);
  expectIn(denied, ['errors=0 | env=1'], 'fixture deny rule');
  const deniedMixed = runFixture('deny rule mixed', [{ name: 'deny-mixed', rows: episode('m', [
    row.tool(2, 'm1', 'Bash', { command: 'cd x && cat SKILL.md' }), row.result(3, 'm1', denyText),
    row.tool(4, 'm2', 'Bash', { command: 'false' }), row.result(5, 'm2', 'boom'),
  ]) }]);
  expectIn(deniedMixed, ['errors=1 | env=1'], 'fixture deny rule mixed');
  const crowdedDeny = [row.prompt(0, 'lis la skill'), row.skill(1, 'k0', 'overcode:first'),
    row.tool(2, 'kd', 'Bash', { command: 'cat SKILL.md' }), row.result(3, 'kd', denyText)];
  for (let i = 1; i <= 6; i += 1) {
    crowdedDeny.push(row.skill(7 + 4 * i, `k${i}`, 'overcode:other'),
      row.tool(8 + 4 * i, `ko${i}`, 'Bash', { command: 'false' }), row.result(9 + 4 * i, `ko${i}`, 'boom'));
  }
  const rankingDeny = runFixture('ranking deny rule', [{ name: 'rank-deny', rows: crowdedDeny }]);
  expectIn(rankingDeny, ['overcode:other | prompt='], 'fixture ranking deny rule');
  forbidIn(rankingDeny, 'overcode:first | prompt=', 'fixture ranking deny rule');

  // Encoding: the digest reads and prints UTF-8 whatever the local code page.
  corrected('correction under cp1252', null, 'ça marche pas');
  const glyphs = runFixture('glyphs', [{ name: 'glyph', rows: [row.prompt(0, '→ 😀'), row.said(1, 'ok')] }]);
  expectIn(glyphs, ['> 08:00 → 😀', '## aggregate'], 'fixture glyphs');

  // Hook refusals: a hook's refusal is a trace of its own, not a tool error and not a launch.
  const refused = (label, steps, extra = []) => runFixture(label, [{ name: label, rows: episode(label, steps, extra) }]);
  const agentCall = (n, id) => row.tool(n, id, 'Agent', { subagent_type: 'lecteur', prompt: 'p' });
  const countLines = (out, start) => out.split('\n').filter((line) => line.startsWith(start)).length;

  const agentRefusal = refused('refusal agent', [
    agentCall(2, 'a1'), row.refusal(3, 'a1', 'Agent', 'motif\nsur deux lignes'),
  ]);
  expectIn(agentRefusal, [
    'hook refusals: 1\n  # Agent x1 | skill=overcode:alias | motif sur deux lignes\n',
    'errors=0 | env=0',
  ], 'fixture refusal agent');
  forbidIn(agentRefusal, 'agents:', 'fixture refusal agent');
  forbidIn(agentRefusal, 'tool errors:', 'fixture refusal agent');
  forbidIn(agentRefusal, '</tool_use_error>', 'fixture refusal agent');

  const skillRefusal = refused('refusal skill', [
    row.skill(2, 's1', 'overcode:other'), row.refusal(3, 's1', 'Skill', 'motif de skill'),
  ]);
  expectIn(skillRefusal, [
    'skills: overcode:alias\n', '  # Skill x1 | skill=overcode:alias | motif de skill\n',
  ], 'fixture refusal skill');
  forbidIn(skillRefusal, 'overcode:other', 'fixture refusal skill');
  forbidIn(skillRefusal, 'overcode:alias -> ', 'fixture refusal skill');

  const lone = runFixture('refusal lone skill', [{ name: 'lone', rows: [
    row.prompt(0, 'lis la skill'), row.skill(1, 'l1', 'overcode:alias'), row.refusal(2, 'l1', 'Skill', 'motif seul'),
  ] }]);
  expectIn(lone, ['skills: none\n', '  # Skill x1 | skill=aucune | motif seul\n'], 'fixture refusal lone skill');
  forbidIn(lone, '  @ ', 'fixture refusal lone skill');

  const tools = refused('refusal tools', [
    row.tool(2, 't1', 'Bash', { command: 'ls' }), row.refusal(3, 't1', 'Bash', 'pas de ls'),
    row.tool(4, 't2', 'mcp__x__call', {}), row.refusal(5, 't2', 'mcp__x__call', 'pas de mcp'),
  ]);
  expectIn(tools, [
    '  # Bash x1 | skill=overcode:alias | pas de ls\n',
    '  # mcp__x__call x1 | skill=overcode:alias | pas de mcp\n',
  ], 'fixture refusal tools');

  const commands = refused('refusal commands', [
    agentCall(2, 'c1'), row.refusal(3, 'c1', 'Agent', 'même motif', 'node C:/Users/x/hooks/g.cjs'),
    agentCall(4, 'c2'), row.refusal(5, 'c2', 'Agent', 'même motif', '/opt/h'),
    agentCall(6, 'c3'), row.refusal(7, 'c3', 'Agent', 'même motif', 'bash -c "a]b"'),
  ]);
  expectIn(commands, ['  # Agent x3 | skill=overcode:alias | même motif\n'], 'fixture refusal commands');
  if (countLines(commands, '  # ') !== 1) failures.push('fixture refusal commands: expected one group');

  const delayed = refused('refusal delay', [
    agentCall(2, 'd1'),
    row.refusal(3, 'd1', 'Agent', 'hook timed out after 30s, a deny rule (**/x/**) applies'),
  ]);
  expectIn(delayed, ['errors=0 | env=0', '  # Agent x1 |'], 'fixture refusal delay');

  const quoted = refused('refusal quoted', [
    row.tool(2, 'q1', 'Bash', { command: 'cat transcript.jsonl' }),
    row.result(3, 'q1', 'Exit code 1\nPreToolUse:Agent hook error: [x]: motif cité'),
    row.tool(4, 'q2', 'Bash', { command: 'false' }), row.result(5, 'q2', 'Exit code 2 … hook …'),
  ]);
  expectIn(quoted, ['tool errors: Bashx2', 'errors=2 | env=0', 'hook refusals: 0\n'], 'fixture refusal quoted');
  forbidIn(quoted, '  # ', 'fixture refusal quoted');

  const grouped = refused('refusal groups', [
    agentCall(2, 'g1'), row.refusal(3, 'g1', 'Agent', 'même motif'),
    agentCall(4, 'g2'), row.refusal(5, 'g2', 'Agent', 'même motif'),
    agentCall(6, 'g3'), row.refusal(7, 'g3', 'Agent', 'même motif'),
    row.skill(8, 'g4', 'overcode:other'), row.refusal(9, 'g4', 'Skill', 'autre motif'),
  ]);
  expectIn(grouped, [
    '  # Agent x3 | skill=overcode:alias | même motif\n',
    '  # Skill x1 | skill=overcode:alias | autre motif\n',
    'hook refusals: 4\n  # Agent',
  ], 'fixture refusal groups');

  const many = refused('refusal overflow', Array.from({ length: 8 }, (_, i) => [
    agentCall(2 + 2 * i, `o${i}`), row.refusal(3 + 2 * i, `o${i}`, 'Agent', `motif ${i}`),
  ]).flat());
  expectIn(many, ['  # + 2 autres refus\n'], 'fixture refusal overflow');
  if (countLines(many, '  # Agent') !== 6) failures.push('fixture refusal overflow: expected six printed groups');

  const twoSkills = runFixture('refusal two skills', [{ name: 'two', rows: [
    row.prompt(0, 'lis la skill'),
    row.skill(1, 'w1', 'overcode:a'), agentCall(2, 'w2'), row.refusal(3, 'w2', 'Agent', 'même motif'),
    row.skill(4, 'w3', 'overcode:b'), agentCall(5, 'w4'), row.refusal(6, 'w4', 'Agent', 'même motif'),
  ] }]);
  expectIn(twoSkills, ['  # Agent x2 | skill=overcode:a,overcode:b | même motif\n'], 'fixture refusal two skills');

  // Calls issued together are answered later: a skill still waiting for its result is not running, and a refused one never stays running.
  const parallel = runFixture('refusal parallel', [{ name: 'par', rows: [
    row.prompt(0, 'lance les essais'),
    agentCall(1, 'p1'), agentCall(2, 'p2'), row.skill(3, 'p3', 'overcode:a'), row.skill(4, 'p4', 'overcode:b'),
    row.refusal(5, 'p1', 'Agent', 'même motif'), row.refusal(6, 'p2', 'Agent', 'même motif'),
    row.refusal(7, 'p3', 'Skill', 'motif de skill'), row.refusal(8, 'p4', 'Skill', 'motif de skill'),
    row.tool(9, 'p5', 'Bash', { command: 'ls' }), row.result(10, 'p5', 'Exit code 1 absent'),
  ] }]);
  expectIn(parallel, [
    '  # Agent x2 | skill=aucune | même motif\n',
    '  # Skill x2 | skill=aucune | motif de skill\n',
    'skills: none\n',
    'tool errors: Bashx1\n',
  ], 'fixture refusal parallel');
  forbidIn(parallel, 'skill episodes', 'fixture refusal parallel');

  const longReason = 'm'.repeat(600);
  const long = refused('refusal long', [agentCall(2, 'x1'), row.refusal(3, 'x1', 'Agent', longReason)]);
  expectIn(long, [`| ${longReason}\n`], 'fixture refusal long');
}

if (failures.length) {
  failures.forEach((failure) => console.error(`✗ debrief-contract — ${failure}`));
  process.exit(1);
}
console.log('✓ debrief-contract — provenance, bounded quality evidence, telemetry tokens and extractor syntax');
