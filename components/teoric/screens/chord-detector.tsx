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

function aIngles(ch:string){
  const c = ch.trim();
  const mapa:Record<string,string> = { Sol:"G", Do:"C", Re:"D", Mi:"E", Fa:"F", La:"A", Si:"B" };
  for(const esp of ["Sol","Do","Re","Mi","Fa","La","Si"]){
    if(c.startsWith(esp)) return mapa[esp] + c.slice(esp.length);
  }
  return c;
}

function normDetectado(s:string){
  let t = s.trim();
  const esMenor = t.includes("Menor");
  const esMayor = t.includes("Mayor");
  const tiene7 = t.includes("7");
  t = t.replace(" Mayor 7","").replace(" Menor 7","").replace(" Mayor","").replace(" Menor","").replace(" Disminuido","dim").replace(" Aumentado","aug").replace(" Sus4","sus4").replace(" Sus2","sus2").replace(/\s+/g,"");
  if (esMenor && !t.toLowerCase().endsWith("m") && !t.toLowerCase().endsWith("m7")) t += "m";
  if (tiene7) {
    if (esMayor) t += "maj7";
    else if (esMenor) { if (!t.endsWith("7")) t += "7"; }
    else { if (!t.endsWith("7")) t += "7"; }
  }
  return t.toLowerCase();
}

function normExpected(s:string){
  return aIngles(s).replace(/\s+/g,"").toLowerCase();
}

type Practice = {
  activo: boolean;
  paso: number;
  total: number;
  actual: string | null;
  notas: string[];
  bien: boolean;
  terminado: boolean;
  prog: string[];
  onEscuchar: () => void;
  onSalir: () => void;
  onEmpezar: () => void;
} | null;

export function ChordDetector({ expected, onCorrect, practice, autoLit }: { expected?: string | null; onCorrect?: () => void; practice?: Practice; autoLit?: number[] }) {
  const [keys, setKeys] = useState<number[]>([])
  const result = detectChord(keys)
  const yaAviso = useRef<string | null>(null)
  const onCorrectRef = useRef(onCorrect)
  onCorrectRef.current = onCorrect

  // CUANDO SUENA SOLO, PRENDE LAS TECLAS COMO SI TÚ LAS TOCARAS
  useEffect(() => {
    if (autoLit && autoLit.length > 0) setKeys(autoLit)
    else if (autoLit && autoLit.length === 0 && keys.length > 0 && !expected) {
      // No borramos si estás practicando, solo si era autoplay
    }
  }, [autoLit])

  useEffect(() => {
    if (!expected) { yaAviso.current = null; return; }
    if (result.kind !== 'chord') return;
    const detectado = chordDisplay(result.chord);
    if (normDetectado(detectado) !== normExpected(expected)) return;
    if (yaAviso.current === expected) return;
    yaAviso.current = expected;
    onCorrectRef.current?.();
    const t = setTimeout(() => setKeys([]), 900);
    return () => clearTimeout(t);
  }, [result, expected]);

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

  const litKeys = [...new Set([...keys, ...(autoLit ?? [])])]

  return (
    <>
      <header className="flex flex-col gap-1">
        <h1 className="text-2xl font-extrabold">Piano detector de acordes</h1>
        <p className="leading-relaxed text-muted-foreground">Presiona teclas y te digo qué acorde formaste.</p>
      </header>
      <section aria-live="polite" className="sticky top-2 z-10 grid grid-cols-2 overflow-hidden rounded-2xl border-2 border-foreground shadow-block">
        <div className="bg-yellow-400 p-3 text-black">
          {practice?.activo && practice.actual ? (
            <>
              <p className="text-[11px] font-bold text-black/70">{practice.paso + 1} de {practice.total} • Toca</p>
              {practice.bien ? (
                <p className="text-lg font-extrabold leading-tight">¡Bien! ✅</p>
              ) : (
                <p className="text-xl font-extrabold leading-tight">{practice.actual}</p>
              )}
              <p className="text-xs font-bold">{practice.notas.join(" - ")}</p>
              <button onClick={practice.onEscuchar} className="mt-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold text-black border-2 border-black">🔊 Escuchar</button>
              <button onClick={practice.onSalir} className="mt-1 block text-[11px] font-bold underline">Salir</button>
            </>
          ) : (
            <>
              <p className="text-[11px] font-bold text-black/70">Toca</p>
              <p className="text-xl font-extrabold leading-tight">Toca 3 teclas</p>
              <p className="text-xs font-bold">Prueba Do - Mi - Sol</p>
            </>
          )}
        </div>
        <div className={cn("p-3", result.kind === 'chord' ? 'bg-primary text-black' : 'bg-card')}>
          <p className="text-[11px] font-bold opacity-70">Estás tocando</p>
          {result.kind === 'empty' && (
            <>
              <p className="text-xl font-extrabold leading-tight">Ninguna</p>
              <p className="text-xs font-bold">Teclas: ninguna</p>
            </>
          )}
          {result.kind === 'chord' && (
            <>
              <p className="text-xl font-extrabold leading-tight">Es {chordDisplay(result.chord)}</p>
              <p className="text-xs font-bold">{notesEs(result.chord.notes)}</p>
              {result.inversionNote && <p className="text-[11px] font-semibold">{result.inversionNote}</p>}
              <a href={href(`acorde/${encodeURIComponent(result.chord.id)}`)} className="text-[11px] font-bold underline underline-offset-4">Ver en la biblioteca</a>
            </>
          )}
          {result.kind === 'incomplete' && (
            <>
              <p className="text-sm font-extrabold leading-tight">{result.message}</p>
              {result.suggestion && (
                <>
                  <p className="text-xs">Pon <strong>{result.suggestion.missing.map((n) => n.es).join(' y ')}</strong> y tendrás <strong>{chordDisplay(result.suggestion.chord)}</strong></p>
                  <button type="button" onClick={addMissing} className="mt-1 rounded-full bg-yellow-400 px-2 py-1 text-[11px] font-bold text-black border-2 border-black"><Plus className="inline size-3" aria-hidden /> Poner la nota</button>
                </>
              )}
            </>
          )}
        </div>
      </section>
      <p className="text-sm font-semibold text-muted-foreground">
        Teclas: {keys.length ? keys.map((k) => SHARP_ES[k % 12]).join(' - ') : 'ninguna'}
      </p>
      <PianoKeyboard start={START} end={END} lit={litKeys} onKey={toggle} size="lg" />
      <div className="grid grid-cols-2 gap-2">
        <button type="button" onClick={() => playChord(keys)} disabled={!keys.length} className={btn('yellow', 'lg')}>
          <Volume2 className="size-5" aria-hidden /> Escuchar
        </button>
        <button type="button" onClick={() => setKeys([])} disabled={!keys.length} className={btn('black', 'lg')}>
          <Eraser className="size-5" aria-hidden /> Limpiar
        </button>
      </div>
      {practice?.terminado && (
        <div className="mt-3 rounded-xl border-2 border-black bg-green-300 p-4 text-center">
          <p className="text-lg font-extrabold text-black">¡Lo lograste! 🎉 ¡Muy bien!</p>
          <p className="text-sm font-bold text-black">Tocaste: {practice.prog.join(" - ")}</p>
          <button onClick={practice.onEmpezar} className="mt-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-white">🔁 Practicar otra vez</button>
        </div>
      )}
    </>
  )
}
