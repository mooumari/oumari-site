export const site = {
  name: 'Mohammad Oumari',
  handle: 'mohammad@oumari',
  role: 'Game & app developer',
  location: 'Vienna, Austria',
  email: 'mooumari@gmail.com',
  url: 'https://oumari.vercel.app',
  description:
    'Vienna-based game and app developer. 23 apps live on the App Store — Arabic party games, German exam prep, and the engines underneath them.',
  socials: [
    { label: 'GitHub', href: 'https://github.com/mooumari', handle: '@mooumari' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@oumarimo', handle: '@oumarimo' },
    { label: 'Email', href: 'mailto:mooumari@gmail.com', handle: 'mooumari@gmail.com' },
  ],
} as const

export const nav = [
  { href: '/projects', label: 'projects' },
  { href: '/apps', label: 'apps' },
  { href: '/about', label: 'about' },
  { href: '/now', label: 'now' },
] as const
