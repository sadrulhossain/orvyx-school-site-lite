// Sample PDFs for public/downloads. Usage: node scripts/make-downloads.js [outDir]   (pnpm downloads)
// English only (the built-in PDF fonts have no Bangla). Every file is marked SAMPLE, and the output is the same on every run.
// A file that already exists is kept, so a school's own PDF is never overwritten.
import { access, mkdir, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib'
import academics from '../src/data/academics.js'
import settings from '../src/data/settings.js'

/** The English text of a translatable field, whichever language is the default. */
const english = (row, key) => (settings.default_language === 'en' ? row[key] : row[`${key}_2nd`]) ?? ''

const A4 = [595.28, 841.89]
const LEFT = 56
const DATE = new Date('2026-01-01T00:00:00Z')

async function sheet(title) {
  const doc = await PDFDocument.create()
  doc.setTitle(`${title} (sample)`)
  doc.setCreationDate(DATE)
  doc.setModificationDate(DATE)
  const regular = await doc.embedFont(StandardFonts.Helvetica)
  const bold = await doc.embedFont(StandardFonts.HelveticaBold)
  const page = doc.addPage(A4)
  let y = 785
  const write = (text, { size = 11, strong = false, x = LEFT, color = rgb(0, 0, 0) } = {}) => page.drawText(text, { x, y, size, font: strong ? bold : regular, color })
  const down = (by) => (y -= by)
  const rule = (from = LEFT, to = A4[0] - LEFT) => page.drawLine({ start: { x: from, y: y - 3 }, end: { x: to, y: y - 3 }, thickness: 0.5, color: rgb(0.55, 0.55, 0.55) })

  write(english(settings, 'site_name'), { size: 18, strong: true })
  down(22)
  write(english(settings, 'address'), { size: 10 })
  down(26)
  write(title, { size: 14, strong: true })
  down(16)
  write('SAMPLE - replace this file with the school\'s own document.', { size: 9, color: rgb(0.7, 0.1, 0.1) })
  down(30)

  return { doc, write, down, rule }
}

/** Columns at the given x positions; the first row is the heading. */
function table({ write, down, rule }, columns, rows) {
  rows.forEach((row, r) => {
    row.forEach((cell, c) => write(cell, { x: columns[c], size: 10, strong: r === 0 }))
    rule()
    down(22)
  })
}

async function admissionForm() {
  const s = await sheet('Admission form')
  const field = (label) => {
    s.write(label)
    s.rule(230)
    s.down(30)
  }
  for (const label of ['Class applied for', 'Student name', 'Date of birth', 'Gender', "Father's name", "Mother's name", 'Guardian phone', 'Present address', 'Previous school']) field(label)
  s.down(8)
  s.write('Attach: birth registration copy, two photographs, transfer certificate.', { size: 10 })
  s.down(60)
  field('Guardian signature and date')
  field('Office use: received by')

  return s.doc
}

async function routine(slug) {
  const level = academics.levels.find((l) => l.slug === slug)
  const s = await sheet(`Class routine: ${english(level, 'title')} (${english(level, 'classes')})`)
  const names = level.subjects.map((subject) => english(subject, 'text'))
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday']
  const periods = ['08:00', '09:00', '10:00', '11:30', '12:30']
  const rows = periods.map((time, p) => [time, ...days.map((_, d) => names[(p + d) % names.length].slice(0, 14))])
  table(s, [LEFT, 100, 180, 265, 355, 445], [['Time', ...days], ...rows])

  return s.doc
}

async function calendar() {
  const s = await sheet('Academic calendar')
  table(s, [LEFT, 180], [['Date', 'Event'], ...academics.calendar.map((row) => [row.date, english(row, 'title')])])

  return s.doc
}

async function syllabus() {
  const s = await sheet('Syllabus outline')
  for (const level of academics.levels) {
    s.write(`${english(level, 'title')} (${english(level, 'classes')})`, { strong: true })
    s.down(16)
    s.write(level.subjects.map((subject) => english(subject, 'text')).join(', '), { size: 10 })
    s.down(28)
  }

  return s.doc
}

export const FILES = {
  'admission-form.pdf': admissionForm,
  'routine-primary.pdf': () => routine('primary'),
  'routine-junior.pdf': () => routine('junior'),
  'calendar.pdf': calendar,
  'syllabus.pdf': syllabus,
}

export async function makeDownloads(dir) {
  await mkdir(dir, { recursive: true })
  for (const [name, build] of Object.entries(FILES)) {
    const file = join(dir, name)
    if (await access(file).then(() => true, () => false)) continue
    await writeFile(file, await (await build()).save())
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await makeDownloads(resolve(process.argv[2] ?? fileURLToPath(new URL('../public/downloads', import.meta.url))))
  console.log('downloads: ok')
}
