import assert from 'node:assert/strict'
import { test } from 'node:test'
import { wordsIn } from './check-words.js'

test('template words are found; what a tool requires is not counted', () => {
  assert.deepEqual(wordsIn('a.md', 'Our Services for each client'), ['Services', 'client'])
  assert.deepEqual(wordsIn('a.tsx', "'use client'\nsee docs/CLIENT_HANDOVER.md"), [])
  assert.deepEqual(wordsIn('docker-compose.yml', 'services:\n  node:'), [])
})
