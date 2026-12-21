'use client'

import { useState, useRef } from 'react'
import { playChord } from '@/lib/audio'

const BLANCAS = ["C","D","E","F","G","A","B"]
const NEGRAS: Record<string,string> = { "C":"C#", "D":"D#", "F":"F#", "G":"G#", "A":"A#" }
const NOMBRE: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Mib","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Lab","A":"La","A#":"Sib","B":"Si" }

function midiDeNota(nota:string, octava:number){
  const orden = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
  return 12 * (octava + 1) + orden.indexOf(nota)
}

export function PianoHub({ tab }: { tab?: string; params?: any }){
  const [octava, setOctava] = useState(4)
  const [notaActiva, setNotaActiva] = useState("")
  const [mostrarNombres, setMostrarNombres] = useState(true)
  const ultimaRef = useRef("")

  const tocar = (nota:string, oct:number) => {
    const clave = nota + "-" + oct
    if (clave === ultimaRef.current) return
    ultimaRef.current = clave
    setNotaActiva(nota)
    try { playChord([midiDeNota(nota, oct)]) } catch {}
    setTimeout(()=> { if (ultimaRef.current === clave) setNotaActiva("") }, 400)
  }

  // ESTO ES LO QUE HACE QUE SUENE AL DESLIZAR
  const sonarBajoDedo = (e: React.PointerEvent | React.TouchEvent) => {
    let x = 0, y = 0
    if ("clientX" in e) { x = e.clientX; y = e.clientY }
    else if (e.touches && e.touches[0]) { x = e.touches[0].clientX; y = e.touches[0].clientY }
    const el = document.elementFromPoint(x, y)?.closest('[data-nota]') as HTMLElement | null
    if (!el) return
    const nota = el.getAttribute('data-nota')!
    const oct = Number(el.getAttribute('data-octava') || octava)
    tocar(nota, oct)
  }

  const teclasBlancas: { nota:string, oct:number }[] = []
  for (let o = 0; o < 2; o++){
    for (const n of BLANCAS) teclasBlancas.push({ nota: n, oct: octava + o })
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold px-1">🎹 Piano</h1>
      <p className="px-1 text-sm text-white/60">Toca o desliza tu dedo por las teclas 🎶</p>

      <div className="mt-3 rounded-[28px] bg-neutral-900 p-3">
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={()=>setOctava(o=>Math.max(2, o-1))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">◀ Octava</button>
          <button onClick={()=>setOctava(4)} className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black">Octava {octava}</button>
          <button onClick={()=>setOctava(o=>Math.min(6, o+1))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">Octava ▶</button>
        </div>
        <div className="mt-2 flex justify-center">
          <button onClick={()=>setMostrarNombres(!mostrarNombres)} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white">{mostrarNombres ? "Ocultar nombres" : "Mostrar nombres"}</button>
        </div>

        <p className="mt-3 text-center text-sm font-extrabold text-yellow-400">
          {notaActiva ? `Sonando: ${NOMBRE[notaActiva] || notaActiva}` : "Pon tu dedo y desliza 👆➡️"}
        </p>

        {/* PIANO - MISMO DISEÑO, SOLO CON GLISSANDO */}
        <div
          className="relative mt-3 flex select-none overflow-hidden rounded-2xl bg-black p-1"
          style={{ touchAction: 'none' }}
          onPointerDown={(e)=>{ ultimaRef.current = ""; sonarBajoDedo(e) }}
          onPointerMove={(e)=>{ if (e.buttons > 0) sonarBajoDedo(e) }}
          onTouchMove={(e)=>{ sonarBajoDedo(e) }}
          onPointerUp={()=>{ ultimaRef.current = "" }}
          onPointerLeave={()=>{ ultimaRef.current = "" }}
          onContextMenu={(e)=>e.preventDefault()}
        >
          {teclasBlancas.map((t, i) => (
            <button
              key={i}
              data-nota={t.nota}
              data-octava={t.oct}
              className={`relative h-48 flex-1 rounded-b-xl border-2 border-black text-xs font-extrabold ${notaActiva === t.nota ? "bg-yellow-300" : "bg-white"}`}
              style={{ touchAction: 'none' }}
            >
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-black">{mostrarNombres ? NOMBRE[t.nota] : ""}</span>
            </button>
          ))}

          <div className="pointer-events-none absolute inset-x-1 top-1 bottom-1 flex">
            {teclasBlancas.map((t, i) => {
              const negra = NEGRAS[t.nota]
              return (
                <div key={i} className="relative flex-1">
                  {negra && i < teclasBlancas.length - 1 && (
                    <button
                      data-nota={negra}
                      data-octava={t.oct}
                      className={`pointer-events-auto absolute -right-[22px] top-0 z-10 h-28 w-[44px] rounded-b-xl border-2 border-black text-[10px] font-extrabold ${notaActiva === negra ? "bg-yellow-400 text-black" : "bg-neutral-900 text-white"}`}
                      style={{ touchAction: 'none' }}
                    >
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2">{mostrarNombres ? NOMBRE[negra] : ""}</span>
                    </button>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <p className="mt-3 text-center text-xs text-white/50">👆 Mantén presionado y desliza para que suenen todas • Blancas y negras</p>
      </div>
    </div>
  )
}
