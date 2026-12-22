'use client'
import { useEffect, useState } from 'react'
import { Lock, ArrowLeft } from 'lucide-react'
import { href } from '@/lib/router'
import { useProgress } from '@/lib/progress'
import { MODULES, LEVELS } from '@/data/curriculum'
import { btn, PageHeader, PlayButton } from '../ui'
import { PianoLesson } from '../piano-lesson'

export function ModuleScreen({ id }: { id: number }) {
  const p = useProgress()
  const [bloqueo, setBloqueo] = useState(true)
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  const [practiced, setPracticed] = useState<Record<string, boolean>>({})
  const [pianoFor, setPianoFor] = useState<number | null>(null)

  useEffect(() => {
    try {
      setBloqueo(localStorage.getItem("teoric-bloqueo") !== "off")
      const sc = localStorage.getItem(`teoric-checks-M${id}`); if (sc) setChecks(JSON.parse(sc))
      const sp = localStorage.getItem(`teoric-practice-M${id}`); if (sp) setPracticed(JSON.parse(sp))
    } catch {}
  }, [id])
  useEffect(() => { try { localStorage.setItem(`teoric-checks-M${id}`, JSON.stringify(checks)) } catch {} }, [checks, id])
  useEffect(() => { try { localStorage.setItem(`teoric-practice-M${id}`, JSON.stringify(practiced)) } catch {} }, [practiced, id])

  const m = MODULES.find((x) => x.id === id)
  if (!m) return <PageHeader title="Módulo no encontrado" back="aprender" />
  const level = LEVELS[m.level - 1]
  const concepts = m.concepts

  if (bloqueo && m.id > p.unlocked) {
    return (<><PageHeader title={`M${m.id} ${m.title}`} back="aprender" /><div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-dashed border-foreground bg-muted p-5"><Lock className="size-6" /><p>Este módulo se abre cuando apruebes el examen del M{m.id - 1} con 8 o más.</p><a href={href(`examen/${m.id - 1}`)} className={btn('yellow')}>Ir al examen del M{m.id - 1}</a></div></>)
  }

  if (pianoFor !== null) {
    const t = concepts[pianoFor]
    const play = t?.play ?? ''
    return (
      <>
        <PageHeader title={`M${m.id} ${m.title}`} subtitle="Piano interactivo" back={`modulo/${m.id}`} />
        <PianoLesson title={t?.title ?? ''} target={play} example={t?.example ?? ''} howToUse={t?.howToUse ?? ''} onBack={() => { setPracticed((s) => ({ ...s, [`${m.id}-${pianoFor}`]: true })); setPianoFor(null) }} />
      </>
    )
  }

  const doneCount = concepts.filter((_, i) => checks[`${m.id}-${i}`]).length
  const allDone = concepts.length > 0 && doneCount === concepts.length

  return (
    <>
      <PageHeader title={`M${m.id} ${m.title}`} subtitle={`${level.title} · ${concepts.length} conceptos`} back="aprender" />
      <ol className="flex flex-col gap-3">
        {concepts.map((t: any, i: number) => {
          const key = `${m.id}-${i}`
          const isChecked = !!checks[key]
          const isPracticed = !!practiced[key]
          return (
            <li key={t.title ?? i} className="flex flex-col gap-3 rounded-2xl border-2 border-foreground bg-card p-4">
              <div className="flex items-baseline gap-2"><span className="text-sm font-bold text-muted-foreground">{i + 1}.</span><h2 className="text-lg font-extrabold">{t.title}</h2></div>
              <p className="leading-relaxed whitespace-pre-line">{t.what}</p>
              <div className="rounded-xl bg-muted p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Ejemplo</p>
                <p className="font-bold">{t.example}</p>
                {t.play && <PlayButton text={t.play} className="mt-2 w-fit" />}
              </div>
              <div className="rounded-xl border-2 border-dashed border-foreground p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Cómo emplearlo</p>
                <p className="leading-relaxed">{t.howToUse}</p>
              </div>
              {t.mistake && <p className="text-sm text-muted-foreground">⚠️ Error común: {t.mistake}</p>}
              <button onClick={() => setPianoFor(i)} className={btn('black', 'sm') + ' w-fit'}>🎹 Practicar en piano {isPracticed ? '✅' : ''}</button>
              {isPracticed && <p className="text-sm font-bold">✅ Práctica hecha</p>}
              <div className="rounded-xl border-2 border-foreground p-3">
                <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">✅ Mini check</p>
                <p>{t.check ?? ''}</p>
                <button onClick={() => setChecks((s) => ({ ...s, [key]: true }))} className={btn(isChecked ? 'yellow' : 'black', 'sm') + ' mt-2 w-fit'}>{isChecked ? '✅ Mini check pasado' : 'Pasé el mini check'}</button>
              </div>
            </li>
          )
        })}
      </ol>
      <div className="mt-4 flex flex-col gap-2 pb-6">
        {allDone ? <a href={href(`examen/${m.id}`)} className={btn('black', 'lg') + ' w-full'}>Hacer examen · 10 preguntas</a> : <div className={btn('black', 'lg') + ' w-full opacity-50 text-center'}>Pasa los mini checks para el examen</div>}
      </div>
    </>
  )
}
