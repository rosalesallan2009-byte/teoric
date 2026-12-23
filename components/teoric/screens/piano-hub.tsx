'use client'
import { useState } from 'react'

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const DISPLAY: Record<string, string> = { 'C#': 'C# / Db', 'D#': 'D# / Eb', 'F#': 'F# / Gb', 'G#': 'G# / Ab', 'A#': 'A# / Bb' }
function from(root: string, semis: number[]) { const s = NOTES.indexOf(root); return semis.map((x) => NOTES[(s + x) % 12]) }
function label(n: string) { return DISPLAY[n] || n }
type PItem = { id: string; category: string; title: string; steps: string[] }
const PRACTICE: PItem[] = []
const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
ROOTS.forEach((r) => {
  const name = label(r)
  PRACTICE.push({ id: `esc-may-${r}`, category: 'Escalas Mayores', title: `Escala ${name} mayor`, steps: from(r, [0, 2, 4, 5, 7, 9, 11, 12]) })
  PRACTICE.push({ id: `esc-men-nat-${r}`, category: 'Escalas Menores', title: `Escala ${name} menor natural`, steps: from(r, [0, 2, 3, 5, 7, 8, 10, 12]) })
  PRACTICE.push({ id: `esc-men-arm-${r}`, category: 'Escalas Menores', title: `Escala ${name} menor armónica`, steps: from(r, [0, 2, 3, 5, 7, 8, 11, 12]) })
  PRACTICE.push({ id: `esc-men-mel-${r}`, category: 'Escalas Menores', title: `Escala ${name} menor melódica`, steps: from(r, [0, 2, 3, 5, 7, 9, 11, 12]) })
})
ROOTS.forEach((r) => {
  const name = label(r)
  const chords = [
    { suffix: '', title: 'mayor', semis: [0, 4, 7] }, { suffix: 'm', title: 'menor', semis: [0, 3, 7] },
    { suffix: 'dim', title: 'disminuido', semis: [0, 3, 6] }, { suffix: 'aug', title: 'aumentado', semis: [0, 4, 8] },
    { suffix: 'sus2', title: 'sus2', semis: [0, 2, 7] }, { suffix: 'sus4', title: 'sus4', semis: [0, 5, 7] },
    { suffix: 'maj7', title: 'maj7', semis: [0, 4, 7, 11] }, { suffix: 'm7', title: 'm7', semis: [0, 3, 7, 10] },
    { suffix: '7', title: '7 dominante', semis: [0, 4, 7, 10] }, { suffix: 'm7b5', title: 'm7b5', semis: [0, 3, 6, 10] },
    { suffix: 'dim7', title: 'dim7', semis: [0, 3, 6, 9] }, { suffix: 'add9', title: 'add9', semis: [0, 4, 7, 14] },
  ]
  chords.forEach((c) => PRACTICE.push({ id: `ac-${r}-${c.suffix || 'maj'}`, category: 'Acordes', title: `Acorde ${name}${c.suffix} ${c.title}`, steps: from(r, c.semis) }))
})
ROOTS.forEach((r) => {
  const name = label(r)
  PRACTICE.push({ id: `int-3may-${r}`, category: 'Intervalos', title: `3ra mayor desde ${name}`, steps: from(r, [0, 4]) })
  PRACTICE.push({ id: `int-3men-${r}`, category: 'Intervalos', title: `3ra menor desde ${name}`, steps: from(r, [0, 3]) })
  PRACTICE.push({ id: `int-5-${r}`, category: 'Intervalos', title: `5ta justa desde ${name}`, steps: from(r, [0, 7]) })
  PRACTICE.push({ id: `inv1-${r}`, category: 'Inversiones', title: `${name} 1ra inversión`, steps: from(r, [4, 7, 12]) })
  PRACTICE.push({ id: `inv2-${r}`, category: 'Inversiones', title: `${name} 2da inversión`, steps: from(r, [7, 12, 16]) })
})

const SPANISH: Record<string, string> = { C: 'Do', 'C#': 'Do#', D: 'Re', 'D#': 'Re#', E: 'Mi', F: 'Fa', 'F#': 'Fa#', G: 'Sol', 'G#': 'Sol#', A: 'La', 'A#': 'La#', B: 'Si' }
const SCALES: Record<string, number[]> = {
  Mayor: [0, 2, 4, 5, 7, 9, 11, 12],
  'Menor natural': [0, 2, 3, 5, 7, 8, 10, 12],
  'Menor armónica': [0, 2, 3, 5, 7, 8, 11, 12],
  'Menor melódica': [0, 2, 3, 5, 7, 9, 11, 12],
  Pentatónica: [0, 2, 4, 7, 9, 12],
  Blues: [0, 3, 5, 6, 7, 10, 12],
}
function scaleNotes(root: string, type: string) { const s = NOTES.indexOf(root); return SCALES[type].map((x) => NOTES[(s + x) % 12]) }

export function PianoHub({ tab = 'detector' }: { tab?: string }) {
  const [tabState, setTabState] = useState(tab)
  const [root, setRoot] = useState('C')
  const [scaleType, setScaleType] = useState('Mayor')
  const [pressed, setPressed] = useState<string[]>([])
  const [showPractice, setShowPractice] = useState(false)
  const [cat, setCat] = useState<string | null>(null)
  const [item, setItem] = useState<PItem | null>(null)
  const [mode, setMode] = useState<'guiado' | 'solo' | null>(null)
  const [index, setIndex] = useState(0)
  const [played, setPlayed] = useState<string[]>([])
  const [flash, setFlash] = useState('')
  const [finished, setFinished] = useState(false)
  const notes = scaleNotes(root, scaleType)
  const reset = () => { setIndex(0); setPlayed([]); setFlash(''); setFinished(false) }

  const tapNew = (raw: string) => {
    const note = raw.replace('2', '')
    if (!item || !mode || finished) return
    if (mode === 'guiado') {
      if (note === item.steps[index]) {
        setFlash('ok'); setPlayed([...played, note])
        if (index + 1 >= item.steps.length) setFinished(true); else setIndex(index + 1)
      } else setFlash('bad')
      setTimeout(() => setFlash(''), 400)
    } else {
      const next = [...played, note]; setPlayed(next)
      if (next.length >= item.steps.length) setFinished(true)
    }
  }

  const Keyboard = ({ onTap }: { onTap: (n: string) => void }) => (
    <div className="relative flex h-44 touch-none select-none" style={{ touchAction: 'manipulation' }}>
      {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'].map((n) => (
        <button key={n} onPointerDown={(e) => { e.preventDefault(); onTap(n) }} className="flex-1 rounded-b-lg border-2 border-foreground bg-white text-xs font-bold">{n.replace('2', '')}</button>
      ))}
      {[{ note: 'C#', left: '10%' }, { note: 'D#', left: '22%' }, { note: 'F#', left: '47%' }, { note: 'G#', left: '60%' }, { note: 'A#', left: '72%' }].map((b) => (
        <button key={b.note} onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onTap(b.note) }} className="absolute top-0 z-10 h-24 w-[8%] rounded-b-md bg-black" style={{ left: b.left }} />
      ))}
    </div>
  )

  if (showPractice) {
    if (finished && item) return (
      <div className="flex flex-col gap-3">
        <button onClick={() => setShowPractice(false)}>← Salir de práctica</button>
        <h2 className="text-xl font-extrabold">Resultado - {item.title}</h2>
        <div className="flex flex-wrap gap-2">
          {item.steps.map((c, i) => {
            const ok = played[i] === c
            return <div key={i} className="min-w-14 rounded-xl p-3 text-center text-white" style={{ background: ok ? '#22c55e' : '#ef4444' }}><b>{SPANISH[c] || c}</b><div className="text-xs">Tú: {SPANISH[played[i]] || played[i] || '-'}</div><div>{ok ? '✓' : '✗'}</div></div>
          })}
        </div>
        <p>Correctas: {item.steps.filter((c, i) => played[i] === c).length} / {item.steps.length}</p>
        <button onClick={reset} className="w-full rounded-xl bg-primary p-3 font-bold">Otra vez</button>
        <button onClick={() => { setMode(null); reset() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Cambiar modo</button>
        <button onClick={() => { setItem(null); setMode(null); reset() }} className="w-full rounded-xl border-2 border-foreground p-3 font-bold">Otro ejercicio</button>
      </div>
    )
    if (!cat) return (
      <div className="flex flex-col gap-3">
        <button onClick={() => setShowPractice(false)}>← Volver al Piano</button>
        <h2 className="text-xl font-extrabold">🎯 Practicar - ¿Qué quieres practicar?</h2>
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
    return (
      <div className="flex flex-col gap-3">
        <button onClick={() => setShowPractice(false)}>Salir de práctica</button>
        <div className="rounded-xl bg-primary p-3 text-center">
          <b>{item.title}</b>
          {mode === 'guiado' ? (
            <><p>Toca <b className="text-xl">{SPANISH[item.steps[index]]}</b> ({index + 1}/{item.steps.length})</p><p className="text-sm">{item.steps.map((s) => SPANISH[s]).join(' - ')}</p></>
          ) : (
            <><p className="font-bold">Modo Solo - Tú solo, sin ayuda</p><p className="text-sm">No te muestro las notas. Tócalas de memoria.</p><p>Llevas {played.length} / {item.steps.length}</p></>
          )}
        </div>
        {flash === 'ok' && <p className="font-bold text-green-600">✅ Bien</p>}
        {flash === 'bad' && <p className="font-bold text-red-600">❌ Esa no es</p>}
        <Keyboard onTap={tapNew} />
        {mode === 'guiado' && <p className="text-xs">Tocadas: {played.map((p) => SPANISH[p]).join(' - ')}</p>}
      </div>
    )
  }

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
            <div className="flex-1 rounded-xl border-2 border-foreground p-3"><b>Estás tocando</b><p>{pressed.length ? pressed.map((p) => SPANISH[p]).join(' - ') : 'Ninguna'}</p></div>
          </div>
          <Keyboard onTap={(n) => { const nn = n.replace('2', ''); setPressed((prev) => prev.includes(nn) ? prev.filter((x) => x !== nn) : [...prev, nn]) }} />
          <button onClick={() => setPressed([])} className="w-full rounded-xl border-2 border-foreground p-3">Limpiar</button>
          <button onClick={() => setShowPractice(true)} className="w-full rounded-xl bg-primary p-4 font-bold">🎯 Practicar TODO - Guiado / Solo</button>
        </>
      )}
      {tabState === 'escalas' && (
        <>
          <h2 className="text-2xl font-extrabold">Piano y escalas</h2>
          <p className="text-sm">Elige un tono. Toca las teclas.</p>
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
          <button onClick={() => setShowPractice(true)} className="w-full rounded-xl bg-primary p-4 font-bold">🎯 Practicar TODO - Guiado / Solo</button>
          <p className="text-center text-sm opacity-70">Practicar te abre: escalas, acordes, intervalos e inversiones.</p>
        </>
      )}
    </div>
  )
}
export const PianoScreen = PianoHub
export default PianoHub
