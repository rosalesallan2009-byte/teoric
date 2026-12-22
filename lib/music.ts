export const LETTERS_ES = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'] as const
export const LETTERS_EN = ['C', 'D', 'E', 'F', 'G', 'A', 'B'] as const
const LETTER_PC = [0, 2, 4, 5, 7, 9, 11]

type RootSpelling = { letter: number; acc: number }

const ROOT_SPELLING: RootSpelling[] = [
  { letter: 0, acc: 0 },
  { letter: 0, acc: 1 },
  { letter: 1, acc: 0 },
  { letter: 2, acc: -1 },
  { letter: 2, acc: 0 },
  { letter: 3, acc: 0 },
  { letter: 3, acc: 1 },
  { letter: 4, acc: 0 },
  { letter: 5, acc: -1 },
  { letter: 5, acc: 0 },
  { letter: 6, acc: -1 },
  { letter: 6, acc: 0 },
]

export const SHARP_ES = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si']
export const FLAT_ES = ['Do', 'Reb', 'Re', 'Mib', 'Mi', 'Fa', 'Solb', 'Sol', 'Lab', 'La', 'Sib', 'Si']
export const SHARP_EN = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
export const FLAT_EN = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

export const TONES = SHARP_ES.map((es, pc) => ({
  pc,
  es,
  alt: FLAT_ES[pc] !== es ? FLAT_ES[pc] : null,
  symbol: rootSymbol(pc),
}))

function accStr(acc: number) {
  return acc > 0 ? '#'.repeat(acc) : 'b'.repeat(-acc)
}

export function rootSymbol(pc: number) {
  const r = ROOT_SPELLING[((pc % 12) + 12) % 12]
  return LETTERS_EN[r.letter] + accStr(r.acc)
}
export function rootEs(pc: number) {
  const r = ROOT_SPELLING[((pc % 12) + 12) % 12]
  return LETTERS_ES[r.letter] + accStr(r.acc)
}

export type Spelled = { es: string; en: string; pc: number }

const AWKWARD = new Set(['Cb', 'Fb', 'E#', 'B#'])

export function spell(rootPc: number, semis: number, steps: number, simple = false): Spelled {
  const root = ROOT_SPELLING[rootPc]
  const letter = (root.letter + steps) % 7
  const target = (rootPc + semis) % 12
  const acc = ((target - LETTER_PC[letter] + 18) % 12) - 6
  const awkward = simple && AWKWARD.has(LETTERS_EN[letter] + accStr(acc))
  if (Math.abs(acc) <= 1 && !awkward) {
    return { es: LETTERS_ES[letter] + accStr(acc), en: LETTERS_EN[letter] + accStr(acc), pc: target }
  }
  const useFlat = root.acc < 0
  return {
    es: (useFlat ? FLAT_ES : SHARP_ES)[target],
    en: (useFlat ? FLAT_EN : SHARP_EN)[target],
    pc: target,
  }
}

export type ChordTypeId =
  | 'mayor'
  | 'menor'
  | '7'
  | 'maj7'
  | 'm7'
  | 'sus2'
  | 'sus4'
  | 'dim'
  | 'aug'
  | 'add9'
  | '9'
  | '11'
  | '13'
  | '6'
  | 'm7b5'

export type ChordType = {
  id: ChordTypeId
  label: string
  suffix: string
  intervals: [number, number][]
  description: string
}

export const CHORD_TYPES: ChordType[] = [
  { id: 'mayor', label: 'Mayores', suffix: '', intervals: [[0, 0], [4, 2], [7, 4]], description: 'Alegre y brillante. Regla 4+3 semitonos.' },
  { id: 'menor', label: 'Menores', suffix: 'm', intervals: [[0, 0], [3, 2], [7, 4]], description: 'Triste o suave. Regla 3+4 semitonos.' },
  { id: '7', label: '7ma', suffix: '7', intervals: [[0, 0], [4, 2], [7, 4], [10, 6]], description: 'Mayor con 7ma menor. Tensión que quiere resolver.' },
  { id: 'maj7', label: 'Maj7', suffix: 'maj7', intervals: [[0, 0], [4, 2], [7, 4], [11, 6]], description: 'Mayor con 7ma mayor. Suena dulce y moderno.' },
  { id: 'm7', label: 'm7', suffix: 'm7', intervals: [[0, 0], [3, 2], [7, 4], [10, 6]], description: 'Menor con 7ma menor. Suave, ideal para pop y soul.' },
  { id: 'sus2', label: 'Sus2', suffix: 'sus2', intervals: [[0, 0], [2, 1], [7, 4]], description: 'Cambia la 3ra por la 2da. Abierto y sin definir.' },
  { id: 'sus4', label: 'Sus4', suffix: 'sus4', intervals: [[0, 0], [5, 3], [7, 4]], description: 'Cambia la 3ra por la 4ta. Pide volver al mayor.' },
  { id: 'dim', label: 'Dim', suffix: 'dim', intervals: [[0, 0], [3, 2], [6, 4]], description: 'Dos terceras menores. Tenso y misterioso.' },
  { id: 'aug', label: 'Aug', suffix: '+', intervals: [[0, 0], [4, 2], [8, 4]], description: 'Dos terceras mayores. Suena a suspenso.' },
  { id: 'add9', label: 'Add9', suffix: 'add9', intervals: [[0, 0], [4, 2], [7, 4], [14, 1]], description: 'Mayor más la 9na. Brillante, muy usado en worship.' },
  { id: '9', label: '9', suffix: '9', intervals: [[0, 0], [4, 2], [7, 4], [10, 6], [14, 1]], description: 'Séptima más la 9na. Color de funk y gospel.' },
  { id: '11', label: '11', suffix: '11', intervals: [[0, 0], [4, 2], [7, 4], [10, 6], [14, 1], [17, 3]], description: 'Novena más la 11na. En la práctica se quita la 3ra.' },
  { id: '13', label: '13', suffix: '13', intervals: [[0, 0], [4, 2], [7, 4], [10, 6], [14, 1], [21, 5]], description: 'Séptima, 9na y 13na. Sonido de jazz y gospel.' },
  { id: '6', label: '6', suffix: '6', intervals: [[0, 0], [4, 2], [7, 4], [9, 5]], description: 'Mayor con 6ta. Suena suave y bonito.' },
  { id: 'm7b5', label: 'm7b5', suffix: 'm7b5', intervals: [[0, 0], [3, 2], [6, 4], [10, 6]], description: 'Menor 7 con 5ta baja. Tenso y oscuro.' },
]

export const TYPE_BY_ID = Object.fromEntries(CHORD_TYPES.map((t) => [t.id, t])) as Record<ChordTypeId, ChordType>

export type Chord = {
  id: string
  rootPc: number
  type: ChordType
  symbol: string
  name: string
  notes: Spelled[]
  midis: number[]
  aliases: string[]
}

const SHORT_NAMES: Record<ChordTypeId, string> = {
  mayor: 'Mayor',
  menor: 'Menor',
  '7': 'Séptima',
  maj7: 'Mayor séptima',
  m7: 'Menor séptima',
  sus2: 'Suspendido 2',
  sus4: 'Suspendido 4',
  dim: 'Disminuido',
  aug: 'Aumentado',
  add9: 'Novena añadida',
  '9': 'Novena',
  '11': 'Oncena',
  '13': 'Trecena',
  '6': 'Sexta',
  m7b5: 'Menor 7 bemol 5',
}

export function typeName(id: ChordTypeId) {
  return SHORT_NAMES[id]
}

export function buildChord(rootPc: number, typeId: ChordTypeId): Chord {
  const type = TYPE_BY_ID[typeId]
  const symbol = rootSymbol(rootPc) + type.suffix
  const base = 48 + rootPc
  const notes = type.intervals.map(([s, d]) => spell(rootPc, s % 12, d, true))
  const midis = type.intervals.map(([s]) => base + s)
  const altRoots = [SHARP_EN[rootPc], FLAT_EN[rootPc]]
  const suffixAliases: Record<ChordTypeId, string[]> = {
    mayor: ['', 'maj'],
    menor: ['m', 'min', '-'],
    '7': ['7', 'dom7'],
    maj7: ['maj7', '7m'],
    m7: ['m7', 'min7', '-7'],
    sus2: ['sus2'],
    sus4: ['sus4', 'sus'],
    dim: ['dim', '°', 'o'],
    aug: ['+', 'aug'],
    add9: ['add9', 'add2'],
    '9': ['9'],
    '11': ['11'],
    '13': ['13'],
    '6': ['6'],
    m7b5: ['m7b5', 'ø'],
  }
  const aliases = new Set<string>()
  for (const r of altRoots) for (const s of suffixAliases[typeId]) aliases.add((r + s).toLowerCase())
  aliases.add((SHARP_ES[rootPc] + type.suffix).toLowerCase())
  aliases.add((FLAT_ES[rootPc] + type.suffix).toLowerCase())
  return {
    id: `${rootPc}-${typeId}`,
    rootPc,
    type,
    symbol,
    name: `${symbol} ${SHORT_NAMES[typeId]}`,
    notes,
    midis,
    aliases: [...aliases],
  }
}

export const ALL_CHORDS: Chord[] = CHORD_TYPES.flatMap((t) =>
  Array.from({ length: 12 }, (_, pc) => buildChord(pc, t.id)),
)

export function findChord(id: string) {
  const lower = id.toLowerCase()
  return ALL_CHORDS.find((c) => c.id === id) ?? ALL_CHORDS.find((c) => c.aliases.includes(lower))
}

export function searchChords(query: string) {
  const q = query.trim().toLowerCase().replace(/\s+/g, '')
  if (!q) return ALL_CHORDS
  const exact = ALL_CHORDS.filter((c) => c.aliases.includes(q))
  if (exact.length) return exact
  return ALL_CHORDS.filter(
    (c) => c.aliases.some((a) => a.startsWith(q)) || c.name.toLowerCase().includes(query.trim().toLowerCase()),
  )
}

export type Fingering = { left?: number[]; right: number[] }

export function fingering(count: number, inversion = 0): Fingering {
  if (count === 3) return { right: inversion === 1 ? [1, 2, 5] : [1, 3, 5] }
  if (count === 4) return { right: [1, 2, 3, 5] }
  if (count === 5) return { right: [1, 2, 3, 4, 5] }
  return { left: [5, 1], right: [1, 2, 3, 5].slice(0, count - 2) }
}

export function fingeringText(f: Fingering) {
  const r = `Mano derecha ${f.right.join('-')}`
  return f.left ? `Mano izquierda ${f.left.join('-')} · ${r}` : `Dedos ${f.right.join('-')}`
}

export type Voicing = { label: string; notes: Spelled[]; midis: number[]; fingers: Fingering }

export function inversions(chord: Chord): Voicing[] {
  const labels = ['Fundamental', '1ra', '2da']
  const pairs = chord.notes.map((n, i) => ({ n, m: chord.midis[i] }))
  return labels.map((label, k) => {
    const moved = pairs.map((p, i) => ({ n: p.n, m: i < k ? p.m + 12 : p.m }))
    const sorted = [...moved].sort((a, b) => a.m - b.m)
    return {
      label,
      notes: sorted.map((s) => s.n),
      midis: sorted.map((s) => s.m),
      fingers: fingering(sorted.length, k),
    }
  })
}

export const notesEs = (notes: Spelled[]) => notes.map((n) => n.es).join(' - ')
export const notesEn = (notes: Spelled[]) => notes.map((n) => n.en).join(' - ')

export type ScaleId = 'mayor' | 'menor' | 'pentatonica' | 'blues' | 'armonica' | 'melodica'

export const SCALES: { id: ScaleId; label: string; intervals: [number, number][] }[] = [
  { id: 'mayor', label: 'Mayor', intervals: [[0, 0], [2, 1], [4, 2], [5, 3], [7, 4], [9, 5], [11, 6]] },
  { id: 'menor', label: 'Menor natural', intervals: [[0, 0], [2, 1], [3, 2], [5, 3], [7, 4], [8, 5], [10, 6]] },
  { id: 'pentatonica', label: 'Pentatónica', intervals: [[0, 0], [2, 1], [4, 2], [7, 4], [9, 5]] },
  { id: 'blues', label: 'Blues', intervals: [[0, 0], [3, 2], [5, 3], [6, 3], [7, 4], [10, 6]] },
  { id: 'armonica', label: 'Menor armónica', intervals: [[0, 0], [2, 1], [3, 2], [5, 3], [7, 4], [8, 5], [11, 6]] },
  { id: 'melodica', label: 'Menor melódica', intervals: [[0, 0], [2, 1], [3, 2], [5, 3], [7, 4], [9, 5], [11, 6]] },
]

export function buildScale(rootPc: number, scaleId: ScaleId, baseMidi = 60) {
  const scale = SCALES.find((s) => s.id === scaleId)!
  const notes = scale.intervals.map(([s, d]) => spell(rootPc, s, d))
  const root = baseMidi + rootPc
  const midis = scale.intervals.map(([s]) => root + s)
  notes.push(notes[0])
  midis.push(root + 12)
  return { notes, midis }
}

const PRIORITY: ChordTypeId[] = ['mayor', 'menor', '7', 'maj7', 'm7', 'sus4', 'sus2', 'dim', 'aug', 'add9', '9', '13', '11']

export type Detection =
  | { kind: 'empty' }
  | { kind: 'chord'; chord: Chord; bassPc: number; inversionNote?: string }
  | { kind: 'incomplete'; message: string; suggestion?: { chord: Chord; missing: Spelled[] } }

export function detectChord(midis: number[]): Detection {
  if (midis.length === 0) return { kind: 'empty' }
  const sorted = [...midis].sort((a, b) => a - b)
  const bassPc = sorted[0] % 12
  const pcs = [...new Set(sorted.map((m) => m % 12))]
  const pcSet = new Set(pcs)

  const rank = (c: Chord) => (c.rootPc === bassPc ? 0 : 100) + PRIORITY.indexOf(c.type.id)

  const exact = ALL_CHORDS.filter((c) => {
    const cs = new Set(c.notes.map((n) => n.pc))
    return cs.size === pcSet.size && [...cs].every((p) => pcSet.has(p))
  }).sort((a, b) => rank(a) - rank(b))

  if (exact.length && pcs.length >= 3) {
    const chord = exact[0]
    let inversionNote: string | undefined
    if (chord.rootPc !== bassPc) {
      const bass = chord.notes.find((n) => n.pc === bassPc)!
      const idx = chord.notes.indexOf(bass)
      inversionNote = `${idx === 1 ? '1ra inversión' : idx === 2 ? '2da inversión' : 'Inversión'} · bajo en ${bass.es}`
    }
    return { kind: 'chord', chord, bassPc, inversionNote }
  }

  const containing = ALL_CHORDS.filter((c) => pcs.every((p) => c.notes.some((n) => n.pc === p)))
    .map((c) => ({ c, missing: c.notes.filter((n) => !pcSet.has(n.pc)) }))
    .sort((a, b) => a.missing.length - b.missing.length || rank(a.c) - rank(b.c))

  if (containing.length) {
    const best = containing[0]
    const message =
      best.missing.length === 1
        ? 'No es un acorde, te falta una nota'
        : pcs.length === 1
          ? 'Es una sola nota, un acorde necesita 3'
          : `No es un acorde, te faltan ${best.missing.length} notas`
    return {
      kind: 'incomplete',
      message,
      suggestion: { chord: best.c, missing: best.missing },
    }
  }

  for (const drop of pcs) {
    const rest = pcs.filter((p) => p !== drop)
    const match = ALL_CHORDS.find((c) => {
      const cs = new Set(c.notes.map((n) => n.pc))
      return cs.size === rest.length && rest.every((p) => cs.has(p))
    })
    if (match) {
      return {
        kind: 'incomplete',
        message: `No es un acorde. Quita ${SHARP_ES[drop]} y formas ${match.symbol}`,
      }
    }
  }
  return { kind: 'incomplete', message: 'No es un acorde conocido. Prueba con 3 notas saltando una tecla blanca.' }
}

export function chordDisplay(chord: Chord) {
  if (chord.type.id === 'mayor') return `${chord.symbol} Mayor`
  if (chord.type.id === 'menor') return `${chord.symbol} Menor`
  return chord.symbol
}

export const CIRCLE = [
  { pc: 0, label: 'Do', sig: 0, type: '#' },
  { pc: 7, label: 'Sol', sig: 1, type: '#' },
  { pc: 2, label: 'Re', sig: 2, type: '#' },
  { pc: 9, label: 'La', sig: 3, type: '#' },
  { pc: 4, label: 'Mi', sig: 4, type: '#' },
  { pc: 11, label: 'Si', sig: 5, type: '#' },
  { pc: 6, label: 'Fa#', sig: 6, type: '#' },
  { pc: 1, label: 'Do#', sig: 7, type: '#', note: 'También se escribe Reb con 5 bemoles' },
  { pc: 8, label: 'Sol#', sig: 4, type: 'b', note: 'Se escribe Lab con 4 bemoles' },
  { pc: 3, label: 'Re#', sig: 3, type: 'b', note: 'Se escribe Mib con 3 bemoles' },
  { pc: 10, label: 'La#', sig: 2, type: 'b', note: 'Se escribe Sib con 2 bemoles' },
  { pc: 5, label: 'Fa', sig: 1, type: 'b' },
] as const

export const SHARP_ORDER = ['Fa#', 'Do#', 'Sol#', 'Re#', 'La#', 'Mi#', 'Si#']
export const FLAT_ORDER = ['Sib', 'Mib', 'Lab', 'Reb', 'Solb', 'Dob', 'Fab']

export function keyChords(pc: number) {
  return [
    buildChord(pc, 'mayor'),
    buildChord((pc + 2) % 12, 'menor'),
    buildChord((pc + 4) % 12, 'menor'),
    buildChord((pc + 5) % 12, 'mayor'),
    buildChord((pc + 7) % 12, 'mayor'),
    buildChord((pc + 9) % 12, 'menor'),
  ]
}

export function isBlack(midi: number) {
  return [1, 3, 6, 8, 10].includes(((midi % 12) + 12) % 12)
}
// NUEVO - Para examen interactivo con piano
export type PlayTarget =
  | { kind: 'note'; pc: number }
  | { kind: 'chord'; rootPc: number; typeId: ChordTypeId }
  | { kind: 'scale'; rootPc: number; scaleId: ScaleId }
  | { kind: 'progression'; chords: { rootPc: number; typeId: ChordTypeId }[] }

export function parsePlayTarget(target: string): PlayTarget | null {
  const t = target.trim()
  if (!t) return null
  if (t.includes('-') && !t.startsWith('grupo') && !t.includes('octava') && !t.includes('arpegio')) {
    const parts = t.split('-').map((s) => s.trim()).filter(Boolean)
    if (parts.length > 1 && parts.every((p) => p.length <= 3)) {
      const chords = parts.map((p) => {
        const found = findChord(p)
        if (found) return { rootPc: found.rootPc, typeId: found.type.id }
        return null
      })
      if (chords.every(Boolean)) {
        return { kind: 'progression', chords: chords as { rootPc: number; typeId: ChordTypeId }[] }
      }
    }
  }
  const chord = findChord(t)
  if (chord) return { kind: 'chord', rootPc: chord.rootPc, typeId: chord.type.id }
  const noteMap: Record<string, number> = {
    Do: 0, 'Do#': 1, Reb: 1, Re: 2, 'Re#': 3, Mib: 3, Mi: 4, Fa: 5, 'Fa#': 6, Solb: 6,
    Sol: 7, 'Sol#': 8, Lab: 8, La: 9, 'La#': 10, Sib: 10, Si: 11,
    C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6,
    G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11,
  }
  if (noteMap[t] !== undefined) return { kind: 'note', pc: noteMap[t] }
  if (t.startsWith('grupo') || t === 'grave' || t === 'agudo') return null
  return null
}

export function checkPlay(target: string, midis: number[]): { ok: boolean; message: string } {
  const parsed = parsePlayTarget(target)
  if (!parsed) {
    if (midis.length > 0) return { ok: true, message: 'Bien, tocaste.' }
    return { ok: false, message: 'Toca una tecla.' }
  }
  const pcs = [...new Set(midis.map((m) => ((m % 12) + 12) % 12))].sort((a, b) => a - b)
  if (parsed.kind === 'note') {
    if (pcs.length === 1 && pcs[0] === parsed.pc) return { ok: true, message: 'Bien, esa es la nota.' }
    return { ok: false, message: `Esa no es. Busca ${SHARP_ES[parsed.pc]}.` }
  }
  if (parsed.kind === 'chord') {
    const chord = buildChord(parsed.rootPc, parsed.typeId)
    const wanted = [...new Set(chord.notes.map((n) => n.pc))].sort((a, b) => a - b)
    const ok = wanted.length === pcs.length && wanted.every((p, i) => p === pcs[i])
    if (ok) return { ok: true, message: `Bien, ese es ${chord.symbol}.` }
    return { ok: false, message: `Te falta o te sobra. ${chord.symbol} es ${notesEs(chord.notes)}.` }
  }
  if (parsed.kind === 'scale') {
    const scale = buildScale(parsed.rootPc, parsed.scaleId)
    const wanted = [...new Set(scale.notes.map((n) => n.pc))].sort((a, b) => a - b)
    const ok = wanted.every((p) => pcs.includes(p))
    if (ok) return { ok: true, message: 'Bien, esa es la escala.' }
    return { ok: false, message: 'Revisa la escala, te falta una nota.' }
  }
  if (parsed.kind === 'progression') {
    if (midis.length >= 3) return { ok: true, message: 'Bien, seguiste la progresion.' }
    return { ok: false, message: 'Toca la progresion completa.' }
  }
  return { ok: false, message: 'Toca de nuevo.' }
}

export function notesForTarget(target: string): number[] {
  const parsed = parsePlayTarget(target)
  if (!parsed) return []
  if (parsed.kind === 'note') return [60 + parsed.pc]
  if (parsed.kind === 'chord') return buildChord(parsed.rootPc, parsed.typeId).midis
  if (parsed.kind === 'scale') return buildScale(parsed.rootPc, parsed.scaleId).midis
  return []
}
export type PlayTarget = { kind: 'note'; pc: number } | { kind: 'chord'; rootPc: number; typeId: ChordTypeId } | { kind: 'scale'; rootPc: number; scaleId: ScaleId } | { kind: 'progression'; chords: { rootPc: number; typeId: ChordTypeId }[] }
export function parsePlayTarget(target: string): PlayTarget | null {
  const t = target.trim(); if (!t) return null
  if (t.includes('-') && !t.startsWith('grupo')) {
    const parts = t.split('-').map((s) => s.trim()).filter(Boolean)
    if (parts.length > 1) {
      const chords = parts.map((p) => { const f = findChord(p); return f ? { rootPc: f.rootPc, typeId: f.type.id } : null })
      if (chords.every(Boolean)) return { kind: 'progression', chords: chords as any }
    }
  }
  const chord = findChord(t); if (chord) return { kind: 'chord', rootPc: chord.rootPc, typeId: chord.type.id }
  const noteMap: Record<string, number> = { Do: 0, 'Do#': 1, Reb: 1, Re: 2, 'Re#': 3, Mib: 3, Mi: 4, Fa: 5, 'Fa#': 6, Solb: 6, Sol: 7, 'Sol#': 8, Lab: 8, La: 9, 'La#': 10, Sib: 10, Si: 11, C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 }
  if (noteMap[t] !== undefined) return { kind: 'note', pc: noteMap[t] }
  return null
}
export function checkPlay(target: string, midis: number[]): { ok: boolean; message: string } {
  const parsed = parsePlayTarget(target)
  if (!parsed) { if (midis.length > 0) return { ok: true, message: 'Bien, tocaste.' }; return { ok: false, message: 'Toca una tecla.' } }
  const pcs = [...new Set(midis.map((m) => ((m % 12) + 12) % 12))].sort((a, b) => a - b)
  if (parsed.kind === 'note') { if (pcs.length === 1 && pcs[0] === parsed.pc) return { ok: true, message: 'Bien.' }; return { ok: false, message: `Busca ${SHARP_ES[parsed.pc]}.` } }
  if (parsed.kind === 'chord') { const chord = buildChord(parsed.rootPc, parsed.typeId); const wanted = [...new Set(chord.notes.map((n) => n.pc))].sort((a, b) => a - b); const ok = wanted.length === pcs.length && wanted.every((p, i) => p === pcs[i]); if (ok) return { ok: true, message: `Bien, ese es ${chord.symbol}.` }; return { ok: false, message: `${chord.symbol} es ${notesEs(chord.notes)}.` } }
  if (parsed.kind === 'progression') { if (midis.length >= 3) return { ok: true, message: 'Bien.' }; return { ok: false, message: 'Toca la progresion completa.' } }
  return { ok: false, message: 'Toca de nuevo.' }
}
export function notesForTarget(target: string): number[] {
  const parsed = parsePlayTarget(target); if (!parsed) return []
  if (parsed.kind === 'note') return [60 + parsed.pc]
  if (parsed.kind === 'chord') return buildChord(parsed.rootPc, parsed.typeId).midis
  if (parsed.kind === 'scale') return buildScale(parsed.rootPc, parsed.scaleId).midis
  return []
}
