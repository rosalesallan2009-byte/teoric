'use client'
import { useEffect, useState } from 'react'
import { useProgress, touchStreak } from '@/lib/progress'
import { PianoHub } from './screens/piano-hub'

const NAV = [
  { id: 'inicio', label: 'Inicio', icon: '🏠', match: ['inicio'] },
  { id: 'piano', label: 'Piano', icon: '🎹', match: ['piano', 'practicar'] },
  { id: 'perfil', label: 'Perfil', icon: '👤', match: ['perfil'] },
]

export function TeoricApp() {
  const [route, setRoute] = useState('inicio')
  const progress = useProgress()

  const navigate = (path: string) => {
    setRoute(path.split('/')[0])
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    touchStreak()
    const onHash = () => {
      const h = window.location.hash.replace('#/teoric/', '')
      if (h) navigate(h)
    }
    window.addEventListener('hashchange', onHash)
    onHash()
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  let screen: any = null
  if (route === 'inicio') {
    screen = (
      <div className="flex flex-col gap-4">
        <h1 className="text-3xl font-extrabold">Aprende piano 🎹</h1>
        <p className="text-sm opacity-70">Piano, escalas y práctica.</p>
        <a href="#/teoric/piano" className="rounded-xl bg-primary p-4 font-bold">🎹 Ir al Piano ▶</a>
        <a href="#/teoric/piano" className="rounded-xl border-2 border-foreground bg-card p-4 font-bold">🎯 Practicar - Guiado / Solo ▶</a>
        <div className="rounded-xl border-2 border-foreground p-4">
          <b>Racha: {progress?.streak || 0} días 🔥</b>
          <p className="text-sm">XP: {progress?.xp || 0} • Nivel: {progress?.level || 1}</p>
        </div>
      </div>
    )
  } else if (route === 'piano' || route === 'practicar') {
    screen = <PianoHub tab="detector" />
  } else if (route === 'perfil') {
    screen = (
      <div className="flex flex-col gap-3">
        <h1 className="text-2xl font-extrabold">Perfil</h1>
        <p>Racha: {progress?.streak || 0} días 🔥</p>
        <p>XP: {progress?.xp || 0}</p>
        <p>Nivel: {progress?.level || 1}</p>
      </div>
    )
  } else {
    screen = <PianoHub tab="detector" />
  }

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-md px-4 pt-4">{screen}</div>
      <nav className="fixed bottom-0 left-0 right-0 border-t-2 border-foreground bg-card">
        <div className="mx-auto flex max-w-md">
          {NAV.map((n) => {
            const active = n.match.includes(route)
            return (
              <a key={n.id} href={`#/teoric/${n.id}`} className={`flex-1 py-3 text-center text-xs font-bold ${active ? 'bg-primary' : ''}`}>
                <div className="text-xl">{n.icon}</div>
                {n.label}
              </a>
            )
          })}
        </div>
      </nav>
    </div>
  )
}
