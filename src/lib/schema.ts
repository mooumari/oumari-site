import store from '@/data/appstore.json'
import type { Project } from './project-types'
import { site } from './site'

/**
 * Schema.org payloads. Everything here is derived from real content or from the
 * App Store sync — nothing is invented to satisfy a rich-result shape. Where a
 * figure is missing (an unrated app, an unpriced one) the property is omitted
 * rather than defaulted, because a wrong value is worse than an absent one.
 */

type StoreApp = (typeof store.apps)[number]

const PERSON_ID = `${site.url}/#person`

/** The identity every other node points back at. */
export function personSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: site.name,
    url: site.url,
    email: `mailto:${site.email}`,
    jobTitle: site.role,
    // A Person entity with an image is what Google can put in a knowledge panel.
    image: `${site.url}/portrait.webp`,
    description: site.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Vienna',
      addressCountry: 'AT',
    },
    // sameAs is what ties these profiles to one entity in Google's index.
    sameAs: site.socials
      .filter((s) => s.href.startsWith('http'))
      .map((s) => s.href),
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: 'en',
    publisher: { '@id': PERSON_ID },
  }
}

/** iTunes genre names map cleanly enough onto schema.org's category vocabulary. */
const APP_CATEGORY: Record<string, string> = {
  Games: 'GameApplication',
  Education: 'EducationalApplication',
  Productivity: 'BusinessApplication',
  Utilities: 'UtilitiesApplication',
  Lifestyle: 'LifestyleApplication',
  Entertainment: 'EntertainmentApplication',
}

export function appSchema(app: StoreApp, description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    description,
    url: app.url,
    installUrl: app.url,
    image: app.icon,
    operatingSystem: 'iOS',
    applicationCategory: APP_CATEGORY[app.genre] ?? 'MobileApplication',
    softwareVersion: app.version,
    datePublished: app.released || undefined,
    dateModified: app.updated || undefined,
    inLanguage: app.languages,
    author: { '@id': PERSON_ID },
    ...(app.price !== null && app.currency
      ? {
          offers: {
            '@type': 'Offer',
            price: app.price,
            priceCurrency: app.currency,
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
    // Only real ratings. An unrated app simply has no aggregateRating.
    ...(app.rating !== null && app.ratingCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: app.rating,
            ratingCount: app.ratingCount,
          },
        }
      : {}),
  }
}

/**
 * A project page describes a piece of work. When that work is a live app we
 * emit SoftwareApplication too, since that is the node Google can turn into an
 * app rich result.
 */
export function projectSchema(project: Project) {
  const app = project.appStoreId
    ? store.apps.find((a) => a.id === project.appStoreId)
    : undefined

  const article = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    '@id': `${site.url}/projects/${project.slug}#work`,
    name: project.title,
    headline: project.title,
    description: project.tagline,
    url: `${site.url}/projects/${project.slug}`,
    author: { '@id': PERSON_ID },
    creator: { '@id': PERSON_ID },
    keywords: project.stack.join(', '),
    dateCreated: project.year,
    ...(app ? { image: app.icon } : {}),
  }

  return app ? [article, appSchema(app, project.tagline)] : [article]
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  }
}

/** The /apps index, as a list of the real things it links to. */
export function appListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Apps by ${site.name}`,
    numberOfItems: store.apps.length,
    itemListElement: store.apps.map((app, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: app.url,
      name: app.name,
    })),
  }
}
