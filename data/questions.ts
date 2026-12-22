import { MODULES } from './curriculum'

export type Question = {
  id: string
  level: number
  module: number
  q: string
  options: string[]
  answer: number
  why: string
}

function shuffle<T>(arr: T[], seed: number) {
  const a = [...arr]
  let s = seed || 42
  const rnd = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296 }
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const first = (t: string) => t.split('. ')[0].replace(/\.$/, '') + '.'
const short = (t: string) => t.length > 140 ? t.slice(0, 137) + '...' : t

// Preguntas DURAS hechas a mano, donde hay que calcular / distinguir, no solo recordar
type Draft = { q: string; correct: string; wrong: string[]; why: string }
const HARD: Record<number, Draft[]> = {
  5: [
    { q: 'De Do a Fa, ¿cuántos semitonos hay?', correct: '5', wrong: ['4', '6', '3'], why: 'Do-Do#-Re-Re#-Mi-Fa = 5 semitonos. Mi-Fa es semitono, por eso no son 6.' },
    { q: 'De Si a Re, ¿cuántos semitonos hay?', correct: '3', wrong: ['4', '2', '5'], why: 'Si-Do-Re = 3 semitonos. Si-Do es semitono.' },
    { q: '¿Cuál par es tono y cuál es semitono?', correct: 'Do-Re es tono, Mi-Fa es semitono', wrong: ['Do-Re es semitono, Mi-Fa es tono', 'Do-Re es tono, Fa-Sol es semitono', 'Mi-Fa es tono, Si-Do es tono'], why: 'Mi-Fa y Si-Do son los únicos semitonos naturales.' },
    { q: 'Si avanzas 2 semitonos desde Mi, ¿a qué nota llegas?', correct: 'Fa#', wrong: ['Fa', 'Sol', 'Mi#'], why: 'Mi -> Fa (1) -> Fa# (2). Mi-Fa es semitono, por eso no llegas a Sol.' },
  ],
  7: [
    { q: 'Do a Sol# es ¿qué intervalo?', correct: 'Quinta aumentada', wrong: ['Quinta justa', 'Sexta menor', 'Quinta disminuida'], why: 'Do-Sol es quinta justa (7 semitonos). Sol# es un semitono más: aumentada.' },
    { q: 'Do a Mib es ¿qué intervalo?', correct: 'Tercera menor', wrong: ['Tercera mayor', 'Segunda mayor', 'Cuarta justa'], why: 'Do-Mi son 4 semitonos (mayor). Mib son 3 (menor).' },
    { q: '¿Cuál tiene 6 semitonos pero NO es lo mismo escrito?', correct: '4ta aumentada y 5ta disminuida', wrong: ['3ra mayor y 3ra menor', '5ta justa y 4ta justa', '2da mayor y 3ra menor'], why: 'Ambas suenan igual con 6 semitonos, pero se escriben y funcionan diferente.' },
  ],
  8: [
    { q: 'En Sol mayor, ¿qué nota lleva alteración?', correct: 'Fa#', wrong: ['Do#', 'Si bemol', 'Mi bemol'], why: 'Sol mayor: Sol-La-Si-Do-Re-Mi-Fa#. Solo Fa# para mantener T-T-S-T-T-T-S.' },
    { q: 'En Fa mayor, ¿qué nota lleva alteración?', correct: 'Sib', wrong: ['Fa#', 'Do#', 'Mi#'], why: 'Fa mayor: Fa-Sol-La-Sib-Do-Re-Mi-Fa. Solo Sib.' },
    { q: 'Si construyes escala mayor desde Re y te sale Fa natural, ¿qué está mal?', correct: 'Debe ser Fa#, si no la fórmula se rompe', wrong: ['Nada, está bien', 'Debe ser Fa bemol', 'Debe ser Mi#'], why: 'Re mayor: Re-Mi-Fa#-Sol-La-Si-Do#. Fa natural rompería T-T-S.' },
  ],
  9: [
    { q: 'La menor armónica, ¿qué cambia vs la natural?', correct: 'Solo sube el 7mo: Sol a Sol#', wrong: ['Sube el 6to', 'Sube el 6to y 7mo', 'Baja el 7mo'], why: 'Armónica = solo 7mo subido. Melódica = 6to y 7mo.' },
    { q: '¿Cuál es la relativa menor de Sol mayor?', correct: 'Mi menor', wrong: ['La menor', 'Si menor', 'Re menor'], why: 'Relativa menor = 3 semitonos abajo de la mayor. Sol -> Mi.' },
  ],
  12: [
    { q: 'Para formar una tríada, ¿cómo eliges las notas?', correct: 'Tomas una, saltas una, tomas otra, saltas otra, tomas otra', wrong: ['Tomas 3 teclas juntas', 'Tomas 3 notas al azar', 'Tomas 1, 2 y 3 seguidas'], why: 'Tríada es por terceras: se salta una nota cada vez.' },
    { q: 'En Do-Mib-Sol, ¿qué es Mib?', correct: 'La tercera menor', wrong: ['La fundamental', 'La quinta', 'La séptima'], why: 'Do es fundamental, Mib es 3ra menor, Sol es 5ta.' },
  ],
  13: [
    { q: 'Do mayor a Do menor, ¿qué cambia?', correct: 'Solo la tercera: Mi baja a Mib', wrong: ['Cambia la fundamental', 'Cambia la quinta', 'Cambian las 3 notas'], why: 'Mayor vs menor se diferencian solo por la 3ra.' },
    { q: 'Si te dan La-Do-Mi, ¿qué acorde es?', correct: 'La menor', wrong: ['La mayor', 'Do mayor', 'Mi menor'], why: 'La-Do son 3 semitonos (3ra menor), La-Mi son 7 (5ta justa).' },
  ],
  15: [
    { q: '¿Cuál es la 2da inversión de C?', correct: 'Sol-Do-Mi', wrong: ['Mi-Sol-Do', 'Do-Mi-Sol', 'Do-Sol-Mi'], why: '2da inversión: la 5ta queda abajo. 5ta de C es Sol.' },
    { q: 'Si tocas Mi-Sol-Do, ¿en qué inversión está C?', correct: '1ra inversión', wrong: ['Posición fundamental', '2da inversión', 'No es C'], why: 'La nota más grave es Mi, que es la 3ra. Eso es 1ra inversión.' },
  ],
  17: [
    { q: 'En Do mayor, ¿cuál es el vii°?', correct: 'Bdim', wrong: ['Bm', 'B mayor', 'B7'], why: 'El 7mo grado en mayor es disminuido: Si-Re-Fa.' },
    { q: 'En Sol mayor, ¿cuál es el ii?', correct: 'Am', wrong: ['A mayor', 'Bm', 'Em'], why: 'Patrón mayor: I mayor, ii menor, iii menor, IV mayor, V mayor, vi menor, vii° dim. En Sol, ii = Am.' },
  ],
  18: [
    { q: 'En C-F-G-C, ¿qué función hace G?', correct: 'Dominante, crea tensión que quiere ir a C', wrong: ['Tónica', 'Subdominante', 'No tiene función'], why: 'V = dominante, tensión que busca resolver a I.' },
    { q: 'En G7-C, ¿qué nota tiende a subir a Do?', correct: 'Si', wrong: ['Sol', 'Fa', 'Re'], why: 'Si es la sensible de Do, está a un semitono y quiere resolver a Do.' },
  ],
  22: [
    { q: '¿Cuál es la diferencia entre C7 y Cmaj7?', correct: 'C7 tiene Sib, Cmaj7 tiene Si natural', wrong: ['No hay diferencia', 'C7 tiene Si, Cmaj7 tiene Sib', 'C7 es menor'], why: 'C7 = dominante con 7ma menor (Sib). Cmaj7 = 7ma mayor (Si).' },
    { q: 'Si ves Bm7b5, ¿qué tiene?', correct: '3ra menor, 5ta disminuida, 7ma menor', wrong: ['3ra mayor, 5ta justa, 7ma mayor', '3ra menor, 5ta justa, 7ma mayor', '3ra mayor, 5ta disminuida, 7ma menor'], why: 'm7b5 = menor + 5ta disminuida + 7ma menor.' },
  ],
  28: [
    { q: 'Dm7-G7-Cmaj7, si cambias G7 por Db7, ¿qué hiciste?', correct: 'Sustitución por tritono', wrong: ['Modulación', 'Intercambio modal', 'Rearmonización sin sentido'], why: 'Db está a tritono de G. Ambos comparten el tritono Si-Fa.' },
  ],
  31: [
    { q: 'En II-V-I en Do, ¿cuál es el II?', correct: 'Dm7', wrong: ['D7', 'Dm', 'G7'], why: 'II en mayor es menor 7: Dm7. V es G7, I es Cmaj7.' },
  ],
}

export const QUESTIONS: Question[] = MODULES.flatMap((mod) => {
  const concepts = mod.concepts
  const drafts: Draft[] = []

  // 1. DIFÍCIL: distinguir aplicaciones parecidas del mismo módulo
  concepts.forEach((c, i) => {
    const others = concepts.filter((_, j) => j !== i)
    drafts.push({
      q: `En "${c.title}", ¿cuál es la aplicación correcta en el piano?`,
      correct: short(c.howToUse),
      wrong: others.map((o) => short(o.howToUse)).slice(0, 3),
      why: c.howToUse,
    })
  })

  // 2. DIFÍCIL: distinguir errores comunes parecidos
  concepts.forEach((c, i) => {
    if (!c.mistake) return
    const others = concepts.filter((_, j) => j !== i && concepts[j].mistake)
    if (others.length === 0) return
    drafts.push({
      q: `En "${c.title}", ¿cuál es el error común que debes evitar?`,
      correct: short(c.mistake),
      wrong: others.map((o) => short(o.mistake || '')).slice(0, 3),
      why: c.mistake,
    })
  })

  // 3. DIFÍCIL: distinguir ejemplos
  concepts.forEach((c, i) => {
    const others = concepts.filter((_, j) => j !== i)
    drafts.push({
      q: `¿Cuál ejemplo corresponde a "${c.title}"?`,
      correct: short(c.example),
      wrong: others.map((o) => short(o.example)).slice(0, 3),
      why: c.example,
    })
  })

  // 4. DIFÍCIL: distinguir conceptos por su definición
  concepts.forEach((c, i) => {
    const others = concepts.filter((_, j) => j !== i)
    drafts.push({
      q: `¿Cuál definición es de "${c.title}"?`,
      correct: short(c.what),
      wrong: others.map((o) => short(o.what)).slice(0, 3),
      why: c.what,
    })
  })

  // 5. Preguntas de cálculo / trampa de ese módulo
  const hard = HARD[mod.id] || []
  hard.forEach((h) => drafts.push(h))

  // Mezcla y deja 10 por módulo, pero siempre diferentes
  const mixed = shuffle(drafts, mod.id * 97 + 13)
  return mixed.slice(0, 10).map((d, i) => {
    const wrong = [...new Set(d.wrong.filter((w) => w !== d.correct))].slice(0, 3)
    // Si faltan distractores, completa con otros conceptos del módulo
    while (wrong.length < 3) {
      const fill = concepts[(i + wrong.length) % concepts.length]?.title || 'Ninguna de las anteriores'
      if (!wrong.includes(fill) && fill !== d.correct) wrong.push(fill)
      else break
    }
    const options = shuffle([d.correct, ...wrong.slice(0, 3)], mod.id * 100 + i)
    return {
      id: `${mod.id}-${i + 1}`,
      level: mod.level,
      module: mod.id,
      q: d.q,
      options,
      answer: options.indexOf(d.correct),
      why: d.why,
    }
  })
})
