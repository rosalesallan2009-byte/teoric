export type Question = {
  module: number
  kind: 'choose' | 'listen' | 'play' | 'drag' | 'order'
  q: string
  options?: string[]
  answer: number
  why: string
  target?: string
}

export function shuffle<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5)
}

// Genera 10 preguntas por módulo automáticamente desde el curriculum
// Para que no tengas que escribir 240 preguntas a mano
import { MODULES } from './curriculum'

function makeQuestionsForModule(id: number): Question[] {
  const m = MODULES.find((x) => x.id === id)
  if (!m) return []
  const qs: Question[] = []
  m.concepts.forEach((concept) => {
    // 1. Pregunta de elegir - usa el check
    qs.push({ module: id, kind: 'choose', q: concept.check, options: ['Si, correcto', 'No, incorrecto'], answer: 0, why: concept.what })
    // 2. Pregunta de tocar - usa el play
    qs.push({ module: id, kind: 'play', q: `Toca en el piano: ${concept.play}`, target: concept.play, answer: 0, why: `Tienes que tocar ${concept.play}. ${concept.what}` })
    // 3. Pregunta de escuchar - usa el listen
    qs.push({ module: id, kind: 'listen', q: concept.listen, options: [concept.title, 'Otra cosa'], answer: 0, why: concept.what })
  })
  return shuffle(qs).slice(0, 10)
}

export const QUESTIONS: Question[] = MODULES.flatMap((m) => makeQuestionsForModule(m.id))
