# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev       # start dev server (defaults to :3000)
npm run build     # production build
npm run lint      # ESLint
```

## Architecture

Single-page portfolio for Sam Han (Chief AI Officer, The Washington Post). One scrollable page with anchor-linked sections: `#hero → #about → #experience → #skills → #projects → #contact`.

**Data layer** — all editable content lives in [`data/`](data/):
- `experience.ts` — typed `ExperienceItem[]` array; add/edit roles here
- `projects.ts` — typed project cards
- `skills.ts` — skill pill groups

**Section components** ([`components/sections/`](components/sections/)) consume those data files and are imported in order in [`app/page.tsx`](app/page.tsx). Each section is a `"use client"` component using Framer Motion for scroll-reveal animations.

**Styling** — Tailwind CSS v4 (PostCSS plugin). Color tokens are inline hex values matching the spec palette: `#0A0F1E` (bg), `#111827` (surface), `#3B82F6` (accent), `#60A5FA` (accent hover), `#F9FAFB` (text), `#6B7280` (muted). CSS vars are defined in [`app/globals.css`](app/globals.css).

**Nav** — [`components/nav/Navbar.tsx`](components/nav/Navbar.tsx) is a fixed top bar; transparent → solid on scroll.

**Headshot** — `/public/headshot.jpg`; Hero falls back to "SH" initials if the file is missing.

## GitHub & version control

**Remote:** `https://github.com/mmmshan/portfolio`

```bash
# Stage and commit
git add <files>
git commit -m "description of change"
git push

# Check status / diff
git status
git diff
```

Always run `npm run build` before pushing to confirm the build passes. Lint with `npm run lint` if editing component or data files.

### Branch workflow

| Branch | Purpose |
|---|---|
| `main` | Production — never commit directly |
| `develop` | Staging — all feature work merges here first |
| `feature/*` | New work — branch off `develop` |
| `hotfix/*` | Urgent production fixes — branch off `main` |

```bash
# Start a feature
git checkout develop && git checkout -b feature/my-feature

# Finish a feature: merge into develop
git checkout develop && git merge feature/my-feature

# Promote to production
git checkout main && git merge develop

# Hotfix: branch off main, then merge back to both
git checkout main && git checkout -b hotfix/my-fix
# ... fix ...
git checkout main && git merge hotfix/my-fix
git checkout develop && git merge hotfix/my-fix
```

### Commit discipline

- **One logical change per commit** — don't bundle unrelated edits
- **Commit and push after every meaningful unit of work** — never let completed work sit uncommitted
- **Always `git push` after committing** so GitHub stays in sync with local state
- Write messages that explain what changed and why (e.g. `"add Marriott dates to experience data"` not `"update"`)
- Stable but incomplete work: prefix with `WIP:` (e.g. `WIP: partial skills section redesign`)

## Pending content (from SITE_SPEC.md)

- Exact dates for Marriott, Persistent Systems, Sears Holdings, and WP Engineering Director roles
- Skills list expansion (PyTorch, TensorFlow, cloud platforms, etc.)
- Project GitHub/demo links and final project list
- Email address for Contact section
