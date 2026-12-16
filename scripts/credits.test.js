import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import images from '../src/data/images.js'
import { avatarNames } from './avatars.js'

const path = (rel) => fileURLToPath(new URL(rel, import.meta.url))

test('every picture has alt text in both languages and a credit row', () => {
  const credits = readFileSync(path('../docs/IMAGE_CREDITS.md'), 'utf8')
  const files = readdirSync(path('../content/images')).sort()

  assert.deepEqual(images.map((i) => i.file).sort(), files)
  for (const i of images) assert.ok(i.alt.trim() && i.alt_2nd.trim(), i.file)
  for (const file of files) assert.ok(credits.includes(`| content/images/${file} |`), `credit row for ${file}`)
  for (const name of avatarNames()) assert.ok(credits.includes(`| public/avatars/${name}.svg |`), `credit row for avatar ${name}`)
})
