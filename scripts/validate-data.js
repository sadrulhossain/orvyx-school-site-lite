// Validates src/data/*.js against src/data/schema.js. Usage: node scripts/validate-data.js [dir]
// Runs before `pnpm build`; exits 1 and lists every bad path when the data is invalid.
import { existsSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { referenceProblems, schemas } from '../src/data/schema.js'

const dir = resolve(process.argv[2] ?? fileURLToPath(new URL('../src/data', import.meta.url)))
const images = fileURLToPath(new URL('../content/images', import.meta.url))
const problems = []
const loaded = {}

// Every image reference (a file name) must exist in content/images.
function checkImages(value, where) {
  if (Array.isArray(value)) return value.forEach((item, i) => checkImages(item, `${where}.${i}`))
  if (!value || typeof value !== 'object') return
  for (const [key, item] of Object.entries(value)) {
    if (['image', 'poster'].includes(key) && typeof item === 'string') {
      if (!existsSync(join(images, item))) problems.push(`${where}.${key}: image "${item}" not found in content/images`)
    } else checkImages(item, `${where}.${key}`)
  }
}

for (const [name, schema] of Object.entries(schemas)) {
  const file = join(dir, `${name}.js`)
  if (!existsSync(file)) {
    problems.push(`${name}: missing file ${name}.js`)
    continue
  }

  const value = (await import(pathToFileURL(file).href)).default
  loaded[name] = value
  checkImages(value, name)
  const result = schema.safeParse(value)
  if (!result.success) {
    for (const issue of result.error.issues) problems.push(`${[name, ...issue.path].join('.')}: ${issue.message}`)
  }
}

// Every listed download must be in public/downloads.
const publicDir = fileURLToPath(new URL('../public', import.meta.url))
for (const [i, row] of (Array.isArray(loaded.downloads) ? loaded.downloads : []).entries()) {
  if (typeof row?.file === 'string' && !existsSync(join(publicDir, row.file))) problems.push(`downloads.${i}.file: "${row.file}" not found in public/ (pnpm downloads)`)
}

// Every portrait must be in public/avatars.
for (const name of ['people', 'alumni']) {
  for (const [i, row] of (Array.isArray(loaded[name]) ? loaded[name] : []).entries()) {
    if (typeof row?.avatar === 'string' && !existsSync(join(publicDir, 'avatars', `${row.avatar}.svg`))) problems.push(`${name}.${i}.avatar: no public/avatars/${row.avatar}.svg (pnpm avatars)`)
  }
}

// Every picture in use needs its alt text.
const described = new Set((Array.isArray(loaded.images) ? loaded.images : []).map((i) => i?.file))
;(function needAlt(value) {
  if (Array.isArray(value)) return value.forEach(needAlt)
  if (!value || typeof value !== 'object') return
  for (const [key, item] of Object.entries(value)) {
    if (['image', 'poster'].includes(key) && typeof item === 'string') {
      if (!described.has(item)) problems.push(`images: no alt text for "${item}" in images.js`)
    } else needAlt(item)
  }
})(loaded)

// PDF references must name a download (checked once every file has parsed).
if (problems.length === 0) problems.push(...referenceProblems(loaded))

if (problems.length) {
  console.error(`data: ${problems.length} problem(s) in ${dir}`)
  for (const line of problems.slice(0, 30)) console.error(`  ${line}`)
  process.exit(1)
}

console.log('data: ok')
