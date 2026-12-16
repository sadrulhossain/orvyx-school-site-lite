/** Types of the content the views consume. The data lives in src/data/*.js; getContent(locale) returns it resolved for one locale. */
export interface Media {
  /** Plain `src` (a WebP, up to 960 wide). */
  url: string
  /** Width -> WebP url, for srcset. Empty for SVG. */
  webp: Record<string, string>
  width: number
  height: number
  /** Description from src/data/images.js, in the page language. */
  alt: string
}

export interface Settings {
  default_language: 'bn' | 'en'
  established: number | null
  school_code: string | null
  /** An embedded map on /contact/, off by default (docs/CUSTOMIZE.md). */
  map_frame: { visible: boolean; url: string | null }
  quick_actions: { notices: boolean; results: boolean; admission: boolean; admission_form: boolean; contact: boolean }
  /** The footer credit line. */
  credit: boolean
  site_name: string
  tagline: string | null
  /** Source file of the logo (scripts/brand.js). Views use the files in public/brand. */
  logo: string
  address: string | null
  phone: string | null
  whatsapp: string | null
  email: string | null
  map_url: string | null
  seo: { title: string; description: string }
  /** Which contact methods are shown. */
  contact: { call: boolean; whatsapp: boolean; email: boolean; hours: boolean; map: boolean }
  hours: Record<string, { open: string | null; close: string | null; closed: boolean }> | null
  social_links: Record<string, string | null>
}

export interface Section {
  id: number
  key: string
  title: string
  content: string | null
  image: Media | null
  sort_order: number
  is_visible: boolean
}

export interface Line {
  text: string
}

export interface Dated {
  date: string
  title: string
}

export interface Figure {
  label: string
  value: number
}

export interface MenuGroup {
  key: string
  label: string
  items: { label: string; href: string }[]
}

export interface Slide {
  image: Media | null
  caption: string
  link: string | null
}

export interface Notice {
  slug: string
  date: string
  category: 'general' | 'academic' | 'exam' | 'admission'
  new: boolean
  title: string
  text: string
  pdf: string | null
}

export interface NewsItem {
  slug: string
  category: 'general' | 'academic' | 'cultural'
  date: string
  event_date: string | null
  image: Media | null
  title: string
  text: string
}

export interface Person {
  slug: string
  role: 'chairperson' | 'principal' | 'assistant_head' | 'governing_member' | 'faculty' | 'staff'
  order: number
  avatar: string
  name: string
  department: string | null
  short: string | null
  message: string | null
}

export interface About {
  history: string
  mission: string
  vision: string
  recognition: { title: string; text: string; year: number }[]
  figures: Figure[]
}

export interface Club {
  slug: string
  name: string
  text: string
  activities: Line[]
  image: Media | null
}

export interface Level {
  slug: string
  title: string
  classes: string
  summary: string
  subjects: Line[]
  routine: string | null
}

export interface ResultSheet {
  slug: string
  exam: string
  year: number
  rows: { label: string; appeared: number; passed: number; top_grade: number }[]
  pdf: string | null
}

export interface Photo {
  image: Media | null
  caption: string | null
}

export interface Album {
  slug: string
  date: string
  title: string
  photos: Photo[]
}

export interface Video {
  title: string
  url: string
  poster: Media | null
}

export interface Alumnus {
  slug: string
  avatar: string
  name: string
  batch: number
  institution: string
  note: string | null
}

export interface Admission {
  steps: Line[]
  eligibility: { level: string; age: string }[]
  dates: Dated[]
  fees: { visible: boolean; rows: { item: string; amount: string }[] }
  faq: { question: string; answer: string }[]
}

export interface Download {
  id: string
  file: string
  size: string
  date: string
  title: string
}

/** One picture of the gallery grid (all albums in one list until phase S5). */
export interface GalleryItem {
  id: number
  title: string | null
  caption: string | null
  image: Media | null
}

export interface Content {
  settings: Settings
  /** Visible sections in display order. */
  sections: Section[]
  navigation: MenuGroup[]
  slides: Slide[]
  notices: Notice[]
  news: NewsItem[]
  people: Person[]
  about: About
  clubs: Club[]
  achievements: { counters: Figure[]; honours: Dated[] }
  academics: { levels: Level[]; calendar: Dated[] }
  results: ResultSheet[]
  gallery: { albums: Album[]; videos: Video[] }
  alumni: Alumnus[]
  admission: Admission
  downloads: Download[]
}

export { getContent } from '../data/index.js'
