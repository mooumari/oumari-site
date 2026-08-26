import store from '@/data/appstore.json'
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { getProject, getProjects } from '@/lib/projects'
import { pickPortraitMedia } from '@/lib/showcase'

export const size = OG_SIZE
export const contentType = OG_CONTENT_TYPE
export const alt = 'Project'

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return renderOg({ eyebrow: 'Not found', title: 'Not found', subtitle: '' })

  const icon = project.appStoreId
    ? store.apps.find((a) => a.id === project.appStoreId)?.icon
    : undefined

  // The card leads with the same artwork the page does.
  const media = pickPortraitMedia(project)
  const art =
    media.kind === 'video' ? media.poster : media.kind === 'image' ? media.src : undefined

  return renderOg({
    eyebrow: `${project.kind} · ${project.year}`,
    title: project.title,
    subtitle: project.tagline,
    status: project.status,
    kind: project.kind,
    year: project.year,
    stack: [...project.stack],
    icon,
    art,
  })
}
