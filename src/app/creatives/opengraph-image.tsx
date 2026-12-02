import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { archiveTotals, featuredCount } from '@/lib/creatives'
import { site } from '@/lib/site'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `Ad creatives — ${site.name}`

export default async function Image() {
  return renderOg({
    eyebrow: `${archiveTotals.videos + featuredCount} ad videos · ${archiveTotals.games + 2} games`,
    title: 'Ad creatives',
    subtitle: 'Video ads for mobile games: hook variants, win and fail endings, a playable, and the archive.',
  })
}
