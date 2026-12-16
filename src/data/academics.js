// Academic levels and the dated calendar. `routine` is an id from downloads.js or null.
const subjects = (...pairs) => pairs.map(([text, text_2nd]) => ({ text, text_2nd }))
const bangla = ['বাংলা', 'Bangla']
const english = ['ইংরেজি', 'English']
const math = ['গণিত', 'Mathematics']

export default {
  levels: [
    { slug: 'pre-primary', title: 'প্রাক-প্রাথমিক', title_2nd: 'Pre-primary', classes: 'প্লে ও নার্সারি', classes_2nd: 'Play and nursery', summary: 'খেলা ও গল্পের মাধ্যমে ভাষা ও সংখ্যার পরিচয়।', summary_2nd: 'Language and numbers through play and stories.', subjects: subjects(bangla, english, math, ['অঙ্কন', 'Drawing']), routine: null },
    { slug: 'primary', title: 'প্রাথমিক', title_2nd: 'Primary', classes: 'প্রথম থেকে পঞ্চম শ্রেণি', classes_2nd: 'Classes one to five', summary: 'পড়া, লেখা ও হিসাবের শক্ত ভিত তৈরি।', summary_2nd: 'A firm base in reading, writing and arithmetic.', subjects: subjects(bangla, english, math, ['বিজ্ঞান', 'Science']), routine: 'routine-primary' },
    { slug: 'junior', title: 'নিম্ন মাধ্যমিক', title_2nd: 'Junior secondary', classes: 'ষষ্ঠ থেকে অষ্টম শ্রেণি', classes_2nd: 'Classes six to eight', summary: 'বিষয়ভিত্তিক গভীরতা ও দলীয় কাজ।', summary_2nd: 'Deeper subject study and group work.', subjects: subjects(bangla, english, math, ['বিজ্ঞান', 'Science'], ['তথ্য প্রযুক্তি', 'Information technology']), routine: 'routine-junior' },
    { slug: 'secondary', title: 'মাধ্যমিক', title_2nd: 'Secondary', classes: 'নবম ও দশম শ্রেণি', classes_2nd: 'Classes nine and ten', summary: 'বোর্ড পরীক্ষার প্রস্তুতি ও পরামর্শ।', summary_2nd: 'Board examination preparation and guidance.', subjects: subjects(bangla, english, math, ['পদার্থবিজ্ঞান', 'Physics'], ['হিসাববিজ্ঞান', 'Accounting']), routine: null },
  ],
  calendar: [
    { date: '2027-01-03', title: 'নতুন শিক্ষাবর্ষের ক্লাস শুরু', title_2nd: 'Classes begin for the new year' },
    { date: '2027-04-18', title: 'অর্ধবার্ষিক পরীক্ষা শুরু', title_2nd: 'Half-yearly examination begins' },
    { date: '2027-11-14', title: 'বার্ষিক পরীক্ষা শুরু', title_2nd: 'Annual examination begins' },
  ],
}
