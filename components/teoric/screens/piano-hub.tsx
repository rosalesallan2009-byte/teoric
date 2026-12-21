'use client'

import { useState, useRef, useEffect } from 'react'
import { playChord } from '@/lib/audio'

const BLANCAS = ["C","D","E","F","G","A","B"]
const NEGRAS: Record<string,string> = { "C":"C#", "D":"D#", "F":"F#", "G":"G#", "A":"A#" }
const NOMBRE: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Mib","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Lab","A":"La","A#":"Sib","B":"Si" }
const A_LETRA: Record<string,string> = { Do:"C","Do#":"C#",Re:"D",Mib:"Eb",Mi:"E",Fa:"F","Fa#":"F#",Sol:"G",Lab:"Ab",La:"A",Sib:"Bb",Si:"B" }

function midiDeNota(nota:string, octava:number){
  const orden = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
  // Eb -> D#, Bb -> A#, Ab -> G#
  const mapa: Record<string,string> = { Eb:"D#", Bb:"A#", Ab:"G#" }
  const n = mapa[nota] || nota
  return 12 * (octava + 1) + orden.indexOf(n)
}
function midiDeAcorde(codigo:string){
  const raices = ["C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"]
  let idx = 0; let resto = codigo
  for (const r of raices){ if (codigo.startsWith(r)){ const mapa: Record<string,number> = { C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11 }; idx = mapa[r] ?? 0; resto = codigo.slice(r.length); break; } }
  const esMenor = resto.startsWith("m") && !resto.startsWith("maj")
  const base = esMenor ? [0,3,7] : [0,4,7]
  return base.map(s=> 60 + ((idx + s) % 12))
}
function detectarAcorde(notas:string[]){
  if (notas.length === 0) return "Ninguna"
  if (notas.length === 1) return NOMBRE[notas[0]] || notas[0]
  const set = new Set(notas)
  if (set.has("C") && set.has("E") && set.has("G")) return "Do mayor (C)"
  if (set.has("D") && set.has("F#") && set.has("A")) return "Re mayor (D)"
  if (set.has("E") && set.has("G#") && set.has("B")) return "Mi mayor (E)"
  if (set.has("F") && set.has("A") && set.has("C")) return "Fa mayor (F)"
  if (set.has("G") && set.has("B") && set.has("D")) return "Sol mayor (G)"
  if (set.has("A") && set.has("C#") && set.has("E")) return "La mayor (A)"
  if (set.has("A") && set.has("C") && set.has("E")) return "La menor (Am)"
  if (set.has("D") && set.has("F") && set.has("A")) return "Re menor (Dm)"
  if (set.has("E") && set.has("G") && set.has("B")) return "Mi menor (Em)"
  return notas.map(n=>NOMBRE[n]||n).join(" - ")
}

export function PianoHub({ tab, params }: { tab?: string; params?: any }){
  const [tabActiva, setTabActiva] = useState(tab === 'hoja' ? 'hoja' : tab === 'detector' ? 'detector' : 'detector')
  const [seleccionadas, setSeleccionadas] = useState<string[]>([])
  const [sonando, setSonando] = useState("")
  const [progresion, setProgresion] = useState<string[]>([])
  const [octava] = useState(4)
  const ultimaRef = useRef("")
  const sonandoRef = useRef(false)

  // Lee la progresión que viene desde Modos
  useEffect(()=>{
    try{
      const p = JSON.parse(localStorage.getItem("teoric-progresion") || "[]")
      if (Array.isArray(p) && p.length > 0) setProgresion(p)
      if (localStorage.getItem("teoric-autoplay") === "1"){
        localStorage.removeItem("teoric-autoplay")
        if (p.length > 0){
          setSonando(p[0])
          try{ playChord(midiDeAcorde(p[0])) }catch{}
        }
      }
    }catch{}
  },[])

  const tocarSoloSonido = (nota:string, oct:number) => {
    const clave = nota + "-" + oct
    if (clave === ultimaRef.current) return
    ultimaRef.current = clave
    setSonando(NOMBRE[nota] || nota)
    try { playChord([midiDeNota(nota, oct)]) } catch {}
  }
  const sonarBajoDedo = (x:number, y:number) => {
    if (!sonandoRef.current) return
    const el = document.elementFromPoint(x, y)?.closest('[data-nota]') as HTMLElement | null
    if (!el) return
    const nota = el.getAttribute('data-nota')!
    const oct = Number(el.getAttribute('data-octava') || octava)
    tocarSoloSonido(nota, oct)
  }
  const tocarTecla = (nota:string, oct:number) => {
    tocarSoloSonido(nota, oct)
    setSeleccionadas(prev => prev.includes(nota) ? prev.filter(n=>n!==nota) : [...prev, nota])
  }
  const escucharSeleccion = () => {
    if (seleccionadas.length === 0) return
    try { playChord(seleccionadas.map(n=>midiDeNota(n, octava))) } catch {}
  }
  const escucharProgresion = () => {
    progresion.forEach((c, i)=>{
      setTimeout(()=>{
        setSonando(c)
        try{ playChord(midiDeAcorde(c)) }catch{}
      }, i * 700)
    })
  }
  const practicarProgresion = () => {
    // Toca cada acorde de la progresión, uno por uno, para que practiques
    escucharProgresion()
  }
  const quitarProgresion = () => {
    setProgresion([])
    localStorage.removeItem("teoric-progresion")
  }

  const teclasBlancas: { nota:string, oct:number }[] = []
  for (let o = 0; o < 2; o++){ for (const n of BLANCAS) teclasBlancas.push({ nota: n, oct: octava + o }) }
  const acorde = detectarAcorde(seleccionadas)

  return (
    <div className="bg-[#FFF6E5] -mx-4 -mt-4 px-4 pt-4 pb-4 min-h-full">
      {/* TABS - igual que en tu video */}
      <div className="flex gap-2">
        <button onClick={()=>setTabActiva('detector')} className={tabActiva==='detector' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Detector de acordes</button>
        <button onClick={()=>setTabActiva('escalas')} className={tabActiva==='escalas' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Piano y escalas</button>
        <button onClick={()=>setTabActiva('hoja')} className={tabActiva==='hoja' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Hoja con puntos</button>
      </div>

      {/* BANNER DESDE MODOS - igual que en tu video, ya sin encimarse */}
      {progresion.length > 0 && (
        <div className="mt-3 rounded-[24px] border-[3px] border-black bg-yellow-200 p-3">
          <p className="text-center text-sm font-bold text-black">🎹 Desde Modos, toca: {progresion.join(" - ")}</p>
          <p className="mt-1 text-center text-xs text-black/70">Toca esos acordes en el piano de abajo, uno por uno</p>
          {sonando && <p className="mt-1 text-center text-xs font-bold text-black">Sonando: {sonando}...</p>}
          <div className="mt-2 flex gap-2">
            <button onClick={escucharProgresion} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">🔊 Escuchar de nuevo</button>
            <button onClick={practicarProgresion} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">▶ Practicar progresión</button>
            <button onClick={quitarProgresion} className="rounded-full bg-white border px-3 py-2 text-xs font-bold text-black">✕ Quitar</button>
          </div>
        </div>
      )}

      {tabActiva === 'detector' && (
        <>
          <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Piano detector de acordes</h1>
          <p className="mt-1 text-[16px] text-black/60">Presiona teclas y te digo qué acorde formaste.</p>

          <div className="mt-4 flex overflow-hidden rounded-[24px] border-[3px] border-black">
            <div className="flex-1 bg-yellow-400 p-4">
              <p className="text-sm font-bold text-black">Toca</p>
              <p className="text-[22px] leading-tight font-extrabold text-black">Toca 3 teclas</p>
              <p className="mt-1 text-sm font-bold text-black">Prueba Do - Mi - Sol</p>
            </div>
            <div className="flex-1 bg-white p-4">
              <p className="text-sm font-bold text-black">Estás tocando</p>
              <p className="text-[22px] leading-tight font-extrabold text-black">{acorde}</p>
              <p className="mt-1 text-sm font-bold text-black">Teclas: {seleccionadas.length === 0 ? "ninguna" : seleccionadas.map(n=>NOMBRE[n]).join(", ")}</p>
            </div>
          </div>

          <p className="mt-4 text-[16px] text-black/60">Teclas: {seleccionadas.length === 0 ? "ninguna" : seleccionadas.map(n=>NOMBRE[n]).join(", ")}</p>

          {/* PIANO CON GLISSANDO */}
          <div
            className="relative mt-4 flex select-none overflow-hidden rounded-[24px] border-[3px] border-black bg-black p-1"
            style={{ touchAction: 'none' }}
            onPointerDown={(e)=>{
              sonandoRef.current = true
              ultimaRef.current = ""
              const el = (e.target as HTMLElement).closest('[data-nota]') as HTMLElement | null
              if (el){
                const nota = el.getAttribute('data-nota')!
                const oct = Number(el.getAttribute('data-octava') || octava)
                tocarTecla(nota, oct)
              }
            }}
            onPointerMove={(e)=>{ sonarBajoDedo(e.clientX, e.clientY) }}
            onPointerUp={()=>{ sonandoRef.current = false; ultimaRef.current = "" }}
            onPointerCancel={()=>{ sonandoRef.current = false; ultimaRef.current = "" }}
            onPointerLeave={()=>{ sonandoRef.current = false; ultimaRef.current = "" }}
            onContextMenu={(e)=>e.preventDefault()}
          >
            {teclasBlancas.map((t, i) => {
              const activa = seleccionadas.includes(t.nota)
              return <button key={i} data-nota={t.nota} data-octava={t.oct} className={`relative h-[240px] flex-1 rounded-b-[16px] border border-black ${activa ? "bg-yellow-300" : "bg-white"}`} style={{ touchAction: 'none' }} />
            })}
            <div className="pointer-events-none absolute inset-0 flex px-1">
              {teclasBlancas.map((t, i) => {
                const negra = NEGRAS[t.nota]
                return (
                  <div key={i} className="relative flex-1">
                    {negra && i < teclasBlancas.length - 1 && (
                      <button data-nota={negra} data-octava={t.oct} className={`pointer-events-auto absolute -right-[18px] top-0 z-10 h-[140px] w-[36px] rounded-b-[12px] ${seleccionadas.includes(negra) ? "bg-yellow-400" : "bg-neutral-900"}`} style={{ touchAction: 'none' }} />
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <p className="mt-2 text-center text-xs text-black/50">👆 Mantén y desliza para que suenen todas • Toca para agregar al detector</p>

          <div className="mt-4 flex gap-3">
            <button onClick={escucharSeleccion} className="flex-1 rounded-[24px] border-[3px] border-black/20 bg-yellow-200 py-4 text-[20px] font-bold text-black/50 flex items-center justify-center gap-2">🔊 Escuchar</button>
            <button onClick={()=>setSeleccionadas([])} className="flex-1 rounded-[24px] bg-neutral-500 py-4 text-[20px] font-bold text-white flex items-center justify-center gap-2">◇ Limpiar</button>
          </div>
        </>
      )}

      {tabActiva === 'escalas' && (
        <div className="mt-4 rounded-[24px] border-[3px] border-black bg-white p-4">
          <p className="text-xl font-extrabold">Piano y escalas</p>
          <p className="mt-1 text-sm text-black/60">Próximamente: practica escalas con el mismo piano. Por ahora usa Detector.</p>
          <button onClick={()=>setTabActiva('detector')} className="mt-3 rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Ir a Detector</button>
        </div>
      )}
      {tabActiva === 'hoja' && (
        <div className="mt-4 rounded-[24px] border-[3px] border-black bg-white p-4">
          <p className="text-xl font-extrabold">Hoja con puntos</p>
          <p className="mt-1 text-sm text-black/60">Próximamente: partitura con puntos. Por ahora usa Detector.</p>
          <button onClick={()=>setTabActiva('detector')} className="mt-3 rounded-full bg-black px-4 py-2 text-sm font-bold text-white">Ir a Detector</button>
        </div>
      )}
    </div>
  )
}
