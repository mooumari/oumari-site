import archiveData from '@/data/creatives.json'
import { GAME_ORDER, LOOKS_FIRST, SHOWCASE } from '@/lib/creative-picks'

/**
 * Video ads, the newest work first and then the archive, ordered by eye (see creative-picks.ts).
 *
 * The archive is every video creative from my Homa Lab test campaigns (Android, 2021–2023),
 * deduplicated by file. No test metrics are published: they are the ad network's data, and the
 * page is ordered by how the ads look rather than how they tested.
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
}

export const archive = archiveData as ArchiveCreative[]

export const archiveVideo = (c: ArchiveCreative) => `${MEDIA}/archive/${c.id}.mp4`
export const archivePoster = (c: ArchiveCreative) => `${MEDIA}/archive/${c.id}.jpg`

const byId = new Map(archive.map((c) => [c.id, c]))
const lookRank = new Map(LOOKS_FIRST.map((id, i) => [id, i]))

/** Unpicked videos follow in concept and variant order, the order they were made in. */
const byConcept = (a: ArchiveCreative, b: ArchiveCreative) =>
  (a.concept ?? 99) - (b.concept ?? 99) || (a.variant ?? 99) - (b.variant ?? 99) || a.seconds - b.seconds

/** The hand-picked lead shelf, in the order it was picked. */
export function showcase() {
  return SHOWCASE.map((id) => byId.get(id)).filter((c): c is ArchiveCreative => c != null)
}

export interface GameGroup {
  game: string
  slug: string
  creatives: ArchiveCreative[]
  years: number[]
}

/** Every game in the hand-picked order; inside a game the picked videos lead, in their order. */
export function archiveByGame(): GameGroup[] {
  const groups = new Map<string, ArchiveCreative[]>()
  for (const c of archive) groups.set(c.game, [...(groups.get(c.game) ?? []), c])
  const gameRank = (g: string) => {
    const i = GAME_ORDER.indexOf(g)
    return i === -1 ? GAME_ORDER.length : i
  }
  return [...groups.entries()]
    .sort(([a], [b]) => gameRank(a) - gameRank(b))
    .map(([game, creatives]) => ({
      game,
      slug: creatives[0].gameSlug,
      creatives: [...creatives].sort(
        (a, b) =>
          (lookRank.get(a.id) ?? Infinity) - (lookRank.get(b.id) ?? Infinity) || byConcept(a, b)
      ),
      years: [...new Set(creatives.map((c) => c.year).filter((y): y is number => y != null))].sort(),
    }))
}

export const archiveTotals = {
  videos: archive.length,
  games: new Set(archive.map((c) => c.game)).size,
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
    playable: '/experiments/hungry-hole',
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
    playable: '/experiments/crowd-titan',
  },
  {
    slug: 'stretch-multiply',
    game: 'Stretch & Multiply',
    year: 2026,
    title: 'A fail cut, and the playable',
    pitch:
      'I first made ads for this game in 2023 (they are in the archive below). This time it is ' +
      'a fail video, and a single-file playable ad: the format networks actually serve.',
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


export const cutLabel = (c: ArchiveCreative) =>
  c.concept != null ? `Concept ${c.concept} · V${c.variant}` : c.name
