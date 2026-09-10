import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/ui'
import { experiments } from '@/lib/experiments'

export const metadata: Metadata = {
  title: 'Experiments',
  description:
    'Things that run in your browser rather than things written about — speech to emoji captions, and whatever comes next.',
  alternates: { canonical: '/experiments' },
}

export default function ExperimentsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow={`${experiments.length} running · nothing leaves your browser`}
        title="Things I built to answer a question, left running so you can use them."
        lede="Not products. Each one is here because the working thing says more than a write-up about it would."
        aside={
          <p className="max-w-xl text-fine text-muted">
            The written work is on{' '}
            <Link
              href="/projects"
              className="text-ink underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              /projects
            </Link>
            . These open and run.
          </p>
        }
      />

      <ul className="grid gap-4 sm:grid-cols-2">
        {experiments.map((experiment) => (
          <li key={experiment.slug}>
            {/* A plain anchor, not next/link: the target is a static build served from
                public/, so client-side navigation would have nothing to route to. */}
            <a
              href={experiment.href}
              className="group flex h-full flex-col border border-rule bg-raised p-5 transition-colors hover:border-accent"
            >
              <div className="flex items-baseline gap-3">
                <h2 className="display text-xl transition-colors group-hover:text-accent">
                  {experiment.name}
                </h2>
                <span className="ml-auto tabular-nums text-micro text-faint">{experiment.year}</span>
              </div>
              <p className="mt-2.5 text-body leading-relaxed text-muted">{experiment.blurb}</p>
              <p className="mt-3 text-fine leading-relaxed text-faint">{experiment.detail}</p>
              <p className="mt-auto pt-5 flex items-baseline gap-3 text-micro text-faint">
                <span>{experiment.stack}</span>
                <span className="ml-auto text-accent">Open →</span>
              </p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
