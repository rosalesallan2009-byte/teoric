'use client'
import { useSyncExternalStore } from 'react'

let current = 'inicio'
let listeners = new Set<() => void>()

function getRoute() { return current }

function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => { listeners.delete(cb) }
}

function emit() {
  listeners.forEach(cb => cb())
}

export function useRoute() {
  const path = useSyncExternalStore(subscribe, getRoute, () => 'inicio')
  const [p, query = ''] = path.split('?')
  const segments = p.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path: p }
}

// Navega SIN crear historial. Solo cambia la pantalla por dentro.
export function navigate(to: string) {
  const clean = to.replace(/^\/+/, '')
  if (current === clean) return
  current = clean
  // replaceState, NO pushState. No crea páginas nuevas.
  window.history.replaceState(null, '', '#/' + clean)
  window.scrollTo({ top: 0 })
  emit()
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
