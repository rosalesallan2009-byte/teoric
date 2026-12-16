'use client'
import { useState } from 'react'

const ACORDES = ['C','Dm','Em','F','G','Am','Bdim','D','E','A','Bm']
const FAMOSAS = [
  { nombre: 'Pop feliz', acordes: ['C','G','Am','F'] },
  { nombre: 'Balada triste', acordes: ['Am','F','C','G'] },
  { nombre: 'Rock clásico', acordes: ['E','A','D','A'] },
  { nombre: 'Pop latino', acordes: ['Dm','Am','Bb','Gm'] },
  { nombre: 'Jazz suave', acordes: ['Dm7','G7','Cmaj7','Am7'] },
]

export function ModosScreen() {
  const [tab, setTab] = useState<'generar' | 'famosas' | 'paso'>('generar')
  const [progresion, setProgresion] = useState<string[]>(['C','G','Am','F'])
  const [de, setDe] = useState('C')
  const [a, setA] = useState('Am')

  const generar = () => {
    const nueva = Array.from({ length: 4 }, () => ACORDES[Math.floor(Math.random() * ACORDES.length)])
    setProgresion(nueva)
  }

  // Acordes de Paso simple: sugiere el dominante del acorde destino
  const puente = `${de} → ${de}7 → ${a}`

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">Modos 🎲</h1>

      {/* PESTAÑAS - LAS 3 SEPARADAS */}
      <div className="flex gap-1 rounded-full bg-muted p-1">
        <button onClick={() => setTab('generar')} className={`flex-1 rounded-full py-2 text-xs font-bold ${tab === 'generar' ? 'bg-primary text-primary-foreground' : ''}`}>🎲 Generador</button>
        <button onClick={() => setTab('famosas')} className={`flex-1 rounded-full py-2 text-xs font-bold ${tab === 'famosas' ? 'bg-primary text-primary-foreground' : ''}`}>🎶 Famosas</button>
        <button onClick={() => setTab('paso')} className={`flex-1 rounded-full py-2 text-xs font-bold ${tab === 'paso' ? 'bg-primary text-primary-foreground' : ''}`}>🌉 De Paso</button>
      </div>

      {/* TARJETA PRINCIPAL */}
      <div className="rounded-3xl border-2 border-foreground bg-card p-5">
        <p className="text-xs font-bold uppercase text-muted-foreground">Tu progresión</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {progresion.map((ac, i) => (
            <span key={i} className="rounded-2xl bg-primary px-4 py-3 text-lg font-black">{ac}</span>
          ))}
        </div>
      </div>

      {/* 1. GENERADOR */}
      {tab === 'generar' && (
        <button onClick={generar} className="w-full rounded-full bg-yellow-400 py-3 font-black text-black">Generar otra ✨</button>
      )}

      {/* 2. FAMOSAS */}
      {tab === 'famosas' && (
        <div className="flex flex-col gap-3">
          {FAMOSAS.map((f) => (
            <button key={f.nombre} onClick={() => setProgresion(f.acordes)} className="rounded-3xl border-2 border-foreground bg-card p-4 text-left">
              <p className="font-black">{f.nombre}</p>
              <p className="mt-1 text-sm font-bold">{f.acordes.join(' - ')}</p>
              <p className="mt-1 text-xs font-bold text-primary">Tocar para usar 👆</p>
            </button>
          ))}
        </div>
      )}

      {/* 3. DE PASO */}
      {tab === 'paso' && (
        <div className="rounded-3xl border-2 border-foreground bg-card p-4 flex flex-col gap-3">
          <p className="font-black">¿De dónde a dónde vas? 🌉</p>
          <div className="flex gap-2">
            <select value={de} onChange={e => setDe(e.target.value)} className="flex-1 rounded-full border p-2 font-bold">
              {ACORDES.map(c => <option key={c}>{c}</option>)}
            </select>
            <span className="self-center font-black">→</span>
            <select value={a} onChange={e => setA(e.target.value)} className="flex-1 rounded-full border p-2 font-bold">
              {ACORDES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <p className="rounded-2xl bg-yellow-100 p-3 text-center font-black text-black">{puente}</p>
          <p className="text-xs text-muted-foreground text-center">Prueba tocar: {de} - {de}7 - {a} suena bonito para unirlos.</p>
          <button onClick={() => setProgresion([de, `${de}7`, a])} className="rounded-full bg-primary py-2 font-bold text-primary-foreground">Usar este puente 👆</button>
        </div>
      )}
    </div>
  )
  }
export default ModosScreen
