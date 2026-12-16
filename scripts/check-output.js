// Checks the built site in ./out: no form or input anywhere, and no other host than the site's own, the outbound links in
// src/data, and names that are never requested. Usage: node scripts/check-output.js [outDir]   (after a build)
import { readdir, readFile } from 'node:fs/promises'
import { extname, join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const TEXT = new Set(['.html', '.js', '.css', '.xml', '.txt', '.json', '.svg', '.webmanifest'])
const URLS = /https?:\/\/([A-Za-z0-9.-]+)/g

// Hosts that only occur as XML or JSON-LD namespaces, licence text (github.com: fonts and a bundled polyfill), framework error messages or URL-parsing dummies.
const NOT_REQUESTED = ['www.w3.org', 'schema.org', 'www.sitemaps.org', 'scripts.sil.org', 'nextjs.org', 'react.dev', 'n', 'a', 'x', 'github.com']
// Built from a phone number or an address by src/lib/contact.ts.
const CONTACT_LINKS = ['wa.me', 'www.google.com']

async function files(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true })

  return entries.filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name))
}

export const hostsIn = (text) => [...text.matchAll(URLS)].map((m) => m[1].replace(/\.$/, ''))

/** Problems in one built file. `linked` may appear as links; only `own` hosts may be loaded by the page. */
export function problemsIn(name, text, { own, linked }) {
  const problems = []
  if (name.endsWith('.html')) {
    if (/<(form|input)[\s/>]/i.test(text)) problems.push(`${name}: has a <form> or <input>`)
    // Anything the browser fetches by itself: src, srcset, and <link href> other than canonical and alternate.
    const loaded = [...text.matchAll(/<(?:script|img|iframe|source|video|audio)\b[^>]*?\b(?:src|srcset|poster)="([^"]*)"/gi), ...text.matchAll(/<link\b(?![^>]*rel="(?:canonical|alternate)")[^>]*?\bhref="([^"]*)"/gi)]
    for (const [, value] of loaded) {
      for (const host of hostsIn(value)) if (!own.has(host)) problems.push(`${name}: loads from ${host}`)
    }
  }
  for (const host of new Set(hostsIn(text))) if (!own.has(host) && !linked.has(host)) problems.push(`${name}: unknown host ${host}`)

  return problems
}

async function main() {
  const out = resolve(process.argv[2] ?? join(root, 'out'))
  const site = hostsIn(process.env.SITE_URL ?? 'http://localhost:3000')
  const own = new Set([...site, '127.0.0.1', 'localhost'])
  const linked = new Set([...NOT_REQUESTED, ...CONTACT_LINKS])
  for (const file of await files(join(root, 'src/data'))) for (const host of hostsIn(await readFile(file, 'utf8'))) linked.add(host)

  const problems = []
  let count = 0
  for (const file of await files(out)) {
    if (!TEXT.has(extname(file))) continue
    count++
    problems.push(...problemsIn(relative(out, file), await readFile(file, 'utf8'), { own, linked }))
  }
  if (count === 0) problems.push(`no files in ${out}: build first`)
  for (const line of problems.slice(0, 30)) console.error(line)
  console.log(`output: ${problems.length ? `${problems.length} problem(s)` : 'ok'} (${count} files)`)
  if (problems.length) process.exit(1)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
