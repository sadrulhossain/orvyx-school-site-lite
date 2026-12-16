# Phases

Tick a phase only when it is finished and committed.

| Done | # | Phase | Session |
|------|---|-------|---------|
| [x] | S0 | Clone the template, new identity, terminology map | SS1 |
| [x] | S1 | School content model, dummy data, navigation | SS1 |
| [ ] | S2 | Theme, header, footer, dummy logo and brand script | SS2 |
| [ ] | S3 | Home page | SS2 |
| [ ] | S4 | About, people, academic, admission and downloads | SS3 |
| [ ] | S5 | Notices, news, clubs, achievements, results, gallery, alumni, contact | SS3 |
| [ ] | S6 | Placeholder images and credits | SS4 |
| [ ] | S7 | SEO, quality gates, release documents, tag | SS4 |

## Open checks
- axe: all 14 page scans fail on `label-content-name-mismatch` (language switcher labels, from the template). Fix in S2.
  The other 10 browser tests pass.
- Lighthouse performance was below the floor of 95 in S0 (52-83 under Docker on this machine); not re-measured in S1.
- Image scan (2026-12-16): nginx 1.30.6 has HIGH/CRITICAL findings fixed in 1.30.7; the node image needs the Alpine
  OpenSSL and BusyBox updates. Pins in docs/VERSIONS.md are unchanged.
