'use client'

import { useState } from 'react'
import { Check, Flame, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { touchStreak, updateProgress, useProgress } from '@/lib/progress'
import { MODULES } from '@/data/curriculum'
import { QUESTIONS, shuffle, type Question } from '@/data/questions'
import { btn, PageHeader } from '../ui'

export function ExamScreen({ id }: { id: number }) {
  const p = useProgress()
  const m = MODULES.find((x) => x.id === id)
  const [questions, setQuestions] = useState<Question[]>(() => shuffle(QUESTIONS.filter((q) => q.module === id)).slice(0, 10))
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState<{ grade: number; passed: boolean; unlockedNew: boolean } | null>(null)

  if (!m) return <PageHeader title="Examen no encontrado" back="aprender" />
  if (m.id > p.unlocked) {
    return (
      <>
        <PageHeader title={`Examen M${m.id}`} back="aprender" />
        <p className="leading-relaxed">Primero aprueba el M{m.id - 1}.</p>
      </>
    )
  }

  const restart = () => {
    setQuestions(shuffle(QUESTIONS.filter((q) => q.module === id)).slice(0, 10))
    setIdx(0)
    setPicked(null)
    setScore(0)
    setResult(null)
  }

  if (result) {
    return (
      <>
        <PageHeader title={`Examen M${m.id}`} subtitle={m.title} back={`modulo/${m.id}`} />
        <section aria-live="polite" className={cn('flex flex-col items-center gap-2 rounded-2xl border-2 border-foreground p-6 text-center shadow-block', result.passed ? 'bg-primary' : 'bg-card')}>
          <span className="text-sm font-bold uppercase tracking-wide">Tu nota</span>
          <span className="font-heading text-7xl font-extrabold leading-none">
            {result.grade}
            <span className="text-3xl">/10</span>
          </span>
          <p className="text-pretty text-lg font-bold">
            {result.passed ? (result.unlockedNew && m.id < 24 ? `¡Aprobado! Desbloqueaste el M${m.id + 1}` : '¡Aprobado!') : 'Te faltó poco. Repasa el módulo y vuelve a intentar.'}
          </p>
          <span className="flex items-center gap-1 font-semibold">
            <Flame className="size-5" aria-hidden /> Racha: {p.streak} {p.streak === 1 ? 'día' : 'días'}
          </span>
        </section>
        <div className="flex flex-col gap-2">
          {result.passed && m.id < 24 ? (
            <a href={href(`modulo/${m.id + 1}`)} className={btn('black', 'lg')}>
              Ir al M{m.id + 1}
            </a>
          ) : (
            <a href={href(`modulo/${m.id}`)} className={btn('black', 'lg')}>
              Repasar el M{m.id}
            </a>
          )}
          <button type="button" onClick={restart} className={btn('white', 'lg')}>
            Intentar otra vez
          </button>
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
    if (i === q.answer) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1)
      setPicked(null)
      return
    }
    const grade = Math.round((score / questions.length) * 10)
    const passed = grade >= 7
    const unlockedNew = passed && m.id === p.unlocked && m.id < 24
    updateProgress((prev) => ({
      ...prev,
      lastGrade: grade,
      exams: prev.exams + 1,
      best: { ...prev.best, [m.id]: Math.max(prev.best[m.id] ?? 0, grade) },
      unlocked: passed && m.id === prev.unlocked ? Math.min(25, prev.unlocked + 1) : prev.unlocked,
    }))
    touchStreak()
    setResult({ grade, passed, unlockedNew })
  }

  return (
    <>
      <PageHeader title={`Examen M${m.id}`} subtitle={m.title} back={`modulo/${m.id}`} />
      <div className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-foreground bg-card" role="progressbar" aria-valuemin={0} aria-valuemax={10} aria-valuenow={idx + 1} aria-label="Avance del examen">
          <div className="h-full bg-primary transition-all" style={{ width: `${((idx + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">
          {idx + 1}/{questions.length}
        </span>
      </div>
      <h2 className="text-pretty text-2xl font-extrabold leading-snug">{q.q}</h2>
      <ul className="flex flex-col gap-2">
        {q.options.map((opt, i) => {
          const isRight = answered && i === q.answer
          const isWrong = answered && i === picked && !correct
          return (
            <li key={opt}>
              <button
                type="button"
                onClick={() => pick(i)}
                disabled={answered && !isRight && !isWrong}
                className={cn(
                  'flex min-h-14 w-full items-center justify-between gap-3 rounded-xl border-2 border-foreground px-4 py-3 text-left font-semibold transition-colors',
                  isRight ? 'bg-primary' : isWrong ? 'bg-destructive text-secondary-foreground' : 'bg-card',
                  answered && !isRight && !isWrong && 'opacity-60',
                )}
              >
                <span>{opt}</span>
                {isRight && <Check className="size-5 shrink-0" aria-label="Correcta" />}
                {isWrong && <X className="size-5 shrink-0" aria-label="Incorrecta" />}
              </button>
            </li>
          )
        })}
      </ul>
      {answered && (
        <div aria-live="polite" className={cn('flex flex-col gap-3 rounded-2xl border-2 border-foreground p-4', correct ? 'bg-card' : 'bg-secondary text-secondary-foreground')}>
          <p className="text-lg font-extrabold">{correct ? '¡Bien!' : 'Casi.'}</p>
          <p className="leading-relaxed">{q.why}</p>
          <button type="button" onClick={next} className={btn('yellow', 'lg')}>
            {idx + 1 < questions.length ? 'Siguiente' : 'Ver mi nota'}
          </button>
        </div>
      )}
    </>
  )
}
