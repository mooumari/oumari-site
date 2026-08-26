import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { JsonLd } from '@/components/json-ld'
import { HeroClip, MediaGrid, PhoneStrip } from '@/components/media'
import { Chip, SectionHead, StatusDot } from '@/components/ui'
import store from '@/data/appstore.json'
import { getProject, getProjects } from '@/lib/projects'
import { breadcrumbSchema, projectSchema } from '@/lib/schema'
import { pickPortraitMedia } from '@/lib/showcase'

type Params = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.tagline },
  }
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const project = await getProject(slug)
  if (!project) notFound()

  const projects = await getProjects()
  const index = projects.findIndex((p) => p.slug === slug)
  const next = projects[(index + 1) % projects.length]

  const storeApp = project.appStoreId
    ? store.apps.find((a) => a.id === project.appStoreId)
    : undefined

  // Store artwork when the app is listed, otherwise a local icon from the repo.
  const iconSrc = project.icon ?? storeApp?.icon
  // App Store listings bring their own screenshots; everything else declares
  // them in frontmatter. Both render as the same strip.
  const allShots = storeApp?.screenshots ?? project.screenshots ?? []
  const shotSource = storeApp ? 'App Store' : 'Google Play'

  // The page leads with the best thing there is to look at, so whatever ends up
  // in the header is taken out of the strip and the grid below it — the same
  // image twice reads as a mistake rather than as emphasis.
  const hero = pickPortraitMedia(project)
  const heroSrc = hero.kind === 'mark' ? undefined : hero.src
  const shots = allShots.filter((src) => src !== heroSrc)
  const gallery = (project.gallery ?? []).filter((item) => item.src !== heroSrc)

  const links = [
    ...(storeApp ? [{ label: 'App Store', href: storeApp.url }] : []),
    ...(project.links ?? []),
  ]

  return (
    <article className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
      {projectSchema(project).map((node, i) => (
        <JsonLd key={i} data={node} />
      ))}
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Projects', path: '/projects' },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
      <Link
        href="/projects"
        className="text-sm text-faint transition-colors hover:text-accent"
      >
        ← All projects
      </Link>

      <header
        className={`mt-6 grid gap-7 border-b border-rule pb-9 ${
          hero.kind === 'mark'
            ? ''
            : `lg:items-center lg:gap-10 ${
                // A 4:5 clip and a 9:19.5 phone screenshot want different
                // widths to end up roughly the same height beside the title.
                hero.kind === 'video'
                  ? 'lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)]'
                  : 'lg:grid-cols-[minmax(0,248px)_minmax(0,1fr)]'
              }`
        }`}
      >
        {hero.kind !== 'mark' && (
          <div className="overflow-hidden rounded-lg border border-rule bg-sunken">
            {hero.kind === 'video' ? (
              <HeroClip
                src={hero.src}
                poster={hero.poster}
                alt={`${project.title} gameplay`}
              />
            ) : (
              <Image
                src={hero.src}
                alt={`${project.title} screenshot`}
                width={900}
                height={1950}
                className="w-full"
                unoptimized
              />
            )}
          </div>
        )}

        <div className="min-w-0 max-w-3xl">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <StatusDot status={project.status} />
          <span className="text-micro text-faint">{project.kind}</span>
          <span className="text-micro text-faint tabular-nums">{project.year}</span>
          {project.source === 'private' && (
            <span className="text-micro text-faint">source · private</span>
          )}
        </div>

        <div className="mt-4 flex items-start gap-4">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt=""
              width={64}
              height={64}
              className="size-16 shrink-0 rounded-[14px] border border-rule"
              unoptimized
            />
          )}
          <div className="min-w-0">
            <h1 className="display text-3xl leading-tight sm:text-4xl">{project.title}</h1>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
              {project.tagline}
            </p>
          </div>
        </div>

        {project.role && (
          <p className="mt-5 text-micro text-faint">Role · {project.role}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>

        {links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ring-1 ring-rule transition-colors hover:ring-ink"
              >
                {link.label}
                <span className="text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                  ↗
                </span>
              </a>
            ))}
          </div>
        )}
        </div>
      </header>

      {project.feature && (
        // The store banner, at the top where a banner belongs. 1000x500 source,
        // so the intrinsic size is declared to keep it from shifting layout.
        <Image
          src={project.feature}
          alt={`${project.title} store banner`}
          width={1000}
          height={500}
          className="mt-8 w-full max-w-3xl border border-rule bg-raised"
          unoptimized
        />
      )}

      {project.metrics && project.metrics.length > 0 && (
        <div
          className={`grid max-w-3xl gap-px border-x border-b border-rule bg-rule sm:grid-cols-3 ${
            project.feature ? '' : 'mt-8 border-t'
          }`}
        >
          {project.metrics.map((metric) => (
            <div key={metric.label} className="bg-raised px-4 py-4">
              <p className="text-micro tracking-[0.1em] uppercase text-faint">
                {metric.label}
              </p>
              <p className="mt-1.5 text-[0.9375rem] text-accent">{metric.value}</p>
            </div>
          ))}
        </div>
      )}

      {storeApp && (
        <p className="mt-4 text-micro text-faint">
          Live since {storeApp.released} · v{storeApp.version} · updated{' '}
          {storeApp.updated}
          {storeApp.rating
            ? ` · ${storeApp.rating.toFixed(1)} ★ (${storeApp.ratingCount})`
            : ''}
        </p>
      )}

      {/* Store screenshots come from the sync — no frontmatter needed. */}
      {shots.length > 0 && (
        <section className="mt-12">
          <SectionHead
            label="Screens"
            aside={`${shots.length} from the ${shotSource} listing${
              shots.length > 3 ? ' · scroll →' : ''
            }`}
          />
          <PhoneStrip
            items={shots.map((src, i) => ({
              src,
              alt: `${project.title} screenshot ${i + 1}`,
            }))}
          />
        </section>
      )}

      {gallery.length > 0 && (
        <section className="mt-12">
          <SectionHead label={shots.length > 0 ? 'More' : 'Demo'} />
          <MediaGrid items={gallery} />
        </section>
      )}

      <div className="prose-terminal mt-12 max-w-3xl">
        <MDXRemote source={project.body} />
      </div>

      <nav className="mt-20 border-t border-rule pt-5">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-baseline gap-3 text-[0.8125rem]"
        >
          <span className="text-micro text-faint">next</span>
          <span className="transition-colors group-hover:text-accent">{next.title}</span>
          <span className="ml-auto text-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
            →
          </span>
        </Link>
      </nav>
    </article>
  )
}
