# Phases

Tick a phase only when it is finished and committed.

| Done | # | Phase | Session |
|------|---|-------|---------|
| [x] | S0 | Clone the template, new identity, terminology map | SS1 |
| [x] | S1 | School content model, dummy data, navigation | SS1 |
| [x] | S2 | Theme, header, footer, dummy logo and brand script | SS2 |
| [x] | S3 | Home page | SS2 |
| [x] | S4 | About, people, academic, admission and downloads | SS3 |
| [x] | S5 | Notices, news, clubs, achievements, results, gallery, alumni, contact | SS3 |
| [ ] | S6 | Placeholder images and credits | SS4 |
| [ ] | S7 | SEO, quality gates, release documents, tag | SS4 |

## Open checks
- Lighthouse performance 59-73 after S5 (floor 95), measured under Docker on this machine; SEO 100. Cause not yet investigated.
- Image scan (2026-12-16): nginx 1.30.6 has HIGH/CRITICAL findings fixed in 1.30.7; the node image needs the Alpine
  OpenSSL and BusyBox updates. Pins in docs/VERSIONS.md are unchanged.
