'use client'

import { useRef, useState } from 'react'
import { Minus, Plus, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { CIRCLE, FLAT_ORDER, SHARP_ORDER, chordDisplay, keyChords, notesEs } from '@/lib/music'
import { playChord } from '@/lib/audio'
import { btn, PageHeader } from '../ui'

const STEP = 360 / 12
const DEGREES = ['1', '2', '3', '4', '5', '6']

export function CircleScreen() {
  const [index, setIndex] = useState(0)
  const [rotation, setRotation] = useState(0)
  const drag = useRef<{ angle: number; rot: number; moved: boolean } | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  const select = (i: number) => {
    const n = ((i % 12) + 12) % 12
    setIndex(n)
    const target = -n * STEP
    setRotation((r) => r + ((((target - r) % 360) + 540) % 360) - 180)
    playChord(keyChords(CIRCLE[n].pc)[0].midis)
  }

  const angleOf = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI
  }

  const onDown = (e: React.PointerEvent) => {
    drag.current = { angle: angleOf(e), rot: rotation, moved: false }
  }
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return
    let d = angleOf(e) - drag.current.angle
    if (d > 180) d -= 360
    if (d < -180) d += 360
    if (Math.abs(d) > 4 && !drag.current.moved) {
      drag.current.moved = true
      ref.current?.setPointerCapture(e.pointerId)
    }
    if (drag.current.moved) setRotation(drag.current.rot + d)
  }
  const onUp = () => {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    const n = ((Math.round(-rotation / STEP) % 12) + 12) % 12
    select(n)
  }

  const key = CIRCLE[index]
  const chords = keyChords(key.pc)
  const left = CIRCLE[(index + 11) % 12]
  const right = CIRCLE[(index + 1) % 12]
  const sigList = key.sig === 0 ? [] : (key.type === '#' ? SHARP_ORDER : FLAT_ORDER).slice(0, key.sig)
  const sigText =
    key.sig === 0
      ? '0 sostenidos ni bemoles'
      : `${key.sig} ${key.type === '#' ? (key.sig === 1 ? 'sostenido' : 'sostenidos') : key.sig === 1 ? 'bemol' : 'bemoles'}: ${sigList.join(', ')}`

  return (
    <>
      <PageHeader title="Círculo de quintas" subtitle="Gíralo con el dedo o toca un tono." back="mas" />

      <div className="relative mx-auto aspect-square w-full max-w-sm">
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1 border-x-[10px] border-t-[14px] border-x-transparent border-t-foreground" />
        <div
          ref={ref}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          className="absolute inset-0 touch-none select-none rounded-full border-2 border-foreground bg-card shadow-block"
          style={{ transform: `rotate(${rotation}deg)`, transition: drag.current?.moved ? 'none' : 'transform 350ms ease-out' }}
        >
          {CIRCLE.map((c, i) => {
            const a = ((i * STEP - 90) * Math.PI) / 180
            const active = i === index
            return (
              <button
                key={c.label}
                type="button"
                onClick={() => select(i)}
                aria-label={`Tono ${c.label}`}
                aria-pressed={active}
                className={cn(
                  'absolute flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-foreground font-heading text-base font-extrabold',
                  active ? 'bg-primary' : i === (index + 1) % 12 || i === (index + 11) % 12 ? 'bg-secondary text-secondary-foreground' : 'bg-background',
                )}
                style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%`, transform: `translate(-50%, -50%) rotate(${-rotation}deg)` }}
              >
                {c.label}
              </button>
            )
          })}
        </div>
        <div className="pointer-events-none absolute inset-[28%] flex flex-col items-center justify-center rounded-full border-2 border-foreground bg-primary text-center">
          <span className="font-heading text-4xl font-extrabold leading-none">{key.label}</span>
          <span className="text-xs font-bold">{key.sig} {key.type === '#' ? '#' : 'b'}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => select(index - 1)} className={btn('black', 'lg')} aria-label="Bajar un tono (izquierda)">
          <Minus className="size-5" aria-hidden /> Bajar
        </button>
        <button type="button" onClick={() => select(index + 1)} className={btn('yellow', 'lg')} aria-label="Subir un tono (derecha)">
          <Plus className="size-5" aria-hidden /> Subir
        </button>
      </div>

      <section aria-live="polite" className="flex flex-col gap-4 rounded-2xl border-2 border-foreground bg-card p-4">
        <div>
          <span className="text-sm font-bold uppercase tracking-wide text-muted-foreground">Tono de</span>
          <h2 className="font-heading text-4xl font-extrabold leading-none">{key.label}</h2>
          <p className="mt-2 font-semibold">{sigText}</p>
          {'note' in key && key.note && <p className="text-sm text-muted-foreground">{key.note}</p>}
        </div>
        <div className="flex flex-col gap-2">
          <span className="font-bold">Sus 6 acordes</span>
          <ul className="grid grid-cols-3 gap-2">
            {chords.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => playChord(c.midis)}
                  className={cn('flex w-full flex-col items-start rounded-xl border-2 border-foreground p-2 text-left', i === 0 ? 'bg-primary' : 'bg-background')}
                  aria-label={`${chordDisplay(c)}: ${notesEs(c.notes)}`}
                >
                  <span className="text-xs font-bold text-muted-foreground">Grado {DEGREES[i]}</span>
                  <span className="font-heading text-2xl font-extrabold leading-none">{c.symbol}</span>
                </button>
              </li>
            ))}
          </ul>
          <p className="text-lg font-bold">{chords.map((c) => c.symbol).join(' - ')}</p>
        </div>
        <div className="flex flex-col gap-1">
          <span className="font-bold">Vecinos</span>
          <p className="leading-relaxed">
            Izquierda (bajar): <strong>{left.label}</strong> · Derecha (subir): <strong>{right.label}</strong>
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => playChord(chords[0].midis)} className={btn('yellow', 'sm')}>
            <Volume2 className="size-4" aria-hidden /> Escuchar {chords[0].symbol}
          </button>
          <a href={href(`piano/escala?tono=${key.pc}`)} className={btn('white', 'sm')}>
            Ver su escala
          </a>
        </div>
      </section>

      <section className="flex flex-col gap-3 rounded-2xl bg-muted p-4 leading-relaxed">
        <h2 className="font-extrabold">¿Qué es?</h2>
        <p>
          Es un círculo con los 12 tonos. Si vas a la derecha subes, si vas a la izquierda bajas. Te dice qué tonos son vecinos y qué acordes van juntos.
        </p>
        <h2 className="font-extrabold">¿Cómo se usa?</h2>
        <p>
          Si tu canción está en Do, sus vecinos son Sol y Fa, esos acordes van a sonar bien. Si el cantante dice súbela, te mueves un paso a la derecha. Si dice bájala, un paso a la izquierda.
        </p>
        <p>
          <strong>Ejemplo:</strong> Estás en Sol y quieres ir a La, te mueves 2 pasos: Sol a Re a La.
        </p>
      </section>
    </>
  )
}
