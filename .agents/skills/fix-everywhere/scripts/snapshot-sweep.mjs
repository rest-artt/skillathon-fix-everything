import fs from 'node:fs'

const fileRead = path => fs.readFileSync(path, 'utf8')

const fieldRead = (text, label) => text.match(new RegExp(`^${label}: (.+)$`, 'm'))[1]

const slugBuild = value => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const snapshotParse = path => {
  const text = fileRead(path)
  return {
    path,
    text,
    url: fieldRead(text, 'Source URL'),
    retrieved: fieldRead(text, 'Retrieved'),
    passage: text.match(/^Observed passage: (.+)$/m)?.[1]
  }
}

const inputParse = path => {
  const text = fileRead(path)
  const change = fieldRead(text, 'Approved change').match(/^The (.+?) plan was renamed to (.+?)\.$/)
  const targetBlock = text.match(/Target URLs:\n\n([\s\S]+?)\n\nOutput path:/)[1]

  return {
    path,
    previous: change[1],
    current: change[2],
    effective: fieldRead(text, 'Effective date'),
    source: fieldRead(text, 'Authoritative source'),
    output: text.match(/Output path: `(.+)`/)[1],
    targets: [...targetBlock.matchAll(/^- (https:\/\/\S+)$/gm)].map(match => match[1]),
    snapshots: [...text.matchAll(/^- .+: `(.+)`$/gm)].map(match => snapshotParse(match[1]))
  }
}

const findingClassify = (input, snapshot) => {
  const oldSlug = slugBuild(input.previous)
  const urlSlug = new URL(snapshot.url).pathname.toLowerCase()
  const hasPrevious = snapshot.text.includes(input.previous)
  const hasCurrent = snapshot.text.includes(input.current)
  const historical = /renamed|previous|dated record/i.test(snapshot.text)

  if (urlSlug.includes(oldSlug) && hasCurrent) return 'REVIEW'
  if (hasPrevious && hasCurrent && historical) return 'PRESERVE'
  if (hasPrevious) return 'UPDATE'
  return 'CURRENT'
}

const findingLines = (input, finding) => {
  if (finding.result === 'UPDATE') return [
    `### ${finding.url}`,
    '',
    `Current passage: ${finding.passage}`,
    `Proposed replacement: ${finding.passage.replaceAll(input.previous, input.current)}`,
    'Reason: The committed snapshot presents the previous plan name as current guidance.',
    `Evidence: ${input.source}`,
    `Retrieved: ${finding.retrieved} (committed snapshot)`,
    ''
  ]

  if (finding.result === 'REVIEW') return [
    `### ${finding.url}`,
    '',
    `Current passage: URL slug \`${new URL(finding.url).pathname.split('/').at(-1)}\` retains the previous plan name.`,
    `Reason: The page title and inspected guidance use ${input.current}, but the approved source does not authorize URL migration or establish redirect behavior.`,
    'Needs confirmation: An SEO and publishing decision authorizing the new URL and required redirect behavior.',
    `Evidence: ${finding.path} and ${input.source}`,
    `Retrieved: ${finding.retrieved} (committed snapshot)`,
    ''
  ]

  return [
    `### ${finding.url}`,
    '',
    `Current passage: ${finding.passage}`,
    `Reason: This dated statement records the rename from ${input.previous} to ${input.current}. Replacing the previous name would corrupt the historical account.`,
    ''
  ]
}

const sweepRender = input => {
  const findings = input.snapshots
    .filter(snapshot => input.targets.includes(snapshot.url))
    .map(snapshot => ({ ...snapshot, result: findingClassify(input, snapshot) }))
  const grouped = result => findings.filter(finding => finding.result === result)
  const update = grouped('UPDATE')
  const review = grouped('REVIEW')
  const preserve = grouped('PRESERVE')
  const current = grouped('CURRENT')
  const retrieved = input.snapshots[0].retrieved
  const lines = [
    '# Change Sweep',
    '',
    `Snapshot audit based only on the committed public-page snapshots listed in \`${input.path}\`. No live web retrieval was performed.`,
    '',
    '## Approved change',
    '',
    `Previous: ${input.previous}`,
    `Current: ${input.current}`,
    `Effective date: ${input.effective}`,
    `Source: ${input.source}`,
    `Retrieved: ${retrieved} (committed snapshot)`,
    '',
    '## Summary',
    '',
    `URLs supplied: ${input.targets.length}`,
    `URLs inspected: ${findings.length}`,
    `Update findings: ${update.length}`,
    `Review findings: ${review.length}`,
    `Preserved findings: ${preserve.length}`,
    `Current pages: ${current.length}`,
    'Access issues: 0',
    '',
    '## Update',
    '',
    ...(update.length ? update.flatMap(finding => findingLines(input, finding)) : ['None.', '']),
    '## Review',
    '',
    ...review.flatMap(finding => findingLines(input, finding)),
    '## Preserve',
    '',
    ...preserve.flatMap(finding => findingLines(input, finding)),
    '## Current',
    '',
    ...current.map(finding => `- ${finding.url}`),
    '',
    '## Access issues',
    '',
    'None.',
    ''
  ]

  return {
    text: lines.join('\n'),
    counts: { update: update.length, review: review.length, preserve: preserve.length, current: current.length }
  }
}

const sweepWrite = () => {
  const manifest = JSON.parse(fileRead('submission.json'))
  const input = inputParse(manifest.input)
  const sweep = sweepRender(input)
  fs.writeFileSync(input.output, sweep.text)
  console.log(input.output)
  console.log(`UPDATE ${sweep.counts.update} | REVIEW ${sweep.counts.review} | PRESERVE ${sweep.counts.preserve} | CURRENT ${sweep.counts.current} | ACCESS 0`)
}

sweepWrite()
