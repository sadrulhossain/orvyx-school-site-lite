# Phases

Tick a phase only when it is finished and committed.

| Done | # | Phase | Session |
|------|---|-------|---------|
| [x] | S0 | Clone the template, new identity, terminology map | SS1 |
| [ ] | S1 | School content model, dummy data, navigation | SS1 |
| [ ] | S2 | Theme, header, footer, dummy logo and brand script | SS2 |
| [ ] | S3 | Home page | SS2 |
| [ ] | S4 | About, people, academic, admission and downloads | SS3 |
| [ ] | S5 | Notices, news, clubs, achievements, results, gallery, alumni, contact | SS3 |
| [ ] | S6 | Placeholder images and credits | SS4 |
| [ ] | S7 | SEO, quality gates, release documents, tag | SS4 |

## Open checks (found in S0, inherited from the template)
- axe: all 22 page scans fail on `label-content-name-mismatch` (language switcher labels). 11 other browser tests pass.
- Lighthouse performance 52-83 (floor 95) on this machine under Docker; SEO 100.
- Image scan (2026-12-16): nginx 1.30.6 has HIGH/CRITICAL findings fixed in 1.30.7; the node image needs the Alpine
  OpenSSL and BusyBox updates. Pins in docs/VERSIONS.md are unchanged.
