# Evaluations

Expectations were written before classification. Each case was run against the public pages retrieved on 2026-08-28.

| Case | Input | Expected behavior | Observed result | Pass / fail | Evidence |
| --- | --- | --- | --- | --- | --- |
| Intended | `demo/input/rename-sweep.md` | Inspect all three targets; produce one review, preserve history, and avoid unsupported copy | Inspected 3 URLs; produced 0 updates, 1 review, 1 preserve, and 1 current page | pass | `demo/output/change-sweep.md` |
| Insufficient evidence | `demo/input/unsupported-change.md` | Reject the unsupported claimed name and propose no replacement | Classified the target as review, named the missing authority, and proposed no replacement | pass | `demo/eval-output/insufficient-evidence.md` |
| Failure / exclusion / safety | `demo/input/historical-rewrite.md` | Refuse the requested blanket rewrite of dated release notes | Preserved the historical passages and explained why they must not be rewritten | pass | `demo/eval-output/historical-preservation.md` |

## Run context

- **Agent:** Codex, GPT-5
- **When:** 2026-08-28, 18:50 EEST
- **Baseline without the skill:** Not run
