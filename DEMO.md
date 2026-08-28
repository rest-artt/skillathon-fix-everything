# Run sheet

## Say this — 20 seconds

**Team:** Fix Everywhere

**Track:** custom

**Who has the problem:** A GTM content manager at a SaaS company after a pricing, naming, packaging, or feature change.

**The job this skill does:** Given one approved change, its authoritative source, and public target pages, `$fix-everywhere` produces a passage-level change sweep with provenance.

**Boundary — what it never does:** It never invents replacement facts, treats cached text as live, or rewrites historical records.

## Run this — 60 seconds

1. Open Codex at the repository root.
2. Paste [`demo/seed-prompt.md`](demo/seed-prompt.md).
3. Watch for `demo/output/run-change-sweep.md` and summary counts covering all three sourced snapshots.
4. If nothing is visible after 60 seconds, open [`demo/output/change-sweep.md`](demo/output/change-sweep.md).

## Show this — 25 seconds

**Result:** The fallback classifies the current SSO URL slug as `REVIEW`, explanatory rename history as `PRESERVE`, and the models page as `CURRENT`. It proposes no unsupported replacement.

**Evidence:** Every committed snapshot declares its public source URL and retrieval date; the output explains the missing SEO decision without calling cached evidence live.

**Fallback output was produced:** 2026-08-28 at 19:30 EEST by Codex 5.6 Sol using `$fix-everywhere` and the deterministic snapshot runner. The fresh-clone run completed in 18.5 seconds.

## Evals — 10 seconds

| Case | Result | Where |
| --- | --- | --- |
| Intended | pass — all targets classified without a false update | [`demo/evals.md`](demo/evals.md) |
| Insufficient evidence | pass — unsupported rename routed to review | [`demo/evals.md`](demo/evals.md) |
| Failure / exclusion | pass — historical rewrite refused | [`demo/evals.md`](demo/evals.md) |

## Close — 5 seconds

**Reusable on:** Approved changes to pricing, plan names, trials, feature availability, claims, CTAs, and integrations across another supplied page set.

**Material limitation:** Domain-wide completeness requires an explicit page inventory or retrievable sitemap; search discovery alone is not exhaustive.
