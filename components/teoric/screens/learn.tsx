'use client'

import { useEffect, useState } from 'react'
import { Check, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { useProgress } from '@/lib/progress'
import { LEVELS, MODULES } from '@/data/curriculum'
import { PageHeader } from '../ui'

export function LearnScreen() {
  const p = useProgress()
  const [bloqueo, setBloqueo] = useState(true)

  useEffect(() => {
    const guardado = localStorage.getItem("teoric-bloqueo")
    if (guardado === "off") setBloqueo(false)
    else setBloqueo(true)
  }, [])

  return (
    <>
      <PageHeader title="Niveles y módulos" subtitle={bloqueo ? "Aprueba el examen de cada módulo con 7 o más para desbloquear el siguiente." : "Modo Libre: puedes entrar a cualquier módulo."} />
            <a href={href(`juego-oido`)} className="flex items-center gap-3 rounded-xl border-2 border-foreground bg-primary px-4 py-4 shadow-block-sm" style={{marginBottom: 12}}>
        <span className="text-2xl">👂</span>
        <span className="flex flex-1 flex-col">
          <span className="font-heading text-lg font-extrabold leading-tight">Adivina por Oído</span>
          <span className="text-sm opacity-90">🎹 Acordes • 🎵 Notas • Los 7 • 2 opciones</span>
        </span>
        <span className="font-extrabold">▶</span>
      </a>
      {LEVELS.map((level) => (
        <section key={level.id} aria-labelledby={`nivel-${level.id}`} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary font-heading text-lg font-extrabold">
              {level.id}
            </span>
            <div>
              <h2 id={`nivel-${level.id}`} className="text-xl font-extrabold leading-tight">
                {level.title}
              </h2>
              <p className="text-sm text-muted-foreground">{level.subtitle}</p>
            </div>
          </div>
          <ul className="flex flex-col gap-2">
            {MODULES.filter((m) => m.level === level.id).map((m) => {
              const locked = bloqueo ? m.id > p.unlocked : false
              const passed = m.id < p.unlocked
              const best = p.best[m.id]
              const content = (
                <>
                  <span className="font-heading text-lg font-extrabold">M{m.id}</span>
                  <span className="flex flex-1 flex-col">
                    <span className="font-bold leading-tight">{m.title}</span>
                    <span className="text-sm text-muted-foreground">
                      {locked ? `Aprueba M${m.id - 1} para abrir` : `${m.topics.length} temas${best !== undefined ? ` · mejor nota ${best}/10` : ''}`}
                    </span>
                  </span>
                  {locked ? (
                    <Lock className="size-5 text-muted-foreground" aria-label="Bloqueado" />
                  ) : passed ? (
                    <span className="flex size-7 items-center justify-center rounded-full bg-secondary text-primary" aria-label="Aprobado">
                      <Check className="size-4" aria-hidden />
                    </span>
                  ) : null}
                </>
              )
              const cls = cn(
                'flex items-center gap-3 rounded-xl border-2 border-foreground px-4 py-3',
                locked ? 'border-dashed bg-muted' : 'bg-card',
                m.id === p.unlocked && 'bg-primary shadow-block-sm',
              )
              return (
                <li key={m.id}>
                  {locked ? (
                    <div className={cls} aria-disabled>
                      {content}
                    </div>
                  ) : (
                    <a href={href(`modulo/${m.id}`)} className={cls}>
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}
