import type { MetadataRoute } from 'next'
import store from '@/data/appstore.json'
import { getProjects } from '@/lib/projects'
import { site } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects()
  const writtenUp = new Set(projects.map((p) => p.appStoreId).filter(Boolean))
  const staticRoutes = ['', '/projects', '/creatives', '/experiments', '/apps', '/about', '/now']
  // The store sync is the most recent thing that changes site-wide content.
  const lastModified = store.syncedAt

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: project.featured ? 0.7 : 0.5,
    })),
    // Listing pages for the apps that have no case study of their own.
    ...store.apps
      .filter((app) => !writtenUp.has(app.id))
      .map((app) => ({
        url: `${site.url}/apps/${app.id}`,
        lastModified,
        changeFrequency: 'monthly' as const,
        priority: 0.4,
      })),
  ]
}
