import type { Metadata } from 'next'
import { SectionHead } from '@/components/ui'
import store from '@/data/appstore.json'
import { site } from '@/lib/site'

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
    title: 'Engines and models',
    body: 'Mirage, an AI-native game engine in Rust. MotionForge, a Rust motion renderer. local-ai, an LLM stack with no framework under it. The year of building the layer below the apps.',
  },
  {
    period: '2025 – 2026',
    title: 'Arabic and German markets',
    body: 'Twenty-plus Flutter apps shipped: Arabic party games and puzzles, German and Austrian exam prep, translation and bureaucracy tools. Built for people the App Store mostly forgets.',
  },
  {
    period: '2021 – 2023',
    title: 'Testing at volume',
    body: 'Thirty-four hyper-casual prototypes, built and put in front of paying traffic through Homa. Most were killed by the numbers inside two weeks — which was the point. The fastest education available in what makes someone tap once and then tap again.',
  },
  {
    period: 'Earlier',
    title: 'Game developer, in-house',
    body: 'Worked as a game developer for several companies. Unity, C#, and shipping to a schedule that somebody else set.',
  },
  {
    period: '2018 – 2021',
    title: 'The hyper-casual era',
    body: 'Fourteen Unity titles on the App Store. All since delisted. Where I learned that finishing is a separate skill from building.',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 sm:px-8 sm:pt-14">
      <header>
        <h1 className="display text-3xl sm:text-4xl">About</h1>
      </header>

      <div className="prose-terminal mt-8">
        <p>
          I&rsquo;m Mohammad Oumari, a game and app developer in Vienna. Thirty-eight games,
          almost all of them Unity, and {store.live} apps live on the App Store right now.
          Lately I have been building engines and tools from scratch alongside them.
        </p>
        <p>
          I started as a game developer working in-house for several companies, which is
          where I learned the part that isn&rsquo;t programming: that a shipped thing beats
          a better unshipped thing, every time, and that the gap between them is almost
          never technical.
        </p>
        <p>
          Most of what I build now goes to markets that big studios skip. Arabic party
          games designed right-to-left rather than translated into it. German and Austrian
          exam prep for people whose visa depends on passing. A Kurdish trivia game. These
          audiences aren&rsquo;t small — they&rsquo;re just underserved, and the competition
          is usually a PDF.
        </p>
        <p>
          The other half is depth. A game engine in Rust designed so a language model can
          read and rewrite any scene. A motion-graphics renderer with a strict staged
          pipeline. An LLM stack — tokenizer, kernels, training engine, runtime — written
          from nothing, on the argument that a laptop is poor in training compute and rich
          in everything else. That work doesn&rsquo;t ship to a store. It&rsquo;s where the
          interesting problems are.
        </p>
        <p>
          If you&rsquo;re hiring, contracting, or want to talk about any of it:{' '}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      </div>

      <section className="mt-16">
        <SectionHead label="Timeline" />
        <ol className="space-y-0">
          {TIMELINE.map((entry) => (
            <li
              key={entry.period}
              className="grid gap-1 border-b border-rule py-5 sm:grid-cols-[7rem_1fr] sm:gap-6"
            >
              <p className="text-micro tabular-nums text-faint">{entry.period}</p>
              <div>
                <p className="text-[0.875rem]">{entry.title}</p>
                <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-muted">
                  {entry.body}
                </p>
              </div>
            </li>
          ))}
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
              <dt className="text-micro tracking-[0.1em] uppercase text-faint">
                {skill.group}
              </dt>
              <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-[0.8125rem] text-muted">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <SectionHead label="Contact" />
        <div className="grid gap-2 sm:grid-cols-3">
          {site.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noreferrer"
              className="group border border-rule bg-raised p-4 transition-colors hover:border-accent"
            >
              <p className="text-micro tracking-[0.1em] uppercase text-faint">
                {social.label}
              </p>
              <p className="mt-1.5 truncate text-[0.8125rem] transition-colors group-hover:text-accent">
                {social.handle}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
