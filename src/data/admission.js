// Admission information. All dates, ages and fees are invented sample values.
const line = (text, text_2nd) => ({ text, text_2nd })
const eligible = (level, level_2nd, age, age_2nd) => ({ level, level_2nd, age, age_2nd })
const fee = (item, item_2nd, amount, amount_2nd) => ({ item, item_2nd, amount, amount_2nd })
const faq = (question, question_2nd, answer, answer_2nd) => ({ question, question_2nd, answer, answer_2nd })

export default {
  steps: [
    line('ভর্তি ফরম ডাউনলোড করুন বা অফিস থেকে সংগ্রহ করুন।', 'Download the admission form or collect it from the office.'),
    line('পূরণ করা ফরম প্রয়োজনীয় কাগজপত্রসহ অফিসে জমা দিন।', 'Hand in the completed form with the required papers at the office.'),
    line('নির্ধারিত দিনে সাক্ষাৎকার বা মূল্যায়নে অংশ নিন।', 'Attend the interview or assessment on the given day.'),
    line('নির্বাচিত হলে ফি পরিশোধ করে ভর্তি সম্পন্ন করুন।', 'If selected, pay the fees to complete admission.'),
  ],
  eligibility: [
    eligible('প্রাক-প্রাথমিক', 'Pre-primary', '৪ থেকে ৫ বছর', '4 to 5 years'),
    eligible('প্রথম শ্রেণি', 'Class one', '৬ বছর বা তার বেশি', '6 years or older'),
    eligible('ষষ্ঠ শ্রেণি', 'Class six', 'পঞ্চম শ্রেণি উত্তীর্ণ', 'Has passed class five'),
  ],
  dates: [
    { date: '2026-12-10', title: 'ফরম বিতরণ শুরু', title_2nd: 'Forms available' },
    { date: '2026-12-28', title: 'ফরম জমার শেষ দিন', title_2nd: 'Last day to hand in forms' },
    { date: '2027-01-03', title: 'ক্লাস শুরু', title_2nd: 'Classes begin' },
  ],
  fees: {
    visible: true,
    rows: [
      fee('ভর্তি ফি', 'Admission fee', '৫,০০০ টাকা', 'BDT 5,000'),
      fee('মাসিক বেতন', 'Monthly tuition', '১,২০০ টাকা', 'BDT 1,200'),
    ],
  },
  faq: [
    faq('অনলাইনে আবেদন করা যায় কি?', 'Can I apply online?', 'না। ফরম ডাউনলোড করে পূরণ করুন এবং অফিসে জমা দিন।', 'No. Download the form, fill it in and hand it in at the office.'),
    faq('কী কী কাগজ লাগবে?', 'Which papers are needed?', 'জন্ম নিবন্ধনের অনুলিপি, ছবি ও আগের বিদ্যালয়ের ছাড়পত্র।', 'A copy of the birth registration, photographs and the transfer certificate from the previous school.'),
    faq('অফিস কখন খোলা থাকে?', 'When is the office open?', 'রবি থেকে বৃহস্পতিবার, সকাল ৮টা থেকে বিকাল ৩টা।', 'Sunday to Thursday, 8 am to 3 pm.'),
  ],
}
