import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Now — Mo Oumari'

export default async function Image() {
  return renderOg({
    command: 'cat now.md',
    title: 'Now',
    subtitle: 'What I am building this month, and what is next in the queue.',
  })
}
