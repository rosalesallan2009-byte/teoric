'use client'
import { useState } from 'react'
import { PRACTICE } from '@/data/practice'

// La# = Bb, Re# = Eb, etc. Si no normalizas, nunca avanza
const norm = (n: string) => {
  const m: Record<string, string> = {
    'Bb': 'A#', 'Eb': 'D#', 'Gb': 'F#', 'Ab': 'G#', 'Db': 'C#',
    'Sib': 'A#', 'Mib': 'D#', 'Solb': 'F#', 'Lab': 'G#', 'Reb': 'C#',
    'La#': 'A#', 'Re#': 'D#', 'Fa#': 'F#', 'Sol#': 'G#', 'Do#': 'C#',
    'La': 'A', 'Si': 'B', 'Do': 'C', 'Re': 'D', 'Mi': 'E', 'Fa': 'F', 'Sol': 'G',
  }
  return m[n] || n.replace('2', '')
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const SPANISH: Record<string, string> = {
  C: 'Do', 'C#': 'Do#', D: 'Re', 'D#': 'Re#', E: 'Mi', F: 'Fa', 'F#': 'Fa#',
  G: 'Sol', 'G#': 'Sol#', A: 'La', 'A#': 'La#', B: 'Si',
}
const SCALES: Record<string, number[]> = {
  Mayor: [0, 2, 4, 5, 7, 9, 11, 12],
  'Menor natural': [0, 2, 3, 5, 7, 8, 10, 12],
  'Menor armónica': [0, 2, 3, 5, 7, 8, 11, 12],
  'Menor melódica': [0, 2, 3, 5, 7, 9, 11, 12],
  Pentatónica: [0, 2, 4, 7, 9, 12],
  Blues: [0, 3, 5, 6, 7, 10, 12],
  Rock: [0, 2, 3, 5, 7, 8, 10, 12],
}

function scaleNotes(root: string, type: string) {
  const start = NOTES.indexOf(root)
  return SCALES[type].map((s) => NOTES[(start + s) % 12])
}

export function PianoHub({ tab = 'detector', params }: { tab?: string; params?: any }) {
  const [tabState, setTabState] = useState(tab)
  const [root, setRoot] = useState('C')
  const [scaleType, setScaleType] = useState('Mayor')

  // Detector
  const [pressed, setPressed] = useState<string[]>([])

  // Practicar - TU IDEA, para TODO menos progresiones
  const [cat, setCat] = useState<string | null>(null)
  const [item, setItem] = useState<any | null>(null)
  const [mode, setMode] = useState<'guiado' | 'solo' | null>(null)
  const [index, setIndex] = useState(0)
  const [played, setPlayed] = useState<string[]>([])
  const [flash, setFlash] = useState<'ok' | 'bad' | ''>('')
  const [finished, setFinished] = useState(false)
  const [practicing, setPracticing] = useState(false)

  const tapPractice = (raw: string) => {
    const note = norm(raw)
    if (!item || !mode || finished) return
    if (mode === 'guiado') {
      if (note === norm(item.steps[index])) {
        setFlash('ok')
        setPlayed([...played, note])
        if (index + 1 >= item.steps.length) setFinished(true)
        else setIndex(index + 1)
      } else setFlash('bad')
      setTimeout(() => setFlash(''), 400)
    } else {
      const next = [...played, note]
      setPlayed(next)
      if (next.length >= item.steps.length) setFinished(true)
    }
  }
  const resetPractice = () => { setIndex(0); setPlayed([]); setFinished(false); setFlash('') }
  const exitPractice = () => { setPracticing(false); setCat(null); setItem(null); setMode(null); resetPractice() }

  // Teclado - SOLO TOQUE, SIN DESLIZAR
  const renderKeyboard = (onTap: (n: string) => void) => (
    <div className="relative flex h-44 touch-none select-none" style={{ touchAction: 'manipulation' }}>
      {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'].map((n) => (
        <button
          key={n}
          onPointerDown={(e) => { e.preventDefault(); onTap(n) }}
          className="flex-1 rounded-b-lg border-2 border-foreground bg-white text-xs font-bold"
        >{n.replace('2', '')}</button>
      ))}
      {[{ note: 'C#', left: '10%' }, { note: 'D#', left: '22%' }, { note: 'F#', left: '47%' }, { note: 'G#', left: '60%' }, { note: 'A#', left: '72%' }].map((b) => (
        <button
          key={b.note}
          onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onTap(b.note) }}
          className="absolute top-0 z-10 h-24 w-[8%] rounded-b-md bg-black"
          style={{ left: b.left }}
        />
      ))}
    </div>
  )

  // ---------- PANTALLA PRACTICAR ----------
  if (practicing) {
    if (finished && item) {
      return (
        <div className="flex flex-col gap-3">
          <button onClick={exitPractice}>← Salir de práctica</button>
          <h2 className="text-xl font-extrabold">Resultado - {item.title}</h2>
          <div className="flex flex-wrap gap-2">
            {item.steps.map((c: string, i: number) => {
              const ok = norm(played[i] || '') === norm(c)
              return (
                <div key={i} className="min-w-14 rounded-xl p-3 text-center text-white" style={{ background: ok ? '#22c55e' : '#ef4444' }}>
                  <b>{SPANISH[c] || c}</b><div className="text-xs">Tú: {SPANISH[played[i]] || played[i] || '-'}</div><div>{ok ? '✓' : '✗'}</div>
                </div>
              )
            })}
          </div>
          <p>Correctas: {item.steps.filter((c: string, i: number) => norm(played[i] || '') === norm(c)).length} / {item.steps.length}</p>
          <button onClick={resetPractice} className="w-full rounded-xl bg-primary p-3 font-bold">Otra vez</button>
          <button onClick={() => { setMode(null); resetPractice() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Cambiar modo</button>
          <button onClick={() => { setItem(null); setMode(null); resetPractice() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Otro ejercicio</button>
        </div>
      )
    }
    if (!cat) {
      return (
        <div className="flex flex-col gap-3">
          <button onClick={exitPractice}>← Volver</button>
          <h2 className="text-xl font-extrabold">Practicar - ¿Qué quieres practicar?</h2>
          {['Escalas Mayores', 'Escalas Menores', 'Acordes', 'Intervalos', 'Inversiones'].map((c) => (
            <button key={c} onClick={() => setCat(c)} className="w-full rounded-xl border-2 border-foreground bg-card p-4 text-left font-bold">{c} ▶</button>
          ))}
        </div>
      )
    }
    if (!item) {
      return (
        <div className="flex flex-col gap-3">
          <button onClick={() => setCat(null)}>← Categorías</button>
          <h2 className="text-xl font-extrabold">{cat}</h2>
          {PRACTICE.filter((p: any) => p.category === cat).map((p: any) => (
            <button key={p.id} onClick={() => setItem(p)} className="w-full rounded-xl border-2 border-foreground bg-card p-3 text-left">{p.title} - <span className="text-sm opacity-70">{p.hint}</span></button>
          ))}
        </div>
      )
    }
    if (!mode) {
      return (
        <div className="flex flex-col gap-3">
          <button onClick={() => setItem(null)}>← Ejercicios</button>
          <h2 className="text-xl font-extrabold">{item.title}</h2>
          <p>{item.hint}</p>
          <button onClick={() => setMode('guiado')} className="w-full rounded-xl bg-primary p-4 font-bold">1. Guiado - Me corrige en el momento</button>
          <button onClick={() => setMode('solo')} className="w-full rounded-xl border-2 border-foreground p-4 font-bold">2. Solo - Al final verde / rojo</button>
        </div>
      )
    }
    return (
      <div className="flex flex-col gap-3">
        <button onClick={exitPractice}>Salir de práctica</button>
        <div className="rounded-xl bg-primary p-3 text-center">
          <b>{index + 1} de {item.steps.length} - Practicando {item.title}</b>
          {mode === 'guiado'
            ? <p>Toca <b className="text-xl">{SPANISH[item.steps[index]] || item.steps[index]}</b></p>
            : <p>Toca todo solo. Llevas {played.length} / {item.steps.length}</p>}
          <p className="text-sm">{item.steps.map((s: string) => SPANISH[s] || s).join(' - ')}</p>
        </div>
        {flash === 'ok' && <p className="text-green-600 font-bold">✅ Bien</p>}
        {flash === 'bad' && <p className="text-red-600 font-bold">❌ Esa no es</p>}
        {renderKeyboard(tapPractice)}
        <p className="text-xs">Tocadas: {played.map((p) => SPANISH[p] || p).join(' - ') || '-'}</p>
      </div>
    )
  }

  // ---------- PANTALLA NORMAL ----------
  const notes = scaleNotes(root, scaleType)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 rounded-full border-2 border-foreground bg-card p-1">
        {[{ id: 'detector', label: 'Detector de acordes' }, { id: 'escalas', label: 'Piano y escalas' }].map((t) => (
          <button key={t.id} onClick={() => setTabState(t.id)} className={`flex-1 rounded-full px-2 py-2 text-sm font-bold ${tabState === t.id ? 'bg-primary' : ''}`}>{t.label}</button>
        ))}
      </div>

      {tabState === 'detector' && (
        <>
          <h2 className="text-2xl font-extrabold">Piano detector de acordes</h2>
          <p className="text-sm">Presiona teclas y te digo qué acorde formaste.</p>
          <div className="flex gap-3">
            <div className="flex-1 rounded-xl bg-primary p-3"><b>Toca 3 teclas</b><p className="text-sm">Prueba Do - Mi - Sol</p></div>
            <div className="flex-1 rounded-xl border-2 border-foreground p-3"><b>Estás tocando</b><p>{pressed.length ? pressed.join(' - ') : 'Ninguna'}</p><p className="text-xs">Teclas: {pressed.join(', ') || 'ninguna'}</p></div>
          </div>
          {renderKeyboard((n) => {
            const nn = norm(n)
            setPressed((prev) => prev.includes(nn) ? prev.filter((x) => x !== nn) : [...prev, nn])
          })}
          <button onClick={() => setPressed([])} className="w-full rounded-xl border-2 border-foreground p-3">Limpiar</button>
        </>
      )}

      {tabState === 'escalas' && (
        <>
          <h2 className="text-2xl font-extrabold">Piano y escalas</h2>
          <p className="text-sm">Elige un tono. Los puntos rojos son las notas de su escala.</p>
          <div className="flex flex-wrap gap-2">
            {NOTES.map((n) => (
              <button key={n} onClick={() => setRoot(n)} className={`rounded-full border-2 border-foreground px-3 py-1 text-sm font-bold ${root === n ? 'bg-primary' : 'bg-card'}`}>{SPANISH[n]}</button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(SCALES).map((s) => (
              <button key={s} onClick={() => setScaleType(s)} className={`rounded-full border-2 border-foreground px-3 py-1 text-sm ${scaleType === s ? 'bg-black text-white' : 'bg-card'}`}>{s}</button>
            ))}
          </div>
          <div className="rounded-xl border-2 border-foreground p-3">
            <p className="text-sm">Escala {scaleType} de {SPANISH[root]}</p>
            <p className="font-bold">{notes.map((n) => SPANISH[n]).join(' - ')}</p>
          </div>
          <button onClick={() => {
            setCat('Escalas Mayores'); setItem({ id: 'quick', title: `Escala ${SPANISH[root]} ${scaleType}`, steps: notes, hint: '' }); setMode('guiado'); setPracticing(true); resetPractice()
          }} className="w-full rounded-xl bg-primary p-4 font-bold">▶ Tocar mi escala</button>
          <button onClick={() => setPracticing(true)} className="w-full rounded-xl border-2 border-foreground bg-card p-4 font-bold">👉 Practicar escala</button>
          <p className="text-center text-sm opacity-70">Practicar te abre: escalas, acordes, intervalos e inversiones. Guiado o Solo, verde / rojo al final.</p>
        </>
      )}
    </div>
  )
}
