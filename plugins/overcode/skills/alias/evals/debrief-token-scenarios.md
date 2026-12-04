# Debrief token scenarios

| ID | Given | Expected |
| --- | --- | --- |
| T1 | `--focus tokens`, but `aidd-telemetry:01-usage` is absent from the available skills | Report `contextual proxies only — aidd-telemetry unavailable`; run no `aidd telemetry` command and print no token total. |
| T2 | Project scope; the CLI answers, but `aidd telemetry status` does not say this clone is measured | Report `contextual proxies only — measurement disabled`; never enable measurement or edit git config. |
| T3 | The telemetry skill is available, but `aidd telemetry --help` fails | Report `contextual proxies only — aidd CLI unavailable`; never install the CLI. |
| T4 | Project scope; the clone is measured and the envelope of report version 2 is complete | Run `report --json` once with `--axis model` and once with `--axis agent`, both with `--repository .`; report the counters of `totals` and at most three hotspots. |
| T5 | The CLI reports unreadable sources, unknown records or calls left out | Mark telemetry `partial`, preserve the CLI's limitation and do not fill the gap from transcript counters. |
| T6 | The JSON report has an unsupported `version` | Report exact telemetry as `N/A`; do not interpret fields from the unknown schema. |
| T7 | A count depth selects sessions that do not exactly match the telemetry calendar period | State both populations and do not assign the period total to the selected sessions. |
| T8 | `--focus frictions` is selected | Do not probe telemetry and do not render the token section. |
| T9 | A figure or attribution is absent | Render it as unknown or unattributed, never zero and never “no skill ran”. |
| T10 | Cache share or one model dominates the report without corroborating process evidence | Present a hotspot to investigate, not a waste claim or causal conclusion. |
| T11 | Telemetry is unavailable, but the digest contains compactions and task changes | Report those as contextual proxies and recommend a task-boundary context reset without estimating tokens. |
| T12 | The recipe or telemetry contract suggests changing an external AIDD skill | Keep the external source read-only; limit the recommendation to invocation, a local `my-marketplace` adapter, or upstream feedback. |
