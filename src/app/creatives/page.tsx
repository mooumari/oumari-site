import type { Metadata } from 'next'
import Link from 'next/link'
import { CreativeGrid, CreativeViewer, LoopVideo } from '@/components/creatives'
import { PageHeader, SectionHead } from '@/components/ui'
import {
  archive,
  archiveByGame,
  archiveTotals,
  featured,
  featuredCount,
  featuredPoster,
  featuredVideo,
  showcase,
} from '@/lib/creatives'

const total = archiveTotals.videos + featuredCount
const allGames = new Set([...archive.map((c) => c.game), ...featured.map((f) => f.game)]).size

export const metadata: Metadata = {
  title: 'Ad creatives',
  description: `${total} video ads for mobile games, from hook variants and playables to ${archiveTotals.videos} creatives tested in paid user-acquisition campaigns.`,
  alternates: { canonical: '/creatives' },
}

export default function CreativesPage() {
  const top = showcase()
  const groups = archiveByGame()

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow={`${total} ad videos · ${allGames} games · 2021–2026`}
        title="Video ads for mobile games, from the hook to the end card."
        lede="The archive is the ads I made for my own hyper-casual games and tested in paid campaigns through Homa. Best first: the newest work, then my pick of the archive, then everything else."
        aside={<Stats />}
      />

      {/* ── Newest work ── */}
      <section className="mb-16">
        <SectionHead label="Newest work" aside="2026 · Unity · 1080×1920" />
        <div className="space-y-12">
          {featured.map((f) => (
            <article key={f.slug} className="grid gap-6 lg:grid-cols-[17rem_1fr] lg:gap-10">
              <div>
                <p className="label text-accent">{f.game}</p>
                <h3 className="display mt-2.5 text-2xl">{f.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-muted">{f.pitch}</p>
                {f.playable ? (
                  <a
                    href={f.playable}
                    className="group mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-paper transition-opacity hover:opacity-90"
                  >
                    Play the playable ad
                    <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </a>
                ) : null}
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {f.cuts.map((cut) => (
                  <li key={cut.key}>
                    <LoopVideo
                      src={featuredVideo(cut.key)}
                      poster={featuredPoster(cut.key)}
                      label={`${f.game}, ${cut.label}`}
                    />
                    <p className="mt-2.5 text-fine font-medium text-ink">{cut.label}</p>
                    <p className="mt-1 text-fine leading-relaxed text-faint">{cut.note}</p>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <CreativeViewer>
        {/* ── Picked by eye ── */}
        <section className="mb-16">
          <SectionHead label="Best of the archive" aside="picked by eye" />
          <p className="-mt-2 mb-6 max-w-2xl text-fine leading-relaxed text-faint">
            The twelve I would show first, chosen for how they look and how fast they hook. Tap any
            ad to watch it.
          </p>
          <CreativeGrid items={top} />
        </section>

        {/* ── Everything ── */}
        <section className="mb-20">
          <SectionHead
            label="The whole archive"
            aside={`${archiveTotals.videos} videos · ${archiveTotals.games} games · 2021–2023`}
          />
          <p className="-mt-2 mb-8 max-w-2xl text-fine leading-relaxed text-faint">
            Every video creative from my Homa test campaigns (Android, mostly US), grouped by game,
            best-looking games and videos first. Names follow concept and variant: C2 · V6 is the
            sixth variant of the second idea. Most ideas went through several cuts before one
            stuck.
          </p>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.slug} id={g.slug} className="scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="display text-lg">{g.game}</h3>
                  <span className="tnum text-micro text-faint">
                    {g.creatives.length} video{g.creatives.length === 1 ? '' : 's'}
                    {g.years.length ? ` · ${g.years.join(', ')}` : ''}
                  </span>
                </div>
                <CreativeGrid items={g.creatives} dense initial={12} />
              </div>
            ))}
          </div>
        </section>
      </CreativeViewer>

      <p className="mb-16 border-t border-rule pt-6 text-fine leading-relaxed text-faint">
        Every archive video ran in a paid test campaign with Homa. The games themselves are on{' '}
        <Link
          href="/projects"
          className="text-ink underline decoration-rule underline-offset-4 hover:text-accent hover:decoration-accent"
        >
          /projects
        </Link>
        .
      </p>
    </div>
  )
}

function Stats() {
  const stats: [string, string][] = [
    [String(total), 'videos'],
    [String(allGames), 'games'],
    [String(featured.find((f) => f.slug === 'hungry-hole')?.cuts.length ?? 0), 'hook variants'],
    [String(featured.filter((f) => f.playable).length), 'playable ads'],
  ]
  return (
    <dl className="grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-rule bg-rule sm:grid-cols-4">
      {stats.map(([v, k]) => (
        <div key={k} className="flex flex-col-reverse bg-raised px-4 py-3">
          <dt className="label mt-1 text-faint">{k}</dt>
          <dd className="tnum text-2xl text-ink">{v}</dd>
        </div>
      ))}
    </dl>
  )
}
