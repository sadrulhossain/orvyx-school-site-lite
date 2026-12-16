import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import downloads from '../src/data/downloads.js'
import { FILES, makeDownloads } from './make-downloads.js'

test('every listed download is generated, the same on each run, and an existing file is kept', async () => {
  const dirs = [mkdtempSync(join(tmpdir(), 'dl-')), mkdtempSync(join(tmpdir(), 'dl-'))]
  try {
    for (const dir of dirs) await makeDownloads(dir)
    assert.deepEqual(downloads.map((d) => d.file.replace('/downloads/', '')).sort(), Object.keys(FILES).sort())
    for (const name of Object.keys(FILES)) {
      const bytes = readFileSync(join(dirs[0], name))
      assert.equal(bytes.subarray(0, 5).toString(), '%PDF-')
      assert.deepEqual(readFileSync(join(dirs[1], name)), bytes, name)
    }
    writeFileSync(join(dirs[0], 'calendar.pdf'), 'own file')
    await makeDownloads(dirs[0])
    assert.equal(readFileSync(join(dirs[0], 'calendar.pdf'), 'utf8'), 'own file')
  } finally {
    for (const dir of dirs) rmSync(dir, { recursive: true, force: true })
  }
})
