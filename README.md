# oumari-site

Personal portfolio — Next.js App Router, TypeScript, Tailwind v4, MDX content.

```bash
npm run dev      # http://localhost:3000
npm run build
npm run sync:appstore   # refresh live App Store data
```

## Adding a project

Drop a file in `content/projects/<slug>.mdx`. The frontmatter is the whole API:

```mdx
---
title: Project Name
tagline: One sentence. Shows on cards and as the page subtitle.
kind: apps | games | engines | tools | ai
status: shipped | building | archived
source: public | private
year: "2026"
featured: true        # optional — puts it on the homepage
order: 3              # optional — sort weight within featured
appStoreId: "6799288055"   # optional — pulls icon, rating, dates automatically
role: Solo — what you did
stack: ["Rust", "wgpu"]
links:
  - { label: "GitHub", href: "https://..." }
metrics:
  - { label: "Throughput", value: "8.9 TFLOP/s" }
gallery:
  - { src: "/shots/name.png", alt: "..." }
---

Markdown body. `##` headings render as terminal-style section rules.
```

No registry to update — the file is the entry. `content/projects/mirage.mdx` is the
fullest example.

## App Store data

`src/data/appstore.json` is generated. To refresh it — after shipping an app, or when
ratings change:

1. Add the new app's ID to `scripts/app-ids.json`.
2. `npm run sync:appstore`.

It reads the **public** iTunes Lookup API, so no credentials are involved. Apps that
return nothing are reported as not publicly listed and left out of the live count —
that's how the delisted 2018–2021 Unity titles are handled.

Set `appStoreId` on a project's frontmatter to link it to its store entry; the project
page then shows the real icon, version, release date, and rating.

## Editing by hand

| What | Where |
| --- | --- |
| Name, email, socials, nav | `src/lib/site.ts` |
| Homepage stat tiles | `STATS` in `src/app/page.tsx` |
| Hero boot-sequence text | `LINES` in `src/components/boot.tsx` |
| Bio, timeline, skills | `src/app/about/page.tsx` |
| What you're building now | `FOCUS` and `UPDATED` in `src/app/now/page.tsx` |
| Archive table, delisted apps | `src/lib/archive.ts` |
| Colours, type, prose styles | `src/app/globals.css` |

## Design notes

Light is the default theme; dark is opt-in and stored in `localStorage`. Colours are
CSS custom properties on `:root` and `:root[data-theme="dark"]` — never define a colour
only inside the dark block.

There is exactly one animation with personality (the hero `whoami`). Keep it that way.
Everything respects `prefers-reduced-motion`.

## Deploy

Push to a Git remote and import on Vercel. No environment variables needed — every
build is fully static.
