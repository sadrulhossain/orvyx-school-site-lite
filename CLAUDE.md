# orvyx-school-site-lite

Static, two-language school website kit: one Next.js site at the repo root, no backend, no database. It carries a dummy
school identity that is replaced for each school. Cut from the Lite starter template (see docs/SYNC.md).

## Stack
- Node 24 (patched tag), Next.js 16 App Router, static export only (`output: export`, no server, no middleware), React 19, Tailwind 4, TypeScript, pnpm (single package, no workspace)
- Zod validates src/data/*.js (content, x / x_2nd fields); sharp (scripts/images.js) turns content/images originals into WebP sizes; render pictures only with `src/components/Img.tsx`, never next/image
- nginx 1.30 preview in front of the dev server; Playwright for browser tests

## Layout
- `src/app/(default)` (default locale at the root) and `src/app/[locale]` (second locale) are thin routes (Home + one `[...slug]` each) over `src/lib/screens.tsx` (`listPages()` = visible sections); content in `src/data/*.js`, types in `src/lib/content.ts`
- Second-locale route files are named `*.l2.tsx` (see next.config.mjs): they are pages only when LOCALE_SUPPORTED has a second code, so a one-language site generates no second routes
- Bangla is the default language (`settings.default_language`): `x` fields are Bangla, `x_2nd` English
- `src/components`, `src/lib`, `src/messages`, `src/styles` (theme tokens)
- Logo: only `content/brand/logo.png`; `pnpm brand` writes `public/brand/` from it
- `public/`, `e2e/`, `docker/` (node dev script, nginx preview), `scripts/`, `docs/`

## Docker and env
- Containers: `school-site-lite-<tech>` (node, build, nginx, e2e), via COMPOSE_PROJECT_NAME
- Root `.env` (from `.env.example`) holds Docker and shared settings only; no app secrets in it beyond placeholders
- Ports, env-configured: SCHOOL_DEV_PORT=28410 (Next dev), SCHOOL_PREVIEW_PORT=28490 (nginx preview of ./out); both bound to 127.0.0.1; check with `sh scripts/check-ports.sh`

## Commands (docker compose, no Makefile; see README)
- Dev server: `docker compose up -d --build node`; build: `docker compose run --rm --no-deps build`; preview: `docker compose --profile preview up -d --build nginx`; e2e and Lighthouse via the `e2e` profile (preview up); other checks listed in README
- Where a phase prompt says `make check`, run every check listed in README

## Data and content rules
- Sample data only. No real school, staff or student data in any folder where an AI tool runs; blank forms only.
- Every name, address, phone and figure is invented and marked sample. No text, name, number, image, file, logo or code is copied from any website.
- People portraits are generated silhouettes, never photographs. Public notices may name staff, never students; result tables hold totals only.
- Nothing is sent to an outside service. The built site makes no request to a third-party host. No forms, no server features.

## Rules
1) One phase at a time; read only this file, the phase row in docs/PHASES.md and the files it names.
2) No repo-wide exploring, no unrelated refactors, no dependency not listed in docs/VERSIONS.md.
3) Token saving: use quiet flags and `| tail -n 20`; never paste logs back; no screenshots unless the phase says so.
4) Run targeted checks while working; run every README check once at the end of a phase.
5) Sync with the template only by copying theme tokens and shared components (docs/SYNC.md).
6) Wording: follow docs/TERMS.md.
7) Finish: tick the phase in docs/PHASES.md, commit, reply in 8 lines or fewer (done, deviations, decisions needed),
   then STOP and wait for approval.

## Branches
- Feature branch per phase, cut from the updated `main`: `feature/phase-<phase no.>-<task name>`, lower-case, hyphenated
  (for example `feature/phase-s1-content-model`).

## Commits
- Plain messages: `phase SN: title` (for example `phase S0: clone and identity`).
- Never add any Claude signature, Co-Authored-By trailer, "Generated with" line, session link or attribution to
  commit messages, PR text, code, comments or files.
