'use client'
import { useEffect, useState, useMemo } from 'react'
import { checkPlay, notesForTarget } from '@/lib/music'
import { PianoKeyboard } from '../piano-keyboard'
import { btn } from '../ui'

export function PianoLesson({ title, target, example, howToUse, onBack }: { title: string; target: string; example: string; howToUse: string; onBack: () => void }) {
  const [keys, setKeys] = useState<number[]>([])
  const [done, setDone] = useState(false)
  const wanted = useMemo(() => notesForTarget(target), [target])

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => onBack(), 1500)
      return () => clearTimeout(t)
    }
  }, [done, onBack])

  const toggle = (m: number) => {
    if (done) return
    const next = keys.includes(m) ? keys.filter((x) => x !== m) : [...keys, m].sort((a, b) => a - b)
    setKeys(next)
    if (next.length > 0) {
      const res = checkPlay(target, next)
      if (res.ok) setDone(true)
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-xl font-extrabold">{title} - Piano</h2>
      <div className="rounded-xl bg-muted p-3">
        <p className="text-sm font-bold">Ejemplo: {example}</p>
        <p className="text-sm">Cómo emplearlo: {howToUse}</p>
      </div>
      <p className="font-bold">Toca: {target}</p>
      <PianoKeyboard start={60} end={72} lit={[...keys, ...wanted]} onKey={toggle} size="lg" />
      <button onClick={() => setKeys([])} className={btn('white', 'lg') + ' w-full'}>Limpiar</button>
      {done && (
        <div className="rounded-2xl bg-green-500 p-4 text-center text-white">
          <p className="text-xl font-extrabold">✅ Práctica terminada</p>
          <p className="text-sm">Te regreso a la lección...</p>
        </div>
      )}
      {!done && <p className="text-center text-sm text-muted-foreground">Toca bien y solito te regreso a la lección.</p>}
    </div>
  )
}
