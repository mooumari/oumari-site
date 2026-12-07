import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.mzstatic.com' },
    ],
  },
  /**
   * Experiments are separate Vite builds copied into public/, not Next routes. Next serves
   * public/ verbatim but does no directory-index resolution, so /experiments/captions/index.html
   * resolves while the bare /experiments/captions 404s. This is the only wiring they need.
   *
   * beforeFiles, deliberately: these rules run ahead of route matching, so adding an
   * /experiments/[slug] page later cannot start swallowing an experiment's path — a failure that
   * would look like the app had vanished. afterFiles would lose to that route.
   */
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: '/experiments/captions',
          destination: '/experiments/captions/index.html',
        },
        {
          source: '/experiments/stretch-multiply',
          destination: '/experiments/stretch-multiply/index.html',
        },
        {
          // Not the build's own index.html: play.html frames it in a 9:16 iframe so it renders
          // portrait on desktop. The iframe loads index.html by its real URL, which the Luna loader
          // needs, since it fetches assets relative to the page and ignores <base>.
          source: '/experiments/hungry-hole',
          destination: '/experiments/hungry-hole/play.html',
        },
        {
          // Same Luna setup as Hungry Hole: a portrait frame around a patched index.html.
          source: '/experiments/crowd-titan',
          destination: '/experiments/crowd-titan/play.html',
        },
        {
          // SpanCraft, the bridge game Gemini 4 Carbon made for Raghad's video, unchanged.
          source: '/experiments/spancraft',
          destination: '/experiments/spancraft/index.html',
        },
      ],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
