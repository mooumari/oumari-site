import archiveData from '@/data/creatives.json'

/**
 * Video ads, the newest hand-picked work first and then everything that went
 * through a paid test.
 *
 * The archive is the export of the Homa Lab test campaigns (Android, US/WW, 2021–2023): every
 * creative that had a video attached, deduplicated by file, with the numbers the ad network
 * reported. Nothing here is estimated — a blank means the network never supplied the figure.
 *
 * The video files are far too heavy for the repo, so they live in R2 behind media.mooumari.com,
 * transcoded for the web (archive at 480×600, the newer reels at 720×1280).
 */
export const MEDIA = 'https://media.mooumari.com/creatives'

export interface ArchiveCreative {
  id: string
  game: string
  gameSlug: string
  /** The file name the creative was uploaded under: GAME_C<concept>_V<variant>_… */
  name: string
  concept: number | null
  variant: number | null
  year: number | null
  seconds: number
  /** Installs per 1,000 impressions, aggregated over every campaign the video ran in. */
  ipm: number | null
  /** Cost per install, USD. */
  cpi: number | null
  /** Click-through rate, %. Only some campaigns reported it. */
  ctr: number | null
  spend: number | null
  installs: number | null
  tests: number
}

export const archive = archiveData as ArchiveCreative[]

export const archiveVideo = (c: ArchiveCreative) => `${MEDIA}/archive/${c.id}.mp4`
export const archivePoster = (c: ArchiveCreative) => `${MEDIA}/archive/${c.id}.jpg`

/**
 * A creative counts as proven only once it has bought real traffic. Below this, a single lucky
 * install swings the IPM by double digits, and ranking on it would be ranking on noise.
 */
const MIN_SPEND = 40
const MIN_INSTALLS = 40

export const isProven = (c: ArchiveCreative) =>
  c.ipm != null && (c.spend ?? 0) >= MIN_SPEND && (c.installs ?? 0) >= MIN_INSTALLS

const byIpm = (a: ArchiveCreative, b: ArchiveCreative) =>
  (b.ipm ?? -1) - (a.ipm ?? -1) || (b.installs ?? 0) - (a.installs ?? 0)

/** The best performers, at most `perGame` from any one game so a single title cannot fill the shelf. */
export function topPerformers(count = 12, perGame = 2) {
  const taken = new Map<string, number>()
  const out: ArchiveCreative[] = []
  for (const c of archive.filter(isProven).sort(byIpm)) {
    const n = taken.get(c.game) ?? 0
    if (n >= perGame) continue
    taken.set(c.game, n + 1)
    out.push(c)
    if (out.length === count) break
  }
  return out
}

export interface GameGroup {
  game: string
  slug: string
  creatives: ArchiveCreative[]
  bestIpm: number | null
  installs: number
  years: number[]
}

/** Every game, ordered by its best reliable IPM; inside a game, best video first. */
export function archiveByGame(): GameGroup[] {
  const groups = new Map<string, ArchiveCreative[]>()
  for (const c of archive) groups.set(c.game, [...(groups.get(c.game) ?? []), c])
  return [...groups.entries()]
    .map(([game, creatives]) => {
      // Proven creatives first, then the ones whose IPM rests on too little spend to rank.
      const proven = creatives.filter(isProven).sort(byIpm)
      const rest = creatives.filter((c) => !isProven(c)).sort(byIpm)
      return {
        game,
        slug: creatives[0].gameSlug,
        creatives: [...proven, ...rest],
        bestIpm: proven[0]?.ipm ?? null,
        installs: creatives.reduce((sum, c) => sum + (c.installs ?? 0), 0),
        years: [...new Set(creatives.map((c) => c.year).filter((y): y is number => y != null))].sort(),
      }
    })
    .sort((a, b) => (b.bestIpm ?? -1) - (a.bestIpm ?? -1) || b.installs - a.installs)
}

export const archiveTotals = {
  videos: archive.length,
  games: new Set(archive.map((c) => c.game)).size,
  spend: archive.reduce((sum, c) => sum + (c.spend ?? 0), 0),
  installs: archive.reduce((sum, c) => sum + (c.installs ?? 0), 0),
  bestIpm: Math.max(...archive.filter(isProven).map((c) => c.ipm ?? 0)),
}

/* ── The newest work ─────────────────────────────────────────────────────── */

export interface FeaturedCut {
  key: string
  label: string
  note: string
}

export interface FeaturedCreative {
  slug: string
  game: string
  year: number
  title: string
  pitch: string
  cuts: FeaturedCut[]
  /** A playable version of the same ad, hosted on this site. */
  playable?: string
}

export const featuredVideo = (key: string) => `${MEDIA}/new/${key}.mp4`
export const featuredPoster = (key: string) => `${MEDIA}/new/${key}.jpg`

export const featured: FeaturedCreative[] = [
  {
    slug: 'hungry-hole',
    game: 'Hungry Hole',
    year: 2026,
    title: 'One gameplay, three hooks',
    pitch:
      'The gameplay is the same in all three. Only the first two seconds and the ending change, ' +
      'because the hook is what decides whether anyone sees the gameplay at all.',
    cuts: [
      {
        key: 'hungryhole-win-dancehook',
        label: 'Dance hook',
        note: 'Opens as a phone-filmed dance clip, then the hole swallows the dancer.',
      },
      {
        key: 'hungryhole-win-runhook',
        label: 'Run hook',
        note: 'A man flees the hole in street view, then it cuts to the city being eaten.',
      },
      {
        key: 'hungryhole-fail-chasehook',
        label: 'Chase hook · fail',
        note: '“Catch him!” The thief gets away, and the end card says so: “So close… can you?”',
      },
    ],
  },
  {
    slug: 'crowd-titan',
    game: 'Crowd Titan',
    year: 2026,
    title: 'Win and fail endings',
    pitch:
      'A gate runner with one decision in it: merge the crowd into titans now, or keep ' +
      'multiplying. The win cut lands the boss in the ×5 wall; the fail cut merges too early and ' +
      'leaves him on 1,800 HP.',
    cuts: [
      {
        key: 'crowdtitan-win',
        label: 'Win',
        note: 'Waits for the mega merge, three stars, boss kicked to the ×5 wall.',
      },
      {
        key: 'crowdtitan-fail',
        label: 'Fail',
        note: 'Merges early, boss survives: “So close!” sells the retry.',
      },
    ],
  },
  {
    slug: 'stretch-multiply',
    game: 'Stretch & Multiply',
    year: 2026,
    title: 'A fail cut, and the playable',
    pitch:
      'The original 2023 ad for this game reached an IPM of 51 over 456 installs. I rebuilt it ' +
      'as a fail video and as a single-file playable ad, the format networks actually serve.',
    cuts: [
      {
        key: 'stretchmultiply-fail',
        label: 'Fail',
        note: 'Aims wrong, the balls run dry, the friend stays caged.',
      },
    ],
    playable: '/experiments/stretch-multiply',
  },
]

export const featuredCount = featured.reduce((n, f) => n + f.cuts.length, 0)

/* ── Formatting ─────────────────────────────────────────────────────────── */

export const fmtUsd = (n: number | null, digits = 2) =>
  n == null ? '—' : `$${n.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`

export const fmtInt = (n: number | null) => (n == null ? '—' : Math.round(n).toLocaleString('en-US'))

export const cutLabel = (c: ArchiveCreative) =>
  c.concept != null ? `Concept ${c.concept} · V${c.variant}` : c.name
