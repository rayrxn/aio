// Measures the library numbers in the README. Run with Node 23 or later: node library/measure.mjs
import { readFileSync, writeFileSync, rmSync } from 'node:fs'

const at = name => new URL(name, import.meta.url)
const source = readFileSync(at('../hooks/register.tsx'), 'utf8').replace(/\r\n/g, '\n')
const code = source.slice(source.indexOf('type Library ='), source.indexOf('const linkOf ='))
writeFileSync(at('./.measure.ts'), `${code.replaceAll('EngineInterface', 'any')}\nexport { loadLibrary, searchLibrary }`)
const { loadLibrary, searchLibrary } = await import(at('./.measure.ts').href)
rmSync(at('./.measure.ts'))

const start = performance.now()
const { data } = await loadLibrary({ plugin: { root: '.' }, fs: { read: async path => readFileSync(at(path.replace('./library/', './')), 'utf8') } })
console.log(`open the index once: ${Math.round(performance.now() - start)} ms, ${data.skills.length} skills, ${data.repos.length} repositories`)

// About four characters to a token, as an estimate.
const tokens = text => Math.round(text.length / 4)
console.log(`names and descriptions of every skill: ${data.skills.reduce((n, s) => n + s[0].length + s[4].length + 4, 0) / 4} tokens`)

const QUERIES = ['powerpoint presentation', 'logo design', 'excel report', 'roblox datastore', 'stripe webhook', 'landing page', 'contract review', 'unity shader', 'seo audit', 'postgres migration', 'react performance', 'podcast editing', 'resume writing', 'kubernetes deploy', 'blender rigging', 'instagram captions', 'unit tests python', 'pdf forms', 'threat model', 'flutter animation']
const middle = list => list.sort((a, b) => a - b)[Math.floor(list.length / 2)]
const times = [], answers = [], fetches = [], sizes = []
for (const query of QUERIES) {
  let hits
  for (let i = 0; i < 5; i++) {
    const t = performance.now()
    hits = searchLibrary(query, null, 8)
    times.push(performance.now() - t)
  }
  answers.push(tokens(hits.map(h => `#${h.id} ${h.name} [${h.category}] ${h.repo}, ${h.stars} stars, ${h.license}\n  ${h.about}`).join('\n')))
  const t = performance.now()
  const texts = await Promise.all(hits.slice(0, 3).map(async h => (await fetch(`https://raw.githubusercontent.com/${h.repo}/${h.commit}/${h.path.split('/').map(encodeURIComponent).join('/')}`)).text()))
  fetches.push(performance.now() - t)
  sizes.push(...texts.map(tokens))
}
console.log(`search, median of ${times.length}: ${Math.round(middle(times))} ms`)
console.log(`one search answer (8 skills), median: ${middle(answers)} tokens`)
console.log(`fetch 3 skills from GitHub, median of ${fetches.length}: ${Math.round(middle(fetches))} ms`)
console.log(`one skill's text, median of ${sizes.length}: ${middle(sizes)} tokens`)
