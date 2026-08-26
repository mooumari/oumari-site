import Link from 'next/link'
import { site } from '@/lib/site'
import store from '@/data/appstore.json'

/**
 * The introduction, shared by both homepage structures so the comparison is
 * between layouts rather than between two sets of words.
 */
export function Lede({ compact = false }: { compact?: boolean }) {
  return (
    <div>
      <p className="label text-faint">{site.location}</p>
      <h1
        className={`display mt-3 text-[1.85rem] xs:text-[2.1rem] ${
          compact ? 'sm:text-4xl lg:text-5xl' : 'sm:text-4xl lg:text-[3.4rem]'
        }`}
      >
        I make games in Unity, apps for the App Store, and engines from scratch.
      </h1>
      <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted sm:text-base">
        {store.live} apps are live on the App Store, and 38 games have gone out — 36 of
        them built in Unity, most during one long run of prototypes on Google Play.
        Everything I have shipped is on this page, with the footage it shipped with.
      </p>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link
          href="/projects"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
        >
          See the work
        </Link>
        <a
          href={`mailto:${site.email}`}
          className="rounded-full px-5 py-2.5 text-sm font-medium text-ink ring-1 ring-rule transition-colors hover:ring-ink"
        >
          Email me
        </a>
      </div>
    </div>
  )
}
