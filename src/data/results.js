// Published result summaries: totals per class only, never student names. `pdf` is an id from downloads.js or null.
const row = (label, label_2nd, appeared, passed, top_grade) => ({ label, label_2nd, appeared, passed, top_grade })

export default [
  { slug: 'annual-2025', exam: 'বার্ষিক পরীক্ষা', exam_2nd: 'Annual examination', year: 2025, rows: [row('পঞ্চম শ্রেণি', 'Class five', 58, 57, 21), row('অষ্টম শ্রেণি', 'Class eight', 62, 60, 18)], pdf: null },
  { slug: 'half-yearly-2026', exam: 'অর্ধবার্ষিক পরীক্ষা', exam_2nd: 'Half-yearly examination', year: 2026, rows: [row('পঞ্চম শ্রেণি', 'Class five', 60, 58, 19), row('অষ্টম শ্রেণি', 'Class eight', 64, 61, 17)], pdf: null },
]
