'use client'

import { useSyncExternalStore } from 'react'

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

function getHashSnapshot() {
  if (typeof window === 'undefined') return 'inicio'
  return window.location.hash.replace(/^#\/?/, '') || 'inicio'
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHashSnapshot, () => 'inicio')
  const [path, query = ''] = hash.split('?')
  const segments = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path }
}

export function navigate(to: string) {
  const clean = '/' + to.replace(/^\//, '')
  if (window.location.hash === '#' + clean) return
  window.location.hash = clean
  window.scrollTo({ top: 0 })
}

export const href = (to: string) => '#/' + to.replace(/^\//, '')
