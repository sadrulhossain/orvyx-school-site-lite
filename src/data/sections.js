// Home page sections: shown when `visible`, in ascending `order`. A hidden section has no block, menu entry or page.
const row = (key, order, heading, heading_2nd, text = null, text_2nd = null, image = null) => ({ key, visible: true, order, heading, heading_2nd, text, text_2nd, image })

export default [
  row('hero', 10, 'গ্রিনফিল্ড মডেল স্কুলে স্বাগতম', 'Welcome to Greenfield Model School', 'জ্ঞান, শৃঙ্খলা ও চরিত্র গঠনের পথে একসাথে।', 'Growing together in knowledge, discipline and character.', 'placeholder-1.jpg'),
  row('quickActions', 20, 'দ্রুত লিংক', 'Quick links'),
  row('notices', 30, 'নোটিশ বোর্ড', 'Notice board'),
  row('messages', 40, 'নেতৃত্বের বাণী', 'Messages from leadership'),
  row('about', 50, 'আমাদের বিদ্যালয়', 'About our school', 'আমরা প্রতিটি শিক্ষার্থীর মেধা ও মানবিক গুণের বিকাশে কাজ করি।', 'We work to develop the ability and character of every student.', 'placeholder-2.jpg'),
  row('news', 60, 'সংবাদ ও অনুষ্ঠান', 'News and events'),
  row('clubs', 70, 'ক্লাবসমূহ', 'Clubs'),
  row('achievements', 80, 'অর্জন', 'Achievements'),
  row('gallery', 90, 'ছবিঘর', 'Gallery'),
  row('alumni', 100, 'প্রাক্তন শিক্ষার্থী', 'Alumni'),
  row('tiles', 110, 'এক নজরে', 'At a glance'),
  row('location', 120, 'আমাদের ঠিকানা', 'Find us', 'অফিস সময়ে ফোন করুন বা সরাসরি আসুন।', 'Call or visit us during office hours.'),
]
