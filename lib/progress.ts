'use client'

import { useSyncExternalStore } from 'react'

export type Progress = {
  streak: number
  lastDay: string | null
  lastGrade: number | null
  unlocked: number
  best: Record<number, number>
  exams: number
  seen: string[]
}

const KEY = 'teoric-progreso-v1'
const DEFAULT: Progress = { streak: 0, lastDay: null, lastGrade: null, unlocked: 1, best: {}, exams: 0, seen: [] }

let cache: Progress | null = null
const listeners = new Set<() => void>()

function read(): Progress {
  if (cache) return cache
  try {
    const raw = localStorage.getItem(KEY)
    cache = raw ? { ...DEFAULT, ...JSON.parse(raw) } : DEFAULT
  } catch {
    cache = DEFAULT
  }
  return cache!
}

function write(next: Progress) {
  cache = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {}
  listeners.forEach((l) => l())
}

export function updateProgress(fn: (p: Progress) => Progress) {
  write(fn(read()))
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`

export function touchStreak() {
  const p = read()
  const today = dayKey(new Date())
  if (p.lastDay === today) return
  const y = new Date()
  y.setDate(y.getDate() - 1)
  const streak = p.lastDay === dayKey(y) ? p.streak + 1 : 1
  write({ ...p, streak, lastDay: today })
}

export function useProgress() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    read,
    () => DEFAULT,
  )
}

export function levelFromUnlocked(unlocked: number) {
  return Math.min(4, Math.ceil(unlocked / 4))
}
