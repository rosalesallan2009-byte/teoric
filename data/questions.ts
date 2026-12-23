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
