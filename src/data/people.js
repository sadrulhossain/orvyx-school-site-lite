// Invented people, clearly marked sample. No photographs: `avatar` is the slug of a generated silhouette (phase S6).
// Chairperson, principal and assistant heads carry a short text (`short`) and a full `message`.
const person = (slug, role, order, name, name_2nd, department = null, department_2nd = null, message = {}) => ({ slug, role, order, avatar: slug, name, name_2nd, department, department_2nd, short: null, short_2nd: null, message: null, message_2nd: null, ...message })
const words = (short, short_2nd, message, message_2nd) => ({ short, short_2nd, message, message_2nd })

export default [
  person('chairperson', 'chairperson', 1, 'নমুনা সভাপতি', 'Sample Chairperson', null, null, words(
    'শিক্ষা শুধু পরীক্ষার ফল নয়, মানুষ হয়ে ওঠার পথ।', 'Education is more than results; it is how we grow as people.',
    'আমাদের বিদ্যালয়ে প্রতিটি শিশু নিরাপদ ও আনন্দময় পরিবেশে শিখবে, এটাই আমাদের অঙ্গীকার। অভিভাবক ও শিক্ষকদের সহযোগিতায় আমরা এগিয়ে যেতে চাই।', 'We promise every child a safe and happy place to learn. With the help of parents and teachers we want to keep improving.')),
  person('principal', 'principal', 2, 'নমুনা প্রধান শিক্ষক', 'Sample Principal', null, null, words(
    'নিয়মিত উপস্থিতি, যত্ন ও অনুশীলনই সাফল্যের ভিত্তি।', 'Attendance, care and practice are the base of success.',
    'আমরা শ্রেণিকক্ষে বোঝার ওপর গুরুত্ব দিই, মুখস্থের ওপর নয়। প্রতিটি শিক্ষার্থীর অগ্রগতি আমরা নিয়মিত অনুসরণ করি এবং অভিভাবকদের জানাই।', 'In class we value understanding over memorising. We follow each student’s progress and share it with parents.')),
  person('assistant-head-morning', 'assistant_head', 3, 'নমুনা সহকারী প্রধান এক', 'Sample Assistant Head One', 'প্রভাতি শাখা', 'Morning shift', words(
    'প্রভাতি শাখায় আমরা শৃঙ্খলার সঙ্গে দিন শুরু করি।', 'The morning shift starts the day in good order.',
    'ছোট শিক্ষার্থীদের জন্য আমরা যত্নশীল ও ধৈর্যশীল পরিবেশ রাখি।', 'We keep a caring and patient environment for our younger students.')),
  person('assistant-head-day', 'assistant_head', 4, 'নমুনা সহকারী প্রধান দুই', 'Sample Assistant Head Two', 'দিবা শাখা', 'Day shift', words(
    'পড়াশোনার পাশাপাশি সহশিক্ষা কার্যক্রম সমান জরুরি।', 'Activities matter as much as lessons.',
    'ক্লাব, খেলাধুলা ও সাংস্কৃতিক আয়োজনে অংশ নিতে আমরা সবাইকে উৎসাহিত করি।', 'We encourage everyone to join clubs, sport and cultural events.')),
  person('member-one', 'governing_member', 5, 'নমুনা সদস্য এক', 'Sample Member One', 'অভিভাবক প্রতিনিধি', 'Parents representative'),
  person('member-two', 'governing_member', 6, 'নমুনা সদস্য দুই', 'Sample Member Two', 'শিক্ষানুরাগী সদস্য', 'Education patron'),
  person('teacher-bangla', 'faculty', 7, 'নমুনা শিক্ষক এক', 'Sample Teacher One', 'বাংলা', 'Bangla'),
  person('teacher-english', 'faculty', 8, 'নমুনা শিক্ষক দুই', 'Sample Teacher Two', 'ইংরেজি', 'English'),
  person('teacher-math', 'faculty', 9, 'নমুনা শিক্ষক তিন', 'Sample Teacher Three', 'গণিত', 'Mathematics'),
  person('teacher-science', 'faculty', 10, 'নমুনা শিক্ষক চার', 'Sample Teacher Four', 'বিজ্ঞান', 'Science'),
  person('office-assistant', 'staff', 11, 'নমুনা কর্মী এক', 'Sample Staff One', 'অফিস', 'Office'),
  person('librarian', 'staff', 12, 'নমুনা কর্মী দুই', 'Sample Staff Two', 'গ্রন্থাগার', 'Library'),
]
