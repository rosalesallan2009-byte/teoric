'use client'

import { useState } from 'react'
import { Piano, Printer } from 'lucide-react'
import { navigate } from '@/lib/router'
import { buildScale, notesEs } from '@/lib/music'
import { btn, Chip, ChipRow } from '../ui'
import { PianoKeyboard } from '../piano-keyboard'

const NATURALS = [
  { pc: 0, es: 'Do' },
  { pc: 2, es: 'Re' },
  { pc: 4, es: 'Mi' },
  { pc: 5, es: 'Fa' },
  { pc: 7, es: 'Sol' },
  { pc: 9, es: 'La' },
  { pc: 11, es: 'Si' },
]

const START = 60
const END = 72

export function DotSheet() {
  const [tone, setTone] = useState(2)
  const scale = buildScale(tone, 'mayor')
  const pcs = new Set(scale.notes.map((n) => n.pc))
  const dots = Array.from({ length: END - START + 1 }, (_, i) => START + i).filter((m) => pcs.has(m % 12))
  const labels = Object.fromEntries(dots.map((m) => [m, scale.notes.find((n) => n.pc === m % 12)!.es]))
  const name = NATURALS.find((n) => n.pc === tone)!.es

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold">Truco: Hoja con puntos</h1>
        <p className="leading-relaxed text-muted-foreground">Elige un tono y te marco su escala mayor.</p>
      </header>
      <ChipRow label="Tono">
        {NATURALS.map((n) => (
          <Chip key={n.pc} active={tone === n.pc} onClick={() => setTone(n.pc)}>
            {n.es}
          </Chip>
        ))}
      </ChipRow>

      <div id="print-area" className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Escala de {name} mayor</span>
          <span className="font-heading text-3xl font-extrabold leading-tight">{scale.notes.map((n) => n.es).join('-')}</span>
        </div>
        <PianoKeyboard start={START} end={END} dots={dots} labels={labels} size="lg" />
        <p className="hidden text-sm print:block">Teoric · Pon esta hoja encima de tu piano y toca solo los puntos.</p>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => window.print()} className={btn('yellow', 'lg')}>
          <Printer className="size-5" aria-hidden /> Imprimir
        </button>
        <button type="button" onClick={() => navigate(`piano/escala?tono=${tone}`)} className={btn('black', 'lg')}>
          <Piano className="size-5" aria-hidden /> Ver en piano
        </button>
      </div>
      <p className="rounded-xl bg-muted p-4 leading-relaxed">
        Pon la hoja encima de tu piano, pon un punto en cada tecla marcada y ya tienes la escala. Solo toca los puntos y te va a sonar bien.
      </p>
      <p className="sr-only">Notas: {notesEs(scale.notes)}</p>
    </>
  )
}
