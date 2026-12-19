'use client'

import { ArrowRight, CircleDot, ClipboardCheck, HelpCircle, Lightbulb, Printer, WifiOff } from 'lucide-react'
import { href } from '@/lib/router'
import { updateProgress, useProgress } from '@/lib/progress'
import { btn, PageHeader } from '../ui'
import { useTheme } from "../theme";
export function MoreScreen() {
  const { dark, ponerOscuro, ponerClaro } = useTheme();
  const p = useProgress()
  const items = [
    { to: 'circulo', label: 'Círculo de quintas', icon: CircleDot },
    { to: 'trucos', label: 'Trucos del piano', icon: Lightbulb },
    { to: 'preguntas', label: 'Preguntas frecuentes', icon: HelpCircle },
    { to: `examen/${Math.min(16, p.unlocked)}`, label: 'Modo examen', icon: ClipboardCheck },
    { to: 'hoja', label: 'Hoja con puntos', icon: Printer },
  ]
  return (
    <>
      <PageHeader title="Más" />
      <button onClick={() => dark ? ponerClaro() : ponerOscuro()} className={dark ? "w-full bg-white text-black rounded-2xl p-3 text-left font-bold text-[13px]" : "w-full bg-black text-white rounded-2xl p-3 text-left font-bold text-[13px]"}>{dark ? "☀️ Modo Claro - Volver a clarito" : "🌙 Modo Oscuro"}</button>
      <ul className="flex flex-col gap-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <a href={href(to)} className="flex h-16 items-center gap-3 rounded-xl border-2 border-foreground bg-card px-4 font-bold">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              <span className="flex-1">{label}</span>
              <ArrowRight className="size-5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <section className="flex gap-3 rounded-2xl bg-secondary p-4 text-secondary-foreground">
        <WifiOff className="size-6 shrink-0 text-primary" aria-hidden />
        <p className="leading-relaxed">
          Teoric funciona sin internet después de cargar. Tu progreso se guarda solo en este teléfono. Agrégala a tu pantalla de inicio desde el menú del navegador.
        </p>
      </section>
      <section className="flex flex-col gap-2 rounded-2xl border-2 border-foreground bg-card p-4">
        <h2 className="font-extrabold">Tu progreso</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {p.exams} exámenes · {Math.min(16, p.unlocked - 1)} módulos aprobados · racha de {p.streak} {p.streak === 1 ? 'día' : 'días'}
        </p>
        <button
          type="button"
          onClick={() => {
            if (confirm('¿Borrar todo tu progreso?')) updateProgress(() => ({ streak: 1, lastDay: p.lastDay, lastGrade: null, unlocked: 1, best: {}, exams: 0, seen: [] }))
          }}
          className={`${btn('white', 'sm')} w-fit`}
        >
          Borrar progreso
        </button>
      </section>
    </>
  )
}
