'use client'
import { useSyncExternalStore } from 'react'

let stack: string[] = ['inicio']
let listeners = new Set<() => void>()
let started = false

function getRoute() { return stack[stack.length - 1] }
function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => { listeners.delete(cb) }
}
function emit() { listeners.forEach(cb => cb()) }

function routeFromHash() {
  const h = window.location.hash.replace(/^#\/?/, '')
  return h ? h.split('?')[0] : 'inicio'
}

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  // 1. Respeta la página donde entraste, no te manda a Inicio a fuerza
  const initial = routeFromHash()
  stack = initial === 'inicio' ? ['inicio'] : ['inicio', initial]
  window.history.replaceState({ idx: stack.length - 1 }, '', '#/' + initial)
  window.addEventListener('popstate', (e) => {
    const idx = (e.state as any)?.idx
    if (typeof idx !== 'number') {
      // Si no hay idx, lee lo que dice la URL de verdad
      const r = routeFromHash()
      stack = r === 'inicio' ? ['inicio'] : ['inicio', r]
      emit()
      return
    }
    stack = stack.slice(0, idx + 1)
    emit()
  })
}
start()

export function useRoute() {
  const path = useSyncExternalStore(subscribe, getRoute, () => 'inicio')
  const [p, query = ''] = path.split('?')
  const segments = p.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path: p }
}

export function navigate(to: string) {
  const clean = to.replace(/^\/+/, '')
  if (getRoute() === clean) return
  stack.push(clean)
  window.history.pushState({ idx: stack.length - 1 }, '', '#/' + clean)
  window.scrollTo({ top: 0 })
  emit()
}

export function goBack(fallback = 'inicio') {
  // 2. Si ya estás en Inicio, NO te salgas de la app
  if (stack.length > 1) {
    window.history.back()
  } else {
    navigate(fallback)
  }
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
