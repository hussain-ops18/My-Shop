# Tooling

Rule: keep few tools, one source of truth.

| Job | Tool | Notes |
|---|---|---|
| Code editor | VS Code | |
| Version control | Git + GitHub (private repo) | commit after every working step |
| Docs (source of truth) | Markdown files in `docs/` | read by AI tools directly |
| Reading/linking docs | Obsidian (optional) | open `docs/` as a vault, do not duplicate files |
| Business notes | Notion | shop owner interviews, pricing experiments, pitch. Not specs |
| Tasks / sprints | Linear (free) | one team "My Shop"; archive done issues. Fallback: GitHub Projects |
| Backend | Supabase | dev project now, Pro later |
| App builds | Expo + EAS | development builds |
| Crashes | Sentry | at pilot |
| Product analytics | PostHog | at pilot |
| Design | UI board in Claude; Figma later if needed | |

## Working loop
1. Pick the top issue in Linear.
2. Read `docs/PROGRESS.md`.
3. Build one small step, run it, confirm it works.
4. Commit. Update PROGRESS.md. Move the issue.
