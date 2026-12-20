'use client'
import { useSyncExternalStore, useEffect } from 'react'

let stack: string[] = ['inicio']
let listeners = new Set<() => void>()

function getRoute() { return stack[stack.length - 1] }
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
  useEffect(() => {
    // 1. Al abrir, dejamos la pila limpia y ponemos 1 entrada trampa
    stack = [readHash()]
    window.history.replaceState({ teoric: true }, '', '#/' + stack[0])
    window.history.pushState({ teoric: true }, '', '#/' + stack[0])

    const onPop = () => {
      // 2. Si le dio atrás y todavía hay pantallas adentro, volvemos DENTRO, no a Chrome
      if (stack.length > 1) {
        stack.pop()
        window.history.pushState({ teoric: true }, '', '#/' + stack[stack.length - 1])
        window.scrollTo({ top: 0 })
        emit()
      } else {
        // Si ya está en Inicio, sí lo dejamos salir, pero sin página negra
        window.history.back()
      }
    }
    const onHash = () => {
      const h = readHash()
      if (h !== stack[stack.length - 1]) {
        stack.push(h)
        emit()
      }
    }
    window.addEventListener('popstate', onPop)
    window.addEventListener('hashchange', onHash)
    return () => {
      window.removeEventListener('popstate', onPop)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  const path = useSyncExternalStore(subscribe, getRoute, () => 'inicio')
  const [p, query = ''] = path.split('?')
  const segments = p.split('/').filter(Boolean)
  const params = new URLSearchParams(query)
  return { segments, params, path: p }
}

export function navigate(to: string) {
  const clean = to.replace(/^\/+/, '')
  if (stack[stack.length - 1] === clean) return
  stack.push(clean)
  window.history.pushState({ teoric: true }, '', '#/' + clean)
  window.scrollTo({ top: 0 })
  emit()
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
