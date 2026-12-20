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

// PIANO MEJORADO - CORREGIDO: suena el ACORDE COMPLETO, no 1 nota
// Las notas suenan pegaditas (60ms entre cada una) para que el oído sí escuche que son 3, 4 o 6 notas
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

  // 1. Cargamos TODAS las notas primero
  const buffers: any[] = []
  for (const n of notas) {
    const archivo = MAPA_NOTAS[n.trim()]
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
  if (buffers.length === 0) return

  // 2. Las sonamos como acorde: pegaditas, 60ms entre cada una, y todas quedan sonando juntas
  const master = audioCtx.createGain()
  master.gain.value = 0.9
  master.connect(audioCtx.destination)
  const t0 = audioCtx.currentTime + 0.05
  buffers.forEach((buf, i) => {
    const t = t0 + i * 0.06
    const src = audioCtx.createBufferSource()
    src.buffer = buf
    const g = audioCtx.createGain()
    g.gain.setValueAtTime(1, t)
    g.gain.setValueAtTime(1, t + 1.2)
    g.gain.linearRampToValueAtTime(0.001, t + 1.6)
    src.connect(g); g.connect(master)
    src.start(t)
    src.stop(t + 1.65)
  })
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
          <p className="mt-2 text-sm">Si aciertas 3 veces el mismo acorde, se marca solo como "Ya me lo sé".</p>
        </div>
        <p className="font-bold">Elige tu nivel:</p>
        <div className="flex flex-col gap-2">
          {LEVELS.map((l) => (
            <button key={l.id} type="button" onClick={() => start(l.id)} className={cn('rounded-xl border-2 border-foreground p-4 text-left font-bold shadow-block', l.color)}>
              <span className="block text-lg">{l.label}</span>
              <span className="text-sm font-semibold opacity-80">{l.desc}</span>
            </button>
          ))}
        </div>
      </>
    )
  }
  if (finished) {
    const grade = Math.round((score / questions.length) * 10)
    return (
      <>
        <PageHeader title="Resultado" back="acordes" />
        <section className="flex flex-col items-center gap-2 rounded-2xl border-2 border-foreground bg-primary p-6 text-center shadow-block">
          <span className="text-sm font-bold uppercase">Tu nota</span>
          <span className="font-heading text-7xl font-extrabold">{grade}<span className="text-3xl">/10</span></span>
          <p className="text-lg font-bold">Acertaste {score} de {questions.length} • Mejor racha: {bestStreak} 🔥</p>
          <p className="font-semibold">Ahora te sabes {totalKnown} de 156 acordes</p>
        </section>
        {failed.length > 0 && (
          <div className="rounded-2xl border-2 border-foreground bg-card p-4">
            <p className="font-extrabold">Estos todavía no te los sabes:</p>
            <ul className="mt-2 flex flex-col gap-1">
              {failed.map((f) => <li key={f.id} className="font-semibold">• {f.symbol} - {f.notes} <span className="text-sm font-normal">({f.explain})</span></li>)}
            </ul>
          </div>
        )}
        <div className="flex flex-col gap-2">
          <button type="button" onClick={restart} className={btn('black', 'lg')}><RotateCcw className="size-5" /> Jugar otra vez</button>
          <button type="button" onClick={() => setLevel(null)} className={btn('white', 'lg')}>Cambiar de nivel</button>
        </div>
      </>
    )
  }
  const q = questions[idx]
  const answered = picked !== null
  const correct = picked === q.answer
  const pick = (i: number) => {
    if (answered) return
    setPicked(i)
    if (i === q.answer) {
      setScore((s) => s + 1)
      const ns = streak + 1
      setStreak(ns); setBestStreak((b) => Math.max(b, ns))
      setKnown((prev) => ({ ...prev, [q.symbol]: (prev[q.symbol] ?? 0) + 1 }))
    } else {
      setStreak(0)
      setFailed((prev) => prev.some((x) => x.id === q.id) ? prev : [...prev, q])
    }
  }
  const next = () => {
    if (idx + 1 < questions.length) { setIdx(idx + 1); setPicked(null); setShowPiano(false); setShowHint(false); return }
    setFinished(true)
  }
  const play = () => {
    const notas = q.notes.split(' - ').map((n) => n.trim())
    sonar(notas)
  }
  return (
    <>
      <PageHeader title={`¿Cómo se forma ${q.symbol}?`} subtitle={`${LEVELS.find((l) => l.id === level)?.label}`} back="acordes" />
      <div className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-foreground bg-card">
          <div className="h-full bg-primary transition-all" style={{ width: `${((idx + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">{idx + 1}/{questions.length}</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 font-bold"><Flame className="size-5" /> Racha: {streak}</span>
        <span className="font-bold">Puntos: {score * 10}</span>
      </div>
      <h2 className="text-center font-heading text-6xl font-extrabold">{q.symbol}</h2>
      <p className="text-center text-lg font-bold">{q.question}</p>
      <div className="flex gap-2">
        <button type="button" onClick={play} className={btn('white', 'sm')}><Volume2 className="size-4" /> Escuchar</button>
        <button type="button" onClick={() => setShowHint(true)} className={btn('white', 'sm')}><Lightbulb className="size-4" /> Pista</button>
        {answered && (
          <button type="button" onClick={() => setShowPiano((v) => !v)} className={btn('white', 'sm')}><Eye className="size-4" /> Ver en piano</button>
        )}
      </div>
      {showHint && <p className="rounded-xl border-2 border-foreground bg-yellow-100 p-3 font-semibold">{getPista(q)}</p>}
      {answered && showPiano && (
        <div className="rounded-2xl border-2 border-foreground bg-card p-4 text-center">
          <p className="font-bold">Teclas de {q.symbol}:</p>
          <p className="mt-1 font-heading text-2xl font-extrabold">{q.notes}</p>
          <p className="mt-1 text-sm">Toca estas notas juntas. Izquierda = bajo, Derecha = acorde.</p>
          <button type="button" onClick={play} className={cn(btn('white', 'sm'), 'mx-auto mt-2')}><Volume2 className="size-4" /> Escuchar en piano</button>
        </div>
      )}
      <ul className="flex flex-col gap-2">
        {q.options.map((opt, i) => {
          const isRight = answered && i === q.answer
          const isWrong = answered && i === picked && !correct
          return (
            <li key={opt}>
              <button type="button" onClick={() => pick(i)} disabled={answered && !isRight && !isWrong} className={cn('flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border-2 border-foreground px-4 py-3 text-left font-semibold', isRight ? 'bg-primary' : isWrong ? 'bg-destructive text-white' : 'bg-card', answered && !isRight && !isWrong && 'opacity-60')}>
                <span>{opt}</span>
                {isRight && <Check className="size-5" />}
                {isWrong && <X className="size-5" />}
              </button>
            </li>
          )
        })}
      </ul>
      {answered && (
        <div className={cn('flex flex-col gap-3 rounded-2xl border-2 border-foreground p-4', correct ? 'bg-card' : 'bg-secondary')}>
          <p className="text-lg font-extrabold">{correct ? '¡Bien! +10 puntos' : 'Casi.'}</p>
          <p className="leading-relaxed">{q.explain}</p>
          <button type="button" onClick={next} className={btn('yellow', 'lg')}>{idx + 1 < questions.length ? 'Siguiente' : 'Ver mi resultado'}</button>
        </div>
      )}
      <p className="text-center text-sm font-semibold">Si aciertas 3 veces el mismo acorde, se marca como "Ya me lo sé" ✅</p>
    </>
  )
}
