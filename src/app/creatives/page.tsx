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
  fmtInt,
  topPerformers,
} from '@/lib/creatives'

const total = archiveTotals.videos + featuredCount
const allGames = new Set([...archive.map((c) => c.game), ...featured.map((f) => f.game)]).size

export const metadata: Metadata = {
  title: 'Ad creatives',
  description: `${total} video ads for mobile games, from hook variants and playables to ${archiveTotals.videos} creatives tested in paid campaigns, with the IPM and CPI each one earned.`,
  alternates: { canonical: '/creatives' },
}

export default function CreativesPage() {
  const top = topPerformers(12, 2)
  const groups = archiveByGame()

  return (
    <div className="mx-auto max-w-6xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow={`${total} ad videos · ${allGames} games · ${fmtInt(archiveTotals.installs)} paid installs`}
        title="Video ads for mobile games, and the install numbers they brought back."
        lede="The archive is the ads I made for my own hyper-casual games and tested with real spend through Homa. Best first: the newest work, then the creatives that won their tests, then everything else."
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
        {/* ── Proven in market ── */}
        <section className="mb-16">
          <SectionHead label="Best in paid tests" aside="ranked by IPM · max 2 per game" />
          <p className="-mt-2 mb-6 max-w-2xl text-fine leading-relaxed text-faint">
            IPM is installs per 1,000 impressions: how often an ad turns a view into a player.
            Only creatives with at least $40 of spend and 40 installs are ranked here, so one lucky
            day cannot top the list. Tap any ad to watch it with its full numbers.
          </p>
          <CreativeGrid items={top} rank />
        </section>

        {/* ── Everything ── */}
        <section className="mb-20">
          <SectionHead
            label="The whole archive"
            aside={`${archiveTotals.videos} videos · ${archiveTotals.games} games · 2021–2023`}
          />
          <p className="-mt-2 mb-8 max-w-2xl text-fine leading-relaxed text-faint">
            Every video creative from my Homa test campaigns (Android, mostly US), grouped by game
            and best game first. Names follow concept and variant: C2 · V6 is the sixth variant of
            the second idea, which is how most of the wins were found.
          </p>
          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.slug} id={g.slug} className="scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="display text-lg">{g.game}</h3>
                  <span className="tnum text-micro text-faint">
                    {g.creatives.length} video{g.creatives.length === 1 ? '' : 's'}
                    {g.bestIpm != null ? ` · best IPM ${Math.round(g.bestIpm)}` : ''}
                    {g.installs ? ` · ${fmtInt(g.installs)} installs` : ''}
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
        Archive figures are exactly as the ad network reported them, summed across every campaign a
        video ran in; a dash means it never reported that number. The games themselves are on{' '}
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
    [String(Math.round(archiveTotals.bestIpm)), 'best IPM'],
    [`$${fmtInt(archiveTotals.spend)}`, 'paid test spend'],
    [fmtInt(archiveTotals.installs), 'installs'],
    [String(total), 'videos'],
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
