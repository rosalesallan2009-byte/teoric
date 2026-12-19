'use client'

import { ArrowRight, Flame, GraduationCap, Trophy } from 'lucide-react'
import { href } from '@/lib/router'
import { levelFromUnlocked, useProgress } from '@/lib/progress'
import { LEVELS, MODULES } from '@/data/curriculum'
import { TRICK_COUNT } from '@/data/tricks'
import { btn } from '../ui'
import { PianoKeyboard } from '../piano-keyboard'
import { compartirApp } from "../theme";
const STATS = [
  { n: '4', label: 'Niveles', to: 'aprender' },
  { n: '16', label: 'Módulos', to: 'aprender' },
  { n: '152', label: 'Temas', to: 'aprender' },
  { n: '300', label: 'Preguntas', to: 'preguntas' },
]

const SHORTCUTS = [
  { to: 'piano', title: 'Detector de acordes', text: 'Toca teclas y te digo el acorde' },
  { to: 'circulo', title: 'Círculo de quintas', text: 'Gíralo y mira los acordes' },
  { to: 'hoja', title: 'Hoja con puntos', text: 'Imprime tu escala' },
  { to: 'acordes', title: 'Biblioteca', text: '156 acordes con inversiones' },
    { to: 'teoria-pro', title: 'Teoría Pro', text: '9 trucos con sonido fuerte + piano',  },
]

export function HomeScreen() {
  const p = useProgress()
  const level = LEVELS[levelFromUnlocked(p.unlocked) - 1]
  const next = MODULES.find((m) => m.id === Math.min(16, p.unlocked))!

  return (
    <>
      <header className="flex flex-col gap-3 pt-4">
        <h1 className="font-heading text-6xl font-extrabold leading-none tracking-tight">
          Teoric<span className="text-primary [-webkit-text-stroke:2px_var(--foreground)]">.</span>
        </h1>
        <p className="text-pretty text-xl font-semibold leading-snug">De tu primera nota a tocar como profesional</p>
      </header>
      <button onClick={compartirApp} className="bg-black text-white rounded-full px-3 py-1.5 text-[12px] font-bold">Compartir</button>
    <PianoKeyboard start={60} end={76} lite={false} />

      <section aria-label="Tu progreso" className="grid grid-cols-3 gap-2">
        <Stat icon={<Flame className="size-5" aria-hidden />} value={`${p.streak}`} label={p.streak === 1 ? 'día de racha' : 'días de racha'} />
        <Stat icon={<Trophy className="size-5" aria-hidden />} value={p.lastGrade === null ? '—' : `${p.lastGrade}/10`} label="última nota" />
        <Stat icon={<GraduationCap className="size-5" aria-hidden />} value={`${level.id}`} label={level.title} />
      </section>

      <a href={href(`modulo/${next.id}`)} className="flex items-center justify-between gap-3 rounded-2xl border-2 border-foreground bg-primary p-4 shadow-block">
        <div className="flex flex-col">
          <span className="text-sm font-semibold">Continúa · Nivel {next.level}</span>
          <span className="font-heading text-xl font-extrabold leading-tight">
            M{next.id} {next.title}
          </span>
        </div>
        <ArrowRight className="size-6 shrink-0" aria-hidden />
      </a>

      <section aria-label="Contenido" className="grid grid-cols-2 gap-2">
        {STATS.map((s) => (
          <a key={s.label} href={href(s.to)} className="flex items-baseline gap-2 rounded-xl border-2 border-foreground bg-card px-4 py-3">
            <span className="font-heading text-3xl font-extrabold">{s.n}</span>
            <span className="font-semibold text-muted-foreground">{s.label}</span>
          </a>
        ))}
        <a href={href('trucos')} className="col-span-2 flex items-center justify-between rounded-xl border-2 border-foreground bg-secondary px-4 py-3 text-secondary-foreground">
          <span className="flex items-baseline gap-2">
            <span className="font-heading text-3xl font-extrabold text-primary">{TRICK_COUNT}</span>
            <span className="font-semibold">Trucos del piano</span>
          </span>
          <ArrowRight className="size-5" aria-hidden />
        </a>
      </section>

      <section aria-labelledby="herramientas" className="flex flex-col gap-3">
        <h2 id="herramientas" className="text-xl font-extrabold">
          Herramientas
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {SHORTCUTS.map((s) => (
            <a key={s.to} href={href(s.to)} className="flex flex-col gap-1 rounded-xl border-2 border-foreground bg-card p-3">
              <span className="font-bold leading-tight">{s.title}</span>
              <span className="text-sm leading-snug text-muted-foreground">{s.text}</span>
            </a>
          ))}
        </div>
      </section>

      <a href={href(`examen/${next.id}`)} className={btn('black', 'lg')}>
        Hacer examen del M{next.id}
      </a>
    </>
  )
}

function Stat({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-xl border-2 border-foreground bg-card p-3">
      {icon}
      <span className="font-heading text-2xl font-extrabold leading-none">{value}</span>
      <span className="text-xs font-semibold leading-tight text-muted-foreground">{label}</span>
    </div>
  )
}
