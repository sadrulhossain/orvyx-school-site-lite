# Image slots

Originals live in `content/images/`; `pnpm images` (run by dev and build) writes the WebP sizes. Never hotlink a picture.
Each file needs a row in `src/data/images.js` (alt text in Bangla and English) and in [IMAGE_CREDITS.md](IMAGE_CREDITS.md).

| Slot | Count | Shape | Ask the school for at least | Files now | Set in |
|---|---|---|---|---|---|
| Hero slides | 4 (3 to 5) | 16:9 | 1600 x 900 | campus, classroom, playground, library | `slides.js` |
| Hero section (fallback) | 1 | 16:9 | 1600 x 900 | campus | `sections.js` |
| About snippet | 1 | 3:2, shown 16:9 | 1200 x 800 | about | `sections.js` |
| News | 6 | 3:2 | 1200 x 800 | news-&lt;slug&gt; | `news.js` |
| Clubs | 4 | 3:2 | 1200 x 800 | club-&lt;slug&gt; | `clubs.js` |
| Gallery albums | 3 x 8 (6 to 24 each) | 3:2, grid shows squares | 1200 x 800 | &lt;album&gt;-1 to 8 | `gallery.js` |
| Video poster | 1 | 3:2, shown 16:9 | 1200 x 800 | video-poster | `gallery.js` |
| Portraits | 18 | square | - | `public/avatars/<avatar>.svg` | `people.js`, `alumni.js` |

The sample photos are about 1000px wide, which is soft on large screens; a school's own pictures should meet the sizes above.
Portraits are silhouettes drawn by `pnpm avatars` in the theme colours (delete a file to redraw it). Do not use a photograph
of a person as a sample portrait.
