import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { site } from '@/lib/site'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `Now — ${site.name}`

export default async function Image() {
  return renderOg({
    eyebrow: 'What I am building',
    title: 'Now',
    subtitle: 'What I am building this month, and what is next in the queue.',
  })
}
