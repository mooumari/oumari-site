'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(REDUCED_QUERY)
  mql.addEventListener('change', onChange)
  return () => mql.removeEventListener('change', onChange)
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(REDUCED_QUERY).matches,
    () => false
  )
}

/**
 * True once the element has come close to the viewport, and false again after
 * it leaves. Tiles use this to decide whether a clip is worth downloading at
 * all — the homepage references a few dozen videos, and fetching them eagerly
 * would cost tens of megabytes to show six of them.
 */
export function useNearViewport<T extends HTMLElement>(margin = '300px') {
  const ref = useRef<T>(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === 'undefined') {
      // No observer to lean on: show everything rather than nothing. Deferred
      // so the first client render still matches what the server sent.
      const id = setTimeout(() => setNear(true), 0)
      return () => clearTimeout(id)
    }
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: margin }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [margin])

  return [ref, near] as const
}
