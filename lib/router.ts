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
  window.history.replaceState({ idx: 0 }, '', '#/inicio')
  window.addEventListener('popstate', (e) => {
    const idx = (e.state as any)?.idx
    if (typeof idx !== 'number') {
      window.history.replaceState({ idx: stack.length - 1 }, '', '#/' + getRoute())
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
  if (stack.length > 1) {
    window.history.back()
  } else {
    navigate(fallback)
  }
}
export function goBack(fallback = 'inicio') {
  if (stack.length > 1) {
    window.history.back()
  } else {
    navigate(fallback)
  }
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
