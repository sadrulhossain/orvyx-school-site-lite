import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const script = fileURLToPath(new URL('./brand.js', import.meta.url))
const data = fileURLToPath(new URL('../src/data', import.meta.url))
const FILES = ['content/brand/logo.png', 'public/brand/logo-header.png', 'public/brand/favicon.png', 'public/brand/apple-touch-icon.png', 'public/brand/share.png']

test('brand draws the logo once, derives the same files each run and keeps a replaced logo', async () => {
  const root = mkdtempSync(join(tmpdir(), 'brand-'))
  try {
    cpSync(data, join(root, 'src/data'), { recursive: true })
    writeFileSync(join(root, 'package.json'), '{"type":"module"}')
    const run = () => assert.equal(spawnSync(process.execPath, [script, root]).status, 0)
    const read = () => FILES.map((file) => readFileSync(join(root, file)))

    run()
    const first = read()
    run()
    assert.deepEqual(read(), first)
    const { width, height, hasAlpha } = await sharp(first[0]).metadata()
    assert.deepEqual([width, height, hasAlpha], [512, 512, true])

    const own = await sharp({ create: { width: 400, height: 100, channels: 4, background: '#c00' } }).png().toBuffer()
    writeFileSync(join(root, FILES[0]), own)
    run()
    assert.deepEqual(read()[0], own)
    assert.notDeepEqual(read()[1], first[1])
  } finally {
    rmSync(root, { recursive: true, force: true })
  }
})
