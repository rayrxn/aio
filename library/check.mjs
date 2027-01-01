// Checks that the library index is complete and matches SOURCES.md. Run: node library/check.mjs
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const read = name => readFileSync(new URL(name, import.meta.url), 'utf8')
const { shards, repos, skills } = JSON.parse(read('./index.json'))
for (let i = 1; i <= shards; i++) skills.push(...JSON.parse(read(`./more-${i}.json`)))
const sources = read('./SOURCES.md')
const seen = new Set()

for (const [name, , license, commit] of repos) {
  assert.match(name, /^[\w.-]+\/[\w.-]+$/, `repository name: ${name}`)
  assert.match(commit, /^([0-9a-f]{40}|[0-9a-f]{64})$/, `${name} is not pinned to a commit`)
  assert.ok(license, `${name} has no license entry`)
  assert.ok(sources.includes(`](https://github.com/${name})`), `${name} is missing from SOURCES.md`)
}
for (const [name, category, repo, path, about] of skills) {
  assert.ok(name && category && about, `incomplete skill: ${name || path}`)
  assert.ok(repos[repo], `${name} has no repository`)
  assert.match(path, /SKILL\.md$/i, `${name} does not point to a SKILL.md`)
  const key = `${repo}:${path}`
  assert.ok(!seen.has(key), `listed twice: ${repos[repo][0]}/${path}`)
  seen.add(key)
}
console.log(`${skills.length} skills from ${repos.length} repositories: ok`)
