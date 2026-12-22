'use client'

import { useState } from 'react'
import { Check, Flame, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { touchStreak, updateProgress, useProgress } from '@/lib/progress'
import { MODULES } from '@/data/curriculum'
import { QUESTIONS, shuffle, type Question } from '@/data/questions'
import { btn, PageHeader, PlayButton } from '../ui'

export function ExamScreen({ id }: { id: number }) {
  const p = useProgress()
  const m = MODULES.find((x) => x.id === id)
  const [questions, setQuestions] = useState<Question[]>(() => shuffle(QUESTIONS.filter((q) => q.module === id)).slice(0, 10))
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [result, setResult] = useState<{ grade: number; passed: boolean; unlockedNew: boolean } | null>(null)
  // Para preguntas de tocar: el usuario toca en el piano real / de la app y marca si lo hizo bien
  const [playDone, setPlayDone] = useState<boolean | null>(null)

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
    setPlayDone(null)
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
          <p className="text-sm opacity-80">Para aprobar necesitas 8 de 10. No 7.</p>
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
  // NUEVO: preguntas interactivas tienen kind: play, listen, drag, choose, order
  // Las viejas solo tenian q y options. Si una pregunta no tiene kind, la tratamos como choose
  const kind = (q as any).kind ?? 'choose'
  const isPlay = kind === 'play'
  const options = (q as any).options ?? []
  const answered = isPlay ? playDone !== null : picked !== null
  const correct = isPlay ? playDone === true : picked === q.answer

  const pick = (i: number) => {
    if (answered) return
    setPicked(i)
    if (i === q.answer) setScore((s) => s + 1)
  }

  const pickPlay = (ok: boolean) => {
    if (answered) return
    setPlayDone(ok)
    if (ok) setScore((s) => s + 1)
  }

  const next = () => {
    if (idx + 1 < questions.length) {
      setIdx(idx + 1)
      setPicked(null)
      setPlayDone(null)
      return
    }
    const grade = Math.round((score / questions.length) * 10)
    // NUEVO: apruebas con 8, no con 7
    const passed = grade >= 8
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

  const kindLabel: Record<string, string> = {
    play: '🎹 TOCA EN EL PIANO',
    listen: '👂 ESCUCHA',
    drag: '👆 ARRASTRA',
    order: '🔢 ORDENA',
    choose: '✏️ ELIGE',
  }

  return (
    <>
      <PageHeader title={`Examen M${m.id}`} subtitle={`${m.title} · Apruebas con 8/10`} back={`modulo/${m.id}`} />
      <div className="flex items-center gap-3">
        <div className="h-3 flex-1 overflow-hidden rounded-full border-2 border-foreground bg-card" role="progressbar" aria-valuemin={0} aria-valuemax={10} aria-valuenow={idx + 1} aria-label="Avance del examen">
          <div className="h-full bg-primary transition-all" style={{ width: `${((idx + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span className="text-sm font-bold">
          {idx + 1}/{questions.length}
        </span>
      </div>

      <span className="w-fit rounded-full bg-muted px-3 py-1 text-xs font-bold uppercase tracking-wide">
        {kindLabel[kind] ?? 'Elige'}
      </span>

      <h2 className="text-pretty text-2xl font-extrabold leading-snug">{q.q}</h2>

      {/* PREGUNTA DE TOCAR */}
      {isPlay && (
        <div className="flex flex-col gap-3 rounded-2xl border-2 border-foreground bg-card p-4">
          <p className="leading-relaxed">Toca en el piano: <b>{(q as any).target ?? ''}</b></p>
          {(q as any).target && <PlayButton text={(q as any).target} className="w-fit" />}
          <p className="text-sm text-muted-foreground">Si tienes el piano de la app abierto, tócalo ahí. Si estás en piano real, tócalo y sé honesto.</p>
          {/* Aqui va tu componente Piano real cuando lo conectes. Por ahora el usuario marca si lo hizo bien */}
          {/* <Piano target={(q as any).target} onCorrect={() => pickPlay(true)} onWrong={() => pickPlay(false)} /> */}
          {!answered && (
            <div className="flex gap-2">
              <button type="button" onClick={() => pickPlay(true)} className={btn('black', 'lg') + ' flex-1'}>
                ✅ Lo toqué bien
              </button>
              <button type="button" onClick={() => pickPlay(false)} className={btn('white', 'lg') + ' flex-1'}>
                ❌ Me equivoqué
              </button>
            </div>
          )}
          {answered && (
            <p className="font-bold">{correct ? '¡Bien! Sigue así.' : 'Casi. Mira la respuesta y vuelve a intentarlo en el repaso.'}</p>
          )}
        </div>
      )}

      {/* PREGUNTAS DE ELEGIR / ESCUCHAR / ARRASTRAR / ORDENAR - todas usan options */}
      {!isPlay && (
        <ul className="flex flex-col gap-2">
          {options.map((opt: string, i: number) => {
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
      )}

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
