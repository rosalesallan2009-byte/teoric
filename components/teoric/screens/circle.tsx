'use client'
import { useRef, useState } from 'react'

const TONOS = ['Do','Sol','Re','La','Mi','Si','Fa#','Do#','Sol#','Re#','La#','Fa']
const SOSTENIDOS = [0,1,2,3,4,5,6,7,3,4,5,6]

export function CircleScreen() {
  const [seleccion, setSeleccion] = useState(0)
  const [rotacion, setRotacion] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const arrastrando = useRef(false)
  const ultimoAngulo = useRef(0)

  const angulo = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect()
    const x = e.clientX - (r.left + r.width / 2)
    const y = e.clientY - (r.top + r.height / 2)
    return Math.atan2(y, x) * 180 / Math.PI
  }

  return (
    <div>
      <h1 className="text-3xl font-black">Círculo de quintas</h1>
      <p className="text-muted-foreground mt-1">Gíralo con el dedo o toca un tono.</p>

      <div
        ref={ref}
        className="relative mx-auto mt-6 aspect-square w-full max-w-sm touch-none select-none rounded-full border-2 border-foreground bg-white"
        onPointerDown={(e) => { arrastrando.current = true; ultimoAngulo.current = angulo(e); (e.target as HTMLElement).setPointerCapture(e.pointerId) }}
        onPointerMove={(e) => {
          if (!arrastrando.current) return
          const a = angulo(e)
          let diff = a - ultimoAngulo.current
          if (diff > 180) diff -= 360
          if (diff < -180) diff += 360
          setRotacion(r => r + diff)
          ultimoAngulo.current = a
        }}
        onPointerUp={() => {
          arrastrando.current = false
          const idx = Math.round(((-rotacion % 360) + 360) % 360 / 30) % 12
          setSeleccion(idx)
          setRotacion(-idx * 30)
        }}
      >
        {TONOS.map((t, i) => {
          const a = (i * 30 + rotacion - 90) * Math.PI / 180
          const x = 50 + 42 * Math.cos(a)
          const y = 50 + 42 * Math.sin(a)
          const activo = i === seleccion
          return (
            <button
              key={t}
              onClick={() => { setSeleccion(i); setRotacion(-i * 30) }}
              className={`absolute flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 text-lg font-bold ${activo ? 'bg-yellow-400 border-black' : 'bg-[#FFF8E7] border-black'}`}
              style={{ left: `${x}%`, top: `${y}%` }}
            >{t}</button>
          )
        })}
        <div className="absolute left-1/2 top-1/2 flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-yellow-400 border-2 border-black">
          <span className="text-4xl font-black">{TONOS[seleccion]}</span>
          <span className="text-sm font-bold">{SOSTENIDOS[seleccion]} #</span>
        </div>
      </div>
    </div>
  )
}
