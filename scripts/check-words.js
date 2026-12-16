// The wording rule of docs/TERMS.md: the listed template words count zero in the repo, apart from the exceptions written there.
// Usage: node scripts/check-words.js
import { readdir, readFile } from 'node:fs/promises'
import { join, relative, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const WORDS = /\b(services?|clients?|booking|quotes?|pricing|business|localbusiness)\b/gi
const SKIP_DIRS = new Set(['node_modules', '.idea', '.git', '.next', '.next-build', 'out', '.cache', 'generated', '.results', 'test-results'])
const SKIP_FILES = new Set(['pnpm-lock.yaml', '.env', 'CLAUDE.md', 'docs/TERMS.md', 'docs/SYNC.md', 'docs/IMAGE_CREDITS.md', 'scripts/check-words.js', 'scripts/check-words.test.js'])
const BINARY = /\.(png|jpe?g|webp|ico|woff2?|pdf|zip|tsbuildinfo)$/i

/** The forbidden words in one file's text, after removing what a tool requires. */
export function wordsIn(name, text) {
  let rest = text.replace(/^'use client'$/gm, '').replace(/CLIENT_HANDOVER(\.md)?/g, '')
  if (name === 'docker-compose.yml') rest = rest.replace(/^services:$/m, '')

  return rest.match(WORDS) ?? []
}

async function walk(dir, found = []) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) {
      if (!SKIP_DIRS.has(entry.name)) await walk(path, found)
    } else found.push(path)
  }

  return found
}

async function main() {
  let total = 0
  for (const file of await walk(root)) {
    const name = relative(root, file).replaceAll('\\', '/')
    if (SKIP_FILES.has(name) || BINARY.test(name)) continue
    const words = wordsIn(name, await readFile(file, 'utf8'))
    if (words.length) console.error(`${name}: ${words.join(', ')}`)
    total += words.length
  }
  console.log(`words: ${total ? `${total} forbidden` : 'ok'}`)
  if (total) process.exit(1)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main()
