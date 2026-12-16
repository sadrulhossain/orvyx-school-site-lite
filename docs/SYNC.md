# Sync with the template

Template: https://github.com/sadrulhossain/gd-business-site-lite-starter (git remote `upstream`, push disabled).

Policy: sync only theme tokens and shared components, by copying the files by hand. No merges, no rebases and no
cherry-picks from `upstream`.

| What | Path (same in both repos) |
|------|---------------------------|
| Theme tokens | `src/styles/base.css`, `src/styles/portal.css` |
| Shared components | `src/components/*` |

## Record
| Date | Template ref | Template commit | Note |
|------|--------------|-----------------|------|
| 2026-12-16 | main | 1485b165bf84db7adf0cdcf1edada8655f52c6c6 | Initial clone, phase S0 (tag v1.0.0 is older than this commit) |
| 2026-12-16 | - | - | Phase S7: nothing copied since S0. The kit has changed shared components and added `src/components/pages/`, so compare before copying any file over. |
