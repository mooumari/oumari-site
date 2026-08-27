import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectGroups } from '@/components/project-groups'
import { PageHeader, SectionHead } from '@/components/ui'
import { archive, hyperCasualEra } from '@/lib/archive'
import { getTiles } from '@/lib/showcase'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Every project, with the artwork it shipped with — 38 Unity games, apps on the App Store, a game engine in Rust, and the tools underneath.',
  alternates: { canonical: '/projects' },
}

export default async function ProjectsPage() {
  // Featured order still wins, but a project with artwork outranks one without
  // inside it — otherwise the page opens with six typeset placeholders and the
  // work is below the fold.
  const projects = (await getTiles()).sort(
    (a, b) => Number(a.media.kind === 'mark') - Number(b.media.kind === 'mark')
  )

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow={`${projects.length} projects · ${archive.length} more in the archive`}
        title="Everything I have built, with the artwork it shipped with."
        lede="Most of the source is private. The write-ups are the substance, not the repo link."
        aside={
          <p className="max-w-xl text-fine text-muted">
            This is everything, shipped or not. The ones you can download today are on{' '}
            <Link
              href="/apps"
              className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              /apps
            </Link>
            , counted straight from the App Store.
          </p>
        }
      />

      <ProjectGroups projects={projects} />

      <section className="mt-20">
        <SectionHead label="Archive" aside={`${archive.length} more`} />
        <p className="mb-5 max-w-2xl text-fine leading-relaxed text-muted">
          Built, working, and not written up. Some shipped, some were tools and
          experiments that answered their question and stopped.
        </p>
        <table className="w-full text-[0.8125rem]">
          <thead>
            <tr className="border-b border-rule text-micro tracking-[0.1em] uppercase text-faint">
              <th className="py-2 pr-3 text-left font-medium">Project</th>
              <th className="py-2 pr-3 text-left font-medium">Year</th>
              <th className="hidden py-2 pr-3 text-left font-medium sm:table-cell">Stack</th>
              <th className="py-2 text-left font-medium">Note</th>
            </tr>
          </thead>
          <tbody>
            {archive.map((entry) => (
              <tr key={entry.name} className="border-b border-rule align-top">
                <td className="py-2.5 pr-3">{entry.name}</td>
                <td className="py-2.5 pr-3 tabular-nums text-faint">{entry.year}</td>
                <td className="hidden py-2.5 pr-3 text-faint sm:table-cell">{entry.stack}</td>
                <td className="py-2.5 text-muted">{entry.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-16">
        <SectionHead label="The hyper-casual era" aside={hyperCasualEra.years} />
        <div className="border border-rule bg-raised p-5">
          <p className="max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
            Before any of the above, {hyperCasualEra.count} Unity hyper-casual titles
            shipped to the App Store between {hyperCasualEra.years}. All have since been
            delisted, so most have nothing left to link to — but they are where I learned to
            finish and submit a build rather than keep polishing one.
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
