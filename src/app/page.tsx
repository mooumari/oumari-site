import Link from 'next/link'
import { AppGrid } from '@/components/app-grid'
import { BootSequence } from '@/components/boot'
import { ProjectCard } from '@/components/project-card'
import { CommandLink, SectionHead, StatusDot } from '@/components/ui'
import store from '@/data/appstore.json'
import { getProjectCards } from '@/lib/projects'
import { site } from '@/lib/site'

const STATS = [
  { value: String(store.live), label: 'apps live on the App Store' },
  { value: '5', label: 'languages shipped in production' },
  { value: '3', label: 'engines written from scratch' },
]

export default async function Home() {
  const projects = await getProjectCards()
  const featured = projects.filter((p) => p.featured)
  const building = projects.filter((p) => p.status === 'building').slice(0, 4)

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-16">
      <section>
        <BootSequence />

        <div className="mt-5 flex flex-wrap gap-2.5">
          <CommandLink href="/projects">see the work</CommandLink>
          <CommandLink href={`mailto:${site.email}`} external>
            get in touch
          </CommandLink>
        </div>
      </section>

      <section className="mt-14 grid gap-px border border-rule bg-rule sm:grid-cols-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="bg-raised px-4 py-5">
            <p className="text-2xl tabular-nums text-accent">{stat.value}</p>
            <p className="mt-1 text-micro leading-relaxed text-faint">{stat.label}</p>
          </div>
        ))}
      </section>

      <section className="mt-16">
        <SectionHead label="selected work" aside={<Link href="/projects" className="hover:text-accent">all projects →</Link>} />
        <div className="grid gap-2 sm:grid-cols-2">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHead
          label="currently building"
          aside={<Link href="/now" className="hover:text-accent">/now →</Link>}
        />
        <ul className="border border-rule bg-raised">
          {building.map((project) => (
            <li key={project.slug} className="border-b border-rule last:border-b-0">
              <Link
                href={`/projects/${project.slug}`}
                className="group flex items-baseline gap-3 px-4 py-3 transition-colors hover:bg-accent-soft"
              >
                <StatusDot status={project.status} label={false} />
                <span className="text-[0.8125rem] transition-colors group-hover:text-accent">
                  {project.title}
                </span>
                <span className="hidden flex-1 truncate text-micro text-faint sm:block">
                  {project.tagline}
                </span>
                <span className="ml-auto text-micro text-faint">{project.kind}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <SectionHead
          label="on the app store"
          aside={
            <Link href="/apps" className="hover:text-accent">
              all {store.live} →
            </Link>
          }
        />
        <AppGrid apps={store.apps.slice(0, 6)} />
      </section>
    </div>
  )
}
