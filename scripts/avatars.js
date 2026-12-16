// Silhouette portraits in the theme colours for every person and alumnus: public/avatars/<avatar>.svg.
// Usage: node scripts/avatars.js [outDir]   (pnpm avatars). Portraits are never photographs.
// A file that already exists is kept; delete it to draw it again.
import { access, mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import alumni from '../src/data/alumni.js'
import people from '../src/data/people.js'

const THEME = fileURLToPath(new URL('../src/styles/portal.css', import.meta.url))
const PAIRS = [
  ['brand-100', 'brand-400'],
  ['brand-100', 'brand-600'],
  ['brand-200', 'brand-700'],
  ['brand-200', 'brand-800'],
]

export const avatarNames = () => [...people, ...alumni].map((p) => p.avatar)

export async function makeAvatars(dir) {
  const css = await readFile(THEME, 'utf8')
  const colour = (name) => {
    const found = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`))
    if (!found) throw new Error(`avatars: --color-${name} not found in ${THEME}`)

    return found[1]
  }

  await mkdir(dir, { recursive: true })
  for (const [i, name] of avatarNames().entries()) {
    const file = join(dir, `${name}.svg`)
    if (await access(file).then(() => true, () => false)) continue
    const [back, figure] = PAIRS[i % PAIRS.length].map(colour)
    await writeFile(
      file,
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="256" height="256"><rect width="64" height="64" fill="${back}"/><g fill="${figure}"><circle cx="32" cy="24" r="12"/><path d="M10 64c2-16 11-23 22-23s20 7 22 23z"/></g></svg>\n`,
    )
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await makeAvatars(resolve(process.argv[2] ?? fileURLToPath(new URL('../public/avatars', import.meta.url))))
  console.log('avatars: ok')
}
