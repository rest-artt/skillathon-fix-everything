# Classification Policy

Classify the passage, not the page. Assign exactly one result to each relevant passage.

## Decision order

Apply the first supported outcome in this order:

1. `PRESERVE` when changing the passage would corrupt a historical record or quotation.
2. `UPDATE` when the passage states a superseded fact and the approved source supports a faithful replacement.
3. `REVIEW` when the passage may be affected but evidence or decision authority is insufficient.
4. `CURRENT` when the passage reflects the approved state, or when an inspected page contains no affected information.

This order prevents accurate historical copy from being rewritten merely because it contains old terminology.

## UPDATE

Use `UPDATE` only when all are true:

- the passage communicates a superseded state
- the approved source supports the replacement
- the replacement preserves the passage's intended role and meaning

If the old text is clearly wrong but the replacement requires unsupported details, use `REVIEW`.

## REVIEW

Use `REVIEW` when any are true:

- the passage appears affected, but the source does not support a replacement
- the source announces a planned change whose completion is unconfirmed
- target pages conflict about the current state
- a replacement requires a product, pricing, legal, brand, or policy decision
- qualifiers or scope differ in a way the source cannot resolve

State precisely what evidence or decision would resolve the finding.

## CURRENT

Use `CURRENT` when:

- a relevant passage reflects the approved state, or
- the inspected page contains no information affected by the change

`CURRENT` requires successful inspection. An access failure is not evidence of current copy. In the final page-level list, include only pages with no `UPDATE`, `REVIEW`, or `PRESERVE` findings; current passages on a mixed page need no separate output entry.

## PRESERVE

Use `PRESERVE` when the passage:

- records the state at a historical point in time
- belongs to a dated announcement, changelog, or release note
- is a quotation or attributed customer statement
- would become historically false if rewritten

Do not use `PRESERVE` for undated, actively presented guidance merely because it was written in the past.

## Ambiguity rules

- Prefer `REVIEW` over an unsupported `UPDATE`.
- Preserve qualifiers; a source scoped to one plan, market, audience, or date does not authorize a global change.
- Classify mixed passages at the smallest unit that can be changed coherently.
- Record conflicting evidence; do not silently choose the target page over the approved source.
