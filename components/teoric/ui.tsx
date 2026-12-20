'use client'

import { ArrowLeft, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { navigate, goBack } from '@/lib/router'
import { ALL_CHORDS, SHARP_ES, FLAT_ES } from '@/lib/music'
import { playChord, playNote } from '@/lib/audio'

export const btn = (variant: 'yellow' | 'black' | 'white' = 'yellow', size: 'md' | 'lg' | 'sm' = 'md') =>
  cn(
    'inline-flex items-center justify-center gap-2 rounded-xl border-2 border-foreground font-bold shadow-block-sm transition-transform active:translate-x-0.5 active:translate-y-0.5 active:shadow-none disabled:opacity-50 disabled:pointer-events-none',
    variant === 'yellow' && 'bg-primary text-primary-foreground',
    variant === 'black' && 'bg-secondary text-secondary-foreground',
    variant === 'white' && 'bg-card text-card-foreground',
    size === 'lg' && 'h-14 px-6 text-lg',
    size === 'md' && 'h-12 px-5 text-base',
    size === 'sm' && 'h-9 px-3 text-sm',
  )

export function Chip({ active, children, onClick, label }: { active?: boolean; children: React.ReactNode; onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={cn(
        'h-9 shrink-0 rounded-full border-2 border-foreground px-3.5 text-sm font-semibold transition-colors',
        active ? 'bg-secondary text-secondary-foreground' : 'bg-card text-foreground',
      )}
    >
      {children}
    </button>
  )
}

export function ChipRow({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
      {children}
    </div>
  )
}

export function PageHeader({ title, subtitle, back }: { title: string; subtitle?: string; back?: string }) {
  return (
    <header className="flex flex-col gap-1 pt-2">
      {back && (
        <button type="button" onClick={() => goBack(back)} className="-ml-1 flex h-10 w-fit items-center gap-1 text-sm font-semibold text-muted-foreground">
          <ArrowLeft className="size-4" aria-hidden />
          Volver
        </button>
      )}
      <h1 className="text-balance text-3xl font-extrabold leading-tight">{title}</h1>
      {subtitle && <p className="text-pretty leading-relaxed text-muted-foreground">{subtitle}</p>}
    </header>
  )
}

const NOTE_PC: Record<string, number> = {}
SHARP_ES.forEach((n, pc) => (NOTE_PC[n.toLowerCase()] = pc))
FLAT_ES.forEach((n, pc) => (NOTE_PC[n.toLowerCase()] = pc))

export function parsePlay(text: string): { midis: number[]; chord: boolean }[] {
  let last = 59
  return text
    .split(/[\s,\-–]+/)
    .filter(Boolean)
    .map((tok) => {
      const t = tok.toLowerCase()
      if (t in NOTE_PC) {
        let m = 60 + NOTE_PC[t]
        while (m <= last) m += 12
        if (m > 84) m -= 24
        last = m
        return { midis: [m], chord: false }
      }
      const c = ALL_CHORDS.find((ch) => ch.aliases.includes(t))
      return c ? { midis: c.midis, chord: true } : null
    })
    .filter((x): x is { midis: number[]; chord: boolean } => !!x)
}

export function playText(text: string) {
  const steps = parsePlay(text)
  let t = 0
  steps.forEach((s) => {
    setTimeout(() => (s.chord ? playChord(s.midis) : playNote(s.midis[0])), t * 1000)
    t += s.chord ? 0.9 : 0.42
  })
}

export function PlayButton({ text, label = 'Escuchar', className }: { text: string; label?: string; className?: string }) {
  if (!parsePlay(text).length) return null
  return (
    <button type="button" onClick={() => playText(text)} className={cn(btn('yellow', 'sm'), className)}>
      <Volume2 className="size-4" aria-hidden />
      {label}
    </button>
  )
}
