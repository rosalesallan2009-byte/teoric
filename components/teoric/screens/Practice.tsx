import { useState } from 'react'
import { PRACTICE, type PracticeItem } from '../data/practice'

export default function Practice({ onBack }: { onBack?: () => void }) {
  const [cat, setCat] = useState<string | null>(null)
  const [item, setItem] = useState<PracticeItem | null>(null)
  const [mode, setMode] = useState<'guiado' | 'solo' | null>(null)
  const [index, setIndex] = useState(0)
  const [played, setPlayed] = useState<string[]>([])
  const [flash, setFlash] = useState<'ok' | 'bad' | ''>('')
  const [finished, setFinished] = useState(false)

  const tap = (note: string) => {
    if (!item || !mode || finished) return
    if (mode === 'guiado') {
      if (note === item.steps[index]) {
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

  const reset = () => { setIndex(0); setPlayed([]); setFinished(false); setFlash('') }

  // Pantalla 1: categorías
  if (!cat) return (
    <div style={{ padding: 16 }}>
      <button onClick={onBack}>← Volver</button>
      <h2>Practicar</h2>
      {['Escalas', 'Acordes', 'Intervalos', 'Inversiones', 'Progresiones'].map((c) => (
        <button key={c} onClick={() => setCat(c)} style={{ display: 'block', width: '100%', padding: 14, marginBottom: 8, borderRadius: 12 }}>{c}</button>
      ))}
    </div>
  )

  // Pantalla 2: elige ejercicio
  if (!item) return (
    <div style={{ padding: 16 }}>
      <button onClick={() => setCat(null)}>← Categorías</button>
      <h2>{cat}</h2>
      {PRACTICE.filter((p) => p.category === cat).map((p) => (
        <button key={p.id} onClick={() => setItem(p)} style={{ display: 'block', width: '100%', padding: 14, marginBottom: 8, borderRadius: 12 }}>
          {p.title} - {p.hint}
        </button>
      ))}
    </div>
  )

  // Pantalla 3: elige modo
  if (!mode) return (
    <div style={{ padding: 16 }}>
      <button onClick={() => setItem(null)}>← Ejercicios</button>
      <h2>{item.title}</h2>
      <p>{item.hint}</p>
      <button onClick={() => setMode('guiado')} style={{ display: 'block', width: '100%', padding: 14, marginBottom: 10, borderRadius: 12 }}>1. Guiado - Me corrige en el momento</button>
      <button onClick={() => setMode('solo')} style={{ display: 'block', width: '100%', padding: 14, borderRadius: 12 }}>2. Solo - Al final me marca verde / rojo</button>
    </div>
  )

  // Pantalla 4: resultado
  if (finished) return (
    <div style={{ padding: 16 }}>
      <h2>Resultado - {item.title}</h2>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {item.steps.map((correct, i) => {
          const ok = played[i] === correct
          return (
            <div key={i} style={{ padding: 12, borderRadius: 10, background: ok ? '#22c55e' : '#ef4444', color: '#fff', minWidth: 56, textAlign: 'center' }}>
              <b>{correct}</b><div style={{ fontSize: 12 }}>Tú: {played[i] || '-'}</div><div>{ok ? '✓' : '✗'}</div>
            </div>
          )
        })}
      </div>
      <p>Correctas: {item.steps.filter((c, i) => played[i] === c).length} / {item.steps.length}</p>
      <button onClick={reset} style={{ width: '100%', padding: 12, borderRadius: 12, marginBottom: 8 }}>Otra vez</button>
      <button onClick={() => { setMode(null); reset() }} style={{ width: '100%', padding: 12, borderRadius: 12 }}>Cambiar modo</button>
      <button onClick={() => { setItem(null); setMode(null); reset() }} style={{ width: '100%', padding: 12, marginTop: 8 }}>Otro ejercicio</button>
    </div>
  )

  // Pantalla 5: tocando
  return (
    <div style={{ padding: 16 }}>
      <button onClick={() => setMode(null)}>← Cambiar modo</button>
      <h3>{item.title} - {mode === 'guiado' ? 'Guiado' : 'Solo'}</h3>
      {mode === 'guiado'
        ? <p>Toca: <b style={{ fontSize: 26 }}>{item.steps[index]}</b> ({index + 1}/{item.steps.length})</p>
        : <p>Toca todo solo. Llevas {played.length}/{item.steps.length}</p>
      }
      {flash === 'ok' && <p style={{ color: 'green' }}>✅ Bien</p>}
      {flash === 'bad' && <p style={{ color: 'red' }}>❌ Esa no es</p>}
      <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
        {['C', 'D', 'E', 'F', 'G', 'A', 'B', 'C2', 'D2', 'E2', 'F2', 'G2', 'A2'].map((n) => (
          <button key={n} onPointerDown={(e) => { e.preventDefault(); tap(n) }} style={{ flex: 1, height: 110, background: '#fff', border: '1px solid #000', borderRadius: 8, fontSize: 11 }}>{n}</button>
        ))}
      </div>
      {/* Para negras, agrega tus botones de # con el mismo tap() */}
      <p style={{ fontSize: 12 }}>Tocadas: {played.join(' - ') || '-'}</p>
    </div>
  )
}
