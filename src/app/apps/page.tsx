import type { Metadata } from 'next'
import Link from 'next/link'
import { AppGrid } from '@/components/app-grid'
import { SectionHead } from '@/components/ui'
import { JsonLd } from '@/components/json-ld'
import store from '@/data/appstore.json'
import { hyperCasualEra } from '@/lib/archive'
import { getProjects } from '@/lib/projects'
import { appListSchema } from '@/lib/schema'

export const metadata: Metadata = {
  title: 'Apps',
  description: `${store.live} apps live on the App Store, built in Unity, Flutter and React Native — Arabic party games, German and Austrian exam prep, and productivity tools.`,
  alternates: { canonical: '/apps' },
}

export default async function AppsPage() {
  const projects = await getProjects()
  const writtenUp = new Set(
    projects.filter((p) => p.appStoreId).map((p) => p.appStoreId as string)
  )

  const featured = store.apps.filter((a) => writtenUp.has(a.id))
  const rest = store.apps.filter((a) => !writtenUp.has(a.id))

  const byGenre = rest.reduce<Record<string, number>>((acc, app) => {
    acc[app.genre] = (acc[app.genre] ?? 0) + 1
    return acc
  }, {})

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
      <JsonLd data={appListSchema()} />
      <header className="mb-10">
        <h1 className="display text-3xl sm:text-4xl">On the App Store</h1>
        <p className="mt-3 max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
          {store.live} apps currently live on the App Store, pulled from the store&rsquo;s
          own public listings on {store.syncedAt} — every tile below links to a real
          listing you can check. Mostly Arabic-first games and German-language exam prep,
          with a few tools.
        </p>
      </header>

      <section>
        <SectionHead label="Written up" aside={`${featured.length} of ${store.live}`} />
        <p className="mb-4 text-[0.8125rem] text-muted">
          These have a full project page with the reasoning behind them.
        </p>
        <div className="grid gap-2 sm:grid-cols-2">
          {featured.map((app) => {
            const project = projects.find((p) => p.appStoreId === app.id)!
            return (
              <Link
                key={app.id}
                href={`/projects/${project.slug}`}
                className="group flex items-start gap-3 border border-rule bg-raised p-3 transition-colors hover:border-accent"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={app.icon}
                  alt=""
                  width={48}
                  height={48}
                  className="size-12 shrink-0 rounded-[11px] border border-rule"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.8125rem] transition-colors group-hover:text-accent">
                    {project.title}
                  </p>
                  <p className="mt-1 truncate text-left text-micro text-faint" dir="auto">
                    {app.name}
                  </p>
                </div>
                <span className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                  →
                </span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="mt-14">
        <SectionHead
          label="Also on the store"
          aside={Object.entries(byGenre)
            .sort((a, b) => b[1] - a[1])
            .map(([genre, n]) => `${genre.toLowerCase()} ${n}`)
            .join(' · ')}
        />
        <AppGrid apps={rest} />
      </section>

      <section className="mt-14">
        <SectionHead label="Delisted" aside={hyperCasualEra.years} />
        <div className="border border-rule bg-raised p-5">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
            {hyperCasualEra.count} Unity hyper-casual titles shipped between{' '}
            {hyperCasualEra.years} and have since been taken down. Listed here for the
            record, not as a claim. Two were later taken back into testing and have pages.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 text-micro text-faint">
            {hyperCasualEra.titles.map((title) =>
              title.slug ? (
                <Link
                  key={title.name}
                  href={`/projects/${title.slug}`}
                  className="text-muted underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent"
                >
                  {title.name}
                </Link>
              ) : (
                <span key={title.name}>{title.name}</span>
              )
            )}
          </p>
        </div>
      </section>
    </div>
  )
}
