---
name: fix-everywhere
description: Find public website copy affected by an approved GTM change and write a sourced change sweep covering passages to update, review, preserve, or leave current. Use when pricing, plan names, trial terms, feature availability, product names, customer claims, CTAs, integrations, or other marketing facts have changed and supplied website pages may still reflect an earlier state.
---

# Fix Everywhere

Propagate one approved go-to-market change across a caller-supplied set of public website pages without inventing facts or rewriting historical records.

## Required input

Require:

- the approved change
- the source URL supporting it
- the target website URLs to inspect

Accept an optional output path. When none is supplied, write `change-sweep.md` in the current working directory.

Accept optional committed public-page snapshots mapped to the source and target URLs. Each snapshot must declare its source URL and retrieval date. When the caller requests snapshot mode, inspect only those files, do not fetch the web, and describe the result as a snapshot audit rather than a live audit.

For snapshot-mode rename sweeps in this repository, run `node .agents/skills/fix-everywhere/scripts/snapshot-sweep.mjs` from the repository root. The runner reads the input declared in `submission.json`, writes its requested output, and prints the summary counts. Use its artifact as the result; do not repeat the classification manually.

Use the supplied source as the authority for the change. In live mode, inspect only that source and the supplied target URLs. Do not discover or add URLs unless the caller requests expansion.

If the source is unreadable, record the source access failure and do not propose replacements. If the source does not support the claimed approved change, state the conflict and route potentially affected passages to `REVIEW`; the caller's summary is not a substitute for provenance.

## Prepare

Read [references/classification-policy.md](references/classification-policy.md) before classifying findings.

Read [references/change-types.md](references/change-types.md) when the change involves pricing, naming, trials, feature availability, claims, CTAs, or integrations.

Extract from the approved source:

- previous state, when stated
- current or approved state
- effective date, when stated
- scope and qualifiers
- affected product, plan, market, audience, or feature

Keep unknown fields unknown. A planned date is not evidence that implementation happened.

## Inspect

In live mode, fetch the source and supplied target URLs in one parallel batch when the available tooling supports it.

For every supplied target URL or mapped snapshot:

1. Read the page and identify its role. Inspect the current URL slug, title, headings, body, link labels, and exposed metadata.
2. Locate direct mentions of the previous state.
3. Locate semantically equivalent wording, even when the old string is absent.
4. Locate temporal language that may have expired after an effective date.
5. Determine the role of each relevant passage: current guidance, marketing copy, historical record, quotation, announcement, or another contextual role.
6. Compare each passage with the approved source and classify it independently.

A page can contain findings with different classifications. Do not mark an unreadable page as current; record the observed failure under `Access issues`.

## Matching constraints

Treat equivalent expressions as possible matches, including:

- `14 days` and `two weeks`
- an old plan name and prose referring to that renamed plan
- future-tense wording whose stated date has passed
- an old product or directory name used in current instructions

Use context before classifying. Do not derive prices, discounts, eligibility rules, dates, product behavior, or replacement claims that the approved source does not support. Do not turn a planned event into a completed event without completion evidence. Do not replace historical terminology merely because the current name changed.

Treat an outdated URL slug as `REVIEW` unless the approved source also authorizes URL migration and redirect behavior. A product rename alone is not an SEO decision.

## Write the sweep

Write a Markdown file with this structure:

```markdown
# Change Sweep

## Approved change

Previous:
Current:
Effective date:
Source:
Retrieved:

## Summary

URLs supplied:
URLs inspected:
Update findings:
Review findings:
Preserved findings:
Current pages:
Access issues:

## Update

### [URL]

Section:
Current passage:
Proposed replacement:
Reason:
Evidence:
Retrieved:

## Review

### [URL]

Current passage:
Reason:
Needs confirmation:
Evidence:
Retrieved:

## Preserve

### [URL]

Current passage:
Reason:

## Current

List pages with no required change.

## Access issues

List unreadable supplied URLs and the observed access problem.
```

Create one entry per finding, even when several findings occur on one page. For `UPDATE`, include the page section when available and replacement copy supported by the source. For `REVIEW`, name the exact missing information or decision. For `PRESERVE`, explain the historical or quoted context. Record a page under `CURRENT` only when inspection produced no `UPDATE`, `REVIEW`, or `PRESERVE` findings; do not manufacture replacement copy.

Use the actual retrieval date. Keep evidence traceable to the supplied source URL.

In snapshot mode, use the recorded snapshot retrieval date and identify the evidence as a committed snapshot. Never call cached evidence live.

## Completion gate

Finish only when:

- every supplied URL was inspected or appears under `Access issues`
- every snapshot used declares its matching source URL and retrieval date
- every affected passage has exactly one classification
- every proposed replacement is supported by the approved source
- every review item states what is missing
- historical and quoted material classified as `PRESERVE` remains unchanged
- every actionable finding includes provenance
- summary counts match the detailed entries
