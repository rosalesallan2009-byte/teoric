'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { buildScale, notesEs, SCALES, TONES, type ScaleId } from '@/lib/music'
import { playNote } from '@/lib/audio'
import { btn, Chip, ChipRow } from '../ui'
import { PianoKeyboard } from '../piano-keyboard'

const START = 60
const END = 72

export function ScalePiano({ initialTone = 0 }: { initialTone?: number }) {
  const [tone, setTone] = useState(Number.isFinite(initialTone) ? ((initialTone % 12) + 12) % 12 : 0)
  const [scaleId, setScaleId] = useState<ScaleId>('mayor')
  const [playing, setPlaying] = useState<number | null>(null)
  const [pressed, setPressed] = useState<number | null>(null)
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const scale = buildScale(tone, scaleId)
  const pcs = new Set(scale.notes.map((n) => n.pc))
  const dots = Array.from({ length: END - START + 1 }, (_, i) => START + i).filter((m) => pcs.has(m % 12))
  const labels = Object.fromEntries(dots.map((m) => [m, scale.notes.find((n) => n.pc === m % 12)!.es]))
  const toneName = TONES[tone]

  const playScale = () => {
    timers.current.forEach(clearTimeout)
    timers.current = scale.midis.map((m, i) =>
      setTimeout(() => {
        playNote(m, 0.6)
        const shown = m > END ? m - 12 : m
        setPlaying(shown)
        if (i === scale.midis.length - 1) setTimeout(() => setPlaying(null), 500)
      }, i * 380),
    )
  }

  const lit = [playing, pressed].filter((x): x is number => x !== null)

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold">Piano y escalas</h1>
        <p className="leading-relaxed text-muted-foreground">Elige un tono. Los puntos rojos son las notas de su escala.</p>
      </header>
      <div className="flex flex-col gap-2">
        <ChipRow label="Tono">
          {TONES.map((t) => (
            <Chip key={t.pc} active={tone === t.pc} onClick={() => setTone(t.pc)}>
              {t.es}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Tipo de escala">
          {SCALES.map((s) => (
            <Chip key={s.id} active={scaleId === s.id} onClick={() => setScaleId(s.id)}>
              {s.label}
            </Chip>
          ))}
        </ChipRow>
      </div>
      <section className="flex flex-col gap-1 rounded-2xl border-2 border-foreground bg-card p-4">
        <span className="text-sm font-bold text-muted-foreground">
          Escala {SCALES.find((s) => s.id === scaleId)!.label.toLowerCase()} de {toneName.es}
          {toneName.alt ? ` / ${toneName.alt}` : ''}
        </span>
        <span className="font-heading text-2xl font-extrabold leading-snug">{notesEs(scale.notes)}</span>
      </section>
      <PianoKeyboard
        start={START}
        end={END}
        dots={dots}
        lit={lit}
        labels={labels}
        size="lg"
        onKey={(m) => {
          setPressed(m)
          setTimeout(() => setPressed((p) => (p === m ? null : p)), 300)
        }}
      />
      <button type="button" onClick={playScale} className={btn('yellow', 'lg')}>
        <Play className="size-5" aria-hidden /> Tocar mi escala
      </button>
    </>
  )
}
