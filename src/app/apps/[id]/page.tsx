import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/json-ld'
import { PhoneStrip } from '@/components/media'
import { SectionHead } from '@/components/ui'
import store from '@/data/appstore.json'
import { getProjects } from '@/lib/projects'
import { appSchema, breadcrumbSchema } from '@/lib/schema'

type Params = { params: Promise<{ id: string }> }

/**
 * A listing page for an app that is live but has no case study written for it
 * yet. Everything on it comes from the App Store's own public listing, so it
 * stays true without anyone maintaining it — and a visitor who clicks an app
 * on this site lands on this site rather than being thrown to the store.
 */
async function unwritten() {
  const projects = await getProjects()
  const writtenUp = new Set(projects.map((p) => p.appStoreId).filter(Boolean))
  return store.apps.filter((app) => !writtenUp.has(app.id))
}

export async function generateStaticParams() {
  return (await unwritten()).map((app) => ({ id: app.id }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params
  const app = store.apps.find((a) => a.id === id)
  if (!app) return {}
  const summary = app.description.split('\n')[0].slice(0, 155)
  return {
    title: app.name,
    description: summary,
    alternates: { canonical: `/apps/${app.id}` },
    openGraph: { title: app.name, description: summary, images: [app.icon] },
  }
}

export default async function AppPage({ params }: Params) {
  const { id } = await params
  const app = (await unwritten()).find((a) => a.id === id)
  if (!app) notFound()

  const shots = [...app.screenshots, ...app.ipadScreenshots]
  const facts = [
    { label: 'Released', value: app.released },
    { label: 'Updated', value: app.updated },
    { label: 'Version', value: app.version },
    {
      label: 'Price',
      value: app.price === 0 ? 'Free' : app.price ? `${app.price} ${app.currency}` : '—',
    },
    { label: 'Languages', value: app.languages.join(' · ') || '—' },
    ...(app.rating !== null && app.ratingCount > 0
      ? [{ label: 'Rating', value: `${app.rating.toFixed(1)} ★ (${app.ratingCount})` }]
      : []),
  ]

  return (
    <article className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
      <JsonLd data={appSchema(app, app.description.split('\n')[0])} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Apps', path: '/apps' },
          { name: app.name, path: `/apps/${app.id}` },
        ])}
      />
      <Link href="/apps" className="text-sm text-faint transition-colors hover:text-accent">
        ← All apps
      </Link>

      <header className="mt-6 grid gap-7 border-b border-rule pb-9 lg:grid-cols-[minmax(0,248px)_minmax(0,1fr)] lg:items-center lg:gap-10">
        {shots[0] && (
          <div className="overflow-hidden rounded-lg border border-rule bg-sunken">
            <Image
              src={shots[0]}
              alt={`${app.name} screenshot`}
              width={900}
              height={1950}
              className="w-full"
              unoptimized
            />
          </div>
        )}

        <div className="min-w-0 max-w-3xl">
          <p className="label text-faint">On the App Store · {app.genre}</p>

          <div className="mt-4 flex items-start gap-4">
            <Image
              src={app.icon}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-[14px] border border-rule"
              unoptimized
            />
            <h1 className="display text-3xl leading-tight sm:text-4xl" dir="auto">
              {app.name}
            </h1>
          </div>

          {/* No case study exists for this one, and saying so is better than
              letting the page imply there is more here than there is. */}
          <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
            Live on the App Store. There is no write-up for this one yet — what
            follows is the listing itself.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-90"
            >
              View on the App Store
              <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                ↗
              </span>
            </a>
          </div>
        </div>
      </header>

      <dl className="mt-8 grid max-w-3xl gap-px border border-rule bg-rule sm:grid-cols-3">
        {facts.map((fact) => (
          <div key={fact.label} className="bg-raised px-4 py-4">
            <dt className="label text-faint">{fact.label}</dt>
            <dd className="tnum mt-1.5 text-[0.9375rem] text-ink">{fact.value}</dd>
          </div>
        ))}
      </dl>

      {shots.length > 1 && (
        <section className="mt-12">
          <SectionHead
            label="Screens"
            aside={`${shots.length - 1} more from the listing${
              shots.length > 4 ? ' · scroll →' : ''
            }`}
          />
          <PhoneStrip
            items={shots.slice(1).map((src, i) => ({
              src,
              alt: `${app.name} screenshot ${i + 2}`,
            }))}
          />
        </section>
      )}

      <section className="mt-12 max-w-3xl">
        <SectionHead label="From the listing" aside={`as of ${store.syncedAt}`} />
        <p
          dir="auto"
          className="text-[0.9375rem] leading-relaxed whitespace-pre-line text-muted"
        >
          {app.description}
        </p>
      </section>

      <nav className="mt-20 border-t border-rule pt-5">
        <Link href="/apps" className="text-sm text-muted transition-colors hover:text-accent">
          ← Every app on the store
        </Link>
      </nav>
    </article>
  )
}
