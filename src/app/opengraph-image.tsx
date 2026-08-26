import store from '@/data/appstore.json'
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { site } from '@/lib/site'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `${site.name} — ${site.tagline}`

export default async function Image() {
  return renderOg({
    command: 'whoami',
    title: site.name,
    subtitle: `Unity game & app developer in Vienna. ${store.live} apps live on the App Store, 38 games shipped — Arabic party games, German exam prep, and a game engine in Rust.`,
    stack: ['Rust', 'Flutter', 'TypeScript', 'Unity'],
  })
}
