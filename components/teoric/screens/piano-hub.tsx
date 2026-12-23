'use client'
import { useState } from 'react'
import Practice from '../components/Practice'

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
}

function scaleNotes(root: string, type: string) {
  const start = NOTES.indexOf(root)
  return SCALES[type].map((s) => NOTES[(start + s) % 12])
}

export function PianoHub({ tab = 'detector' }: { tab?: string }) {
  const [tabState, setTabState] = useState(tab)
  const [root, setRoot] = useState('C')
  const [scaleType, setScaleType] = useState('Mayor')
  const [pressed, setPressed] = useState<string[]>([])
  const [showPractice, setShowPractice] = useState(false)

  if (showPractice) {
    return <Practice onBack={() => setShowPractice(false)} />
  }

  const notes = scaleNotes(root, scaleType)

  const renderKeyboard = (onTap: (n: string) => void) => (
    <div className="relative flex h-44 touch-none select-none" style={{ touchAction: 'manipulation' }}>
      {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2'].map((n) => (
        <button key={n} onPointerDown={(e) => { e.preventDefault(); onTap(n) }} className="flex-1 rounded-b-lg border-2 border-foreground bg-white text-xs font-bold">{n.replace('2', '')}</button>
      ))}
      {[{ note: 'C#', left: '10%' }, { note: 'D#', left: '22%' }, { note: 'F#', left: '47%' }, { note: 'G#', left: '60%' }, { note: 'A#', left: '72%' }].map((b) => (
        <button key={b.note} onPointerDown={(e) => { e.preventDefault(); e.stopPropagation(); onTap(b.note) }} className="absolute top-0 z-10 h-24 w-[8%] rounded-b-md bg-black" style={{ left: b.left }} />
      ))}
    </div>
  )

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
            <div className="flex-1 rounded-xl border-2 border-foreground p-3"><b>Estás tocando</b><p>{pressed.length ? pressed.join(' - ') : 'Ninguna'}</p></div>
          </div>
          {renderKeyboard((n) => {
            const nn = n.replace('2', '')
            setPressed((prev) => prev.includes(nn) ? prev.filter((x) => x !== nn) : [...prev, nn])
          })}
          <button onClick={() => setPressed([])} className="w-full rounded-xl border-2 border-foreground p-3">Limpiar</button>
          <button onClick={() => setShowPractice(true)} className="w-full rounded-xl bg-primary p-4 font-bold">🎯 Practicar - Guiado / Solo</button>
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
          <button onClick={() => setShowPractice(true)} className="w-full rounded-xl bg-primary p-4 font-bold">🎯 Practicar - Guiado / Solo</button>
          <p className="text-center text-sm opacity-70">Practicar te abre: escalas, acordes, intervalos e inversiones.</p>
        </>
      )}
    </div>
  )
}
