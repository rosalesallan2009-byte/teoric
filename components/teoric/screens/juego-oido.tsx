'use client'
import { useState } from 'react'
import { href } from '@/lib/router'

type Modo = 'acordes' | 'notas'
type Nivel = 'facil' | 'medio' | 'dificil'
type Sistema = 'americano' | 'latino'

const NOTAS_TODAS = ['Do','Do#','Re','Re#','Mi','Fa','Fa#','Sol','Sol#','La','Sib','Si']

const A_AMERICANO: any = {
  'Do':'C', 'Do#':'C#', 'Re':'D', 'Re#':'D#', 'Mi':'E', 'Fa':'F',
  'Fa#':'F#', 'Sol':'G', 'Sol#':'G#', 'La':'A', 'Sib':'Bb', 'Si':'B'
}
const A_LATINO: any = {
  'C':'Do', 'C#':'Do#', 'D':'Re', 'D#':'Re#', 'E':'Mi', 'F':'Fa',
  'F#':'Fa#', 'G':'Sol', 'G#':'Sol#', 'A':'La', 'Bb':'Sib', 'B':'Si',
  'A#':'Sib', 'DB':'Re#', 'EB':'Re#', 'GB':'Sol#', 'AB':'Sib'
}

const MAPA_NOTAS: any = {
  'Do': 'C4', 'Do#': 'Cs4', 'Re': 'D4', 'Re#': 'Ds4',
  'Mi': 'E4', 'Fa': 'F4', 'Fa#': 'Fs4', 'Sol': 'G4',
  'Sol#': 'Gs4', 'La': 'A4', 'Sib': 'As4', 'Si': 'B4'
}
const cacheAudio: any = {}
let audioCtx: AudioContext | null = null

async function sonar(notas: string[]) {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
  if (audioCtx.state === 'suspended') await audioCtx.resume()
  const master = audioCtx.createGain()
  master.gain.value = 0.9
  const comp = audioCtx.createDynamicsCompressor()
  comp.threshold.value = -18
  comp.ratio.value = 6
  master.connect(comp); comp.connect(audioCtx.destination)
  for (const n of notas) {
    const archivo = MAPA_NOTAS[n]
    if (!archivo) continue
    if (!cacheAudio[archivo]) {
      const res = await fetch(`https://tonejs.github.io/audio/salamander/${archivo}.mp3`)
      const buf = await res.arrayBuffer()
      cacheAudio[archivo] = await audioCtx.decodeAudioData(buf)
    }
    const src = audioCtx.createBufferSource()
    src.buffer = cacheAudio[archivo]
    const g = audioCtx.createGain()
    g.gain.setValueAtTime(1, audioCtx.currentTime)
    g.gain.setValueAtTime(1, audioCtx.currentTime + 0.9)
    g.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 1.3)
    src.connect(g); g.connect(master)
    src.start()
    src.stop(audioCtx.currentTime + 1.35)
  }
}

function buildAcordes() {
  const raices = NOTAS_TODAS
  const facil: any = {}
  const medio: any = {}
  const dificil: any = {}
  raices.forEach((r, i) => {
    const n = (x:number) => NOTAS_TODAS[(i+x)%12]
    const mayor = [r, n(4), n(7)]
    const menor = [r, n(3), n(7)]
    facil[r] = mayor
    facil[r+'m'] = menor
    facil[r+'7'] = [...mayor, n(10)]
    facil[r+'m7'] = [...menor, n(10)]
    facil[r+'sus2'] = [r, n(2), n(7)]
    facil[r+'sus4'] = [r, n(5), n(7)]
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

function convertirAcorde(acorde: string, sistema: Sistema) {
  if (sistema === 'latino') return acorde
  let raiz = 'Do'
  if (acorde.startsWith('Do#')) raiz = 'Do#'
  else if (acorde.startsWith('Re#')) raiz = 'Re#'
  else if (acorde.startsWith('Fa#')) raiz = 'Fa#'
  else if (acorde.startsWith('Sol#')) raiz = 'Sol#'
  else if (acorde.startsWith('Sib')) raiz = 'Sib'
  else if (acorde.startsWith('Do')) raiz = 'Do'
  else if (acorde.startsWith('Re')) raiz = 'Re'
  else if (acorde.startsWith('Mi')) raiz = 'Mi'
  else if (acorde.startsWith('Fa')) raiz = 'Fa'
  else if (acorde.startsWith('Sol')) raiz = 'Sol'
  else if (acorde.startsWith('La')) raiz = 'La'
  else if (acorde.startsWith('Si')) raiz = 'Si'
  const resto = acorde.slice(raiz.length)
  return (A_AMERICANO[raiz] || raiz) + resto
}

export function JuegoOidoScreen() {
  const [modo, setModo] = useState<Modo>('acordes')
  const [nivel, setNivel] = useState<Nivel>('facil')
  const [sistema, setSistema] = useState<Sistema>('latino')
  const [indice, setIndice] = useState(() => Math.floor(Math.random() * 1000))
  const [puntos, setPuntos] = useState(0)
  const [racha, setRacha] = useState(0)
  const [mostrar, setMostrar] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [respuesta, setRespuesta] = useState('')

  const lista = modo === 'notas' ? NOTAS_TODAS : Object.keys(ACORDES_POR_NIVEL[nivel])
  const actual = lista[indice % lista.length]
  const actualMostrar = convertirAcorde(actual, sistema)

  const sonarActual = () => {
    if (modo === 'notas') sonar([actual])
    else sonar(ACORDES_POR_NIVEL[nivel][actual])
  }

  const normalizar = (s: string) => {
    let t = s.trim().toLowerCase().replace(/\s+/g, '').replace('sostenido','#').replace('♯','#').replace('♭','b')
    const raicesAm = ['c#','d#','f#','g#','a#','bb','c','d','e','f','g','a','b']
    for (const ra of raicesAm) {
      if (t.startsWith(ra)) {
        const resto = t.slice(ra.length)
        const lat = A_LATINO[ra.toUpperCase()] || ra
        return (lat + resto).toLowerCase()
      }
    }
    return t
  }

  const verificar = () => {
    if (mostrar || !respuesta.trim()) return
    if (normalizar(respuesta) === normalizar(actual)) {
      setPuntos(puntos+10); setRacha(racha+1); setMensaje('✅ ¡Correcto!')
    } else {
      setRacha(0); setMensaje(`❌ Era ${actualMostrar}`)
    }
    setMostrar(true)
  }

  const siguiente = () => {
    let nuevo = Math.floor(Math.random()*lista.length)
    while (lista[nuevo] === actual) nuevo = Math.floor(Math.random()*lista.length)
    setIndice(nuevo + Math.floor(Math.random()*1000))
    setMostrar(false); setMensaje(''); setRespuesta('')
  }

  const cambiar = (m: Modo, n: Nivel) => {
    setModo(m); setNivel(n)
    setIndice(Math.floor(Math.random()*1000))
    setMostrar(false); setMensaje(''); setRespuesta('')
  }

  return (
    <div className="flex flex-col gap-4">
      <a href={href('aprender')} className="text-sm font-bold">← Volver a Aprender</a>
      <h1 className="text-2xl font-extrabold">👂 Adivina por Oído</h1>
      <p className="text-sm text-muted-foreground">Sin opciones. Escucha y escribe. Fácil: 72 acordes • Medio: 96 • Difícil: 120 • Notas: 12 siempre</p>

      <div className="flex items-center justify-between rounded-xl border-2 border-foreground bg-card px-3 py-2">
        <span className="text-sm font-bold">{sistema === 'latino' ? '🎵 Normal: Do Re Mi' : '🇺🇸 Americano: C D E'}</span>
        <button
          onClick={() => setSistema(sistema === 'latino' ? 'americano' : 'latino')}
          className={`relative h-6 w-11 shrink-0 rounded-full border-2 border-foreground transition-colors ${sistema === 'americano' ? 'bg-primary' : 'bg-muted'}`}
          aria-label="Cambiar a cifrado americano"
        >
          <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-foreground transition-all ${sistema === 'americano' ? 'left-6' : 'left-0.5'}`} />
        </button>
      </div>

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
      <p className="text-center font-bold">¿Qué {modo==='acordes'?'acorde':'nota'} sonó? Escríbelo en {sistema==='americano'?'americano (C, D#, Am7)':'normal (Do, Re#, Lam7)'}:</p>
      <p className="text-center text-xs text-muted-foreground">{sistema==='americano' ? 'Ej: C, C#, Dm, F#m7, G#sus4, Bb' : 'Ej: Do, Do#, Rem, Fa#m7, Sol#sus4, Sib'}</p>
      <input
        value={respuesta}
        onChange={(e) => setRespuesta(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') verificar() }}
        disabled={mostrar}
        placeholder={sistema==='americano' ? (modo==='acordes' ? 'Escribe el acorde... Ej: Cmaj7' : 'Escribe la nota... Ej: F#') : (modo==='acordes' ? 'Escribe el acorde... Ej: Domaj7' : 'Escribe la nota... Ej: Fa#')}
        className="w-full rounded-xl border-2 border-foreground bg-card px-4 py-4 text-center text-xl font-extrabold outline-none placeholder:text-muted-foreground"
      />
      {!mostrar && (
        <button onClick={verificar} className="w-full rounded-xl border-2 border-foreground bg-primary px-4 py-4 text-lg font-extrabold">✅ Verificar respuesta</button>
      )}
      {mostrar && (
        <div className="rounded-xl border-2 border-foreground bg-card p-4">
          <p className="font-extrabold text-lg">{mensaje}</p>
          {modo==='acordes' ? <p className="mt-1 text-sm">Notas de {actualMostrar}: <b>{ACORDES_POR_NIVEL[nivel][actual].map((n:string)=> convertirAcorde(n, sistema)).join(' - ')}</b></p> : <p className="mt-1 text-sm">La nota era: <b>{actualMostrar}</b></p>}
          <button onClick={siguiente} className="mt-3 w-full rounded-xl bg-primary px-4 py-3 font-extrabold">Siguiente →</button>
        </div>
      )}
    </div>
  )
}
