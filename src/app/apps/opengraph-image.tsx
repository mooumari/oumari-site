import store from '@/data/appstore.json'
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Apps — Mo Oumari'

export default async function Image() {
  return renderOg({
    command: 'ls apps/ --live',
    title: 'Apps',
    subtitle: `${store.live} apps live on the App Store — Arabic party games, German exam prep, and productivity tools.`,
    stack: ['Flutter', 'Unity', 'Swift'],
  })
}
