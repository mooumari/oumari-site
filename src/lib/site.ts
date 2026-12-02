export const site = {
  name: 'Mohammad Oumari',
  handle: 'mohammad@oumari',
  role: 'Game & app developer',
  /**
   * What the site is called in a search result. `role` stays a plain job
   * title because that is what schema.org's jobTitle means; this is the
   * line a person actually reads on a results page, so it names the tool
   * and the city they would have typed to get here.
   */
  tagline: 'Unity game & app developer in Vienna',
  location: 'Vienna, Austria',
  email: 'mooumari@gmail.com',
  url: 'https://mooumari.com',
  description:
    'Game and app developer in Vienna. 23 apps live on the App Store and 38 games shipped in Unity — Arabic party games, German exam prep, and a game engine written in Rust.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mooumari', handle: '@mooumari' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@oumarimo', handle: '@oumarimo' },
    { label: 'Email', href: 'mailto:mooumari@gmail.com', handle: 'mooumari@gmail.com' },
  ],
} as const

export const nav = [
  { href: '/projects', label: 'projects' },
  { href: '/creatives', label: 'creatives' },
  { href: '/experiments', label: 'experiments' },
  { href: '/apps', label: 'apps' },
  { href: '/about', label: 'about' },
  { href: '/now', label: 'now' },
] as const
