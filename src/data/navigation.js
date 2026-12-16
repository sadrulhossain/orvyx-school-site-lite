// The six menu groups. `href` is a path without the language prefix. The header uses this from phase S2.
const link = (label, label_2nd, href) => ({ label, label_2nd, href })
const group = (key, label, label_2nd, items) => ({ key, label, label_2nd, items })

export default [
  group('about', 'পরিচিতি', 'About', [
    link('ইতিহাস ও লক্ষ্য', 'History and mission', '/about/'),
    link('পরিচালনা পর্ষদ', 'Governing body', '/about/governing-body/'),
    link('অনুমোদন ও স্বীকৃতি', 'Approvals and recognition', '/about/recognition/'),
  ]),
  group('people', 'ব্যক্তিবর্গ', 'People', [
    link('বাণীসমূহ', 'Messages', '/messages/'),
    link('শিক্ষকবৃন্দ', 'Faculty', '/faculty/'),
    link('কর্মচারীবৃন্দ', 'Staff', '/staff/'),
  ]),
  group('academic', 'একাডেমিক', 'Academic', [
    link('শিক্ষা স্তর', 'Academic levels', '/academic/'),
    link('ক্লাস রুটিন', 'Class routines', '/academic/routines/'),
    link('শিক্ষাপঞ্জি', 'Academic calendar', '/calendar/'),
    link('পাঠ্যসূচি', 'Syllabus', '/syllabus/'),
    link('ফলাফল', 'Results', '/results/'),
  ]),
  group('admission', 'ভর্তি', 'Admission', [link('ভর্তি তথ্য', 'Admission information', '/admission/')]),
  group('updates', 'নোটিশ ও সংবাদ', 'Notices and news', [
    link('নোটিশ বোর্ড', 'Notice board', '/notices/'),
    link('সংবাদ ও অনুষ্ঠান', 'News and events', '/news/'),
  ]),
  group('campus', 'ক্যাম্পাস জীবন', 'Campus life', [
    link('ক্লাবসমূহ', 'Clubs', '/clubs/'),
    link('অর্জন', 'Achievements', '/achievements/'),
    link('ছবিঘর', 'Gallery', '/gallery/'),
    link('প্রাক্তন শিক্ষার্থী', 'Alumni', '/alumni/'),
    link('যোগাযোগ', 'Contact', '/contact/'),
  ]),
]
