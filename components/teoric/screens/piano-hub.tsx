'use client'

import { useState, useRef } from 'react'
import { playChord } from '@/lib/audio'

// Notas blancas y negras
const BLANCAS = ["C","D","E","F","G","A","B"]
const NEGRAS: Record<string,string> = { "C":"C#", "D":"D#", "F":"F#", "G":"G#", "A":"A#" }

const NOMBRE: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Mib","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Lab","A":"La","A#":"Sib","B":"Si" }

function midiDeNota(nota:string, octava:number){
  const orden = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
  return 12 * (octava + 1) + orden.indexOf(nota)
}

export function PianoHub({ tab }: { tab?: string; params?: any }){
  const [octava, setOctava] = useState(4)
  const [dedoAbajo, setDedoAbajo] = useState(false)
  const [ultimaNota, setUltimaNota] = useState("")
  const [notaActiva, setNotaActiva] = useState("")
  const [mostrarNombres, setMostrarNombres] = useState(true)

  const tocar = (nota:string) => {
    const clave = nota + octava
    if (clave === ultimaNota && dedoAbajo) return
    setUltimaNota(clave)
    setNotaActiva(nota)
    try { playChord([midiDeNota(nota, octava)]) } catch {}
    setTimeout(()=> setNotaActiva(""), 300)
  }

  const empezar = (nota:string) => {
    setDedoAbajo(true)
    setUltimaNota("")
    tocar(nota)
  }
  const pasarPor = (nota:string) => {
    if (dedoAbajo) tocar(nota)
  }
  const terminar = () => {
    setDedoAbajo(false)
    setUltimaNota("")
  }

  // 2 octavas = 14 blancas
  const teclasBlancas: string[] = []
  for (let o = 0; o < 2; o++){
    for (const n of BLANCAS) teclasBlancas.push(n)
  }

  return (
    <div onPointerUp={terminar} onPointerLeave={terminar}>
      <h1 className="text-2xl font-extrabold px-1">🎹 Piano</h1>
      <p className="px-1 text-sm text-white/60">Desliza tu dedo por las teclas para tocar glissando, como en los videos 🎶</p>

      <div className="mt-3 rounded-[28px] bg-neutral-900 p-3">
        {/* Controles */}
        <div className="flex flex-wrap justify-center gap-2">
          <button onClick={()=>setOctava(o=>Math.max(2, o-1))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">◀ Octava {octava}</button>
          <button onClick={()=>setOctava(4)} className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black">Octava {octava}</button>
          <button onClick={()=>setOctava(o=>Math.min(6, o+1))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">Octava {octava} ▶</button>
        </div>
        <div className="mt-2 flex justify-center">
          <button onClick={()=>setMostrarNombres(!mostrarNombres)} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white">{mostrarNombres ? "Ocultar nombres" : "Mostrar nombres"}</button>
        </div>

        <p className="mt-3 text-center text-sm font-extrabold text-yellow-400">
          {notaActiva ? `Sonando: ${NOMBRE[notaActiva] || notaActiva}` : "Pon tu dedo y desliza 👆➡️"}
        </p>

        {/* PIANO CON GLISSANDO */}
        <div
          className="relative mt-3 flex select-none overflow-hidden rounded-2xl bg-black p-1"
          style={{ touchAction: 'none' }}
          onPointerUp={terminar}
          onPointerLeave={terminar}
          onContextMenu={(e)=>e.preventDefault()}
        >
          {/* Teclas blancas */}
          {teclasBlancas.map((nota, i) => {
            const oct = octava + Math.floor(i / 7)
            const esActiva = notaActiva === nota
            return (
              <button
                key={i}
                onPointerDown={(e)=>{ e.preventDefault(); empezar(nota) }}
                onPointerEnter={()=>pasarPor(nota)}
                onPointerUp={terminar}
                className={`relative h-48 flex-1 rounded-b-xl border-2 border-black text-xs font-extrabold transition-colors ${esActiva ? "bg-yellow-300" : "bg-white"}`}
                style={{ touchAction: 'none' }}
              >
                <span className="absolute bottom-2 left-1/2 -translate-x-1/2 text-black">
                  {mostrarNombres ? NOMBRE[nota] : ""}
                </span>
              </button>
            )
          })}

          {/* Teclas negras */}
          <div className="pointer-events-none absolute inset-x-1 top-1 bottom-1 flex">
            {teclasBlancas.map((nota, i) => {
              const negra = NEGRAS[nota]
              return (
                <div key={i} className="relative flex-1">
                  {negra && i < teclasBlancas.length - 1 && (
                    <button
                      onPointerDown={(e)=>{ e.preventDefault(); e.stopPropagation(); empezar(negra) }}
                      onPointerEnter={()=>pasarPor(negra)}
                      onPointerUp={terminar}
                      className={`pointer-events-auto absolute -right-[22px] top-0 z-10 h-28 w-[44px] rounded-b-xl border-2 border-black text-[10px] font-extrabold transition-colors ${notaActiva === negra ? "bg-yellow-400 text-black" : "bg-neutral-900 text-white"}`}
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

        <p className="mt-3 text-center text-xs text-white/50">👆 Mantén presionado y desliza para que suenen todas las teclas • Funciona en blancas y negras</p>

        {/* Acordes rápidos para probar glissando */}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {["Do","Re","Mi","Fa","Sol","La","Si"].map(n => (
            <button key={n} onClick={()=>{ const mapa: Record<string,string> = { Do:"C", Re:"D", Mi:"E", Fa:"F", Sol:"G", La:"A", Si:"B" }; tocar(mapa[n]) }} className="rounded-full bg-neutral-800 px-3 py-2 text-xs font-bold text-white">{n}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
