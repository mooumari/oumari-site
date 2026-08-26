import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { site } from '@/lib/site'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `About — ${site.name}`

export default async function Image() {
  return renderOg({
    eyebrow: 'Vienna, Austria',
    title: 'About',
    subtitle: site.description,
    stack: ['Vienna', 'game dev', 'Arabic + German'],
  })
}
