// Warns about a New flag on a notice older than 30 days. A static site cannot work this out itself, so the editor is reminded.
// Usage: node scripts/check-notices.js [YYYY-MM-DD]   (pnpm check-notices). It never fails the build.
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import notices from '../src/data/notices.js'

const DAY = 24 * 60 * 60 * 1000

/** The notices still flagged New more than `days` days after their date. */
export function staleNew(rows, today, days = 30) {
  return rows.filter((n) => n.new && (Date.parse(today) - Date.parse(n.date)) / DAY > days)
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const stale = staleNew(notices, process.argv[2] ?? new Date().toISOString().slice(0, 10))
  for (const n of stale) console.warn(`warning: notice "${n.slug}" (${n.date}) is older than 30 days and still marked new`)
  console.log(`notices: ${stale.length} stale New flag(s)`)
}
