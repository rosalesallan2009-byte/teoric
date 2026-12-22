'use client'
import { PageHeader } from '../ui'

const MODOS = [
  { n: 'Jónico', d: 'Suena alegre. Es la escala mayor normal. Do - Re - Mi - Fa - Sol - La - Si' },
  { n: 'Dórico', d: 'Suena serio pero con luz. Re - Mi - Fa - Sol - La - Si - Do' },
  { n: 'Frigio', d: 'Suena oscuro, español. Mi - Fa - Sol - La - Si - Do - Re' },
  { n: 'Lidio', d: 'Suena soñado, brillante. Fa - Sol - La - Si - Do - Re - Mi' },
  { n: 'Mixolidio', d: 'Suena a blues / rock. Sol - La - Si - Do - Re - Mi - Fa' },
  { n: 'Eólico', d: 'Es la escala menor normal. La - Si - Do - Re - Mi - Fa - Sol' },
  { n: 'Locrio', d: 'Suena más tenso. Si - Do - Re - Mi - Fa - Sol - La' },
]

export function ModosScreen() {
  return (
    <>
      <PageHeader title="Modos" subtitle="7 colores para la misma escala" back="aprender" />
      <div className="flex flex-col gap-3">
        {MODOS.map((m, i) => (
          <div key={m.n} className="rounded-2xl border-2 border-foreground bg-card p-4">
            <p className="text-lg font-extrabold">{i + 1}. {m.n}</p>
            <p className="leading-relaxed">{m.d}</p>
          </div>
        ))}
      </div>
    </>
  )
}
