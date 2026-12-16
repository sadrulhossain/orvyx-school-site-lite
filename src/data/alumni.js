// Invented alumni, clearly marked sample. `avatar` is the slug of a generated silhouette (phase S6).
const one = (n, word, word_2nd, batch, note, note_2nd) => ({ slug: `alumni-${n}`, avatar: `alumni-${n}`, name: `নমুনা প্রাক্তন ${word}`, name_2nd: `Sample Alumni ${word_2nd}`, batch, institution: 'নমুনা বিশ্ববিদ্যালয়', institution_2nd: 'Sample University', note, note_2nd })

export default [
  one(1, 'এক', 'One', 2012, 'প্রকৌশলী হিসেবে কর্মরত।', 'Works as an engineer.'),
  one(2, 'দুই', 'Two', 2013, 'চিকিৎসা পেশায় যুক্ত।', 'Works in medicine.'),
  one(3, 'তিন', 'Three', 2015, 'শিক্ষকতা করছেন।', 'Teaches.'),
  one(4, 'চার', 'Four', 2016, 'গবেষণায় নিয়োজিত।', 'Works in research.'),
  one(5, 'পাঁচ', 'Five', 2018, 'নিজের উদ্যোগ পরিচালনা করছেন।', 'Runs their own venture.'),
  one(6, 'ছয়', 'Six', 2020, 'উচ্চশিক্ষায় অধ্যয়নরত।', 'Studying further.'),
]
