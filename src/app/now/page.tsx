import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader, SectionHead, StatusDot } from '@/components/ui'
import { getProjects } from '@/lib/projects'

export const metadata: Metadata = {
  title: 'Now',
  description: 'What Mohammad Oumari is building this month — a Rust game engine, an LLM stack, and whatever ships next.',
  alternates: { canonical: '/now' },
}

/**
 * Edit this by hand when the focus changes. A /now page that silently goes
 * stale is worse than not having one — the date is the honesty mechanism.
 */
const UPDATED = '2026-08-26'

const FOCUS = [
  {
    slug: 'mirage',
    what: 'Engine core and the scripting pipeline — getting the node graph and the TypeScript subset to compile to the same op vector.',
  },
  {
    slug: 'my-ai',
    what: 'Past Milestone 1 with all four gates passed. Training engine next.',
  },
  {
    slug: 'motionforge',
    what: 'Holding the staged pipeline discipline while the feature surface grows.',
  },
  {
    slug: 'shadda',
    what: 'Just shipped to the App Store. Watching how five games on one table behave with real players.',
  },
]

export default async function NowPage() {
  const projects = await getProjects()

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow={`Updated ${UPDATED}`}
        title="Four things have my attention this month."
        lede="This page is edited by hand. If the date above is stale, so is everything under it."
      />

      <div className="prose-terminal mt-8">
        <p>
          In Vienna. Building four things at once, which is either focus or the lack of
          it depending on the week.
        </p>
      </div>

      <section className="mt-12">
        <SectionHead label="Active" />
        <ul className="space-y-2">
          {FOCUS.map((item) => {
            const project = projects.find((p) => p.slug === item.slug)
            if (!project) return null
            return (
              <li key={item.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block border border-rule bg-raised p-4 transition-colors hover:border-accent"
                >
                  <div className="flex items-baseline gap-3">
                    <StatusDot status={project.status} label={false} />
                    <span className="text-sm transition-colors group-hover:text-accent">
                      {project.title}
                    </span>
                    <span className="ml-auto text-micro text-faint">{project.kind}</span>
                  </div>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                    {item.what}
                  </p>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="mt-12">
        <SectionHead label="Open to" />
        <div className="border border-rule bg-raised p-5 text-[0.8125rem] leading-relaxed text-muted">
          <p>
            Contract and full-time work in game development, Flutter, or Rust systems
            work. Also happy to talk to anyone building for Arabic or German-speaking
            markets — that&rsquo;s where most of my shipping experience is.
          </p>
        </div>
      </section>
    </div>
  )
}
