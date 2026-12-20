'use client'
import { useSyncExternalStore, useEffect } from 'react'

let current = 'inicio'
let listeners = new Set<() => void>()

function getRoute() { return current }
function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => { listeners.delete(cb) }
}
function emit() { listeners.forEach(cb => cb()) }

function readHash() {
  if (typeof window === 'undefined') return 'inicio'
  return window.location.hash.replace(/^#\/?/, '') || 'inicio'
}

export function useRoute() {
  // Esto hace que los links <a href="#/..."> SI funcionen de nuevo
  useEffect(() => {
    const onChange = () => {
      current = readHash()
      emit()
    }
    window.addEventListener('hashchange', onChange)
    // Al abrir, lee el # que ya viene
    current = readHash()
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  const path = useSyncExternalStore(subscribe, getRoute, () => 'inicio')
  const [p, query = ''] = path.split('?')
  const segments = p.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path: p }
}

export function navigate(to: string) {
  const clean = to.replace(/^\/+/, '')
  if (current === clean) return
  current = clean
  window.history.replaceState(null, '', '#/' + clean)
  window.scrollTo({ top: 0 })
  emit()
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
