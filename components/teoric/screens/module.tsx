'use client'

import { useEffect, useState } from 'react'
import { Lock, Check } from 'lucide-react'
import { href } from '@/lib/router'
import { useProgress } from '@/lib/progress'
import { MODULES } from '@/data/curriculum'
import { btn, PageHeader, PlayButton } from '../ui'

const LEVELS = [
  { id: 1, title: 'Nivel 1 - Principiante', subtitle: 'El piano, notas, cifrado, dedos, pulso' },
  { id: 2, title: 'Nivel 2 - Basico', subtitle: 'Tono, sostenidos, escalas, acordes' },
  { id: 3, title: 'Nivel 3 - Intermedio', subtitle: 'Numeros, progresiones, menor, pentatonica' },
  { id: 4, title: 'Nivel 4 - Avanzado', subtitle: 'Inversiones, color, cadencias, acompanar' },
  { id: 5, title: 'Nivel 5 - Pro', subtitle: 'Trucos, estilos, en vivo, crear' },
]

export function ModuleScreen({ id }: { id: number }) {
  const p = useProgress()
  const [bloqueo, setBloqueo] = useState(true)
  // mini check por concepto: { "0": true, "1": false }
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  // practica hecha por concepto
  const [practiced, setPracticed] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const guardado = localStorage.getItem("teoric-bloqueo")
    if (guardado === "off") setBloqueo(false)
    else setBloqueo(true)
  }, [])

  const m = MODULES.find((x) => x.id === id)
  if (!m) return <PageHeader title="Módulo no encontrado" back="aprender" />
  const level = LEVELS[m.level - 1]

  // NUEVO: ahora es concepts, no topics. Si tu curriculum viejo tenia topics, esto lo soporta igual
  const concepts: any[] = (m as any).concepts ?? (m as any).topics ?? []

  if (bloqueo && m.id > p.unlocked) {
    return (
      <>
        <PageHeader title={`M${m.id} ${m.title}`} back="aprender" />
        <div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-dashed border-foreground bg-muted p-5">
          <Lock className="size-6" aria-hidden />
          <p className="leading-relaxed">Este módulo se abre cuando apruebes el examen del M{m.id - 1} con 8 o más.</p>
          <a href={href(`examen/${m.id - 1}`)} className={btn('yellow')}>
            Ir al examen del M{m.id - 1}
          </a>
        </div>
      </>
    )
  }

  const allChecksDone = concepts.length > 0 && concepts.every((_, i) => checks[`${m.id}-${i}`])

  return (
    <>
      <PageHeader title={`M${m.id} ${m.title}`} subtitle={`Nivel ${level.id} · ${level.title} · ${concepts.length} conceptos · ${(m as any).subtitle ?? ''}`} back="aprender" />

      <ol className="flex flex-col gap-3">
        {concepts.map((t: any, i: number) => {
          const key = `${m.id}-${i}`
          const isChecked = !!checks[key]
          const isPracticed = !!practiced[key]
          // Soporte viejo: si el concepto viene como { title, text, example, play } lo mostramos como antes
          const what = t.what ?? t.text ?? ''
          const why = t.why ?? ''
          const see = t.see ?? ''
          const listen = t.listen ?? ''
          const play = t.play ?? t.example ?? ''
          const mistake = t.mistake ?? ''
          const practice = t.practice ?? ''
          const checkText = t.check ?? ''
          const examText = t.exam ?? ''

          return (
            <li key={t.title ?? i} className="flex flex-col gap-3 rounded-2xl border-2 border-foreground bg-card p-4">
              <div className="flex items-baseline gap-2">
                <span className="text-sm font-bold text-muted-foreground">{i + 1}.</span>
                <h2 className="text-lg font-extrabold leading-tight">{t.title}</h2>
              </div>

              {/* 1. QUE ES */}
              {what && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Qué es</span>
                  <p className="leading-relaxed">{what}</p>
                </div>
              )}

              {/* 2. PARA QUE SIRVE */}
              {why && (
                <div className="rounded-xl bg-muted p-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Para qué sirve</span>
                  <p className="font-semibold leading-relaxed">{why}</p>
                </div>
              )}

              {/* 3. VERLO */}
              {see && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">👀 Verlo en el piano</span>
                  <p className="leading-relaxed">{see}</p>
                </div>
              )}

              {/* 4. ESCUCHARLO */}
              {listen && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">👂 Escucharlo</span>
                  <p className="leading-relaxed">{listen}</p>
                  {play && <PlayButton text={play} className="mt-2 w-fit" />}
                </div>
              )}

              {/* 5. TOCARLO */}
              <div className="flex flex-col gap-2 rounded-xl bg-muted p-3">
                <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">🎹 Tócalo hoy</span>
                <p className="font-semibold leading-relaxed">{play}</p>
                {play && <PlayButton text={play} className="w-fit" />}
                {/* Aqui va tu piano interactivo. Si ya tienes un componente Piano, ponlo aqui */}
                {/* <Piano target={play} /> */}
              </div>

              {/* 6. ERROR COMUN */}
              {mistake && (
                <div className="rounded-xl border-2 border-dashed border-foreground bg-muted p-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">⚠️ Error común</span>
                  <p className="leading-relaxed">{mistake}</p>
                </div>
              )}

              {/* 7. PRACTICA */}
              {practice && (
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">✏️ Práctica chiquita - 2 minutos</span>
                  <p className="leading-relaxed">{practice}</p>
                  <button
                    onClick={() => setPracticed((s) => ({ ...s, [key]: !s[key] }))}
                    className={btn(isPracticed ? 'yellow' : 'black', 'sm') + ' mt-2 w-fit'}
                  >
                    {isPracticed ? '✅ Práctica hecha' : 'Marcar práctica hecha'}
                  </button>
                </div>
              )}

              {/* 8. MINI CHECK */}
              {checkText && (
                <div className="rounded-xl border-2 border-foreground p-3">
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">✅ Mini check - para pasar al siguiente</span>
                  <p className="leading-relaxed">{checkText}</p>
                  <button
                    onClick={() => setChecks((s) => ({ ...s, [key]: !s[key] }))}
                    className={btn(isChecked ? 'yellow' : 'black', 'sm') + ' mt-2 w-fit'}
                  >
                    {isChecked ? '✅ Mini check pasado' : 'Pasé el mini check'}
                  </button>
                </div>
              )}

              {/* 9. COMO SALE EN EXAMEN */}
              {examText && (
                <p className="text-sm text-muted-foreground">📝 En el examen: {examText}</p>
              )}
            </li>
          )
        })}
      </ol>

      {!allChecksDone && (
        <p className="mt-3 text-center text-sm text-muted-foreground">
          Pasa todos los mini checks para hacer el examen. Te faltan {concepts.length - Object.values(checks).filter(Boolean).length} de {concepts.length}.
        </p>
      )}

      <div className="sticky bottom-24 flex">
        <a
          href={href(`examen/${m.id}`)}
          className={`${btn('black', 'lg')} w-full ${!allChecksDone ? 'pointer-events-none opacity-50' : ''}`}
          aria-disabled={!allChecksDone}
        >
          {allChecksDone ? 'Hacer examen · 10 preguntas' : 'Pasa los mini checks para hacer el examen'}
        </a>
      </div>
    </>
  )
}
