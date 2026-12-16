// School settings. All values are invented sample data.
// `x` is the text in `default_language` (Bangla); `x_2nd` is the other language. An empty `x_2nd` shows `x`.
// Images are file names in content/images (processed by scripts/images.js); null shows none.
export default {
  // The language served at the root. It is also the language of every `x` field: change both together.
  default_language: 'bn',
  site_name: 'গ্রিনফিল্ড মডেল স্কুল', // sample
  site_name_2nd: 'Greenfield Model School',
  tagline: 'চরিত্র গঠনে শিক্ষা',
  tagline_2nd: 'Learning with character',
  // The one logo file; `pnpm brand` derives every other size from it (docs/CUSTOMIZE.md).
  logo: 'content/brand/logo.png',
  established: 2005, // sample
  school_code: '000000', // sample
  // Office hours. The school week runs Sunday to Thursday.
  hours: {
    sun: { open: '08:00', close: '15:00', closed: false },
    mon: { open: '08:00', close: '15:00', closed: false },
    tue: { open: '08:00', close: '15:00', closed: false },
    wed: { open: '08:00', close: '15:00', closed: false },
    thu: { open: '08:00', close: '15:00', closed: false },
    fri: { open: null, close: null, closed: true },
    sat: { open: null, close: null, closed: true },
  },
  address: 'স্যাম্পল রোড, স্যাম্পল সিটি', // sample
  address_2nd: 'Sample Road, Sample City',
  phone: '01XXX-XXXXXX', // sample
  whatsapp: '8801000000000', // sample, not an assigned number
  email: 'info@school.example',
  social_links: {
    facebook: 'https://school.example/facebook',
    youtube: 'https://school.example/youtube',
  },
  map_url: null,
  // Embedded map on the contact page. Off by default: it loads the map provider's page (see docs/CUSTOMIZE.md).
  map_frame: { visible: false, url: null },
  seo: {
    title: 'গ্রিনফিল্ড মডেল স্কুল | চরিত্র গঠনে শিক্ষা',
    title_2nd: 'Greenfield Model School | Learning with character',
    description: 'গ্রিনফিল্ড মডেল স্কুলের নোটিশ, ভর্তি তথ্য, পাঠক্রম ও স্কুল জীবনের খবর। এটি একটি নমুনা ওয়েবসাইট।',
    description_2nd: 'Notices, admission information, academics and school life at Greenfield Model School. This is a sample website.',
  },
  // Which contact methods the Contact page and footer show.
  contact: { call: true, whatsapp: true, email: true, hours: true, map: true },
  // Which quick action buttons the home page shows.
  quick_actions: { notices: true, results: true, admission: true, admission_form: true, contact: true },
  // The "Powered by Orvyx Technologies" line in the footer.
  credit: true,
}
