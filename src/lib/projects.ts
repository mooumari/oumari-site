import { readFile, readdir } from 'node:fs/promises'
import path from 'node:path'
import matter from 'gray-matter'
import type { Project, ProjectMeta } from './project-types'

export * from './project-types'

const CONTENT_DIR = path.join(process.cwd(), 'content', 'projects')

let cache: Project[] | null = null

export async function getProjects(): Promise<Project[]> {
  if (cache) return cache

  const files = (await readdir(CONTENT_DIR)).filter((f) => f.endsWith('.mdx'))

  const projects = await Promise.all(
    files.map(async (file) => {
      const raw = await readFile(path.join(CONTENT_DIR, file), 'utf8')
      const { data, content } = matter(raw)
      return {
        ...(data as Omit<ProjectMeta, 'slug'>),
        slug: file.replace(/\.mdx$/, ''),
        body: content,
      } satisfies Project
    })
  )

  projects.sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) return a.featured ? -1 : 1
    if ((a.order ?? 99) !== (b.order ?? 99)) return (a.order ?? 99) - (b.order ?? 99)
    return b.year.localeCompare(a.year)
  })

  cache = projects
  return projects
}

export async function getProject(slug: string): Promise<Project | undefined> {
  return (await getProjects()).find((p) => p.slug === slug)
}

export async function getFeatured(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.featured)
}
