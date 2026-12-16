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
| [x] | S6 | Placeholder images and credits | SS4 |
| [ ] | S7 | SEO, quality gates, release documents, tag | SS4 |

## Open checks
- S7 gate not met (2026-12-16): Lighthouse performance 62-85 with default settings, SEO 100. The run machine is slow and shared
  (benchmark 255-860; runs vary by about 10 points). Without the extra CPU slowdown: notice pages 99-100, gallery 85-95,
  home 87-90. Re-run `scripts/lighthouse.sh` on an idle machine or a deployed copy.
- No v1.0.0 tag until that passes.
- Wording exceptions in docs/TERMS.md await approval. Bangla text needs a native reader.
- "No text from any external website" cannot be checked by script: the text was written for this kit; photos are credited.
