'use client'

import { useSyncExternalStore } from 'react'

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  window.addEventListener('popstate', cb)
  return () => {
    window.removeEventListener('hashchange', cb)
    window.removeEventListener('popstate', cb)
  }
}

const getHash = () => {
  if (typeof window === 'undefined') return 'inicio'
  // Si entraste con /trucos sin #, lo convertimos a #/trucos
  if (!window.location.hash && window.location.pathname !== '/') {
    const p = window.location.pathname.replace(/^\//, '')
    window.location.replace('/#/' + p)
    return p
  }
  return window.location.hash.replace(/^#\/?/, '') || 'inicio'
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHash, () => 'inicio')
  const [path, query = ''] = hash.split('?')
  const segments = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path }
}

export function navigate(to: string) {
  window.location.hash = '/' + to.replace(/^\//, '')
  window.scrollTo({ top: 0 })
}

export const href = (to: string) => '#/' + to.replace(/^\//, '')
