'use client'

import { useState, useEffect, useRef } from 'react'
import { Eraser, Plus, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { chordDisplay, detectChord, notesEs, SHARP_ES } from '@/lib/music'
import { playChord } from '@/lib/audio'
import { btn } from '../ui'
import { PianoKeyboard } from '../piano-keyboard'

const START = 48
const END = 71

export function ChordDetector({ expected, onCorrect }: { expected?: string | null; onCorrect?: () => void }) {
  const [keys, setKeys] = useState<number[]>([])
  const result = detectChord(keys)
  const yaAviso = useRef<string | null>(null)
  const onCorrectRef = useRef(onCorrect)
  onCorrectRef.current = onCorrect

  // Si estamos practicando y tocaste el acorde que te piden, avisa y limpia solo
  useEffect(() => {
    if (!expected) { yaAviso.current = null; return; }
    if (result.kind !== 'chord') return;
    const detectado = chordDisplay(result.chord);
    if (detectado !== expected) return;
    if (yaAviso.current === expected) return;
    yaAviso.current = expected;
    onCorrectRef.current?.();
    // Limpia las teclas para que puedas tocar el siguiente acorde
    const t = setTimeout(() => setKeys([]), 900);
    return () => clearTimeout(t);
  }, [result, expected]);

  // Cuando cambia el acorde que te piden, resetea el aviso
  useEffect(() => {
    if (yaAviso.current && yaAviso.current !== expected) yaAviso.current = null;
  }, [expected]);

  const toggle = (m: number) => setKeys((k) => (k.includes(m) ? k.filter((x) => x !== m) : [...k, m].sort((a, b) => a - b)))

  const addMissing = () => {
    if (result.kind !== 'incomplete' || !result.suggestion) return
    const base = Math.min(...keys)
    const added = result.suggestion.missing.map((n) => {
      let m = base + ((n.pc - (base % 12) + 12) % 12)
      while (keys.includes(m) || m < base) m += 12
      return m > END ? m - 12 : m
    })
    const next = [...new Set([...keys, ...added])].sort((a, b) => a - b)
    setKeys(next)
    playChord(next)
  }

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold">Piano detector de acordes</h1>
        <p className="leading-relaxed text-muted-foreground">Presiona teclas y te digo qué acorde formaste.</p>
      </header>

      <section
        aria-live="polite"
        className={cn(
          'flex min-h-40 flex-col justify-center gap-2 rounded-2xl border-2 border-foreground p-5 shadow-block',
          result.kind === 'chord' ? 'bg-primary' : result.kind === 'empty' ? 'bg-card' : 'bg-secondary text-secondary-foreground',
        )}
      >
        {result.kind === 'empty' && (
          <>
            <span className="font-heading text-3xl font-extrabold leading-tight">Toca 3 teclas</span>
            <span className="leading-relaxed text-muted-foreground">Prueba Do - Mi - Sol</span>
          </>
        )}
        {result.kind === 'chord' && (
          <>
            <span className="font-heading text-5xl font-extrabold leading-none">Es {chordDisplay(result.chord)}</span>
            <span className="text-xl font-bold">{notesEs(result.chord.notes)}</span>
            {result.inversionNote && <span className="font-semibold">{result.inversionNote}</span>}
            <a href={href(`acorde/${encodeURIComponent(result.chord.id)}`)} className="w-fit text-sm font-bold underline underline-offset-4">
              Ver en la biblioteca
            </a>
          </>
        )}
        {result.kind === 'incomplete' && (
          <>
            <span className="font-heading text-2xl font-extrabold leading-tight">{result.message}</span>
            {result.suggestion && (
              <>
                <span className="text-lg leading-relaxed">
                  Pon <strong className="text-primary">{result.suggestion.missing.map((n) => n.es).join(' y ')}</strong> y tendrás{' '}
                  <strong className="text-primary">{chordDisplay(result.suggestion.chord)}</strong> ({notesEs(result.suggestion.chord.notes)})
                </span>
                <button type="button" onClick={addMissing} className={cn(btn('yellow', 'sm'), 'w-fit')}>
                  <Plus className="size-4" aria-hidden /> Poner la nota
                </button>
              </>
            )}
          </>
        )}
      </section>

      <p className="text-sm font-semibold text-muted-foreground">
        Teclas: {keys.length ? keys.map((k) => SHARP_ES[k % 12]).join(' - ') : 'ninguna'}
      </p>

      <PianoKeyboard start={START} end={END} lit={keys} onKey={toggle} size="lg" />

      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => playChord(keys)} disabled={!keys.length} className={btn('yellow', 'lg')}>
          <Volume2 className="size-5" aria-hidden /> Escuchar
        </button>
        <button type="button" onClick={() => setKeys([])} disabled={!keys.length} className={btn('black', 'lg')}>
          <Eraser className="size-5" aria-hidden /> Limpiar
        </button>
      </div>
    </>
  )
}
