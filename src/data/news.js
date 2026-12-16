// Sample news and events. `event_date` is null for news that is not an event.
const item = (slug, category, date, event_date, title, title_2nd, text, text_2nd, image) => ({ slug, category, date, event_date, image, title, title_2nd, text, text_2nd })

export default [
  item('sports-day', 'cultural', '2026-12-08', '2027-01-20', 'বার্ষিক ক্রীড়া প্রতিযোগিতা', 'Annual sports day', 'দৌড়, দড়িলাফ ও দলীয় খেলা নিয়ে বার্ষিক ক্রীড়া প্রতিযোগিতা আয়োজিত হবে।', 'Races, skipping and team games make up this year’s sports day.', 'news-sports-day.jpg'),
  item('science-fair', 'academic', '2026-11-28', '2026-11-27', 'বিজ্ঞান মেলা', 'Science fair', 'শিক্ষার্থীরা নিজেদের তৈরি প্রকল্প প্রদর্শন করেছে।', 'Students showed projects they built themselves.', 'news-science-fair.jpg'),
  item('cultural-programme', 'cultural', '2026-11-18', '2026-11-17', 'সাংস্কৃতিক অনুষ্ঠান', 'Cultural programme', 'গান, আবৃত্তি ও নাটিকার মধ্য দিয়ে সাংস্কৃতিক অনুষ্ঠান সম্পন্ন হয়েছে।', 'Songs, recitation and short plays filled the programme.', 'news-cultural-programme.jpg'),
  item('prize-giving', 'general', '2026-11-05', '2027-02-10', 'পুরস্কার বিতরণী', 'Prize giving', 'বছরজুড়ে ভালো কাজের স্বীকৃতিতে পুরস্কার বিতরণী অনুষ্ঠান হবে।', 'Prizes will recognise good work done through the year.', 'news-prize-giving.jpg'),
  item('field-trip', 'academic', '2026-10-22', '2026-10-20', 'শিক্ষা সফর', 'Field trip', 'ষষ্ঠ থেকে অষ্টম শ্রেণির শিক্ষার্থীরা শিক্ষা সফরে অংশ নেয়।', 'Classes six to eight went on a study trip.', 'news-field-trip.jpg'),
  item('new-computer-room', 'general', '2026-10-05', null, 'নতুন কম্পিউটার কক্ষ', 'New computer room', 'শিক্ষার্থীদের জন্য একটি নতুন কম্পিউটার কক্ষ চালু হয়েছে।', 'A new computer room is now open to students.', 'news-new-computer-room.jpg'),
]
