'use client'

import { useEffect, useState } from 'react'
import { BookOpen,Dices,Home, LayoutGrid, Music, Piano } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href, useRoute } from '@/lib/router'
import { touchStreak } from '@/lib/progress'
import { HomeScreen } from './screens/home'
import { LearnScreen } from './screens/learn'
import { ModuleScreen } from './screens/module'
import { ExamScreen } from './screens/exam'
import { ChordLibrary } from './screens/chord-library'
import { ChordDetail } from './screens/chord-detail'
import { ChordGameScreen } from './screens/chord-game'
import { PianoHub } from './screens/piano-hub'
import { CircleScreen } from './screens/circle'
import { TricksScreen } from './screens/tricks'
import { FaqScreen } from './screens/faq'
import { MoreScreen } from './screens/more'
import { ModosScreen } from './screens/ModosScreen'
import { TeoriaProScreen } from './screens/teoria-pro'
import { JuegoOidoScreen } from './screens/juego-oido'
const NAV = [
  { to: 'inicio', label: 'Inicio', icon: Home, match: ['inicio'] },
  { to: 'aprender', label: 'Aprender', icon: BookOpen, match: ['aprender', 'modulo', 'examen'] },
  { to: 'acordes', label: 'Acordes', icon: Music, match: ['acordes', 'acorde', 'juego-acordes'] },
  { to: 'piano', label: 'Piano', icon: Piano, match: ['piano', 'hoja'] },
  { to: 'modos', label: 'Modos', icon: Dices, match: ['modos'] },
  { to: 'mas', label: 'Más', icon: LayoutGrid, match: ['mas', 'circulo', 'trucos', 'preguntas'] },
]

export function TeoricApp() {
  const { segments, params } = useRoute()
  const [section = 'inicio', arg] = segments

  useEffect(() => {
    if (!window.location.hash) {
    window.history.replaceState(null, '', '#/inicio')
    }
    touchStreak()
  }, [])

  let screen: React.ReactNode
  switch (section) {
    case 'aprender':
      screen = <LearnScreen />
      break
    case 'modulo':
      screen = <ModuleScreen id={Number(arg)} />
      break
    case 'examen':
      screen = <ExamScreen key={arg} id={Number(arg)} />
      break
    case 'acordes':
      screen = <ChordLibrary />
      break
    case 'acorde':
      screen = <ChordDetail key={arg} id={decodeURIComponent(arg ?? '')} />
      break
    case 'juego-acordes':
      screen = <ChordGameScreen />
      break
    case 'juego-oido':
      screen = <JuegoOidoScreen />
      break
    case 'piano':
      screen = <PianoHub tab={arg ?? 'detector'} params={params} />
      break
    case 'hoja':
      screen = <PianoHub tab="hoja" params={params} />
      break
    case 'circulo':
      screen = <CircleScreen />
      break
    case 'trucos':
      screen = <TricksScreen />
      break
    case 'preguntas':
      screen = <FaqScreen />
      break
    case 'modos':
      screen = <ModosScreen />
      break
    case 'teoria-pro':
      screen = <TeoriaProScreen />
      break
    case 'mas':
      screen = <MoreScreen />
      break
    default:
      screen = <HomeScreen />
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-xl flex-col">
      {/* CORREGIDO: key={section} hace que cada pantalla se cree de cero al cambiar.
          Sin esto, al dar atrás con el botón natural, quedaba la pantalla vieja encimada. */}
      <main key={section} className="flex flex-1 flex-col gap-6 px-4 pb-28 pt-4">{screen}</main>
      <nav aria-label="Menú principal" className="fixed inset-x-0 bottom-0 z-40 border-t-2 border-foreground bg-card pb-safe">
        <ul className="mx-auto flex max-w-xl">
          {NAV.map((item) => {
            const active = item.match.includes(section)
            const Icon = item.icon
            return (
              <li key={item.to} className="flex-1">
                <a
                  href={href(item.to)}
                  aria-current={active ? 'page' : undefined}
                  className="flex flex-col items-center gap-1 pt-2 text-xs font-semibold"
                >
                  <span className={cn('flex h-8 w-12 items-center justify-center rounded-full transition-colors', active ? 'bg-primary ring-2 ring-foreground' : '')}>
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className={active ? 'text-foreground' : 'text-muted-foreground'}>{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
