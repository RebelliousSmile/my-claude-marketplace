# Debrief

Retrospective on **how the work was conducted**, reconstructed from the conversation transcripts: where the sessions stalled, how skills and prompts were used, which plugin chains kept reappearing, whether a bounded sample of skill contracts explains the observed friction, and what the measured token distribution says when AIDD telemetry is active. Read-only and cheap — never runs the test suite, the linter, a coverage pass, an audit, or any sibling action.

`previously` answers *where does the project stand*; `debrief` answers *how did we work, and what should change next time*. The first reads project documentation, the second reads process telemetry and, for at most three evidenced candidates, the active skill contract. Neither judges the product code.

The output is an interpretation of observed traces. Every finding must point at an observed signal — a session, a timestamp, a tool name, a quoted fragment. A recommendation without a trace is dropped, not softened.

## Context required

Accepted syntax after the `debrief` action selector:

```text
debrief [<depth>] [--scope project | --scope global] [--focus frictions|skills|skill-quality|prompts|plugins|tokens] [--skill <plugin:skill>] [--save <file.md>]
```

- `<depth>` is the optional first positional value: a positive session count or a duration such as `30d`. Default: 8 sessions inside a 30-day window. A duration keeps every session with a prompt that was **active** in that window, capped at 40; a count keeps the N most recent sessions with a prompt inside the same 30-day window. A session without a prompt takes no place. A session opened before the window and resumed inside it enters whole, older turns included — its printed `span` shows that, and a finding drawn from such a session dates itself by the span, not by the window.
- `--scope project` (default) reads only the transcripts of the current working directory. `--scope global` reads every project's transcripts and attributes each finding to its project.
- `--focus` is accepted at most once and restricts the report to one axis: `frictions`, `skills`, `skill-quality`, `prompts`, `plugins`, or `tokens`. Without it, all six axes are produced. `skills` means usage and selection; `skill-quality` means the observed contract quality of a bounded sample; `tokens` means exact AIDD telemetry when available plus explicitly labelled contextual proxies.
- `--skill` is accepted at most once and must be a namespaced skill token such as `overcode:alias`. It restricts `skill-quality` to that skill and is valid with no focus or with `--focus skill-quality`; reject it with another focus.
- `--save` accepts exactly one non-empty Markdown file path. The report is written there **in addition** to being displayed; an existing file is appended to under a dated heading, one level below its current top heading, never truncated.
- Parse and validate the whole argument list before any probe. Reject an unknown option, an extra positional value, a duplicate option, a missing value, an unknown `--focus` axis, or a depth placed after named options. On rejection, do no work.

## Time budget

The whole action targets **under 30 seconds**. Wrap every probe in `timeout 10`. A probe that times out, errors, or finds nothing yields `N/A` for its section and the action continues — never retry it, never substitute a heavier command. The transcripts are large: only the digest below is ever read into context, never a transcript whole, never a complete tool result body. Skill-quality may additionally read the active `SKILL.md` and the directly observed action files of at most three candidates. Token analysis may run the two official `aidd telemetry` commands below; it never reads the telemetry store or recomputes its figures.

## Prompt

### Step 1 — Parse arguments

Apply `Context required`. Keep the resolved depth, scope, optional focus axis, optional skill target, and optional save path as separate values.

### Step 2 — Collect the process digest

Claude Code writes one transcript per session in `~/.claude/projects/<slug>/<session-uuid>.jsonl`, where `<slug>` is the absolute working directory with every non-alphanumeric character replaced by `-`. Each line is a JSON object. The lines that carry process signal are `assistant` (whose `message.content` holds `tool_use` blocks), `user` (a string content is a real prompt; a list content holding `tool_result` blocks is a tool return, and `is_error` marks a failure), `ai-title` (the session title), and any line with `isCompactSummary: true` (the session outgrew its context window).

```bash
timeout 10 python3 - "$PWD" 30 8 project <<'PY'
import json, os, glob, re, sys, time, collections

sys.stdout.reconfigure(encoding="utf-8", errors="replace")   # the digest is UTF-8 whatever the local code page
cwd, days, nsess, scope = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4]
cut = (time.time() - days * 86400) * 1000
root = os.path.expanduser("~/.claude/projects")
gb = re.match(r"^/([a-zA-Z])(/.*)?$", cwd)   # Git Bash /c/Users/x is C:/Users/x for Claude Code
if gb and sys.platform in ("win32", "cygwin", "msys"):
    cwd = gb.group(1).upper() + ":" + (gb.group(2) or "/")
slug = re.sub(r"[^a-zA-Z0-9]", "-", cwd)
dirs = sorted(glob.glob(f"{root}/*")) if scope == "global" else [f"{root}/{slug}"]
if scope != "global" and not os.path.isdir(dirs[0]):
    sys.exit(f"N/A: no transcript directory for slug {slug}")

CORRECT = re.compile(
    r"\b(nope|pas du tout|toujours pas|pas ça|je t'ai dit|je t'avais dit|tu n'as pas|"
    r"refais|recommence|annule|revert|undo|c'est faux|ça marche pas|ne marche pas|"
    r"on a pourtant|pourtant on|on l'a déjà|déjà fait|"
    r"wrong|not what|still broken|doesn't work)\b", re.I)
NON_HEAD = re.compile(r"^\W*non\b", re.I)
LIST_HEAD = re.compile(r"^\s*(?:\d+[.)]|\d+\s+(?:oui|non|ok)\b)", re.I)
INVITE = re.compile(r"si tu veux|dis-moi|dites-moi|à vous de", re.I)
ENV_TEXT = re.compile(r"timed? ?out|timeout|ETIMEDOUT|-32001|Permission for this action was denied|auto mode classifier|deny rule", re.I)
HOOK_REFUSAL = re.compile(r"^\s*(?:<tool_use_error>)?PreToolUse:(\S+) hook error: \[(.*?)\]: (.*)", re.S)
ENV_CMD = re.compile(r"\bvalidate", re.I)
INTERRUPT = re.compile(r"\[Request interrupted", re.I)
INJECTED = re.compile(r"^\s*(<system-reminder|<command-(message|name|args)|<local-command|Caveat:)", re.I)
ATTACH = re.compile(r"^\s*\[(Image|Pasted text|Screenshot) ?#?\d*\]\s*$", re.I)
CMD = re.compile(r"<command-name>/?([^<\s]+)</command-name>(?:\s*<command-args>(.*?)</command-args>)?", re.S)
SKILL_BODY = re.compile(r"^\s*Base directory for this skill:")
APOS = str.maketrans({"’": "'", "‘": "'", "ʼ": "'"})
SHELL_READ = re.compile(r"^\s*(?:rtk\s+)?(?:cat|sed|head|tail|less|bat|Get-Content|gc|type|read)\b")
SKILL_MD = re.compile(r"(?<![\w-])skills[\\/]([^\s'\"|;&<>]+\.md)")
CD_PREFIX = re.compile(r"^\s*cd\s+(?:\"[^\"]*\"|'[^']*'|\S+)\s*(?:&&|;)\s*")
FD_REDIRECT = re.compile(r"\d*>&\d|\d*>>?\s*(?:/dev/null|NUL)\b")


def is_correction(text, asked):
    """One test for a correction: a list answer or a `non` that answers the assistant's question is not one."""
    if len(text) >= 320:
        return False
    if CORRECT.search(text):
        return True
    if LIST_HEAD.match(text):
        return False
    return bool(NON_HEAD.match(text)) and not asked


def shell_reads(cmd):
    """Skill files a Bash/PowerShell command reads: first segment only, never a write or an in-place edit."""
    seg = re.split(r"\||&&|;", CD_PREFIX.sub("", cmd, count=1), maxsplit=1)[0]
    seg = FD_REDIRECT.sub("", seg)
    if not SHELL_READ.search(seg) or ">" in seg or re.search(r"\bsed\b.*(?:\s-[a-zA-Z]*i\b|--in-place)", seg):
        return []
    return [m.replace("\\", "/") for m in SKILL_MD.findall(seg)]


def hook_refusal(body):
    """(tool, whole reason) when the result is a hook's refusal: its shape alone says so, never the hook's name or path."""
    m = HOOK_REFUSAL.match(body)
    if not m:
        return None
    reason = re.sub(r"\s*</tool_use_error>\s*$", "", m.group(3))
    return m.group(1), re.sub(r"\s+", " ", reason).strip()


def drop(items, obj):
    """Remove one object from a list by identity: equal entries are not the same call."""
    for i, x in enumerate(items):
        if x is obj:
            del items[i]
            return


files = []
for d in dirs:
    for p in glob.glob(f"{d}/*.jsonl"):
        if os.path.getmtime(p) * 1000 >= cut:
            files.append(p)
files.sort(key=os.path.getmtime, reverse=True)


def read_session(p):
    out = []
    emit = lambda *a: out.append(" ".join(str(x) for x in a))
    title = None
    compacts = 0
    prompts = []          # (ts, text, is_correction)
    errors = []           # (tool, excerpt)
    tools = collections.Counter()
    skills = []           # (ts, name)
    agents = collections.Counter()
    episodes = []
    active_episode = None
    pending_cmd = None    # typed slash command awaiting its skill body
    interrupts = 0
    first = last = None
    pend = {}             # tool_use id -> (tool name, input)
    launched = {}         # tool_use id -> what a refusal of that call must undo, until its result comes back
    prev, dead = {}, set()   # episode -> the one running before it; episodes a refusal withdrew
    refusals = []         # (tool, whole reason, skill running before the refusal)
    asked = False         # the assistant's last text ended on a question or an invitation
    for line in open(p, encoding="utf-8", errors="replace"):
        try:
            d = json.loads(line)
        except Exception:
            continue
        if d.get("type") == "ai-title":
            title = d.get("aiTitle")
        if d.get("isCompactSummary"):
            compacts += 1
        ts = d.get("timestamp")
        if isinstance(ts, str):
            first = first or ts
            last = ts
        m = d.get("message") or {}
        c = m.get("content")
        if d.get("type") == "assistant" and isinstance(c, list):
            for b in c:
                if isinstance(b, dict) and b.get("type") == "text" and b.get("text"):
                    atext = str(b.get("text"))
                    asked = "?" in atext[-400:] or bool(INVITE.search(atext[-300:]))
                if isinstance(b, dict) and b.get("type") == "tool_use":
                    name, inp = b.get("name"), b.get("input") or {}
                    tools[name] += 1
                    pend[b.get("id")] = (name, inp)
                    if name in ("Skill", "SlashCommand"):
                        skill_name = str(inp.get("skill") or inp.get("command") or "?")
                        entry = (ts, skill_name)
                        skills.append(entry)
                        before, active_episode = active_episode, {
                            "ts": ts, "name": skill_name,
                            "prompt": prompts[-1][1] if prompts else "",
                            "errors": [], "env": [], "correction": None, "reads": []}
                        episodes.append(active_episode)
                        launched[b.get("id")] = ("skill", before, active_episode, entry)
                        prev[id(active_episode)] = before
                    if name == "Read" and active_episode is not None:
                        read_path = str(inp.get("file_path") or inp.get("path") or "").replace("\\", "/")
                        if "/skills/" in read_path and read_path.endswith(".md"):
                            active_episode["reads"].append(read_path.rsplit("/skills/", 1)[-1])
                    if name in ("Bash", "PowerShell") and active_episode is not None:
                        active_episode["reads"].extend(shell_reads(str(inp.get("command") or "")))
                    if name in ("Task", "Agent"):
                        kind = str(inp.get("subagent_type") or "?")
                        agents[kind] += 1
                        launched[b.get("id")] = ("agent", kind)
        if d.get("type") == "user" and (d.get("isMeta") or d.get("isCompactSummary")):
            # injected by the host (skill body, hand-back, compaction summary): never a typed prompt
            body = c if isinstance(c, str) else " ".join(
                b.get("text", "") for b in (c or []) if isinstance(b, dict) and b.get("type") == "text")
            if pending_cmd and SKILL_BODY.match(body):   # a typed slash command that loaded a skill
                cts, cname, cargs = pending_cmd
                typed = f"/{cname} {cargs}".strip().translate(APOS)
                prompts.append((cts, typed, False))
                asked = False
                skills.append((cts, cname))
                active_episode = {
                    "ts": cts, "name": cname, "prompt": typed,
                    "errors": [], "env": [], "correction": None, "reads": []}
                episodes.append(active_episode)
            pending_cmd = None
            continue
        if d.get("type") == "user":
            if isinstance(c, str):
                cm = CMD.search(c)
                if cm:                                   # typed slash command: a skill only if its body follows
                    pending_cmd = (ts, cm.group(1), (cm.group(2) or "").strip())
                    active_episode = None
                elif not INJECTED.match(c):
                    pending_cmd = None
                    normalized = c.translate(APOS)
                    corrective = is_correction(normalized, asked)
                    prompts.append((ts, normalized, corrective))
                    if active_episode is not None and active_episode["correction"] is None and corrective:
                        active_episode["correction"] = normalized
                    active_episode = None
                    asked = False
            elif isinstance(c, list):
                for b in c:
                    if not isinstance(b, dict):
                        continue
                    if b.get("type") == "tool_result":
                        undo = launched.pop(b.get("tool_use_id"), None)   # the call has its result: no longer waiting
                        if b.get("is_error"):
                            body = b.get("content")
                            if isinstance(body, list):
                                body = " ".join(x.get("text", "") for x in body if isinstance(x, dict))
                            tool, tinp = pend.get(b.get("tool_use_id"), ("?", {}))
                            refused = hook_refusal(str(body))
                            if refused:   # a hook's refusal: not a tool error, not an environment error, and the call never ran
                                if undo and undo[0] == "skill":
                                    _, before, made, entry = undo
                                    drop(skills, entry)
                                    drop(episodes, made)
                                    dead.add(id(made))
                                elif undo:
                                    agents[undo[1]] -= 1
                                    if agents[undo[1]] <= 0:
                                        del agents[undo[1]]
                                while active_episode is not None and id(active_episode) in dead:
                                    active_episode = prev.get(id(active_episode))   # never leave a withdrawn episode running
                                running = active_episode   # a skill call still waiting for its own result is not running yet
                                waiting = {id(u[2]) for u in launched.values() if u[0] == "skill"}
                                while running is not None and (id(running) in waiting or id(running) in dead):
                                    running = prev.get(id(running))
                                refusals.append((refused[0], refused[1], running["name"] if running else "aucune"))
                                continue
                            errors.append((tool, re.sub(r"\s+", " ", str(body))[:160]))
                            if active_episode is not None:
                                from_env = bool(ENV_TEXT.search(str(body))) or (
                                    tool in ("Bash", "PowerShell") and bool(ENV_CMD.search(str(tinp.get("command") or ""))))
                                active_episode["env" if from_env else "errors"].append(
                                    re.sub(r"\s+", " ", str(body))[:120])
                    elif b.get("type") == "text":
                        txt = b.get("text", "")
                        if INTERRUPT.search(txt):
                            interrupts += 1
                        elif not INJECTED.match(txt):
                            pending_cmd = None
                            normalized = txt.translate(APOS)
                            corrective = is_correction(normalized, asked)
                            prompts.append((ts, normalized, corrective))
                            if active_episode is not None and active_episode["correction"] is None and corrective:
                                active_episode["correction"] = normalized
                            active_episode = None
                            asked = False
    emit(f"\n## session {os.path.basename(p)[:8]} | {os.path.basename(os.path.dirname(p))}")
    emit(f"title: {title or 'N/A'} | span: {(first or '?')[:16]} -> {(last or '?')[:16]}"
          f" | prompts: {len(prompts)} | compactions: {compacts} | interrupts: {interrupts}")
    emit("tools:", ", ".join(f"{k}x{v}" for k, v in tools.most_common(10)) or "none")
    emit("skills:", " -> ".join(n for _, n in skills) or "none")
    if agents:
        emit("agents:", ", ".join(f"{k}x{v}" for k, v in agents.most_common()))
    if errors:
        seen = collections.Counter(t for t, _ in errors)
        emit("tool errors:", ", ".join(f"{k}x{v}" for k, v in seen.most_common()))
        for t, e in errors[:6]:
            emit(f"  ! {t}: {e}")
    if refusals:
        groups = {}
        for tool, reason, skill in refusals:
            group = groups.setdefault((tool, reason), {"n": 0, "skills": []})
            group["n"] += 1
            if skill not in group["skills"]:
                group["skills"].append(skill)
        emit("hook refusals:", len(refusals))
        for (tool, reason), group in list(groups.items())[:6]:
            emit(f"  # {tool} x{group['n']} | skill={','.join(group['skills'])} | {reason}")
        if len(groups) > 6:
            emit(f"  # + {len(groups) - 6} autres refus")
    corr = [(ts, re.sub(r'\s+', ' ', t)[:150]) for ts, t, corrective in prompts
            if corrective and not INTERRUPT.search(t)]
    if corr:
        emit("correction-shaped prompts:", len(corr))
        for ts, t in corr[:6]:
            emit(f"  < {(ts or '?')[11:16]} {t}")
    short = [t for _, t, _ in prompts if len(t.strip()) < 25 and not ATTACH.match(t)]
    if short:
        short_rows = [(ts, t) for ts, t, _ in prompts if len(t.strip()) < 25 and not ATTACH.match(t)]
        emit("terse prompts:", len(short_rows))
        for ts, t in short_rows[:6]:
            emit(f"  > {(ts or '?')[11:16]} {t.strip()[:60]}")
    if episodes:
        emit("skill episodes:")
        ranked = sorted(enumerate(episodes),
                        key=lambda row: (bool(row[1]["correction"]), len(row[1]["errors"]), -row[0]),
                        reverse=True)[:6]
        for _, episode in sorted(ranked, key=lambda row: row[0]):
            prompt = re.sub(r"\s+", " ", episode["prompt"])[:120] or "N/A"
            correction = re.sub(r"\s+", " ", episode["correction"] or "")[:120] or "none"
            reads = ",".join(dict.fromkeys(episode["reads"])) or "none"
            emit(f"  @ {(episode['ts'] or '?')[11:16]} {episode['name']} | prompt={prompt}"
                 f" | errors={len(episode['errors'])} | env={len(episode['env'])} | correction={correction} | reads={reads}")
    return {"prompts": len(prompts), "lines": out, "tools": tools, "skills": skills, "refusals": len(refusals)}


tool_all, skill_all, pair_all = collections.Counter(), collections.Counter(), collections.Counter()
kept = skipped = refused_all = 0
for p in files:
    session = read_session(p)
    if not session["prompts"]:
        skipped += 1
        continue
    print("\n".join(session["lines"]))
    kept += 1
    refused_all += session["refusals"]
    tool_all.update(session["tools"])
    skills = session["skills"]
    skill_all.update(n for _, n in skills)
    for a, b in zip(skills, skills[1:]):
        pair_all[f"{a[1]} -> {b[1]}"] += 1
    if kept >= nsess:
        break

print("\n## aggregate")
print("sessions:", kept)
if skipped:
    print("sessions without prompt skipped:", skipped)
print("tools:", ", ".join(f"{k}x{v}" for k, v in tool_all.most_common(15)) or "none")
print("skills:", ", ".join(f"{k}x{v}" for k, v in skill_all.most_common(20)) or "none")
print("skill chains:", ", ".join(f"{k} x{v}" for k, v in pair_all.most_common(10)) or "none")
print("hook refusals:", refused_all)
PY
```

Substitute the working directory, the day count, the session count, and the scope into the four arguments, in that order. The working directory is the one Claude Code names, `C:\…` on Windows: under Git Bash `$PWD` is `/c/…` and the script maps it back, and a slug with no transcript directory ends the probe with `N/A`, never an empty digest. Run `python3`, else `python` where only that one exists. A duration depth passes its day count and the session cap of 40; a count depth passes that count and the default 30-day window.

The digest is the only transcript material that enters context. It carries, per session: the title, the time span, the prompt count, the compaction and interrupt counts, the tool histogram, the ordered skill chain, the sub-agents, the tool errors grouped by tool with six one-line excerpts, timestamped correction/terse prompts, the hook refusals grouped by tool and whole reason (count, running skill or `aucune`, six groups at most then `# + <n> autres refus`), and up to six evidence-ranked skill episodes (correction first, then errors other than environment). A hook refusal is recognised by its shape alone, `PreToolUse:<Tool> hook error: [<command>]: <reason>` at the head of an error result, whatever the hook's name or path; it never enters `tool errors`, an episode's errors or environment errors, and a refused `Skill`, `Task` or `Agent` call enters neither the skill chain, the sub-agents nor an episode. `## aggregate` ends on the refusal total, zero included. An episode names the invoking prompt, the number of errors other than environment and the number of environment errors (delay, permission, validator), next correction-shaped prompt, and directly observed skill-file reads (a `Read` in any path style, or a `Bash`/`PowerShell` command that opens the file: never a write, an in-place edit, or a diff filtered by `head`); it does not carry an assistant answer or prove success. System reminders, command wrappers, attachment markers and every line the host injects (`isMeta`: skill bodies and sub-agent hand-backs; compaction summaries) are filtered out of the prompt counts, so an episode's `prompt` is the last message the user actually typed before the skill. A slash command the user typed counts as a skill invocation, and its own text is the episode's prompt, once its skill body follows; the `Skill` tool calls are counted as before. A correction is a prompt that contradicts or redoes the work; the answer to a numbered list (`1. ok 2. non`) and a `non` that answers a question or an invitation of the assistant are not corrections. Typographic apostrophes are normalized so the French correction patterns match.

### Step 3 — Resolve availability, provenance, and the bounded contract sample

Findings about *unused* capability need the inventory of what was available. Take it from the skills listed as available in the current session and use `~/.claude/plugins/installed_plugins.json` only to resolve plugin provenance, active version and install date. Never walk `~/.claude/plugins/cache/`: it holds several versions per plugin and answers a different question. The current inventory proves current availability only; claim historical availability for a session only when the installation metadata predates that session.

Classify every invoked skill by marketplace ownership:

- plugin id ending in `@my-marketplace` → `my-marketplace`, potentially editable in its canonical source repository;
- every other marketplace, built-in or unresolved skill → `external`, read-only for this report.

An installed cache path is always an inspection source, never an edit target. When the current workspace is the `my-marketplace` source repository and `plugins/<plugin>/skills/<skill>/SKILL.md` exists, prefer that canonical file. Otherwise read the active installed `SKILL.md` only as a contract snapshot.

For `skill-quality`, inspect the skill selected by `--skill`, or at most three candidates ranked by observed correction, observed errors other than environment, then invocation count; an environment error (delay, permission refusal, validator report) is never a contract defect by itself. Read each active `SKILL.md` and only the action files named by the episode's `reads` field or unambiguously selected by its invocation. If the selected action cannot be established, assess the router only and say so. Do not infer the quality of an unread action.

### Step 4 — Collect official token telemetry when applicable

Run this step only when no focus is set or `--focus tokens` is selected. Treat plugin availability, project consent, CLI availability, coverage, and readable figures as different states:

1. `aidd-telemetry:01-usage` must be present in the current available-skill inventory. If it is absent, exact telemetry is `N/A — aidd-telemetry unavailable`.
2. Require `timeout 10 aidd telemetry --help`. If `aidd` is not found or the command exits non-zero, exact telemetry is `N/A — aidd CLI unavailable`; never install or update it from `debrief`.
3. Consent belongs to each clone. With project scope, run `timeout 10 aidd telemetry status`: continue only when it says this clone is measured; otherwise exact telemetry is `N/A — measurement disabled`. Never run `aidd telemetry on`, and never edit git config or `.aidd/config.json`. With global scope, the report holds the clones that consented and no others.
4. Derive `<from>` and `<to>` from the earliest and latest calendar dates printed by the selected digest; the report reads them as UTC days. Run exactly once each, in order, adding `--repository .` to both with project scope:

   ```bash
   timeout 10 aidd telemetry report --from <yyyy-mm-dd> --to <yyyy-mm-dd> --axis model --json
   timeout 10 aidd telemetry report --from <yyyy-mm-dd> --to <yyyy-mm-dd> --axis agent --json
   ```

   Never invoke the usage skill as a sibling action, inspect `aidd_docs/runs/`, read the CLI's ledger, or sum transcript counters. The CLI is the only source of exact token figures.
5. Accept a report only when its `version` is `2`. Otherwise exact telemetry is `N/A — unsupported envelope version <n>`; do not guess a changed schema. A `refused` field or a non-zero exit gives no figure: carry the CLI's message into coverage. `coverage.records` of `0` means no call is recorded for the period, not zero consumption. Telemetry is `partial` when any counter has `unknown_records` above `0`, when `coverage.left_out`, `run.not_stored`, `run.unrecognised_shapes` or `run.skipped_ledger_lines` is above `0`, when `run.unreadable_sources` is not empty, when `run.consent_log_damaged` is true, or when the period starts before `run.oldest_transcript_at`. Keep the first report's `run` block: a later report may no longer show what it left out. An absent number is unknown, never zero.

The telemetry report covers its stated calendar period; the process digest covers the selected sessions. When those populations are not proven identical — notably with a count depth or resumed sessions — report both coverages and do not attribute a period total to the selected sessions alone.

Interpret the official `totals`, `rows`, and `coverage` fields through the bounded principles of the `aidd-context:12-cook` `token-optimization` recipe: measure before recommending; look for task-boundary context reuse, involuntary compaction, repeated instructions, noisy tool output, unnecessary skill/tool activation, unsuitable model routing, and avoidable delegation volume. This is an interpretation rubric, not another measurement source, and `debrief` does not execute the recipe's remediation steps.

### Step 5 — Analyze the six axes

Work only from the digest, the availability/provenance inventory, the bounded contracts selected in Step 3, and the optional official telemetry report from Step 4. Each finding names its evidence.

**Frictions.** What cost time. Read `tool errors`, `interrupts`, `compactions`, and `correction-shaped prompts`. Group by cause, not by occurrence. Distinguish a one-off from a pattern: a signal seen in a single session is an anecdote, the same signal across two or more sessions is a finding. An error excerpt is not automatically waste: an episode's `env` count (delay, permission refusal, validator report) is context, never a ranked cost; exclude an expected negative test, deliberate probe, sandbox refusal, or ambiguous failure from ranked cost unless the episode proves avoidable rework. A compaction supports excessive session load, but not one unique cause; name competing explanations unless the episode evidence discriminates them. A hook refusal is not a sandbox refusal: the exclusion above never applies to it and it is never classed as environment, even when its reason cites a delay or a permission. It is a `Hook refusals` rubric of its own, one row per tool and reason with the whole reason and the running skill; show it without concluding to a defect of that skill.

**Skills.** How the skill surface was actually used. Compare invocations against capabilities proven available at that session date. Report selection, repetition, and work apparently done by hand only when an episode names the intent and the available skill covers it. A long tool list with no skill is a candidate for inspection, not proof that a skill was missed. Do not call a repeated invocation redundant without evidence that the first invocation had already completed the same job.

**Skill quality.** Compare each bounded episode with the contract actually read. Assess routing/trigger precision, instruction clarity, executable completeness, error recovery/idempotence, and output usefulness. Separate three evidence levels: `telemetry only`, `contract inspected`, and `reproduced`. A correction after invocation is evidence of friction, not by itself evidence that the skill caused it.

- For a `my-marketplace` skill, a supported finding may recommend an exact editorial or functional change in the canonical source.
- For an `external` skill, never recommend changing its wording, action files, or implementation in this repository. Limit the action to better invocation, a `my-marketplace` adapter/workflow change, or an explicitly labelled upstream report candidate.
- If ownership is unresolved, treat the skill as external. Never turn an installed cache path into a proposed edit.

**Prompts.** Which formulations worked. Use episode order, not separate aggregate lists. A terse prompt followed by a correction is evidence of underspecification only when no intervening event provides another cause. The digest does not retain assistant outcomes, so absence of correction means `no correction observed`, never `successful execution`. Report the recurring shape, never a catalogue of individual prompts, and give one concrete rewrite for each supported weak shape.

**Plugin synergies.** Treat adjacent entries in `skill chains` as candidates only. Call them a recurring workflow when their bounded episodes show the same intent and no issue/task boundary separates them. Three corroborated repetitions with no matching alias make an alias candidate. Report untouched plugins only when their historical availability is proven, and do not frame a domain-irrelevant plugin as missed. Two alternating skills compete only when their contracts claim the same job.

**Tokens.** Lead with the measurement state: `exact via aidd-telemetry`, `partial via aidd-telemetry`, or `contextual proxies only`, with the reason for any limit. With exact or partial telemetry, report input, output, cache read, cache write, `total` and `records` as `totals` holds them, then at most three hotspots across the `model` and `agent` rows. Compute no sum, share, average or cost. The report has no skill, step or prompt axis: say so, never that no skill ran. Preserve the CLI's row kinds, keys and unknowns. Cache volume is a distribution, not waste by itself; a high-token model or agent is a hotspot to investigate, not proof of inefficiency. Correlate a hotspot with digest evidence only when dates, task boundaries, and episodes align. Without official telemetry, use only compactions, task changes inside one session, repeated reads/invocations, tool-output volume, and correction loops as `contextual proxies`; never estimate a token total or cost from them. Convert supported observations into the smallest applicable recipe action, such as a fresh context at a task boundary, deliberate compaction within the same task, quieter command output, less repeated instruction text, or different model/delegation routing.

### Step 6 — Fill and display

Fill [the debrief template](../assets/debrief.md) and display it exactly once. With `--focus`, keep only the requested axis section; the header, `Change this first`, `Recommendations` and `Coverage` always stay, each restricted to the retained axis. With `--focus skills`, omit skill quality; with `--focus skill-quality`, omit skill usage. With another focus, do not probe or render tokens. The `Hook refusals` rubric stays under `--focus frictions`; under any other focus it is omitted and `Coverage` carries the refusal count.

- Lead with the single change that would have saved the most time in the window, stated as an action the user can take now.
- Rank recommendations by observed cost — frequency times the time visibly lost — not by how easy they are to apply.
- Each recommendation carries its evidence inline: session id, date, and the signal it rests on.
- Report coverage honestly: number of sessions read, number of sessions without a prompt skipped, window, and what was unavailable (`N/A` probes). A thin window produces a short report, not an inflated one.
- Never quote more than a line of user prose, never a tool result body (a hook refusal's reason, shown whole, is the one exception), never file contents. The report describes process, not work product.
- Never grade the user and never grade the assistant. Findings are mechanical: a signal, its frequency, its cost, its fix.
- Never infer intent that no signal supports. When two readings of a signal are equally supported, say so in one clause and keep both.
- Every skill-quality row states ownership, evidence level, and allowed action. Editorial or functional changes are exclusive to `my-marketplace`; an external limitation is never silently rewritten as user error.
- Every token section names whether its figures are exact, partial, or proxies; never turn unavailable telemetry, unattributed work, or an absent amount into zero.
- With `--save`, append the rendered report to the file, creating the file and its parent directories if needed, then report the path in one line. The report's own `# Debrief — How We Worked` title becomes `## Debrief — <yyyy-mm-dd>` and every heading below it drops one level, so a file holding several debriefs keeps one heading tree. Never truncate an existing file.
