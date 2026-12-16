'use client'

import { useState } from 'react'
import { Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { findChord, fingeringText, inversions, notesEn, notesEs } from '@/lib/music'
import { playChord, playSequence } from '@/lib/audio'
import { btn, PageHeader } from '../ui'
import { PianoKeyboard, rangeFor } from '../piano-keyboard'

export function ChordDetail({ id }: { id: string }) {
  const chord = findChord(id)
  const [inv, setInv] = useState(0)
  if (!chord) return <PageHeader title="Acorde no encontrado" back="acordes" />

  const voicings = inversions(chord)
  const v = voicings[inv]
  const all = voicings.flatMap((x) => x.midis)
  const { start, end } = rangeFor(all, 2)
  const labels = Object.fromEntries(v.midis.map((m, i) => [m, v.notes[i].es]))

  return (
    <>
      <PageHeader title={chord.symbol} subtitle={chord.name} back="acordes" />
      <section className="flex flex-col gap-1 rounded-2xl border-2 border-foreground bg-primary p-4 shadow-block">
        <span className="text-sm font-bold uppercase tracking-wide">{chord.symbol} =</span>
        <span className="font-heading text-3xl font-extrabold leading-tight">{notesEs(chord.notes)}</span>
        <span className="font-semibold">Cifrado: {notesEn(chord.notes)}</span>
        <p className="mt-1 leading-relaxed">{chord.type.description}</p>
      </section>

      <section aria-labelledby="inv-title" className="flex flex-col gap-3">
        <h2 id="inv-title" className="text-xl font-extrabold">
          Inversiones
        </h2>
        <div role="tablist" aria-label="Posición del acorde" className="grid grid-cols-3 gap-2">
          {voicings.map((x, i) => (
            <button
              key={x.label}
              role="tab"
              type="button"
              aria-selected={inv === i}
              onClick={() => {
                setInv(i)
                playChord(voicings[i].midis)
              }}
              className={cn(
                'h-12 rounded-xl border-2 border-foreground font-bold',
                inv === i ? 'bg-secondary text-secondary-foreground' : 'bg-card',
              )}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" className="flex flex-col gap-3 rounded-2xl border-2 border-foreground bg-card p-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-bold text-muted-foreground">{v.label === 'Fundamental' ? 'Posición fundamental' : `${v.label} inversión`}</span>
            <span className="font-heading text-2xl font-extrabold">{notesEs(v.notes)}</span>
            <span className="text-sm font-semibold text-muted-foreground">{notesEn(v.notes)}</span>
          </div>
          <p className="font-bold">{fingeringText(v.fingers)}</p>
          <PianoKeyboard start={start} end={end} lit={v.midis} labels={labels} />
          <div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => playChord(v.midis)} className={btn('yellow')}>
              <Volume2 className="size-5" aria-hidden /> Escucharlo
            </button>
            <button type="button" onClick={() => playSequence(v.midis, 0.3)} className={btn('white')}>
              Nota por nota
            </button>
          </div>
        </div>
        <p className="rounded-xl bg-muted p-4 leading-relaxed">
          La inversión es el mismo acorde empezando por otra nota, sirve para no saltar tanto la mano y sonar más limpio.
        </p>
      </section>
    </>
  )
}
