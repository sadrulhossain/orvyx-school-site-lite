import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { readdirSync } from 'node:fs'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const run = (...args) => spawnSync(process.execPath, [fileURLToPath(new URL('./validate-data.js', import.meta.url)), ...args], { encoding: 'utf8' })

test('the shipped sample data is valid', () => {
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.match(result.stdout, /data: ok/)
})

test('a bad fixture fails and names the bad paths', () => {
  const result = run(fileURLToPath(new URL('./fixtures/bad-data', import.meta.url)))
  assert.equal(result.status, 1)
  assert.match(result.stderr, /settings\.default_language/)
  assert.match(result.stderr, /settings\.site_name/)
  assert.match(result.stderr, /settings\.email/)
  assert.match(result.stderr, /settings\.logo: image "missing-logo\.png" not found/)
  assert.match(result.stderr, /sections: duplicate section key/)
  assert.match(result.stderr, /notices: missing file notices\.js/)
})

test('a PDF reference to an unknown download is reported', async () => {
  const { referenceProblems } = await import('../src/data/schema.js')
  const downloads = [{ id: 'calendar' }]
  assert.deepEqual(referenceProblems({ downloads, notices: [{ pdf: 'calendar' }, { pdf: null }] }), [])
  assert.deepEqual(referenceProblems({ downloads, notices: [{ pdf: 'routine' }] }), ['notices.0.pdf: no download "routine" in downloads.js'])
})

// Every `x` with an `x_2nd` partner must be filled in both languages, and `x` must be in the default language (Bangla).
test('the sample data has Bangla and English text', async () => {
  const dir = new URL('../src/data/', import.meta.url)
  const missing = []
  function walk(value, where) {
    if (!value || typeof value !== 'object') return
    for (const [key, item] of Object.entries(value)) {
      if (key.endsWith('_2nd')) {
        const base = value[key.slice(0, -4)]
        if (base === null && item === null) continue
        if (!/[ঀ-৿]/.test(base ?? '') || !item || /[ঀ-৿]/.test(item)) missing.push(`${where}.${key.slice(0, -4)}`)
      } else walk(item, `${where}.${key}`)
    }
  }
  for (const file of readdirSync(dir).filter((f) => f.endsWith('.js') && !['index.js', 'schema.js'].includes(f))) walk((await import(new URL(file, dir))).default, file)
  assert.deepEqual(missing, [])
})
