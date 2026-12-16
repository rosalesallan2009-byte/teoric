'use client'

import { useMemo, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { FAQS } from '@/data/faq'
import { Chip, ChipRow, PageHeader } from '../ui'

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export function FaqScreen() {
  const [q, setQ] = useState('')
  const [level, setLevel] = useState(0)
  const list = useMemo(() => {
    const n = norm(q.trim())
    return FAQS.filter((f) => (level === 0 || f.level === level) && (!n || norm(f.q + ' ' + f.a).includes(n)))
  }, [q, level])

  return (
    <>
      <PageHeader title="Preguntas frecuentes" subtitle={`${FAQS.length} respuestas cortas.`} back="mas" />
      <label className="relative block">
        <span className="sr-only">Buscar pregunta</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca: pedal, Am, escala…"
          className="h-14 w-full rounded-xl border-2 border-foreground bg-card pl-12 pr-4 text-lg font-semibold placeholder:font-normal placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-primary"
        />
      </label>
      <ChipRow label="Nivel">
        {[0, 1, 2, 3, 4].map((l) => (
          <Chip key={l} active={level === l} onClick={() => setLevel(l)}>
            {l === 0 ? 'Todos' : `Nivel ${l}`}
          </Chip>
        ))}
      </ChipRow>
      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
        {list.length} preguntas
      </p>
      <ul className="flex flex-col gap-2">
        {list.map((f) => (
          <li key={f.id}>
            <details className="group rounded-xl border-2 border-foreground bg-card open:bg-primary">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 p-4 font-bold leading-snug [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <p className="px-4 pb-4 leading-relaxed">{f.a}</p>
            </details>
          </li>
        ))}
      </ul>
    </>
  )
}
