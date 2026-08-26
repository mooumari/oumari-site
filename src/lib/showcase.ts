import { getProjectCards } from './projects'
import type { Kind, ProjectCardData } from './project-types'
import hues from '@/data/colors.json'
import store from '@/data/appstore.json'

/**
 * The homepage is built out of artwork, not out of prose. Everything here
 * answers one question per project: what is the best thing we can show?
 */

export type TileMedia =
  | { kind: 'video'; src: string; poster: string }
  | { kind: 'image'; src: string }
  /** No artwork exists for this project — the tile is set in type instead. */
  | { kind: 'mark' }

export type Tile = {
  slug: string
  title: string
  tagline: string
  kind: Kind
  year: string
  href: string
  icon?: string
  appStoreId?: string
  media: TileMedia
  /** Hue and saturation lifted from the project's own icon, or null if it has none. */
  hue: { h: number; s: number } | null
}

const HUES = hues as Record<string, { h: number; s: number }>

/**
 * Tiles are a fixed 4:5 — the shape the gameplay clips were exported at.
 * Everything else is cover-cropped to match, so the grid never jitters.
 * Ordered by how well each source survives that crop: a clip is the whole
 * point, a phone screenshot loses its edges but stays readable, and a 2:1
 * store banner is cropped so hard it becomes a texture, so it comes last.
 */
function pickMedia(project: ProjectCardData): TileMedia {
  const clip = project.gallery?.find((g) => g.src.endsWith('.mp4') && g.poster)
  if (clip) return { kind: 'video', src: clip.src, poster: clip.poster! }

  const still = project.gallery?.find((g) => !g.src.endsWith('.mp4'))
  if (project.screenshots?.length) return { kind: 'image', src: project.screenshots[0] }
  if (still) return { kind: 'image', src: still.src }

  const appShot = project.appStoreId
    ? store.apps.find((a) => a.id === project.appStoreId)?.screenshots?.[0]
    : undefined
  if (appShot) return { kind: 'image', src: appShot }

  if (project.feature) return { kind: 'image', src: project.feature }
  return { kind: 'mark' }
}

export async function getTiles(): Promise<Tile[]> {
  const projects = await getProjectCards()
  return projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    tagline: project.tagline,
    kind: project.kind,
    year: project.year,
    href: `/projects/${project.slug}`,
    icon: project.icon,
    appStoreId: project.appStoreId,
    media: pickMedia(project),
    hue: HUES[project.slug] ?? null,
  }))
}

/**
 * The five that open the site. Hand-picked rather than derived: this is the
 * one place on the page where the order is an editorial claim, and it should
 * not silently change when a project's year or status is edited.
 *
 * Anything without real artwork is dropped instead of shown as a type-set
 * placeholder — the stage is the argument that the work is worth looking at,
 * so a slot with nothing to look at defeats it.
 */
const STAGE = ['motionforge', 'commander-run', 'shadda', 'draw-protector', 'space-swordsman']

export async function getStage(): Promise<Tile[]> {
  const tiles = await getTiles()
  const bySlug = new Map(tiles.map((t) => [t.slug, t]))

  const picked = STAGE.map((slug) => bySlug.get(slug)).filter(
    (t): t is Tile => Boolean(t) && t!.media.kind !== 'mark'
  )
  // Top up from anything with a clip, so a renamed slug cannot empty the stage.
  const filler = tiles.filter((t) => t.media.kind === 'video' && !picked.includes(t))
  return [...picked, ...filler].slice(0, 5)
}

export type Shelf = { id: string; label: string; note: string; href: string; tiles: Tile[] }

/**
 * The Apps shelf is built from the live App Store listings rather than from
 * project pages, because only nine of the twenty-three have a page of their
 * own — a shelf of seven under a heading that says twenty-three is a lie the
 * visitor can count.
 */
async function storeTiles(): Promise<Tile[]> {
  const projects = await getTiles()
  const byAppId = new Map(
    projects.filter((t) => t.appStoreId).map((t) => [t.appStoreId!, t])
  )

  return store.apps.map((app) => {
    const project = byAppId.get(app.id)
    return {
      slug: project?.slug ?? `app-${app.id}`,
      title: app.name,
      tagline: project?.tagline ?? app.genre,
      kind: 'apps' as Kind,
      year: (project?.year ?? app.released.slice(0, 4)) as string,
      // An app without a case study still goes somewhere useful.
      href: project?.href ?? app.url,
      icon: app.icon,
      media: app.screenshots?.length
        ? ({ kind: 'image', src: app.screenshots[0] } as TileMedia)
        : ({ kind: 'image', src: app.icon } as TileMedia),
      hue: project?.hue ?? null,
    }
  })
}

export async function getShelves(): Promise<Shelf[]> {
  const tiles = await getTiles()
  const of = (...kinds: Kind[]) => tiles.filter((t) => kinds.includes(t.kind))

  const games = of('games')
  const apps = await storeTiles()
  const tools = of('tools', 'engines', 'ai')

  return [
    {
      id: 'games',
      label: 'Games',
      note: 'Card and party games, and one long run of prototypes',
      href: '/projects',
      tiles: games,
    },
    {
      id: 'apps',
      label: 'On the App Store',
      note: 'Live right now, games included',
      href: '/apps',
      tiles: apps,
    },
    {
      id: 'tools',
      label: 'Tools & engines',
      note: 'The things underneath the things',
      href: '/projects',
      tiles: tools,
    },
  ].filter((shelf) => shelf.tiles.length > 0)
}

export type WallIcon = { key: string; src: string; name: string; href: string; hue: { h: number; s: number } | null }

/**
 * Every icon that exists, in one grid. Projects first, then the App Store
 * listings that have no project page of their own, deduplicated so an app
 * that is both does not appear twice.
 */
export async function getIconWall(): Promise<WallIcon[]> {
  const tiles = await getTiles()
  const seen = new Set<string>()

  const fromProjects: WallIcon[] = []
  for (const tile of tiles) {
    if (!tile.icon) continue
    fromProjects.push({ key: tile.slug, src: tile.icon, name: tile.title, href: tile.href, hue: tile.hue })
    seen.add(tile.icon)
  }

  const fromStore: WallIcon[] = store.apps
    .filter((app) => !seen.has(app.icon))
    .map((app) => ({ key: app.id, src: app.icon, name: app.name, href: '/apps', hue: null }))

  return [...fromProjects, ...fromStore]
}
