// PDFs in public/downloads. The samples come from `pnpm downloads`; a school replaces the files and updates size and date here.
const file = (id, name, size, title, title_2nd) => ({ id, file: `/downloads/${name}`, size, date: '2026-12-16', title, title_2nd })

export default [
  file('admission-form', 'admission-form.pdf', '2 KB', 'ভর্তি ফরম (খালি)', 'Admission form (blank)'),
  file('routine-primary', 'routine-primary.pdf', '2 KB', 'প্রাথমিক স্তরের রুটিন', 'Primary routine'),
  file('routine-junior', 'routine-junior.pdf', '2 KB', 'নিম্ন মাধ্যমিক স্তরের রুটিন', 'Junior routine'),
  file('calendar', 'calendar.pdf', '1 KB', 'শিক্ষাপঞ্জি', 'Academic calendar'),
  file('syllabus', 'syllabus.pdf', '1 KB', 'পাঠ্যসূচি', 'Syllabus'),
]
