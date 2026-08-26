import type { Metadata } from 'next'
import Link from 'next/link'
import { ProjectFilters } from '@/components/project-filters'
import { SectionHead } from '@/components/ui'
import { archive, hyperCasualEra } from '@/lib/archive'
import { getProjectCards } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Games, apps, engines, and tools — from a Rust game engine to Arabic party games shipped on the App Store.',
  alternates: { canonical: '/projects' },
}

export default async function ProjectsPage() {
  const projects = await getProjectCards()

  return (
    <div className="mx-auto max-w-5xl px-5 pt-10 sm:px-8 sm:pt-14">
      <header className="mb-8">
        <h1 className="text-xl">
          <span className="text-accent">❯</span> ls projects
        </h1>
        <p className="mt-3 max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
          {projects.length} written up in full below. Most of the source is private —
          the write-ups are the substance, not the repo link.
        </p>
      </header>

      <ProjectFilters projects={projects} />

      <section className="mt-20">
        <SectionHead label="archive" aside={`${archive.length} more`} />
        <p className="mb-5 max-w-2xl text-[0.8125rem] leading-relaxed text-muted">
          Built, working, and not written up. Some shipped, some were experiments that
          answered their question and stopped.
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
        <SectionHead label="the hyper-casual era" aside={hyperCasualEra.years} />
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
