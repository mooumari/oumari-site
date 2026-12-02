import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { archiveTotals, featuredCount } from '@/lib/creatives'
import { site } from '@/lib/site'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `Ad creatives — ${site.name}`

export default async function Image() {
  return renderOg({
    eyebrow: `${archiveTotals.videos + featuredCount} ad videos · best IPM ${Math.round(archiveTotals.bestIpm)}`,
    title: 'Ad creatives',
    subtitle: 'Video ads for mobile games, with the install numbers each one earned in paid tests.',
  })
}
