'use client'

import { useSyncExternalStore } from 'react'

function getHash() {
  if (typeof window === 'undefined') return 'inicio'
  return window.location.hash.replace(/^#\/?/, '') || 'inicio'
}

function subscribe(cb: () => void) {
  window.addEventListener('popstate', cb)
  window.addEventListener('hashchange', cb)
  return () => {
    window.removeEventListener('popstate', cb)
    window.removeEventListener('hashchange', cb)
  }
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHash, () => 'inicio')
  const [path, query = ''] = hash.split('?')
  const segments = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path }
}

export function navigate(to: string) {
  const clean = '/' + to.replace(/^\//, '')
  const newHash = '#' + clean
  if (window.location.hash === newHash) return
  // pushState bien hecho, no crea páginas falsas
  window.history.pushState(null, '', newHash)
  window.dispatchEvent(new PopStateEvent('popstate'))
  window.scrollTo({ top: 0 })
}

export const href = (to: string) => '#/' + to.replace(/^\//, '')
