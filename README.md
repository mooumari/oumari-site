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
  - { src: "/shots/name.mp4", alt: "...", poster: "/shots/name.jpg", shape: "hero" }
---

Markdown body. `##` headings render as display-face section headings.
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

Set `appStoreId` on a project's frontmatter to link it to its store entry. The project
page then shows the real icon, version, release date, rating, **and the store
screenshots** — no `gallery` needed. Cards in list views pick up the icon too.

Screenshot and icon URLs are rewritten to a larger mzstatic size token
(`900x0w.webp` / `512x512bb.webp`) at sync time — the API only returns thumbnails.

## Media

`gallery` handles images and video from `public/shots/<slug>/`:

- **Images and short clips** render in a two-column grid. Clips loop silently on
  their own.
- **`poster`** marks a clip as long-form: it waits behind a still with real controls
  and `preload="none"`, so a multi-megabyte reel never downloads unasked. Use it for
  anything over a few seconds.
- **`shape: "hero"`** spans the full grid width.
- Reduced-motion never autoplays anything.

Compress before committing — the FlutterMotion showreel went 29 MB → 556 KB:

```bash
ffmpeg -i in.mp4 -vf "scale='min(1280,iw)':-2" -c:v libx264 -crf 30 -preset slow \
  -an -movflags +faststart public/shots/<slug>/clip.mp4
ffmpeg -ss 3 -i clip.mp4 -frames:v 1 -q:v 3 public/shots/<slug>/clip-poster.jpg
```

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

## The Homa / Google Play set

Thirty-four hyper-casual titles I built and tested with Homa between 2021 and
2023 have pages under `content/projects/`, generated from two private exports
that are **not** in this repo and should not be: a Homa Lab export and a Google
Play Console export.

What was taken from them: game names, submission years, genre tags, icons,
feature graphics, phone screenshots, store descriptions, and one to three ad
creatives each. What was deliberately left out: app tokens, bundle and package
names, Play Console URLs, the developer ID, Homa staff names, and every campaign
metric — spend, eCPI, conversions, retention. Those are commercial data, not
portfolio material.

Titles are the names the games actually shipped under on Google Play, not Homa's
internal ones, so five differ (`Hungry Shark` shipped as **Hungry Fish**). One
store typo is not reproduced: `Back Togther` reads `Back Together` here.

Store descriptions are quoted with their `Grab the new exciting … for FREE!`
lead-in stripped — that opening is boilerplate across the set and is also where
the listings' one factual error lives (Bridge Number's calls itself a boxing
game). The `FEATURES` block is dropped for the same reason: 24 of the listings
carry it word for word.

All 34 are gone from Google Play — 33 removed, 1 suspended — so no page links to
a store. Years came from each game's stated submission date where present, and
otherwise from the cuid timestamp embedded in its game ID, using a decoder
checked against all 22 known dates first.

Clips are the ad creatives as they ran, caption bar included, re-encoded to
540px H.264 (~30 MB for 30 clips, down from 2.8 GB of source). Ten games have no
clip because no creative survived the Homa export, and one (Squid Road) has no
Play assets because its listing was suspended; those pages say so rather than
implying media exists.

## Social preview images

Every page generates its own 1200×630 Open Graph card at build time — the same
look as the site, with the app icon on project pages that have
an `appStoreId`. There is nothing to maintain: a new project gets a card the
moment its MDX file exists.

The renderer lives in `src/lib/og.tsx`; each route opts in with an
`opengraph-image.tsx` beside its `page.tsx`.

Two constraints are worth knowing before editing it, because both fail quietly
rather than loudly:

- **Only characters JetBrains Mono covers get drawn.** Anything else makes
  satori fetch a fallback font mid-build, which fails the build or renders
  nothing. `src/lib/og-text.ts` folds common typography (`⇄` → `<->`, curly
  quotes → straight) and strips non-Latin runs, so the Arabic in a tagline is
  dropped from the *image* only — `og:description` still carries it in full.
- **No webp.** Satori's image decoder skips it and leaves an empty box. Store
  icons are rewritten to `.png` on the way in; on-page icons stay webp.

To check a card, run `npm run build && npm start` and open
`/projects/<slug>/opengraph-image`.

## Deploy

Push to a Git remote and import on Vercel. No environment variables needed — every
build is fully static.

## The redesign, and the two open choices

The first pass described the work instead of showing it: the homepage carried no
imagery at all, while the repo held 57 icons, 27 clips and 189 screenshots. The
current design is built out of that artwork.

Two things are deliberately still in the tree and must be removed once chosen:

- **Two homepages.** `/` is the shelf (a featured playlist, then category rails,
  then the icon wall). `/alt` is the wall (a mosaic of clips behind the
  introduction). `/alt` is `noindex`.
- **Two palettes.** `data-mood="cabinet"` is the default: near-monochrome chrome
  with every hue borrowed from the artwork itself. `data-mood="green"` keeps the
  phosphor accent from the first pass. Both live in `globals.css`.

`src/components/preview-bar.tsx` switches between all four combinations. Deleting
it, the losing page and the losing mood's token block is the whole cleanup.

### Colours come from the icons

`scripts/extract-colors.mjs` samples each project icon and writes the hue and
saturation it is built around to `src/data/colors.json`. Only hue and saturation
are stored — lightness is chosen per theme in CSS, because a colour lifted off a
neon game icon is unreadable on a light ground and the same colour darkened for
light is invisible on a dark one. Re-run it after adding artwork; a project with
no icon falls back to the interface colour rather than to grey.
