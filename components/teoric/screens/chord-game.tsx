'use client'

import { useEffect, useMemo, useState } from 'react'
import { Check, Eye, Flame, Lightbulb, RotateCcw, X } from 'lucide-react'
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

const MAPA_PC: Record<string, number> = {
  'do': 0, 'c': 0,
  're': 2, 'd': 2,
  'mi': 4, 'e': 4,
  'fa': 5, 'f': 5,
  'sol': 7, 'g': 7,
  'la': 9, 'a': 9,
  'si': 11, 'b': 11,
  'do#': 1, 're#': 3, 'fa#': 6, 'sol#': 8, 'la#': 10,
  'c#': 1, 'd#': 3, 'f#': 6, 'g#': 8, 'a#': 10,
  'reb': 1, 'mib': 3, 'solb': 6, 'lab': 8, 'sib': 10,
  'dob': 11, 'fab': 4,
  'db': 1, 'eb': 3, 'gb': 6, 'ab': 8, 'bb': 10,
  'cb': 11, 'fb': 4,
  'mi#': 5, 'si#': 0, 'e#': 5, 'b#': 0,
}

const LATINAS = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si']

function parseNotas(texto: string): number[] | null {
  let t = texto.toLowerCase().trim()
  if (!t) return null
  t = t.replace(/♯/g, '#').replace(/♭/g, 'b')
  t = t.replace(/sostenido/g, '#').replace(/sharp/g, '#')
  t = t.replace(/bemol/g, 'b').replace(/flat/g, 'b')
  t = t.replace(/([a-z]+)\s+([#b])(?![a-z])/g, '$1$2')
  const tokens = t.split(/[\s,\-+;:.]+/).filter(Boolean)
  if (tokens.length === 0) return null
  const pcs: number[] = []
  let tieneLatino = false
  let tieneAmericano = false
  for (const tok of tokens) {
    const pc = MAPA_PC[tok]
    if (pc === undefined) return null
    pcs.push(pc)
    const esLatino = LATINAS.some((n) => tok.startsWith(n))
    if (esLatino) tieneLatino = true
    else tieneAmericano = true
  }
  if (tieneLatino && tieneAmericano) return null
  return pcs.sort((a, b) => a - b)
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
    return { id: ch.symbol, symbol: ch.symbol, title: ch.symbol, question: `¿Cómo se conforma ${ch.symbol}?`, options, answer: options.indexOf(correct), explain, type: 'notas', level: lvl, notes: correct }
  }
  const makeMayorMenor = (pc: number, t: 'mayor' | 'menor'): GameQ => {
    const ch = buildChord(pc, t)
    const correct = t === 'mayor' ? 'Mayor - suena alegre' : 'Menor - suena triste'
    const wrong = t === 'mayor' ? 'Menor - suena triste' : 'Mayor - suena alegre'
    const options = shuffle([correct, wrong, 'Aumentado', 'Disminuido'])
    return { id: `${ch.symbol}-mm`, symbol: ch.symbol, title: ch.symbol, question: `¿Cómo se conforma ${ch.symbol}?`, options, answer: options.indexOf(correct), explain: `${ch.symbol} es ${t} porque sus notas son ${notesEs(ch.notes)}. ${t === 'mayor' ? 'Suena alegre.' : 'Suena triste.'}`, type: 'mayor-menor', level: 'facil', notes: notesEs(ch.notes) }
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
      list.push({ id: s.symbol, symbol: s.symbol, title: s.symbol, question: `¿Cómo se conforma ${s.symbol}?`, options, answer: options.indexOf(correct), explain: s.explain, type: 'bajo', level: 'dificil', notes: s.notes })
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
  const cant = q.notes.split(' - ').length
  if (q.type === 'bajo') return `💡 Pista: Tiene ${cant} notas y es un acorde con bajo. Piensa: ¿qué nota va abajo en la izquierda? No es la misma que la del acorde.`
  if (q.symbol.includes('m7b5')) return `💡 Pista: Tiene ${cant} notas. Es un acorde tenso y oscuro, suena como de película de misterio.`
  if (q.symbol.includes('dim')) return `💡 Pista: Tiene ${cant} notas. Todas están a la misma distancia, por eso suena tenso.`
  if (q.symbol.includes('aug')) return `💡 Pista: Tiene ${cant} notas. Suena raro y abierto, como que no termina.`
  if (q.symbol.includes('sus4')) return `💡 Pista: Tiene ${cant} notas. No tiene 3ra, suena como que quiere resolver a algo.`
  if (q.symbol.includes('sus2')) return `💡 Pista: Tiene ${cant} notas. No tiene 3ra, suena flotando.`
  if (q.symbol.includes('maj7')) return `💡 Pista: Tiene ${cant} notas. Suena suave, bonito, como de bossa nova.`
  if (q.symbol.includes('m7') || q.symbol.includes('7')) return `💡 Pista: Tiene ${cant} notas. Es un acorde de 4 notas, suena con más color que uno normal.`
  if (q.symbol.toLowerCase().includes('m') && !q.symbol.toLowerCase().includes('maj')) return `💡 Pista: Tiene ${cant} notas. Suena triste. Recuerda: la del medio baja medio tono.`
  return `💡 Pista: Tiene ${cant} notas. Suena alegre. Recuerda: la fórmula es 1ra - 3ra mayor - 5ta.`
}

export function ChordGameScreen() {
  const [level, setLevel] = useState<Level | null>(null)
  const [questions, setQuestions] = useState<GameQ[]>([])
  const [idx, setIdx] = useState(0)
  const [respuesta, setRespuesta] = useState('')
  const [answered, setAnswered] = useState(false)
  const [correct, setCorrect] = useState(false)
  const [mensajeError, setMensajeError] = useState('')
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

  // BOTÓN NATURAL DEL TELÉFONO = MISMO QUE LA FLECHITA
  // Cuando entras al juego, guardamos un paso en el historial.
  // Si le das al botón de retroceder del teléfono, en vez de salirse a una página rota,
  // vuelve a elegir nivel, y si ya estás ahí, vuelve a Acordes.
  useEffect(() => {
    const onPop = () => {
      if (level) {
        setLevel(null)
        setFinished(false)
        setShowPiano(false)
        setShowHint(false)
        // Volvemos a guardar un paso para que el siguiente atrás también funcione
        try { window.history.pushState({ chordGame: true }, '') } catch {}
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [level])

  const start = (l: Level) => {
    setLevel(l)
    setQuestions(buildQuestions(l))
    setIdx(0); setRespuesta(''); setAnswered(false); setCorrect(false); setMensajeError(''); setScore(0); setStreak(0); setBestStreak(0); setFinished(false); setFailed([]); setShowPiano(false); setShowHint(false)
    // Guardamos un paso para que el botón natural del teléfono tenga a dónde volver
    try { window.history.pushState({ chordGame: true }, '') } catch {}
  }
  const restart = () => { if (level) start(level) }
  if (!level) {
    return (
      <>
        <PageHeader title="¿Cómo se conforma este acorde?" subtitle="Juego de acordes" back="acordes" />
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

  const verificar = () => {
    if (answered || !respuesta.trim()) return
    const miRespuesta = parseNotas(respuesta)
    const correcta = parseNotas(q.notes)
    let esCorrecto = false
    let error = ''
    if (miRespuesta === null) {
      error = 'Mezclaste cifrado o escribiste algo que no es nota. Usa TODO americano (A C# E) o TODO latino (La Do# Mi), no mezclado.'
    } else if (correcta !== null && miRespuesta.length === correcta.length && miRespuesta.join(',') === correcta.join(',')) {
      esCorrecto = true
    }
    setMensajeError(error)
    setCorrect(esCorrecto)
    setAnswered(true)
    if (esCorrecto) {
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
    if (idx + 1 < questions.length) { setIdx(idx + 1); setRespuesta(''); setAnswered(false); setCorrect(false); setMensajeError(''); setShowPiano(false); setShowHint(false); return }
    setFinished(true)
  }

  return (
    <>
      <PageHeader title={`¿Cómo se conforma ${q.symbol}?`} subtitle={`${LEVELS.find((l) => l.id === level)?.label}`} back="acordes" />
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
      <p className="text-center text-lg font-bold">¿Cómo se conforma {q.symbol}?</p>
      <div className="flex gap-2">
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
        </div>
      )}
      <p className="text-center font-bold">Escribe las notas:</p>
      <input
        value={respuesta}
        onChange={(e) => setRespuesta(e.target.value)}
        onKeyDown={(e) => { if (e.key === 'Enter') verificar() }}
        disabled={answered}
        placeholder="Ej: Do - Mi - Sol"
        className="w-full rounded-xl border-2 border-foreground bg-card px-4 py-4 text-center text-xl font-extrabold outline-none placeholder:text-muted-foreground"
      />
      <p className="text-center text-sm font-semibold">⚠️ De una sola forma: TODO latino (La Do# Mi) o TODO americano (A C# E). No mezclado.</p>
      {!answered && (
        <button type="button" onClick={verificar} className="w-full rounded-xl border-2 border-foreground bg-primary px-4 py-4 text-lg font-extrabold">✅ Verificar respuesta</button>
      )}
      {answered && (
        <div className={cn('flex flex-col gap-3 rounded-2xl border-2 border-foreground p-4', correct ? 'bg-primary' : 'bg-destructive text-white')}>
          <p className="text-lg font-extrabold">{correct ? '✅ ¡Bien! +10 puntos' : '❌ Mal. No era eso.'}</p>
          {mensajeError && <p className="font-semibold">{mensajeError}</p>}
          <p className="leading-relaxed">{correct ? q.explain : `Era ${q.notes}. ${q.explain}`}</p>
          <button type="button" onClick={next} className={btn('yellow', 'lg')}>{idx + 1 < questions.length ? 'Siguiente' : 'Ver mi resultado'}</button>
        </div>
      )}
      <p className="text-center text-sm font-semibold">Si aciertas 3 veces el mismo acorde, se marca como "Ya me lo sé" ✅</p>
    </>
  )
}
