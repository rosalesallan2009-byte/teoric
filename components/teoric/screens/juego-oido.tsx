'use client'
import { useState, useMemo } from 'react'
import { href } from '@/lib/router'

type Modo = 'acordes' | 'notas'
type Nivel = 'facil' | 'medio' | 'dificil'

const FREQ: any = { 'Do':261.6,'Do#':277.2,'Re':293.7,'Re#':311.1,'Mi':329.6,'Fa':349.2,'Fa#':370,'Sol':392,'Sol#':415.3,'La':440,'Sib':466.2,'Si':493.9 }

const NOTAS_7 = ['Do','Re','Mi','Fa','Sol','La','Si']
const NOTAS_TODAS = ['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si']

const ACORDES_POR_NIVEL: any = {
  facil: {
    'Do': ['Do','Mi','Sol'],
    'Re': ['Re','Fa#','La'],
    'Mi': ['Mi','Sol#','Si'],
    'Fa': ['Fa','La','Do'],
    'Sol': ['Sol','Si','Re'],
    'La': ['La','Do#','Mi'],
    'Si': ['Si','Re#','Fa#'],
    'Dom': ['Do','Re#','Sol'],
    'Rem': ['Re','Fa','La'],
    'Mim': ['Mi','Sol','Si'],
    'Lam': ['La','Do','Mi'],
  },
  medio: {
    'Do7': ['Do','Mi','Sol','Sib'],
    'Sol7': ['Sol','Si','Re','Fa'],
    'La7': ['La','Do#','Mi','Sol'],
    'Domaj7': ['Do','Mi','Sol','Si'],
    'Solmaj7': ['Sol','Si','Re','Fa#'],
    'Lam7': ['La','Do','Mi','Sol'],
    'Dosus2': ['Do','Re','Sol'],
    'Dosus4': ['Do','Fa','Sol'],
  },
  dificil: {
    'Doaug': ['Do','Mi','Sol#'],
    'Dodim': ['Do','Re#','Fa#'],
    'Dodim7': ['Do','Re#','Fa#','La'],
    'Doaug7': ['Do','Mi','Sol#','Sib'],
    'Domaj7#5': ['Do','Mi','Sol#','Si'],
    'Do7b5': ['Do','Mi','Fa#','Sib'],
    'Do9': ['Do','Mi','Sol','Sib','Re'],
    'Dom7b5': ['Do','Re#','Fa#','Sib'],
  }
}

function sonar(notas: string[]) {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
  notas.forEach((n) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.frequency.value = FREQ[n] || 440
    o.type = 'triangle'
    g.gain.value = 0.18
    o.connect(g); g.connect(ctx.destination)
    o.start(); o.stop(ctx.currentTime + 1.4)
  })
}

export function JuegoOidoScreen() {
  const [modo, setModo] = useState<Modo>('acordes')
  const [nivel, setNivel] = useState<Nivel>('facil')
  const [ronda, setRonda] = useState(0)
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mostrar, setMostrar] = useState(false)
  const [mensaje, setMensaje] = useState('')

  const lista = modo === 'notas' ? (nivel === 'facil' ? NOTAS_7 : NOTAS_TODAS) : Object.keys(ACORDES_POR_NIVEL[nivel])
  const actual = lista[ronda % lista.length]

  const opciones = useMemo(() => {
    let otro = lista[Math.floor(Math.random()*lista.length)]
    while (otro === actual) otro = lista[Math.floor(Math.random()*lista.length)]
    return Math.random() > 0.5 ? [actual, otro] : [otro, actual]
    // eslint-disable-next-line
  }, [ronda, modo, nivel])

  const sonarActual = () => {
    if (modo === 'notas') sonar([actual])
    else sonar(ACORDES_POR_NIVEL[nivel][actual])
  }

  const elegir = (op: string) => {
    if (mostrar) return
    if (op === actual) { setPuntos(puntos+10); setRacha(racha+1); setMensaje('✅ ¡Correcto!') }
    else { setRacha(0); setMensaje(`❌ Era ${actual}`) }
    setMostrar(true)
  }

  return (
    <div className="flex flex-col gap-4">
      <a href={href('aprender')} className="text-sm font-bold">← Volver a Aprender</a>
      <h1 className="text-2xl font-extrabold">👂 Adivina por Oído</h1>
      <p className="text-sm text-muted-foreground">Escucha y adivina. 2 opciones, 50/50.</p>
      <div className="flex gap-2">
        <button onClick={() => { setModo('acordes'); setRonda(0); setMostrar(false) }} className={`flex-1 rounded-xl border-2 border-foreground px-3 py-3 font-extrabold ${modo==='acordes' ? 'bg-primary' : 'bg-card'}`}>🎹 Acordes</button>
        <button onClick={() => { setModo('notas'); setRonda(0); setMostrar(false) }} className={`flex-1 rounded-xl border-2 border-foreground px-3 py-3 font-extrabold ${modo==='notas' ? 'bg-primary' : 'bg-card'}`}>🎵 Notas - Las 7</button>
      </div>
      <div className="flex gap-2">
        {(['facil','medio','dificil'] as Nivel[]).map(n => (
          <button key={n} onClick={() => { setNivel(n); setRonda(0); setMostrar(false) }} className={`flex-1 rounded-xl border-2 border-foreground px-2 py-2 text-sm font-extrabold ${nivel===n ? 'bg-primary' : 'bg-card'}`}>
            {n==='facil'?'🟢 Fácil':n==='medio'?'🟡 Medio':'🔴 Difícil'}
          </button>
        ))}
      </div>
      <div className="flex justify-between rounded-xl border-2 border-foreground bg-card px-4 py-3 font-bold">
        <span>🔥 Racha: {racha}</span><span>⭐ Puntos: {puntos}</span>
      </div>
      <button onClick={sonarActual} className="rounded-xl border-2 border-foreground bg-primary px-4 py-6 text-xl font-extrabold">🔊 Escuchar {modo==='acordes'?'acorde':'nota'}</button>
      <button onClick={sonarActual} className="rounded-xl border-2 border-foreground bg-card px-4 py-3 font-bold">🔁 Repetir de nuevo</button>
      <p className="text-center font-bold">¿Qué {modo==='acordes'?'acorde':'nota'} sonó?</p>
      {opciones.map((op) => (
        <button key={op} onClick={() => elegir(op)} className="rounded-xl border-2 border-foreground bg-card px-4 py-4 text-lg font-extrabold">{op}</button>
      ))}
      {mostrar && (
        <div className="rounded-xl border-2 border-foreground bg-card p-4">
          <p className="font-extrabold text-lg">{mensaje}</p>
          {modo==='acordes' ? <p className="mt-1 text-sm">Notas de {actual}: <b>{ACORDES_POR_NIVEL[nivel][actual].join(' - ')}</b></p> : <p className="mt-1 text-sm">La nota era: <b>{actual}</b></p>}
          <button onClick={() => { setRonda(ronda+1); setMostrar(false); setMensaje('') }} className="mt-3 w-full rounded-xl bg-primary px-4 py-3 font-extrabold">Siguiente →</button>
        </div>
      )}
    </div>
  )
}
