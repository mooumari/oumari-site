import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { site } from '@/lib/site'
import { getProjectCards } from '@/lib/projects'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = `Projects — ${site.name}`

export default async function Image() {
  const cards = await getProjectCards()
  return renderOg({
    eyebrow: `${cards.length} projects`,
    title: 'Projects',
    subtitle: `${cards.length} write-ups — apps, games, engines, tools and AI work, each with the stack and what it cost to build.`,
    stack: ['apps', 'games', 'engines', 'tools', 'ai'],
  })
}
