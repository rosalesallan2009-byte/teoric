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

function start() {
  if (started || typeof window === 'undefined') return
  started = true
  // Primera página, sin duplicar
  window.history.replaceState({ idx: 0 }, '', '#/inicio')
  window.addEventListener('popstate', (e) => {
    const idx = (e.state as any)?.idx
    // Si no hay idx, es la negra vieja de Chrome, la ignoramos
    if (typeof idx !== 'number') {
      window.history.replaceState({ idx: stack.length - 1 }, '', '#/' + getRoute())
      return
    }
    // Recortamos la pila hasta donde dice el historial, SIN hacer push de nuevo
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

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
