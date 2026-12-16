import assert from 'node:assert/strict'
import { test } from 'node:test'
import { staleNew } from './check-notices.js'

test('only New notices older than 30 days are reported', () => {
  const rows = [
    { slug: 'old-new', date: '2026-01-01', new: true },
    { slug: 'edge', date: '2026-01-02', new: true },
    { slug: 'old', date: '2025-01-01', new: false },
  ]
  assert.deepEqual(staleNew(rows, '2026-02-01').map((n) => n.slug), ['old-new'])
})
