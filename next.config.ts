import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.mzstatic.com' },
    ],
  },
  /**
   * Hungry Hole is a Luna/Unity playable whose loader fetches assets relative to the page URL
   * (and ignores <base>), so a rewrite would resolve them against /experiments/. Redirect to the
   * real file instead, so the browser's URL sits inside the build's folder.
   */
  async redirects() {
    return [
      {
        source: '/experiments/hungry-hole',
        destination: '/experiments/hungry-hole/index.html',
        permanent: false,
      },
    ]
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
      ],
      afterFiles: [],
      fallback: [],
    }
  },
}

export default nextConfig
