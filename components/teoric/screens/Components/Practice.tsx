'use client'
import { useState } from 'react'
import { PRACTICE, type PracticeItem } from '@/data/practice'

export default function Practice({ onBack }: { onBack?: () => void }) {
  const [cat, setCat] = useState<string | null>(null)
  const [item, setItem] = useState<PracticeItem | null>(null)
  const [mode, setMode] = useState<'guiado' | 'solo' | null>(null)
  const [index, setIndex] = useState(0)
  const [played, setPlayed] = useState<string[]>([])
  const [flash, setFlash] = useState<'ok' | 'bad' | ''>('')
  const [finished, setFinished] = useState(false)

  const tap = (raw: string) => {
    const note = raw.replace('2', '')
    if (!item || !mode || finished) return
    if (mode === 'guiado') {
      if (note === item.steps[index]) {
        setFlash('ok'); setPlayed([...played, note])
        if (index + 1 >= item.steps.length) setFinished(true)
        else setIndex(index + 1)
      } else setFlash('bad')
      setTimeout(() => setFlash(''), 400)
    } else {
      const next = [...played, note]; setPlayed(next)
      if (next.length >= item.steps.length) setFinished(true)
    }
  }

  const reset = () => { setIndex(0); setPlayed([]); setFinished(false); setFlash('') }

  if (!cat) return (
    <div className="flex flex-col gap-3">
      <button onClick={onBack}>← Volver</button>
      <h2 className="text-xl font-extrabold">Practicar</h2>
      {['Escalas Mayores', 'Escalas Menores', 'Acordes', 'Intervalos', 'Inversiones'].map((c) => (
        <button key={c} onClick={() => setCat(c)} className="w-full rounded-xl border-2 border-foreground bg-card p-4 text-left font-bold">{c} ▶</button>
      ))}
    </div>
  )

  if (!item) return (
    <div className="flex flex-col gap-3">
      <button onClick={() => setCat(null)}>← Categorías</button>
      <h2 className="text-xl font-extrabold">{cat}</h2>
      {PRACTICE.filter((p) => p.category === cat).map((p) => (
        <button key={p.id} onClick={() => setItem(p)} className="w-full rounded-xl border-2 border-foreground bg-card p-3 text-left">{p.title}</button>
      ))}
    </div>
  )

  if (!mode) return (
    <div className="flex flex-col gap-3">
      <button onClick={() => setItem(null)}>← Ejercicios</button>
      <h2 className="text-xl font-extrabold">{item.title}</h2>
      <button onClick={() => setMode('guiado')} className="w-full rounded-xl bg-primary p-4 font-bold">1. Guiado - Me corrige en el momento</button>
      <button onClick={() => setMode('solo')} className="w-full rounded-xl border-2 border-foreground p-4 font-bold">2. Solo - Yo solo, al final verde / rojo</button>
    </div>
  )

  if (finished) return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-extrabold">Resultado - {item.title}</h2>
      <div className="flex flex-wrap gap-2">
        {item.steps.map((c, i) => {
          const ok = played[i] === c
          return (
            <div key={i} className="min-w-14 rounded-xl p-3 text-center text-white" style={{ background: ok ? '#22c55e' : '#ef4444' }}>
              <b>{c}</b><div className="text-xs">Tú: {played[i] || '-'}</div><div>{ok ? '✓' : '✗'}</div>
            </div>
          )
        })}
      </div>
      <p>Correctas: {item.steps.filter((c, i) => played[i] === c).length} / {item.steps.length}</p>
      <button onClick={reset} className="w-full rounded-xl bg-primary p-3 font-bold">Otra vez</button>
      <button onClick={() => { setMode(null); reset() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Cambiar modo</button>
      <button onClick={() => { setItem(null); setMode(null); reset() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Otro ejercicio</button>
    </div>
  )

  return (
    <div className="flex flex-col gap-3">
      <button onClick={() => setMode(null)}>← Cambiar modo</button>
      <div className="rounded-xl bg-primary p-3 text-center">
        <b>{item.title}</b>
        {mode === 'guiado' ? (
          <><p>Toca <b className="text-xl">{item.steps[index]}</b> ({index + 1}/{item.steps.length})</p><p className="text-sm">{item.steps.join(' - ')}</p></>
        ) : (
          <><p className="font-bold">Modo Solo - Tú solo, sin ayuda</p><p className="text-sm">No te muestro las notas. Tócalas de memoria.</p><p>Llevas {played.length} / {item.steps.length}</p></>
        )}
      </div>
      {flash === 'ok' && <p className="font-bold text-green-600">✅ Bien</p>}
      {flash === 'bad' && <p className="font-bold text-red-600">❌ Esa no es</p>}
      <div className="relative flex h-44 touch-none select-none" style={{ touchAction: 'manipulation' }}>
        {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'].map((n) => (
          <button key={n} onPointerDown={(e) => { e.preventDefault(); tap(n) }} className="flex-1 rounded-b-lg border-2 border-foreground bg-white text-xs font-bold">{n.replace('2', '')}</button>
        ))}
        {[{ note: 'C#', left: '10%' }, { note: 'D#', left: '22%' }, { note: 'F#', left: '47%' }, { note: 'G#', left: '60%' }, { note: 'A#', left: '72%' }].map((b) => (
          <button key={b.note} onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); tap(b.note) }} className="absolute top-0 z-10 h-24 w-[8%] rounded-b-md bg-black" style={{ left: b.left }} />
        ))}
      </div>
      {mode === 'guiado' && <p className="text-xs">Tocadas: {played.join(' - ')}</p>}
    </div>
  )
}
