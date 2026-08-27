import type { Metadata } from 'next'
import Image from 'next/image'
import { Tile } from '@/components/tile'
import { PageHeader, SectionHead } from '@/components/ui'
import store from '@/data/appstore.json'
import { site } from '@/lib/site'
import { getTiles } from '@/lib/showcase'

export const metadata: Metadata = {
  title: 'About',
  description:
    'Mohammad Oumari — game and app developer in Vienna. In-house game dev, then fourteen hyper-casual Unity titles, now Arabic-first games, German exam prep, and engines written in Rust.',
  alternates: { canonical: '/about' },
}

const SKILLS = [
  { group: 'Languages', items: ['C#', 'TypeScript', 'Dart', 'Rust', 'Swift', 'Python'] },
  { group: 'Game', items: ['Unity', 'Godot', 'Unreal Engine', 'Babylon.js', 'wgpu'] },
  { group: 'App & web', items: ['Flutter', 'React', 'Next.js', 'Node.js', 'Expo', 'Tauri'] },
  { group: 'AI', items: ['Claude', 'Codex', 'RAG', 'Transformers', 'Neural nets', 'Custom LLMs'] },
  { group: 'Design', items: ['Blender', 'Photoshop', 'Affinity Designer'] },
]

const TIMELINE = [
  {
    period: '2026',
    years: [2026, 2026],
    kinds: ['engines', 'ai', 'tools'],
    title: 'Engines and models',
    body: 'Mirage, an AI-native game engine in Rust. MotionForge, a Rust motion renderer. local-ai, an LLM stack with no framework under it. The year of building the layer below the apps.',
  },
  {
    period: '2025 – 2026',
    years: [2025, 2026],
    kinds: ['apps', 'games'],
    title: 'Arabic and German markets',
    body: 'Twenty-plus Flutter apps shipped: Arabic party games and puzzles, German and Austrian exam prep, translation and bureaucracy tools. Built for people the App Store mostly forgets.',
  },
  {
    period: '2021 – 2023',
    years: [2021, 2023],
    kinds: ['games'],
    title: 'Shipping at volume',
    body: 'Thirty-four hyper-casual games, each finished and published, with real user-acquisition spend put behind them through Homa. Most were retired by the numbers inside a couple of weeks — that was the model. The fastest education available in what makes someone tap once and then tap again.',
  },
  {
    period: '2018 – 2021',
    title: 'The hyper-casual era',
    body: 'Fourteen Unity titles on the App Store. All since delisted. Where I learned that finishing is a separate skill from building.',
  },
  {
    period: 'Before that',
    title: 'Game developer, in-house',
    body: 'Unity and C# for Homa Games, BulkyBrains and Brainamics — shipping to a schedule somebody else set. Where the habit came from.',
  },
]

export default async function AboutPage() {
  const tiles = await getTiles()
  const underneath = tiles.filter((tile) =>
    ['tools', 'engines', 'ai'].includes(tile.kind)
  ).length

  const halves = [
    {
      label: 'Ships to a store',
      body: 'Arabic party games written right-to-left rather than translated into it. German and Austrian exam prep for people whose visa depends on passing. A Kurdish trivia game. These audiences are not small — they are underserved, and the competition is usually a PDF.',
      count: `${store.live} live on the App Store`,
    },
    {
      label: 'Never ships to a store',
      body: 'A game engine in Rust built so a language model can read and rewrite any scene. A motion renderer with a strict staged pipeline. An LLM stack — tokenizer, kernels, training engine, runtime — written from nothing. This half has no users, which is the point of it.',
      count: `${underneath} tools and engines`,
    },
  ]

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
      <PageHeader
        eyebrow="Vienna, Austria"
        title="I ship a lot, to audiences most studios skip."
        lede="Eight years of it: in-house game work, then thirty-four published games in three years, then apps for markets nobody was serving. Lately, the layer underneath."
      />

      {/* The rest of the site is artwork and counts. This is the one page where
          the person doing it should be visible. */}
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
        <Image
          src="/portrait.webp"
          alt={site.name}
          width={472}
          height={590}
          priority
          className="w-32 shrink-0 rounded-lg border border-rule object-cover sm:w-40"
        />
        <div className="prose-terminal">
          <p className="!mt-0">
            Thirty-eight games, almost all of them Unity, and {store.live} apps live on
            the App Store right now. I started in-house, which is where I learned the part
            that isn&rsquo;t programming: a shipped thing beats a better unshipped thing
            every time, and the gap between them is almost never technical.
          </p>
          <p>
            If you&rsquo;re hiring, contracting, or want to talk about any of it:{' '}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </div>

      {/* The work genuinely splits in two, so the page does. One half has users
          and a store listing; the other half has neither, deliberately. */}
      <section className="mt-14">
        <SectionHead label="Two halves" aside="They don&rsquo;t overlap much" />
        <div className="grid gap-2 sm:grid-cols-2">
          {halves.map((half) => (
            <div key={half.label} className="flex flex-col border border-rule bg-raised p-5">
              <p className="label text-accent">{half.label}</p>
              <p className="mt-3 text-fine leading-relaxed text-muted">{half.body}</p>
              <p className="mt-auto pt-5 label text-faint">{half.count}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <SectionHead label="Timeline" aside="What came out of each stretch" />
        <ol className="space-y-0">
          {TIMELINE.map((entry) => {
            // Each era shows what came out of it. A written CV asks to be
            // believed; this one can be looked at.
            const era = entry.years
              ? tiles.filter((tile) => {
                  const year = Number(tile.year)
                  return (
                    tile.media.kind !== 'mark' &&
                    year >= entry.years[0] &&
                    year <= entry.years[1] &&
                    entry.kinds.includes(tile.kind)
                  )
                })
              : []

            return (
              <li key={entry.period} className="border-b border-rule py-6">
                <div className="grid gap-1 sm:grid-cols-[7rem_1fr] sm:gap-6">
                  <p className="label tnum text-faint">{entry.period}</p>
                  <div>
                    <p className="text-body">{entry.title}</p>
                    <p className="mt-1.5 text-fine leading-relaxed text-muted">
                      {entry.body}
                    </p>
                  </div>
                </div>

                {era.length > 0 && (
                  <ul className="rail rail-strip mt-5 sm:ml-[8.5rem]">
                    {era.map((tile) => (
                      <li key={tile.slug} className="w-[104px] sm:w-[116px]">
                        <Tile tile={tile} bare />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      <section className="mt-14">
        <SectionHead label="Stack" />
        <dl className="space-y-0">
          {SKILLS.map((skill) => (
            <div
              key={skill.group}
              className="grid gap-2 border-b border-rule py-3.5 sm:grid-cols-[7rem_1fr] sm:gap-6"
            >
              <dt className="label text-faint">
                {skill.group}
              </dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-fine text-muted">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

    </div>
  )
}
