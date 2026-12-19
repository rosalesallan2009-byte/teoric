'use client'

import { useEffect, useState } from 'react'
import { Lock } from 'lucide-react'
import { href } from '@/lib/router'
import { useProgress } from '@/lib/progress'
import { LEVELS, MODULES } from '@/data/curriculum'
import { btn, PageHeader, PlayButton } from '../ui'

export function ModuleScreen({ id }: { id: number }) {
  const p = useProgress()
  const [bloqueo, setBloqueo] = useState(true)

  useEffect(() => {
    const guardado = localStorage.getItem("teoric-bloqueo")
    if (guardado === "off") setBloqueo(false)
    else setBloqueo(true)
  }, [])

  const m = MODULES.find((x) => x.id === id)
  if (!m) return <PageHeader title="Módulo no encontrado" back="aprender" />
  const level = LEVELS[m.level - 1]

  if (bloqueo && m.id > p.unlocked) {
    return (
      <>
        <PageHeader title={`M${m.id} ${m.title}`} back="aprender" />
        <div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-dashed border-foreground bg-muted p-5">
          <Lock className="size-6" aria-hidden />
          <p className="leading-relaxed">Este módulo se abre cuando apruebes el examen del M{m.id - 1} con 7 o más.</p>
          <a href={href(`examen/${m.id - 1}`)} className={btn('yellow')}>
            Ir al examen del M{m.id - 1}
          </a>
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader title={`M${m.id} ${m.title}`} subtitle={`Nivel ${level.id} · ${level.title} · ${m.topics.length} temas`} back="aprender" />
      <ol className="flex flex-col gap-3">
        {m.topics.map((t, i) => (
          <li key={t.id} className="flex flex-col gap-2 rounded-2xl border-2 border-foreground bg-card p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-sm font-bold text-muted-foreground">{i + 1}.</span>
              <h2 className="text-lg font-extrabold leading-tight">{t.title}</h2>
            </div>
            <p className="leading-relaxed">{t.text}</p>
            <div className="flex flex-col gap-2 rounded-xl bg-muted p-3">
              <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Tócalo hoy</span>
              <p className="font-semibold leading-relaxed">{t.example}</p>
              {t.play && <PlayButton text={t.play} className="w-fit" />}
            </div>
          </li>
        ))}
      </ol>
      <div className="sticky bottom-24 flex">
        <a href={href(`examen/${m.id}`)} className={`${btn('black', 'lg')} w-full`}>
          Hacer examen · 10 preguntas
        </a>
      </div>
    </>
  )
}
