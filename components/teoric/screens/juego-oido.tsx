'use client'
import { useState, useMemo } from 'react'
import { href } from '@/lib/router'

type Modo = 'acordes' | 'notas'
type Nivel = 'facil' | 'medio' | 'dificil'

const NOTAS_TODAS = ['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si']
const FREQ: any = { 'Do':261.6,'Do#':277.2,'Re':293.7,'Re#':311.1,'Mi':329.6,'Fa':349.2,'Fa#':370,'Sol':392,'Sol#':415.3,'La':440,'Sib':466.2,'Si':493.9 }

function buildAcordes() {
  const raices = NOTAS_TODAS
  const facil: any = {}
  const medio: any = {}
  const dificil: any = {}
  raices.forEach((r, i) => {
    const n = (x:number) => NOTAS_TODAS[(i+x)%12]
    const mayor = [r, n(4), n(7)]
    const menor = [r, n(3), n(7)]
    // FÁCIL - BASTANTES: 72 acordes (12 raíces x 6 tipos)
    facil[r] = mayor
    facil[r+'m'] = menor
    facil[r+'7'] = [...mayor, n(10)]
    facil[r+'m7'] = [...menor, n(10)]
    facil[r+'sus2'] = [r, n(2), n(7)]
    facil[r+'sus4'] = [r, n(5), n(7)]

    // MEDIO - BASTANTES: 96 acordes (12 x 8 tipos)
    medio[r] = mayor
    medio[r+'m'] = menor
    medio[r+'7'] = [...mayor, n(10)]
    medio[r+'maj7'] = [...mayor, n(11)]
    medio[r+'m7'] = [...menor, n(10)]
    medio[r+'mMaj7'] = [...menor, n(11)]
    medio[r+'sus2'] = [r, n(2), n(7)]
    medio[r+'sus4'] = [r, n(5), n(7)]
    medio[r+'6'] = [...mayor, n(9)]
    medio[r+'m6'] = [...menor, n(9)]
    medio[r+'9'] = [...mayor, n(10), n(2)]
    medio[r+'dim'] = [r, n(3), n(6)]

    // DIFÍCIL - BASTANTES: 120 acordes (12 x 10 tipos)
    dificil[r] = mayor
    dificil[r+'m'] = menor
    dificil[r+'7'] = [...mayor, n(10)]
    dificil[r+'maj7'] = [...mayor, n(11)]
    dificil[r+'m7'] = [...menor, n(10)]
    dificil[r+'dim'] = [r, n(3), n(6)]
    dificil[r+'aug'] = [r, n(4), n(8)]
    dificil[r+'dim7'] = [r, n(3), n(6), n(9)]
    dificil[r+'m7b5'] = [r, n(3), n(6), n(10)]
    dificil[r+'7b5'] = [r, n(4), n(6), n(10)]
    dificil[r+'7#5'] = [r, n(4), n(8), n(10)]
    dificil[r+'9'] = [...mayor, n(10), n(2)]
    dificil[r+'maj9'] = [...mayor, n(11), n(2)]
    dificil[r+'m9'] = [...menor, n(10), n(2)]
    dificil[r+'11'] = [...mayor, n(10), n(2), n(5)]
    dificil[r+'13'] = [...mayor, n(10), n(2), n(5), n(9)]
  })
  return { facil, medio, dificil }
}
const ACORDES_POR_NIVEL = buildAcordes()
function sonar(notas: string[]) {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
  const master = ctx.createGain()
  master.gain.value = 0.6
  master.connect(ctx.destination)

  notas.forEach((n, i) => {
    const freq = FREQ[n] || 440
    const t = ctx.currentTime + i * 0.005 // que suenen juntas, no una por una

    // Piano nítido = 3 capas: golpe + cuerpo + brillo
    const capas = [
      { mult: 1, vol: 0.35, tipo: 'triangle' as OscillatorType, dur: 0.9 },
      { mult: 2, vol: 0.12, tipo: 'sine' as OscillatorType, dur: 0.5 },
      { mult: 3, vol: 0.05, tipo: 'sine' as OscillatorType, dur: 0.3 },
    ]

    capas.forEach((c) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      const filtro = ctx.createBiquadFilter()
      filtro.type = 'lowpass'
      filtro.frequency.value = 3500

      o.frequency.value = freq * c.mult
      o.type = c.tipo

      // Ataque fuerte y caída rápida = piano, no flauta
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(c.vol, t + 0.008)
      g.gain.exponentialRampToValueAtTime(0.0001, t + c.dur)

      o.connect(filtro); filtro.connect(g); g.connect(master)
      o.start(t); o.stop(t + c.dur + 0.05)
    })
  })
}


export function JuegoOidoScreen() {
  const [modo, setModo] = useState<Modo>('acordes')
  const [nivel, setNivel] = useState<Nivel>('facil')
  const [indice, setIndice] = useState(() => Math.floor(Math.random() * 1000))
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mostrar, setMostrar] = useState(false)
  const [mensaje, setMensaje] = useState('')

  // NOTAS: siempre las 12 en todos los niveles
  const lista = modo === 'notas' ? NOTAS_TODAS : Object.keys(ACORDES_POR_NIVEL[nivel])
  const actual = lista[indice % lista.length]

  const opciones = useMemo(() => {
    let otro = lista[Math.floor(Math.random()*lista.length)]
    while (otro === actual) otro = lista[Math.floor(Math.random()*lista.length)]
    return Math.random() > 0.5 ? [actual, otro] : [otro, actual]
    // eslint-disable-next-line
  }, [indice, modo, nivel])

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

  const siguiente = () => {
    let nuevo = Math.floor(Math.random()*lista.length)
    while (lista[nuevo] === actual) nuevo = Math.floor(Math.random()*lista.length)
    setIndice(nuevo + Math.floor(Math.random()*1000))
    setMostrar(false); setMensaje('')
  }

  const cambiar = (m: Modo, n: Nivel) => {
    setModo(m); setNivel(n)
    setIndice(Math.floor(Math.random()*1000))
    setMostrar(false); setMensaje('')
  }

  return (
    <div className="flex flex-col gap-4">
      <a href={href('aprender')} className="text-sm font-bold">← Volver a Aprender</a>
      <h1 className="text-2xl font-extrabold">👂 Adivina por Oído</h1>
      <p className="text-sm text-muted-foreground">Fácil: 72 acordes • Medio: 96 acordes • Difícil: 120 acordes • Notas: 12 siempre</p>
      <div className="flex gap-2">
        <button onClick={() => cambiar('acordes', nivel)} className={`flex-1 rounded-xl border-2 border-foreground px-3 py-3 font-extrabold ${modo==='acordes' ? 'bg-primary' : 'bg-card'}`}>🎹 Acordes</button>
        <button onClick={() => cambiar('notas', nivel)} className={`flex-1 rounded-xl border-2 border-foreground px-3 py-3 font-extrabold ${modo==='notas' ? 'bg-primary' : 'bg-card'}`}>🎵 Notas</button>
      </div>
      <div className="flex gap-2">
        {(['facil','medio','dificil'] as Nivel[]).map(n => (
          <button key={n} onClick={() => cambiar(modo, n)} className={`flex-1 rounded-xl border-2 border-foreground px-2 py-2 text-sm font-extrabold ${nivel===n ? 'bg-primary' : 'bg-card'}`}>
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
          <button onClick={siguiente} className="mt-3 w-full rounded-xl bg-primary px-4 py-3 font-extrabold">Siguiente →</button>
        </div>
      )}
    </div>
  )
}
