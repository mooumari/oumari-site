import store from '@/data/appstore.json'
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { site } from '@/lib/site'
import { getTiles, type Tile } from '@/lib/showcase'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `${site.name} — ${site.tagline}`

/** A game with a clip is the best thing to put in the grid; a mark is the worst. */
function rank(tile: Tile) {
  return (tile.media.kind === 'video' ? 2 : 0) + (tile.kind === 'games' ? 1 : 0)
}

export default async function Image() {
  // Six pieces of local artwork, tiled — the homepage wall at card scale.
  const artGrid = (await getTiles())
    // Game clips first. Featured order fills the grid with editor screenshots,
    // and clip order alone leads with the two dark tool reels — neither is what
    // this card should be showing.
    .sort((a, b) => rank(b) - rank(a))
    // A clip's own src is an mp4; its poster is the frame worth showing.
    .map((tile) =>
      tile.media.kind === 'video'
        ? tile.media.poster
        : tile.media.kind === 'image'
          ? tile.media.src
          : undefined
    )
    .filter((src): src is string => Boolean(src) && !src!.startsWith('http'))
    .slice(0, 6)

  return renderOg({
    artGrid,
    eyebrow: `${store.live} live on the App Store`,
    title: site.name,
    subtitle: `Unity game & app developer in Vienna. ${store.live} apps live on the App Store, 38 games shipped — Arabic party games, German exam prep, and a game engine in Rust.`,
    stack: ['Rust', 'Flutter', 'TypeScript', 'Unity'],
  })
}
