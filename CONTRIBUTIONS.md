# Contributions and capstone development

## Project context

- **Repository:** [pnyakio/the-minds-at-zen](https://github.com/pnyakio/the-minds-at-zen)
- **Complete commit history:** [https://github.com/pnyakio/the-minds-at-zen/commits/main/](https://github.com/pnyakio/the-minds-at-zen/commits/main/)
- **Branch inspected:** `main`
- **HEAD at the time this document was prepared:** `7bb0f76` — merge of pull request `#1`, dated 6 December 2026
- **Capstone approach:** developed as an individual PLP Week 6 capstone, in small increments that preserve the existing Lovable frontend and deliver a testable public Shop/article API slice rather than implementing every planned product area.

The Git history is the evidence used below. Commit subjects and author identities are quoted from the repository; author metadata does not independently establish a person's identity or the exact work they performed.

## Selected commit history

| Commit | Date | Git author | Commit subject |
| --- | --- | --- | --- |
| [`7bb0f76`](https://github.com/pnyakio/the-minds-at-zen/commit/7bb0f76) | 2026-12-06 | `ANN NYAKIO` | Merge pull request `#1` from `pnyakio/feature/backend-integration` |
| [`ba8b056`](https://github.com/pnyakio/the-minds-at-zen/commit/ba8b056) | 2026-12-06 | `pnyakio` | `feat: integrate NestJS backend with MAZ frontend` |
| [`c31fdc6`](https://github.com/pnyakio/the-minds-at-zen/commit/c31fdc6) | 2026-11-22 | `Lovable` | `Add project README` |
| [`0ae3900`](https://github.com/pnyakio/the-minds-at-zen/commit/0ae3900) | 2026-11-19 | `gpt-engineer-app[bot]` | `Fix product card price row overflow on phones` |
| [`e064fe2`](https://github.com/pnyakio/the-minds-at-zen/commit/e064fe2) | 2026-11-19 | `gpt-engineer-app[bot]` | `MAZ stage 1: Zen Space, Shop, account screens, docs, theme and shop rule tests` |
| [`fe2674c`](https://github.com/pnyakio/the-minds-at-zen/commit/fe2674c) | 2026-11-18 | `gpt-engineer-app[bot]` | `Added Shop & Zen Space` |
| [`4f505b8`](https://github.com/pnyakio/the-minds-at-zen/commit/4f505b8) | 2026-11-17 | `gpt-engineer-app[bot]` | `Added MAZ project & first stage` |

This is a selected set of project milestones, not a complete list of all commits. The history also contains commits with generic subjects such as `Changes`; this document does not assign unverified details to those commits.

## Recorded author identities

The repository's `git shortlog -sne --all` output at inspection recorded these author identities:

- `pnyakio` — 25 commits
- `gpt-engineer-app[bot]` — 22 commits
- `ANN NYAKIO` — 1 commit
- `Lovable` — 2 entries with different author email identities

These are Git metadata counts, not a count of human collaborators. The history does not establish whether the `pnyakio` and `ANN NYAKIO` identities refer to the same person, and automation accounts should not be represented as human contributors.

## Development and verification approach

The implementation was organized around the existing frontend and its API boundary. The delivered backend scope is limited to public Shop category/product reads and published Zen article reads, with PostgreSQL persistence through Prisma. Other UI services remain mock-backed. The contribution process prioritizes focused changes, existing project conventions, and tests for implemented behavior; unimplemented areas are documented rather than presented as completed features.

For current setup and scope, see the root [README](README.md), [deployment guide](DEPLOYMENT.md), [frontend architecture](docs/ARCHITECTURE.md), [API integration notes](docs/API_INTEGRATION.md), and [backend setup](maz-api/README.md).
