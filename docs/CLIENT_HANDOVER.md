# School handover

**Site:** _school name_ · **Live address:** _https://..._ · **Handed over:** _date_

## What you have
A fast website with no admin login, no database and nothing to patch on the server. It is a set of files on your host.
Text and pictures change by editing a few content files and uploading the result.

## Changing things
| To change | Edit | Then |
|-----------|------|------|
| School name, phone, office hours, address, socials | `src/data/settings.js` | rebuild and upload |
| Page content, hide a section | the matching file in `src/data/` | rebuild and upload |
| Pictures | `content/images/` (jpg or png) | rebuild and upload |
| Colours | `src/styles/portal.css` | rebuild and upload |

Rebuild: `docker compose run --rm --no-deps build`. Upload the contents of the `out` folder to the host (see DEPLOY.md).
A mistake in the content files stops the build with a message saying which file and field, so nothing broken is published.

## Before going live
Everything shipped with the site is invented sample material. Work through REPLACE_BEFORE_DELIVERY.md first.

## Accounts and access (fill in)
- Domain registrar / DNS: _..._
- Hosting: _..._
- Source repository: _..._

## What this site does not do
No online application, no contact form, no login, no result lookup. Contact is by phone, WhatsApp, email and the map link.
If you need these, see UPGRADE.md.

## Care
- Renew the domain and hosting yearly.
- Once a quarter: rebuild (picks up security fixes) and re-run the checks in the README.
- Keep original photos; the site makes its own web sizes.

## Support
_Contact for changes and questions._
