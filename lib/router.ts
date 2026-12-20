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

// Cuando le das al ◀ de abajo, vuelve adentro de la app, no a la negra
if (typeof window !== 'undefined' && !(window as any).__teoric_back) {
  (window as any).__teoric_back = true
  window.addEventListener('popstate', () => {
    if (stack.length > 1) {
      stack.pop()
      emit()
      // Volvemos a poner la página actual para que el próximo ◀ siga dentro
      window.history.pushState({ teoric: stack[stack.length - 1] }, '', '#/' + stack[stack.length - 1])
    }
  })
  // Dejamos la primera página guardada para que el ◀ tenga a dónde volver
  window.history.replaceState({ teoric: 'inicio' }, '', '#/inicio')
}

export function useRoute() {
  // Para que el popstate funcione desde el primer día
  useEffect(() => {}, [])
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
  window.history.pushState({ teoric: clean }, '', '#/' + clean)
  window.scrollTo({ top: 0 })
  emit()
}

export const href = (to: string) => '#/' + to.replace(/^\/+/, '')
