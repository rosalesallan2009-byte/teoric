'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, Ear, Eye, Flame, Lightbulb, Play, RotateCcw, Volume2, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { buildChord, notesEs, type ChordTypeId } from '@/lib/music'
import { btn, PageHeader } from '../ui'

type Level = 'facil' | 'medio' | 'dificil' | 'mezcla'
type QType = 'notas' | 'mayor-menor' | 'sostenido' | 'aumentado' | 'bajo' | 'tension' | 'escucha'

type GameQ = {
  id: string
  symbol: string
  title: string
  question: string
  options: string[]
  answer: number
  explain: string
  type: QType
  level: Level
  notes: string
}

const CHORDS_FACIL: [number, ChordTypeId][] = [
  [0, 'mayor'], [0, 'menor'], [2, 'mayor'], [2, 'menor'], [4, 'mayor'], [4, 'menor'],
  [5, 'mayor'], [5, 'menor'], [7, 'mayor'], [7, 'menor'], [9, 'menor'], [9, 'mayor'], [11, 'mayor'], [11, 'menor'],
]
const CHORDS_MEDIO: [number, ChordTypeId][] = [
  [0, 'maj7'], [0, 'm7'], [0, '7'], [0, 'sus4'], [0, 'sus2'], [0, 'add9'],
  [7, 'maj7'], [7, 'm7'], [7, '7'], [5, 'maj7'], [5, 'm7'], [9, 'm7'], [2, 'm7'], [4, 'm7'],
]
const CHORDS_DIFICIL: [number, ChordTypeId][] = [
  [0, 'aug'], [0, 'dim'], [7, 'aug'], [7, 'dim'], [5, 'aug'], [2, 'dim'],
  [0, '9'], [7, '9'], [0, '6'], [7, '6'], [0, 'm7b5'], [7, 'm7b5'],
]

const SLASH = [
  { symbol: 'C/E', chord: 'C', bass: 'Mi', notes: 'Do - Mi - Sol', bassNote: 'Mi', explain: 'C/E es C con Mi en el bajo, la izquierda toca Mi.' },
  { symbol: 'C/G', chord: 'C', bass: 'Sol', notes: 'Do - Mi - Sol', bassNote: 'Sol', explain: 'C/G es C con Sol en el bajo, la izquierda toca Sol.' },
  { symbol: 'G/B', chord: 'G', bass: 'Si', notes: 'Sol - Si - Re', bassNote: 'Si', explain: 'G/B es G con Si en el bajo, la izquierda toca Si.' },
  { symbol: 'F/A', chord: 'F', bass: 'La', notes: 'Fa - La - Do', bassNote: 'La', explain: 'F/A es F con La en el bajo, suena más conectado.' },
  { symbol: 'Am/G', chord: 'Am', bass: 'Sol', notes: 'La - Do - Mi', bassNote: 'Sol', explain: 'Am/G es Am con Sol en el bajo.' },
]

function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

// PIANO MEJORADO - EL MISMO DEL JUEGO DE OÍDO
// CORREGIDO: primero carga TODAS las notas y luego las suena TODAS JUNTAS como acorde
const MAPA_NOTAS: Record<string, string> = {
  'Do': 'C4', 'Do#': 'Cs4', 'Reb': 'Cs4',
  'Re': 'D4', 'Re#': 'Ds4', 'Mib': 'Ds4',
  'Mi': 'E4', 'Fa': 'F4', 'Fa#': 'Fs4', 'Solb': 'Fs4',
  'Sol': 'G4', 'Sol#': 'Gs4', 'Lab': 'Gs4',
  'La': 'A4', 'La#': 'As4', 'Sib': 'As4',
  'Si': 'B4',
}
const cacheBuffers: any = {}
let audioCtx: AudioContext | null = null

async function sonar(notas: string[]) {
  if (!audioCtx) audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
  if (audioCtx.state === 'suspended') await audioCtx.resume()

  // 1. PRIMERO cargamos TODAS las notas, sin sonar nada todavía
  const buffers: any[] = []
  for (const n of notas) {
    const nombre = n.trim()
    const archivo = MAPA_NOTAS[nombre]
    if (!archivo) continue
    try {
      if (!cacheBuffers[archivo]) {
        const res = await fetch(`https://tonejs.github.io/audio/salamander/${archivo}.mp3`)
        const buf = await res.arrayBuffer()
        cacheBuffers[archivo] = await audioCtx.decodeAudioData(buf)
      }
      buffers.push(cacheBuffers[archivo])
    } catch {}
  }

  // 2. AHORA sí, todas juntas al mismo tiempo como acorde
  const master = audioCtx.createGain()
  master.gain.value = 0.9
  master.connect(audioCtx.destination)
  const t = audioCtx.currentTime + 0.05
  for (const buf of buffers) {
    const src = audioCtx.createBufferSource()
    src.buffer = buf
    const g = audioCtx.createGain()
    g.gain.setValueAtTime(1, t)
    g.gain.setValueAtTime(1, t + 1.0)
    g.gain.linearRampToValueAtTime(0.001, t + 1.4)
    src.connect(g); g.connect(master)
    src.start(t)
    src.stop(t + 1.45)
  }
}

function buildQuestions(level: Level): GameQ[] {
  const list: GameQ[] = []
  const makeNotas = (pc: number, t: ChordTypeId, lvl: Level): GameQ => {
    const ch = buildChord(pc, t)
    const correct = notesEs(ch.notes)
    const pool = [
      notesEs(buildChord(pc, t === 'mayor' ? 'menor' : 'mayor').notes),
      notesEs(buildChord((pc + 2) % 12, t).notes),
      notesEs(buildChord((pc + 5) % 12, t).notes),
      notesEs(buildChord(pc, t === 'sus4' ? 'sus2' : 'sus4').notes),
    ].filter((x) => x !== correct)
    const options = shuffle([correct, ...[...new Set(pool)].slice(0, 3)])
    let explain = `${ch.symbol} es ${correct}.`
    if (t === 'aug') explain = `${ch.symbol} es aumentado porque la 5ta sube medio tono: ${correct}.`
    if (t === 'dim') explain = `${ch.symbol} es disminuido porque son dos terceras menores: ${correct}.`
    if (t === 'maj7') explain = `Cmaj7 lleva 7ma mayor (Si natural), C7 lleva 7ma menor (Sib). ${ch.symbol} es ${correct}.`
    if (t === '7') explain = `${ch.symbol} es mayor con 7ma menor: ${correct}.`
    if (t === 'sus4') explain = `Sus4 cambia la 3ra por la 4ta: ${correct}.`
    if (t === 'add9') explain = `Add9 agrega la 9na sin la 7ma: ${correct}.`
    return { id: ch.symbol, symbol: ch.symbol, title: ch.symbol, question: `¿Cómo se forma ${ch.symbol}?`, options, answer: options.indexOf(correct), explain, type: 'notas', level: lvl, notes: correct }
  }
  const makeMayorMenor = (pc: number, t: 'mayor' | 'menor'): GameQ => {
    const ch = buildChord(pc, t)
    const correct = t === 'mayor' ? 'Mayor - suena alegre' : 'Menor - suena triste'
    const wrong = t === 'mayor' ? 'Menor - suena triste' : 'Mayor - suena alegre'
    const options = shuffle([correct, wrong, 'Aumentado', 'Disminuido'])
    return { id: `${ch.symbol}-mm`, symbol: ch.symbol, title: ch.symbol, question: `¿${ch.symbol} es Mayor o Menor?`, options, answer: options.indexOf(correct), explain: `${ch.symbol} es ${t} porque sus notas son ${notesEs(ch.notes)}. ${t === 'mayor' ? 'Suena alegre.' : 'Suena triste.'}`, type: 'mayor-menor', level: 'facil', notes: notesEs(ch.notes) }
  }
  if (level === 'facil' || level === 'mezcla') {
    shuffle([...CHORDS_FACIL]).slice(0, 5).forEach(([pc, t]) => list.push(makeNotas(pc, t as ChordTypeId, 'facil')))
    shuffle([...CHORDS_FACIL]).slice(0, 2).forEach(([pc, t]) => list.push(makeMayorMenor(pc, t as 'mayor' | 'menor')))
  }
  if (level === 'medio' || level === 'mezcla') {
    shuffle([...CHORDS_MEDIO]).slice(0, 4).forEach(([pc, t]) => list.push(makeNotas(pc, t as ChordTypeId, 'medio')))
  }
  if (level === 'dificil' || level === 'mezcla') {
    shuffle([...CHORDS_DIFICIL]).slice(0, 3).forEach(([pc, t]) => list.push(makeNotas(pc, t as ChordTypeId, 'dificil')))
    shuffle([...SLASH]).slice(0, 2).forEach((s) => {
      const wrong = shuffle([...SLASH].filter((x) => x.symbol !== s.symbol).map((x) => `Acorde ${x.chord} con ${x.bass} en el bajo`)).slice(0, 3)
      const correct = `Acorde ${s.chord} con ${s.bass} en el bajo`
      const options = shuffle([correct, ...wrong])
      list.push({ id: s.symbol, symbol: s.symbol, title: s.symbol, question: `¿Cómo se forma ${s.symbol}?`, options, answer: options.indexOf(correct), explain: s.explain, type: 'bajo', level: 'dificil', notes: s.notes })
    })
  }
  return shuffle(list).slice(0, 10)
}

const LEVELS: { id: Level; label: string; desc: string; color: string }[] = [
  { id: 'facil', label: '🟢 Fácil', desc: 'Mayor / Menor', color: 'bg-primary' },
  { id: 'medio', label: '🟡 Medio', desc: '7ma / Sus / Maj7', color: 'bg-yellow-300' },
  { id: 'dificil', label: '🔴 Difícil', desc: 'Aumentado / Bajo / Add9', color: 'bg-destructive text-white' },
  { id: 'mezcla', label: '🎲 Mezclar todo', desc: 'De todo un poco', color: 'bg-card' },
]

function getPista(q: GameQ) {
  const notas = q.notes.split(' - ')
  const primera = notas[0]
  const ultima = notas[notas.length - 1]
  if (q.type === 'bajo') return `💡 Pista: Fíjate en el bajo. El acorde es ${q.symbol}, pero la izquierda NO toca ${primera}. ¿Qué nota va abajo?`
  if (q.symbol.includes('m7b5')) return `💡 Pista: Empieza en ${primera} y termina en ${ultima}. Es menor con 5ta bajada, suena tenso y oscuro.`
  if (q.symbol.includes('dim')) return `💡 Pista: Empieza en ${primera}. Son puras terceras menores, todo bajito, suena tenso.`
  if (q.symbol.includes('aug')) return `💡 Pista: Empieza en ${primera}. La 5ta sube medio tono, por eso suena raro y abierto.`
  if (q.symbol.includes('sus4')) return `💡 Pista: Empieza en ${primera}. No tiene 3ra, en su lugar va la 4ta. Suena como que quiere resolver.`
  if (q.symbol.includes('sus2')) return `💡 Pista: Empieza en ${primera}. No tiene 3ra, en su lugar va la 2da. Suena flotando.`
  if (q.symbol.includes('maj7')) return `💡 Pista: Empieza en ${primera} y termina en ${ultima}. Lleva la 7ma mayor, suena suave y bonito.`
  if (q.symbol.includes('m7') || q.symbol.includes('7')) return `💡 Pista: Empieza en ${primera} y termina en ${ultima}. Lleva 4 notas, la última es la 7ma.`
  if (q.symbol.toLowerCase().includes('m') && !q.symbol.toLowerCase().includes('maj')) return `💡 Pista: Empieza en ${primera}. Es menor, la nota del medio bajó medio tono, por eso suena triste.`
  return `💡 Pista: Empieza en ${primera} y termina en ${ultima}. Es mayor, la nota del medio está alta, por eso suena alegre.`
}

export function ChordGameScreen() {
  const [level, setLevel] = useState<Level | null>(null)
  const [questions, setQuestions] = useState<GameQ[]>([])
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [showPiano, setShowPiano] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [finished, setFinished] = useState(false)
  const [known, setKnown] = useState<Record<string, number>>(() => {
    try { return JSON.parse(localStorage.getItem('piano-known-chords') || '{}') } catch { return {} }
  })
  const [failed, setFailed] = useState<GameQ[]>([])

  useEffect(() => { localStorage.setItem('piano-known-chords', JSON.stringify(known)) }, [known])
  const totalKnown = useMemo(() => Object.values(known).filter((v) => v >= 3).length, [known])
  const start = (l: Level) => {
    setLevel(l)
    setQuestions(buildQuestions(l))
    setIdx(0); setPicked(null); setScore(0); setStreak(0); setBestStreak(0); setFinished(false); setFailed([]); setShowPiano(false); setShowHint(false)
  }
  const restart = () => { if (level) start(level) }
  if (!level) {
    return (
      <>
        <PageHeader title="¿Cómo se forma este acorde?" subtitle="Juego de acordes" back="acordes" />
        <div className="rounded-2xl border-2 border-foreground bg-card p-4">
          <p className="text-lg font-bold">Te sabes {totalKnown} de 156</p>
          <div className="mt-2 h-3 overflow-hidden rounded-full border-2 border-foreground bg-white">
            <div className="h-full bg-primary transition-all" style={{ width: `${Math.min(100, (totalKnown / 156) * 100)}%` }} />
          </div>
          <p className="mt-2 text-sm">Si aciertas 3 veces el mismo acorde, se marca solo como
