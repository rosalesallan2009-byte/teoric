'use client'

import { useEffect, useState } from 'react'
import { Check, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { useProgress } from '@/lib/progress'
import { MODULES } from '@/data/curriculum'
import { PageHeader } from '../ui'

const LEVELS = [
  { id: 1, title: 'Nivel 1 - Principiante', subtitle: 'El piano, notas, cifrado, dedos, pulso' },
  { id: 2, title: 'Nivel 2 - Basico', subtitle: 'Tono, sostenidos, escalas, acordes' },
  { id: 3, title: 'Nivel 3 - Intermedio', subtitle: 'Numeros, progresiones, menor, pentatonica' },
  { id: 4, title: 'Nivel 4 - Avanzado', subtitle: 'Inversiones, color, cadencias, acompanar' },
  { id: 5, title: 'Nivel 5 - Pro', subtitle: 'Trucos, estilos, en vivo, crear' },
]

export function LearnScreen() {
  const p = useProgress()
  const [bloqueo, setBloqueo] = useState(true)

  useEffect(() => {
    try {
      const guardado = localStorage.getItem("teoric-bloqueo")
      if (guardado === "off") setBloqueo(false)
      else setBloqueo(true)
    } catch { setBloqueo(true) }
  }, [])

  const modules = Array.isArray(MODULES) ? MODULES : []
  const unlocked = typeof p?.unlocked === 'number' ? p.unlocked : 1
  const best = p?.best ?? {}

  if (modules.length === 0) {
    return (
      <>
        <PageHeader title="Niveles y módulos" subtitle="Cargando..." />
        <p className="leading-relaxed">No se pudo cargar el curriculum. Vuelve a abrir la app.</p>
      </>
    )
  }

  return (
    <>
      <PageHeader title="Niveles y módulos" subtitle={bloqueo ? "Aprueba el examen de cada módulo con 8 o más para desbloquear el siguiente." : "Modo Libre: puedes entrar a cualquier módulo."} />

      {/* TU IDEA: Practicar Guiado / Solo */}
      <a href={href(`practicar`)} className="flex items-center gap-3 rounded-xl border-2 border-foreground bg-primary px-4 py-4 shadow-block-sm" style={{ marginBottom: 12 }}>
        <span className="text-2xl">🎯</span>
        <span className="flex flex-1 flex-col">
          <span className="font-heading text-lg font-extrabold leading-tight">Practicar - Guiado / Solo</span>
          <span className="text-sm opacity-90">🎹 Escalas • Acordes • Intervalos • Inversiones • Verde / Rojo</span>
        </span>
        <span className="font-extrabold">▶</span>
      </a>

      <a href={href(`juego-oido`)} className="flex items-center gap-3 rounded-xl border-2 border-foreground bg-primary px-4 py-4 shadow-block-sm" style={{marginBottom: 12}}>
        <span className="text-2xl">👂</span>
        <span className="flex flex-1 flex-col">
          <span className="font-heading text-lg font-extrabold leading-tight">Adivina por Oído</span>
          <span className="text-sm opacity-90">🎹 Acordes • 🎵 Notas • Los 7 • 2 opciones</span>
        </span>
        <span className="font-extrabold">▶</span>
      </a>

      {LEVELS.map((level) => {
        const modsOfLevel = modules.filter((m: any) => (m?.level ?? 1) === level.id)
        if (modsOfLevel.length === 0) return null
        return (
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
            {modsOfLevel.map((m: any) => {
              const id = typeof m?.id === 'number' ? m.id : 0
              const locked = bloqueo ? id > unlocked : false
              const passed = id < unlocked
              const bestNote = best[id]
              const concepts = Array.isArray(m?.concepts) ? m.concepts : Array.isArray(m?.topics) ? m.topics : []
              const content = (
                <>
                  <span className="font-heading text-lg font-extrabold">M{id}</span>
                  <span className="flex flex-1 flex-col">
                    <span className="font-bold leading-tight">{m?.title ?? `Modulo ${id}`}</span>
                    <span className="text-sm text-muted-foreground">
                      {locked ? `Aprueba M${id - 1} para abrir` : `${concepts.length} conceptos${bestNote !== undefined ? ` · mejor nota ${bestNote}/10` : ''}`}
                    </span>
                    {!locked && concepts.length > 0 && (
                      <span className="mt-1 flex flex-wrap gap-1">
                        {concepts.slice(0, 5).map((c: any, ci: number) => (
                          <span key={c?.title ?? ci} className="rounded-full bg-muted px-2 py-0.5 text-[11px]">
                            {c?.title ?? 'Tema'}
                          </span>
                        ))}
                      </span>
                    )}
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
                id === unlocked && 'bg-primary shadow-block-sm',
              )
              return (
                <li key={id}>
                  {locked ? (
                    <div className={cls} aria-disabled>
                      {content}
                    </div>
                  ) : (
                    <a href={href(`modulo/${id}`)} className={cls}>
                      {content}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
        )
      })}
    </>
  )
}
