# Customize

Everything a school sees comes from `src/data/*.js`, `content/images/` and the theme tokens. The build fails with a
readable message if the data is invalid (`pnpm validate`, or the docker build).

| File | What it holds |
|------|---------------|
| `settings.js` | Default language, school name, tagline, established year, school code, office hours, address, phone, socials, contact and quick action switches, footer credit |
| `sections.js`, `navigation.js`, `slides.js` | Home page blocks, the six menu groups, hero slides |
| `notices.js`, `news.js` | Notice board; news and events |
| `people.js`, `alumni.js` | Leadership messages, governing body, faculty, staff; alumni |
| `about.js`, `clubs.js`, `achievements.js` | History, mission, key figures; clubs; counters and honours |
| `academics.js`, `results.js`, `admission.js`, `downloads.js` | Levels and calendar; result summaries; admission information; PDF files |
| `gallery.js` | Albums (6 to 24 photos each) and video link cards |

Several of these are not shown yet: their pages arrive in phases S2 to S5.

## Brand
Colours, radii, shadows and the heading font are tokens in `src/styles/portal.css` (`--color-brand-*`, `--color-accent-*`,
`--color-night`, `--font-display`). Change the `brand` and `accent` ramps and the whole site follows. The logo workflow
(`content/brand/logo.png`) arrives in phase S2.

## Second language
Every translatable field has a default key and a `_2nd` key (`title`, `title_2nd`). An empty `_2nd` falls back to the default text.
- `default_language` in `settings.js` (`bn` or `en`) is served at the root, and every plain field is written in it.
  Changing it means swapping the text between `x` and `x_2nd` in every data file.
- `LOCALE_SUPPORTED=bn,en` in `.env` lists the languages to build; the second one is served under `/<code>/`.
- UI strings (menu, footer, legal text) are in `src/messages/en.json` and `src/messages/bn.json`.
- One language only: set `LOCALE_SUPPORTED` to the default one. No second routes, sitemap entries or switcher are generated.

## Images
Put originals (jpg or png) in `content/images/` and refer to them by file name (`image: 'hero.jpg'`). `scripts/images.js` writes
WebP at 480, 960 and 1600 px into `public/images/` and a manifest; the build runs it. Render pictures only with
`src/components/Img.tsx`, never `next/image`, which does not work in a static export.
Keep originals under about 2 MB and wide enough for the largest use (1600 px for a hero).

## Contact
Contact is by call, WhatsApp, email, office hours and a map link only. There is no form, because there is no server.
