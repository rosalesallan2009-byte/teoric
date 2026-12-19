'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { href } from '@/lib/router'
import { CHORD_TYPES, TONES, notesEs, searchChords, type ChordTypeId } from '@/lib/music'
import { btn, Chip, ChipRow, PageHeader } from '../ui'

const saved = { q: '', type: 'all' as ChordTypeId | 'all', tone: -1 }

export function ChordLibrary() {
  const [q, setQ] = useState(saved.q)
  const [type, setType] = useState(saved.type)
  const [tone, setTone] = useState(saved.tone)
  Object.assign(saved, { q, type, tone })

  const results = useMemo(
    () => searchChords(q).filter((c) => (type === 'all' || c.type.id === type) && (tone === -1 || c.rootPc === tone)),
    [q, type, tone],
  )

  const groups = CHORD_TYPES.map((t) => ({ t, chords: results.filter((c) => c.type.id === t.id) })).filter((g) => g.chords.length)

  return (
    <>
      <PageHeader title="Biblioteca de acordes" subtitle="13 tipos en los 12 tonos. Toca un acorde para ver notas, dedos e inversiones." />
      <a href={href('juego-acordes')} className={btn('yellow', 'lg')}>
        🎮 Juego: ¿Cómo se forma este acorde?
      </a>
      <label className="relative block">
        <span className="sr-only">Buscar acorde</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Busca: C, Am, G7, F#m, Bb"
          autoCapitalize="none"
          autoCorrect="off"
          className="h-14 w-full rounded-xl border-2 border-foreground bg-card pl-12 pr-4 text-lg font-semibold placeholder:font-normal placeholder:text-muted-foreground focus:outline-none focus:ring-4 focus:ring-primary"
        />
      </label>
      <div className="flex flex-col gap-2">
        <ChipRow label="Filtrar por tipo">
          <Chip active={type === 'all'} onClick={() => setType('all')}>
            Todos
          </Chip>
          {CHORD_TYPES.map((t) => (
            <Chip key={t.id} active={type === t.id} onClick={() => setType(t.id)}>
              {t.label}
            </Chip>
          ))}
        </ChipRow>
        <ChipRow label="Filtrar por tono">
          <Chip active={tone === -1} onClick={() => setTone(-1)}>
            Todos
          </Chip>
          {TONES.map((t) => (
            <Chip key={t.pc} active={tone === t.pc} onClick={() => setTone(t.pc)}>
              {t.es}
            </Chip>
          ))}
        </ChipRow>
      </div>
      <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">
        {results.length} {results.length === 1 ? 'acorde' : 'acordes'}
      </p>
      {groups.length === 0 && <p className="leading-relaxed">No encontré ese acorde. Prueba con C, Dm, G7 o Bbmaj7.</p>}
      {groups.map(({ t, chords }) => (
        <section key={t.id} aria-labelledby={`tipo-${t.id}`} className="flex flex-col gap-2">
          <h2 id={`tipo-${t.id}`} className="text-lg font-extrabold">
            {t.label}
          </h2>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {chords.map((c) => (
              <li key={c.id}>
                <a href={href(`acorde/${encodeURIComponent(c.id)}`)} className="flex h-full flex-col gap-1 rounded-xl border-2 border-foreground bg-card p-3 active:bg-primary">
                  <span className="font-heading text-2xl font-extrabold leading-none">{c.symbol}</span>
                  <span className="text-sm font-medium leading-snug text-muted-foreground">{notesEs(c.notes)}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  )
}
