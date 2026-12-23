// Genera TODO menos progresiones: escalas y acordes en todas las tonalidades

export type PracticeItem = {
  id: string
  category: string
  title: string
  steps: string[]
  hint: string
}

const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const DISPLAY: Record<string, string> = {
  'C#': 'C# / Db', 'D#': 'D# / Eb', 'F#': 'F# / Gb', 'G#': 'G# / Ab', 'A#': 'A# / Bb',
}

function from(root: string, semitones: number[]) {
  const start = NOTES.indexOf(root)
  return semitones.map((s) => NOTES[(start + s) % 12])
}

function label(n: string) { return DISPLAY[n] || n }

export const PRACTICE: PracticeItem[] = []

// 1. ESCALAS - en las 12 tonalidades
const ROOTS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

ROOTS.forEach((r) => {
  const name = label(r)
  PRACTICE.push({
    id: `esc-may-${r}`, category: 'Escalas Mayores',
    title: `Escala ${name} mayor`,
    steps: from(r, [0, 2, 4, 5, 7, 9, 11, 12]),
    hint: 'Mayor: T-T-S-T-T-T-S',
  })
  PRACTICE.push({
    id: `esc-men-nat-${r}`, category: 'Escalas Menores',
    title: `Escala ${name} menor natural`,
    steps: from(r, [0, 2, 3, 5, 7, 8, 10, 12]),
    hint: 'Menor natural: T-S-T-T-S-T-T',
  })
  PRACTICE.push({
    id: `esc-men-arm-${r}`, category: 'Escalas Menores',
    title: `Escala ${name} menor armónica`,
    steps: from(r, [0, 2, 3, 5, 7, 8, 11, 12]),
    hint: 'Armónica: sube el 7mo',
  })
  PRACTICE.push({
    id: `esc-men-mel-${r}`, category: 'Escalas Menores',
    title: `Escala ${name} menor melódica`,
    steps: from(r, [0, 2, 3, 5, 7, 9, 11, 12]),
    hint: 'Melódica: sube 6to y 7mo',
  })
})

// 2. ACORDES - todos los tipos, en las 12 raíces
ROOTS.forEach((r) => {
  const name = label(r)
  const chords: { suffix: string; title: string; semis: number[]; hint: string }[] = [
    { suffix: '', title: 'mayor', semis: [0, 4, 7], hint: '1-3-5 | 4+3' },
    { suffix: 'm', title: 'menor', semis: [0, 3, 7], hint: '1-b3-5 | 3+4' },
    { suffix: 'dim', title: 'disminuido', semis: [0, 3, 6], hint: '1-b3-b5' },
    { suffix: 'aug', title: 'aumentado', semis: [0, 4, 8], hint: '1-3-#5' },
    { suffix: 'sus2', title: 'sus2', semis: [0, 2, 7], hint: 'Sin 3ra, con 2da' },
    { suffix: 'sus4', title: 'sus4', semis: [0, 5, 7], hint: 'Sin 3ra, con 4ta' },
    { suffix: 'maj7', title: 'maj7', semis: [0, 4, 7, 11], hint: '7ma mayor' },
    { suffix: 'm7', title: 'm7', semis: [0, 3, 7, 10], hint: 'Menor + 7ma menor' },
    { suffix: '7', title: '7 dominante', semis: [0, 4, 7, 10], hint: 'Mayor + 7ma menor' },
    { suffix: 'm7b5', title: 'm7b5', semis: [0, 3, 6, 10], hint: 'Semidisminuido' },
    { suffix: 'dim7', title: 'dim7', semis: [0, 3, 6, 9], hint: 'Disminuido + 7ma dim' },
    { suffix: 'add9', title: 'add9', semis: [0, 4, 7, 14], hint: 'Agrega 9na sin 7ma' },
  ]
  chords.forEach((c) => {
    PRACTICE.push({
      id: `ac-${r}-${c.suffix || 'maj'}`,
      category: 'Acordes',
      title: `Acorde ${name}${c.suffix} ${c.title}`,
      steps: from(r, c.semis),
      hint: c.hint,
    })
  })
})

// 3. INTERVALOS - desde cada nota
ROOTS.forEach((r) => {
  const name = label(r)
  PRACTICE.push({
    id: `int-3may-${r}`, category: 'Intervalos',
    title: `3ra mayor desde ${name}`,
    steps: from(r, [0, 4]), hint: '4 semitonos',
  })
  PRACTICE.push({
    id: `int-3men-${r}`, category: 'Intervalos',
    title: `3ra menor desde ${name}`,
    steps: from(r, [0, 3]), hint: '3 semitonos',
  })
  PRACTICE.push({
    id: `int-5-${r}`, category: 'Intervalos',
    title: `5ta justa desde ${name}`,
    steps: from(r, [0, 7]), hint: '7 semitonos',
  })
})

// 4. INVERSIONES - para mayor y menor
ROOTS.forEach((r) => {
  const name = label(r)
  PRACTICE.push({
    id: `inv1-${r}`, category: 'Inversiones',
    title: `${name} 1ra inversión`,
    steps: from(r, [4, 7, 12]), hint: 'Empieza en la 3ra',
  })
  PRACTICE.push({
    id: `inv2-${r}`, category: 'Inversiones',
    title: `${name} 2da inversión`,
    steps: from(r, [7, 12, 16]), hint: 'Empieza en la 5ta',
  })
})
