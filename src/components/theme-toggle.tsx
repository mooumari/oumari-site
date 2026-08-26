'use client'

import { useSyncExternalStore } from 'react'

const ROOT_ATTR = 'data-theme'

/** The DOM is the source of truth — ThemeScript sets it before first paint. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: [ROOT_ATTR],
  })
  return () => observer.disconnect()
}

const getSnapshot = () =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'

/** Light is the default, so that is what the server renders. */
const getServerSnapshot = () => 'light' as const

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const next = theme === 'dark' ? 'light' : 'dark'

  function toggle() {
    document.documentElement.dataset.theme = next
    try {
      localStorage.setItem('theme', next)
    } catch {
      // Private browsing, or storage disabled — the toggle still works for this page.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      className="whitespace-nowrap text-micro tracking-[0.14em] uppercase text-faint transition-colors hover:text-accent"
    >
      <span aria-hidden>{theme === 'dark' ? '☀' : '☾'}</span>
      <span className="ml-1.5 hidden sm:inline">{next}</span>
    </button>
  )
}
