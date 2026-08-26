import store from '@/data/appstore.json'
import { OG_CONTENT_TYPE, OG_SIZE, renderOg } from '@/lib/og'
import { getProject, getProjects } from '@/lib/projects'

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
  if (!project) return renderOg({ command: 'ls projects', title: 'Not found', subtitle: '' })

  const icon = project.appStoreId
    ? store.apps.find((a) => a.id === project.appStoreId)?.icon
    : undefined

  return renderOg({
    command: `cat ${project.slug}.md`,
    title: project.title,
    subtitle: project.tagline,
    status: project.status,
    kind: project.kind,
    year: project.year,
    stack: [...project.stack],
    icon,
  })
}
