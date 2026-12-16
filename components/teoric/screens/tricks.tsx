'use client'

import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { href } from '@/lib/router'
import { TRICKS, TRICK_COUNT } from '@/data/tricks'
import { Chip, ChipRow, PageHeader, PlayButton } from '../ui'

export function TricksScreen() {
  const [group, setGroup] = useState('all')
  const shown = TRICKS.filter((g) => group === 'all' || g.id === group)
  return (
    <>
      <PageHeader title="Trucos del piano" subtitle={`${TRICK_COUNT} trucos para tocar mejor desde hoy.`} back="mas" />
      <ChipRow label="Categoría">
        <Chip active={group === 'all'} onClick={() => setGroup('all')}>
          Todos
        </Chip>
        {TRICKS.map((g) => (
          <Chip key={g.id} active={group === g.id} onClick={() => setGroup(g.id)}>
            {g.title}
          </Chip>
        ))}
      </ChipRow>
      {shown.map((g) => (
        <section key={g.id} aria-labelledby={`g-${g.id}`} className="flex flex-col gap-2">
          <h2 id={`g-${g.id}`} className="text-xl font-extrabold">
            {g.title}
          </h2>
          <ul className="flex flex-col gap-2">
            {g.tricks.map((t) => (
              <li key={t.title} className="flex flex-col gap-2 rounded-2xl border-2 border-foreground bg-card p-4">
                <h3 className="font-bold leading-snug">{t.title}</h3>
                <p className="leading-relaxed text-muted-foreground">{t.text}</p>
                {(t.play || t.link) && (
                  <div className="flex flex-wrap gap-2">
                    {t.play && <PlayButton text={t.play} />}
                    {t.link && (
                      <a href={href(t.link.to)} className="inline-flex h-9 items-center gap-1 rounded-xl border-2 border-foreground bg-secondary px-3 text-sm font-bold text-secondary-foreground">
                        {t.link.label} <ArrowRight className="size-4" aria-hidden />
                      </a>
                    )}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
