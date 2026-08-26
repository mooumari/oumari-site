import Image from 'next/image'
import store from '@/data/appstore.json'

export type StoreApp = (typeof store.apps)[number]

export function AppTile({ app }: { app: StoreApp }) {
  return (
    <a
      href={app.url}
      target="_blank"
      rel="noreferrer"
      className="group flex items-start gap-3 border border-rule bg-raised p-3 transition-colors hover:border-accent"
      title={app.name}
    >
      <Image
        src={app.icon}
        alt=""
        width={48}
        height={48}
        className="size-12 shrink-0 rounded-[11px] border border-rule"
        unoptimized
      />
      <div className="min-w-0 flex-1">
        <p
          className="truncate text-left text-[0.8125rem] transition-colors group-hover:text-accent"
        dir="auto"
        >
          {app.name}
        </p>
        <p className="mt-1 flex items-center gap-2 text-micro text-faint">
          <span>{app.genre}</span>
          {app.rating ? (
            <span className="text-accent">{app.rating.toFixed(1)} ★</span>
          ) : null}
        </p>
      </div>
    </a>
  )
}

export function AppGrid({ apps }: { apps: StoreApp[] }) {
  return (
    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {apps.map((app) => (
        <AppTile key={app.id} app={app} />
      ))}
    </div>
  )
}
