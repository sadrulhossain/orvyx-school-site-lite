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

A notice stays marked New until you set `new: false`; `pnpm check-notices` lists the ones older than 30 days.

## Hide a section
In `src/data/sections.js`, set the row's `visible` to `false`. The Home block goes, and for `about`, `messages`, `notices`, `news`,
`clubs`, `achievements`, `gallery`, `alumni` and `location` (the contact page) its pages and menu links go too.

## Logo
The only logo file is `content/brand/logo.png`: square, 512 x 512 pixels, transparent background. To use a school's logo:
1. Replace `content/brand/logo.png` with theirs, keeping the name. Put a wide logo in the middle of a square transparent
   canvas, with empty space above and below; do not stretch or crop it.
2. Run `docker compose run --rm --no-deps node sh -c 'node scripts/brand.js'` (`pnpm brand`).
3. Commit the logo and the files in `public/brand/`: header logo, favicon, 180 px touch icon and the 1200 x 630 sharing image.

The script draws the dummy logo only when `logo.png` is missing, so it never overwrites a school's file.

## Colours and fonts
Colours, radii and shadows are tokens in `src/styles/portal.css`. To re-colour a site, change the `brand` ramp and the
`accent` ramp; keep the contrast readable (WCAG AA). The dummy logo has its own colours in `scripts/brand.js`.
Fonts (Inter for Latin, Noto Sans Bengali for Bangla) are served from `public/fonts` with their licences; the stack is in
`src/styles/base.css` and `portal.css`, the faces in `src/styles/fonts.css`. The site loads nothing from another host.

## Downloads (PDF)
Put the school's PDFs in `public/downloads/` under the same file names, then set `size` and `date` in `src/data/downloads.js`.
To recreate the English samples, delete a file and run `node scripts/make-downloads.js` (`pnpm downloads`) in the node container;
it never overwrites an existing file.

## Embedded map (off by default)
The contact page links to the map. To embed one as well, set `map_frame: { visible: true, url: '...' }` in `settings.js` with the
provider's embed address, and allow that host by adding `frame-src https://<host>;` to the Content-Security-Policy in
`public/_headers`, `public/.htaccess` and `docker/nginx/templates/default.conf.template`. The page then loads a third party.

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
