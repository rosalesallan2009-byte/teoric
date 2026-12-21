'use client'

import { useRef } from 'react'
import { cn } from '@/lib/utils'
import { isBlack, SHARP_ES } from '@/lib/music'
import { playNote } from '@/lib/audio'

type Props = {
  start: number
  end: number
  lit?: Set<number> | number[]
  dots?: Set<number> | number[]
  labels?: Record<number, string>
  showAllNames?: boolean
  onKey?: (midi: number) => void
  silent?: boolean
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const toSet = (v?: Set<number> | number[]) => (v instanceof Set ? v : new Set(v ?? []))

export function PianoKeyboard({ start, end, lit, dots, labels, showAllNames, onKey, silent, size = 'md', className }: Props) {
  const litSet = toSet(lit)
  const dotSet = toSet(dots)
  const keys = Array.from({ length: end - start + 1 }, (_, i) => start + i)
  const whites = keys.filter((k) => !isBlack(k))
  const w = 100 / whites.length
  const interactive = !!onKey

  // SOLO PARA GLISSANDO, NO CAMBIA EL DISEÑO
  const deslizandoRef = useRef(false)
  const ultimaSonadaRef = useRef<number | null>(null)

  const press = (midi: number) => {
    if (!silent) playNote(midi)
    onKey?.(midi)
  }

  // Cuando deslizas, solo SUENA, no agrega/quita del detector
  // Así puedes hacer glissando sin que se llene el detector de notas
  const sonarAlDeslizar = (x:number, y:number) => {
    if (!deslizandoRef.current) return
    const el = document.elementFromPoint(x, y)?.closest('[data-midi]') as HTMLElement | null
    if (!el) return
    const midi = Number(el.getAttribute('data-midi'))
    if (!midi || midi === ultimaSonadaRef.current) return
    ultimaSonadaRef.current = midi
    if (!silent) playNote(midi)
  }

  const height = size === 'lg' ? 'h-56 sm:h-64' : size === 'sm' ? 'h-28' : 'h-40'

  const keyProps = (midi: number) => {
    const name = labels?.[midi] ?? SHARP_ES[midi % 12]
    return interactive
      ? {
          onPointerDown: (e: React.PointerEvent) => {
            e.preventDefault()
            deslizandoRef.current = true
            ultimaSonadaRef.current = midi
            press(midi)
          },
          onClick: (e: React.MouseEvent) => {
            if (e.detail === 0) press(midi)
          },
          'aria-label': name,
          'aria-pressed': litSet.has(midi),
        }
      : { 'aria-label': name, tabIndex: -1 }
  }

  const label = (midi: number) => {
    if (labels?.[midi]) return labels[midi]
    if (showAllNames || litSet.has(midi)) return SHARP_ES[midi % 12]
    return null
  }

  return (
    <div
      className={cn('relative w-full select-none touch-none rounded-xl border-2 border-foreground bg-foreground p-1 shadow-block', height, className)}
      role={interactive ? 'group' : 'img'}
      aria-label={interactive ? 'Teclado de piano' : `Teclado con ${[...litSet, ...dotSet].map((m) => SHARP_ES[m % 12]).join(', ') || 'teclas'}`}
      onPointerMove={(e)=>{ sonarAlDeslizar(e.clientX, e.clientY) }}
      onPointerUp={()=>{ deslizandoRef.current = false; ultimaSonadaRef.current = null }}
      onPointerCancel={()=>{ deslizandoRef.current = false; ultimaSonadaRef.current = null }}
      onPointerLeave={()=>{ deslizandoRef.current = false; ultimaSonadaRef.current = null }}
      onContextMenu={(e)=>e.preventDefault()}
    >
      <div className="relative flex h-full w-full gap-px">
        {whites.map((midi) => {
          const on = litSet.has(midi)
          const txt = label(midi)
          return (
            <button
              key={midi}
              type="button"
              data-midi={midi}
              {...keyProps(midi)}
              className={cn(
                'relative flex flex-1 flex-col items-center justify-end rounded-b-md pb-2 transition-colors',
                on ? 'bg-yellow-400' : 'bg-card active:bg-muted',
                interactive ? 'cursor-pointer' : 'cursor-default',
              )}
            >
              {dotSet.has(midi) && <Dot className="mb-2" size={size} />}
              {txt && (
                <span className={cn('font-semibold leading-none', size === 'sm' ? 'text-[10px]' : 'text-xs', on ? 'text-black' : 'text-muted-foreground')}>
                  {txt}
                </span>
              )}
            </button>
          )
        })}
        {keys.map((midi) => {
          if (!isBlack(midi)) return null
          const whiteIndex = whites.findIndex((x) => x > midi)
          const left = whiteIndex * w
          const on = litSet.has(midi)
          const txt = label(midi)
          return (
            <button
              key={midi}
              type="button"
              data-midi={midi}
              {...keyProps(midi)}
              style={{ left: `calc(${left}% - ${w * 0.32}%)`, width: `${w * 0.64}%` }}
              className={cn(
                'absolute top-0 z-10 flex h-[60%] flex-col items-center justify-end rounded-b-md pb-1.5 transition-colors',
                on ? 'bg-yellow-400 ring-2 ring-black' : 'bg-foreground active:bg-muted-foreground',
                interactive ? 'cursor-pointer' : 'cursor-default',
              )}
            >
              {dotSet.has(midi) && <Dot className="mb-1" size={size} />}
              {txt && (
                <span className={cn('font-semibold leading-none', size === 'sm' ? 'text-[8px]' : 'text-[10px]', on ? 'text-black' : 'text-secondary-foreground')}>
                  {txt}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function Dot({ className, size }: { className?: string; size: Props['size'] }) {
  return (
    <span
      aria-hidden
      className={cn('block rounded-full bg-dot ring-2 ring-card', size === 'lg' ? 'size-7 sm:size-9' : size === 'sm' ? 'size-3' : 'size-4', className)}
    />
  )
}

export function rangeFor(midis: number[], minOctaves = 1) {
  const lo = Math.min(...midis)
  const hi = Math.max(...midis)
  const start = lo - (lo % 12)
  let end = hi - (hi % 12) + 11
  if (end - start + 1 < minOctaves * 12) end = start + minOctaves * 12 - 1
  return { start, end }
}
