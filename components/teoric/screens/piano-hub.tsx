'use client'

import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { ChordDetector } from './chord-detector'
import { ScalePiano } from './scale-piano'
import { DotSheet } from './dot-sheet'

const TABS = [
  { id: 'detector', label: 'Detector de acordes', to: 'piano' },
  { id: 'escala', label: 'Piano y escalas', to: 'piano/escala' },
  { id: 'hoja', label: 'Hoja con puntos', to: 'piano/hoja' },
]

export function PianoHub({ tab, params }: { tab: string; params: URLSearchParams }) {
  const active = TABS.some((t) => t.id === tab) ? tab : 'detector'
  const [prog, setProg] = useState<string[] | null>(null)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("teoric-progresion")
      if (raw) setProg(JSON.parse(raw))
    } catch {}
  }, [])
  return (
    <>
      {prog && prog.length > 0 && (
        <div className="mb-3 rounded-xl border-2 border-yellow-400 bg-yellow-100 p-3 text-center">
          <p className="text-sm font-bold text-black">🎹 Desde Modos, toca: {prog.join(" - ")}</p>
          <p className="text-xs text-black/70">Toca esos acordes en el piano de abajo, uno por uno</p>
          <button onClick={() => { localStorage.removeItem("teoric-progresion"); setProg(null) }} className="mt-2 rounded-full bg-black px-4 py-1 text-xs font-bold text-white">✖️ Quitar</button>
        </div>
      )}
      <nav aria-label="Herramientas de piano" className="grid grid-cols-3 gap-1 rounded-xl border-2 border-foreground bg-card p-1">
        {TABS.map((t) => (
          <a
            key={t.id}
            href={href(t.to)}
            aria-current={active === t.id ? 'page' : undefined}
            className={cn(
              'flex min-h-11 items-center justify-center rounded-lg px-1 text-center text-xs font-bold leading-tight sm:text-sm',
              active === t.id ? 'bg-secondary text-secondary-foreground' : '',
            )}
          >
            {t.label}
          </a>
        ))}
      </nav>
      {active === 'detector' && <ChordDetector />}
      {active === 'escala' && <ScalePiano key={params.get('tono') ?? ''} initialTone={Number(params.get('tono') ?? 0)} />}
      {active === 'hoja' && <DotSheet />}
    </>
  )
}
