# Terms

Wording map from the template to this kit.

| Template | School kit |
|----------|-----------|
| services | academic levels (`academics.js`) |
| team | people (`people.js`) |
| testimonials | alumni (`alumni.js`) |
| FAQ | admission FAQ |
| call-to-action band | quick actions and tiles |
| LocalBusiness | School structured data |

Words that must disappear from the whole repo by phase S7: service, client, booking, quote, pricing, business,
LocalBusiness. In prose, say "school" for the buyer of the site.

## Exceptions (`node scripts/check-words.js`; awaiting approval)
A literal zero is not possible. These are not counted:
- this file and `docs/SYNC.md` (template repository names), `CLAUDE.md` (the working rules), `docs/IMAGE_CREDITS.md`
  (source addresses), the check script and its test, and the lock file;
- the file name `CLIENT_HANDOVER.md`;
- the `services:` key in `docker-compose.yml`;
- the `'use client'` directive that React requires in interactive components.
