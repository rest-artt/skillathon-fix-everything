# Fix Everywhere

`fix-everywhere` audits public website copy after an approved go-to-market change. It compares supplied pages against one authoritative source and produces a Markdown change sweep with passage-level classifications:

- `UPDATE` when the source supports a faithful replacement
- `REVIEW` when evidence or decision authority is missing
- `PRESERVE` for historical records and quotations
- `CURRENT` when an inspected page needs no action

The skill is designed for pricing, plan names, trial terms, feature availability, product names, customer claims, calls to action, and integrations.

## Why it exists

A literal string replacement is not a content audit. The same old state can survive through paraphrases, expired future tense, instructions, metadata, or inconsistent qualifiers. At the same time, old terminology can be correct inside release notes, announcements, and quotations.

This skill separates those cases and requires source-backed replacements.

## Use

The judged entry skill is [`.agents/skills/fix-everywhere/SKILL.md`](.agents/skills/fix-everywhere/SKILL.md). Invoke it as `$fix-everywhere`, then provide:

- the approved change
- the authoritative source URL
- the target URLs to inspect
- an optional output path

Example request:

```text
Use $fix-everywhere.

Approved change: ChatGPT Team was renamed to ChatGPT Business.
Source: https://help.openai.com/en/articles/12111915-chatgpt-business-rename-faq
Targets:
- https://help.openai.com/en/articles/8792828-chatgpt-business-overview
- https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes

Write the result to change-sweep.md.
```

When domain-wide discovery is wanted, request it explicitly. Discovery coverage depends on the available public index or sitemap and must not be presented as an exhaustive crawl without a complete inventory.

## Output

The generated change sweep contains:

- the approved previous and current states
- retrieval date and provenance
- summary counts
- source-backed replacement copy for `UPDATE`
- the missing decision or evidence for `REVIEW`
- preservation reasons for historical material
- current pages and access failures

See [`DEMO.md`](DEMO.md) for the two-minute run sheet, [`demo/output/change-sweep.md`](demo/output/change-sweep.md) for the fallback output, and [`demo/evals.md`](demo/evals.md) for the three observed evaluation cases.

An additional observed temporal-language case is documented in [`demo/examples/o3-retirement.md`](demo/examples/o3-retirement.md): a dated OpenAI o3 retirement announcement whose deadline had passed, but whose completion still required current confirmation.

## Structure

```text
.agents/skills/fix-everywhere/
├── SKILL.md
├── references/
│   ├── change-types.md
│   └── classification-policy.md
└── scripts/
    └── snapshot-sweep.mjs

demo/
├── seed-prompt.md
├── input/
├── output/
└── evals.md
```

The skill has no external runtime dependencies. Its deterministic snapshot runner uses Node.js from the organizer environment; live mode remains agent-driven.

The judged run uses committed minimal snapshots with public source URLs and retrieval dates so it is deterministic on the organizer laptop. The reusable skill also supports direct live URL inspection when snapshot mode is not requested.

## Validation

The skill passes the validator bundled with Codex `skill-creator`:

```text
Skill is valid!
```

## License

MIT. See [`LICENSE`](LICENSE).
