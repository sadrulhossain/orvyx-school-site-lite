# Customize

Everything a school sees comes from `src/data/*.js`, `content/images/` and the theme tokens. The build fails with a
readable message if the data is invalid (`pnpm validate`, or the docker build).

The school content files arrive in phase S1; until then `src/data/` holds the template's sample.

## Brand
Colours, radii, shadows and the heading font are tokens in `src/styles/portal.css` (`--color-brand-*`, `--color-accent-*`,
`--color-night`, `--font-display`). Change the `brand` and `accent` ramps and the whole site follows. The logo workflow
(`content/brand/logo.png`) arrives in phase S2.

## Second language
Every translatable field has a default key and a `_2nd` key (`title`, `title_2nd`). An empty `_2nd` falls back to the default text.
- Languages are set at build time in `.env`: `LOCALE_DEFAULT=en`, `LOCALE_SUPPORTED=en,bn`. The default language is at the
  root, the second under `/<code>/`.
- UI strings (menu, footer, legal text) are in `src/messages/en.json` and `src/messages/second.json`.
- One language only: set `LOCALE_SUPPORTED=en`. No second routes, sitemap entries or switcher are generated.
- A different second language: change the code in `LOCALE_SUPPORTED`, translate `second.json`, fill the `_2nd` fields.

## Images
Put originals (jpg or png) in `content/images/` and refer to them by file name (`image: 'hero.jpg'`). `scripts/images.js` writes
WebP at 480, 960 and 1600 px into `public/images/` and a manifest; the build runs it. Render pictures only with
`src/components/Img.tsx`, never `next/image`, which does not work in a static export.
Keep originals under about 2 MB and wide enough for the largest use (1600 px for a hero).

## Contact
Contact is by call, WhatsApp, email, office hours and a map link only. There is no form, because there is no server.
