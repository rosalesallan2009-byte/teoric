'use client'

import { useSyncExternalStore, useEffect } from 'react'

function subscribe(cb: () => void) {
  window.addEventListener('hashchange', cb)
  window.addEventListener('popstate', cb)
  return () => {
    window.removeEventListener('hashchange', cb)
    window.removeEventListener('popstate', cb)
  }
}

function getHashSnapshot() {
  if (typeof window === 'undefined') return 'inicio'
  return window.location.hash.replace(/^#\/?/, '') || 'inicio'
}

export function useRoute() {
  const hash = useSyncExternalStore(subscribe, getHashSnapshot, () => 'inicio')

  // CORREGIDO: el redirect ya NO se hace dentro del render.
  // Si entras por /acordes sin #, te manda a /#/acordes UNA sola vez, sin crear historial basura
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.location.hash && window.location.pathname !== '/') {
      const p = window.location.pathname.replace(/^\//, '')
      window.location.replace('/#/' + p)
    }
  }, [])

  const [path, query = ''] = hash.split('?')
  const segments = path.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path }
}

export function navigate(to: string) {
  const clean = '/' + to.replace(/^\//, '')
  // Si ya estás ahí, no agregues otra entrada al historial (esto era lo que encimaba pantallas)
  if (window.location.hash === '#' + clean) return
  window.location.hash = clean
  window.scrollTo({ top: 0 })
}

export const href = (to: string) => '#/' + to.replace(/^\//, '')
