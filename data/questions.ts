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

export const QUESTIONS: Question[] = []
export function shuffle<T>(arr: T[], seed: number): T[] {
  const out = [...arr]
  let s = seed
  for (let i = out.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280
    const j = Math.floor((s / 233280) * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}
