'use client'

import { useSyncExternalStore } from 'react'

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

const getHash = () => {
  if (typeof window === 'undefined') return 'inicio'
  const h = window.location.hash.replace(/^#\/?/, '')
  // Si no hay #/ , lo forzamos a inicio en vez de dejar 404
  if (!h) {
    window.location.hash = '/inicio'
    return 'inicio'
  }
  return h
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
