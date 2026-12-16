// PDFs in public/downloads. Phase S4 writes the sample files and sets their real sizes.
const file = (id, name, title, title_2nd) => ({ id, file: `/downloads/${name}`, size: '—', date: '2026-12-16', title, title_2nd })

export default [
  file('admission-form', 'admission-form.pdf', 'ভর্তি ফরম (খালি)', 'Admission form (blank)'),
  file('routine-primary', 'routine-primary.pdf', 'প্রাথমিক স্তরের রুটিন', 'Primary routine'),
  file('routine-junior', 'routine-junior.pdf', 'নিম্ন মাধ্যমিক স্তরের রুটিন', 'Junior routine'),
  file('calendar', 'calendar.pdf', 'শিক্ষাপঞ্জি', 'Academic calendar'),
  file('syllabus', 'syllabus.pdf', 'পাঠ্যসূচি', 'Syllabus'),
]
