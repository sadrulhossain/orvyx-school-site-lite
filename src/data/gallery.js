// Albums of 6 to 24 photos, and video link cards that open the video on the school's own page.
// Sample photos (docs/IMAGE_CREDITS.md): content/images/<album>-<number>.jpg.
const album = (slug, date, title, title_2nd) => ({
  slug,
  date,
  title,
  title_2nd,
  photos: Array.from({ length: 8 }, (_, i) => ({ image: `${slug}-${i + 1}.jpg`, caption: `${title} ${(i + 1).toLocaleString('bn-BD')}`, caption_2nd: `${title_2nd} ${i + 1}` })),
})

export default {
  albums: [
    album('sports', '2026-01-22', 'ক্রীড়া দিবস', 'Sports day'),
    album('science-fair', '2026-11-27', 'বিজ্ঞান মেলা', 'Science fair'),
    album('cultural', '2026-11-17', 'সাংস্কৃতিক অনুষ্ঠান', 'Cultural programme'),
  ],
  videos: [{ title: 'আমাদের ক্যাম্পাস ঘুরে দেখুন', title_2nd: 'A walk around our campus', url: 'https://school.example/video', poster: 'video-poster.jpg' }],
}
