'use client'

import { useState, useRef, useEffect } from 'react'
import { playChord } from '@/lib/audio'

const BLANCAS = ["C","D","E","F","G","A","B"]
const NEGRAS: Record<string,string> = { "C":"C#", "D":"D#", "F":"F#", "G":"G#", "A":"A#" }
const NOMBRE: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Re#","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Sol#","A":"La","A#":"La#","B":"Si" }
const ORDEN = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]

const ACORDES_BASE: { nombre:string, notas:string[] }[] = [
  { nombre:"Do mayor (C)", notas:["C","E","G"] },
  { nombre:"Re mayor (D)", notas:["D","F#","A"] },
  { nombre:"Mi mayor (E)", notas:["E","G#","B"] },
  { nombre:"Fa mayor (F)", notas:["F","A","C"] },
  { nombre:"Sol mayor (G)", notas:["G","B","D"] },
  { nombre:"La mayor (A)", notas:["A","C#","E"] },
  { nombre:"Si mayor (B)", notas:["B","D#","F#"] },
  { nombre:"Do menor (Cm)", notas:["C","Eb","G"] },
  { nombre:"Re menor (Dm)", notas:["D","F","A"] },
  { nombre:"Mi menor (Em)", notas:["E","G","B"] },
  { nombre:"Fa menor (Fm)", notas:["F","Ab","C"] },
  { nombre:"Sol menor (Gm)", notas:["G","Bb","D"] },
  { nombre:"La menor (Am)", notas:["A","C","E"] },
  { nombre:"Si menor (Bm)", notas:["B","D","F#"] },
]
const aSostenido = (n:string) => ({ Eb:"D#", Ab:"G#", Bb:"A#" } as Record<string,string>)[n] || n

function midiDeNota(nota:string, octava:number){
  return 12 * (octava + 1) + ORDEN.indexOf(aSostenido(nota))
}
function midiDeAcorde(codigo:string){
  const c = codigo.trim()
  const raices = ["C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"]
  let idx = 0; let resto = c
  for (const r of raices){ if (c.startsWith(r)){ const mapa: Record<string,number> = { C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11 }; idx = mapa[r] ?? 0; resto = c.slice(r.length); break; } }
  const esMenor = resto.startsWith("m") && !resto.startsWith("maj")
  const base = esMenor ? [0,3,7] : [0,4,7]
  return base.map(s=> 60 + ((idx + s) % 12))
}
function notasDeCodigo(codigo:string): string[] {
  const c = codigo.trim()
  const encontrado = ACORDES_BASE.find(a=>{
    const id = a.nombre.match(/\((.*)\)/)?.[1]
    return id === c || a.nombre.startsWith(c + " ") || a.nombre === c
  })
  if (encontrado) return encontrado.notas.map(aSostenido)
  const midis = midiDeAcorde(c)
  return midis.map(m=>ORDEN[m % 12])
}
function detectarAcorde(notas:string[]){
  if (notas.length === 0) return "Ninguna"
  if (notas.length === 1) return NOMBRE[aSostenido(notas[0])] || notas[0]
  const set = new Set(notas.map(aSostenido))
  const exacto = ACORDES_BASE.find(a=> a.notas.length===set.size && a.notas.every(n=>set.has(aSostenido(n))))
  if (exacto) return exacto.nombre
  return notas.map(n=>NOMBRE[aSostenido(n)]||n).join(" - ")
}
function sugerencia(notas:string[]){
  if (notas.length===0 || notas.length>=3) return null
  const set = new Set(notas.map(aSostenido))
  const candidato = ACORDES_BASE.find(a=> [...set].every(n=>a.notas.map(aSostenido).includes(n)))
  if (!candidato) return null
  const faltan = candidato.notas.filter(n=>!set.has(aSostenido(n)))
  if (faltan.length===0) return null
  return { faltan, nombre: candidato.nombre, notas: candidato.notas }
}

export function PianoHub({ tab, params }: { tab?: string; params?: any }){
  const [tabActiva, setTabActiva] = useState(tab === 'hoja' ? 'hoja' : tab === 'detector' ? 'detector' : 'detector')
  const [seleccionadas, setSeleccionadas] = useState<string[]>([])
  const [sonando, setSonando] = useState("")
  const [progresion, setProgresion] = useState<string[]>([])
  const [octava] = useState(4)
  const ultimaRef = useRef("")
  const sonandoRef = useRef(false)
  const timersRef = useRef<number[]>([])
  const [practicando, setPracticando] = useState(false)
  const [paso, setPaso] = useState(0)
  const [bien, setBien] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const yaAvanceRef = useRef(false)
  const yaTocoSoloRef = useRef(false)

  const claveDeMidi = (midi:number) => {
    const nota = ORDEN[midi % 12]
    const oct = Math.floor(midi / 12) - 1
    return nota + "-" + oct
  }

  const tocarProgresionCompleta = (lista:string[]) => {
    timersRef.current.forEach(t=>clearTimeout(t))
    timersRef.current = []
    lista.forEach((c, i)=>{
      const t = window.setTimeout(()=>{
        setSonando(c)
        const midis = midiDeAcorde(c)
        setSeleccionadas(midis.map(claveDeMidi))
        try{ playChord(midis) }catch{}
        if (i === lista.length - 1){
          const t2 = window.setTimeout(()=>{ setSonando(""); setSeleccionadas([]) }, 1500)
          timersRef.current.push(t2)
        }
      }, i * 1500)
      timersRef.current.push(t)
    })
  }

  // CUANDO LLEGAS DESDE MODOS CON "USAR EN PIANO", EL SOLITO TOCA LA PROGRESIÓN
  useEffect(()=>{
    try{
      const p = JSON.parse(localStorage.getItem("teoric-progresion") || "[]")
      if (Array.isArray(p) && p.length > 0){
        setProgresion(p)
        // No esperamos autoplay, siempre toca al llegar
        if (!yaTocoSoloRef.current){
          yaTocoSoloRef.current = true
          localStorage.removeItem("teoric-autoplay")
          setTimeout(()=>tocarProgresionCompleta(p), 800)
        }
      }
    }catch{}
    return ()=>{ timersRef.current.forEach(t=>clearTimeout(t)) }
  },[])

  const claveDe = (nota:string, oct:number) => nota + "-" + oct
  const notasSolo = seleccionadas.map(s=>s.split("-")[0]).map(aSostenido)

  useEffect(()=>{
    if (!practicando || yaAvanceRef.current) return
    if (progresion.length===0) return
    const esperado = notasDeCodigo(progresion[paso]).map(aSostenido).sort()
    const tocado = [...notasSolo].sort()
    if (tocado.length!==esperado.length) return
    if (tocado.join(",")!==esperado.join(",")) return
    yaAvanceRef.current = true
    setBien(true)
    setTimeout(()=>{
      setBien(false)
      yaAvanceRef.current = false
      setSeleccionadas([])
      if (paso + 1 >= progresion.length){
        setTerminado(true)
        setPracticando(false)
      } else {
        setPaso(paso + 1)
      }
    }, 1200)
  },[seleccionadas, practicando, paso, progresion])

  const tocarSoloSonido = (nota:string, oct:number) => {
    const clave = claveDe(nota, oct)
    if (clave === ultimaRef.current) return
    ultimaRef.current = clave
    setSonando(NOMBRE[aSostenido(nota)] || nota)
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
    const clave = claveDe(nota, oct)
    setSeleccionadas(prev => prev.includes(clave) ? prev.filter(n=>n!==clave) : [...prev, clave])
  }
  const escucharSeleccion = () => {
    if (seleccionadas.length === 0) return
    try { playChord(seleccionadas.map(s=>{ const [n,o]=s.split("-"); return midiDeNota(n, Number(o)) })) } catch {}
  }
  const escucharProgresion = () => { tocarProgresionCompleta(progresion) }
  const empezarPractica = () => { setPracticando(true); setPaso(0); setTerminado(false); setBien(false); setSeleccionadas([]); yaAvanceRef.current=false }
  const quitarProgresion = () => {
    timersRef.current.forEach(t=>clearTimeout(t))
    setProgresion([]); setSonando(""); setPracticando(false); setTerminado(false); setSeleccionadas([])
    localStorage.removeItem("teoric-progresion")
  }
  const ponerFaltantes = () => {
    const s = sugerencia(notasSolo)
    if (!s) return
    const faltanClaves = s.faltan.map(n=> claveDe(n, 4))
    const next = [...new Set([...seleccionadas, ...faltanClaves])]
    setSeleccionadas(next)
    try{ playChord(next.map(x=>{ const [n,o]=x.split("-"); return midiDeNota(n, Number(o)) })) }catch{}
  }

  const teclasBlancas: { nota:string, oct:number }[] = []
  for (let o = 0; o < 2; o++){ for (const n of BLANCAS) teclasBlancas.push({ nota: n, oct: octava + o }) }
  const acorde = detectarAcorde(notasSolo)
  const sug = !practicando ? sugerencia(notasSolo) : null
  const actualPractica = practicando ? progresion[paso] : null

  return (
    <div className="bg-[#FFF6E5] -mx-4 -mt-4 px-4 pt-4 pb-4 min-h-full">
      <div className="flex gap-2">
        <button onClick={()=>setTabActiva('detector')} className={tabActiva==='detector' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Detector de acordes</button>
        <button onClick={()=>setTabActiva('escalas')} className={tabActiva==='escalas' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Piano y escalas</button>
        <button onClick={()=>setTabActiva('hoja')} className={tabActiva==='hoja' ? "rounded-full bg-black px-3 py-2 text-[13px] font-bold text-white" : "rounded-full bg-white border px-3 py-2 text-[13px] font-bold text-black"}>Hoja con puntos</button>
      </div>

      {progresion.length > 0 && (
        <div className="mt-3 rounded-[24px] border-[3px] border-black bg-yellow-200 p-3">
          <p className="text-center text-sm font-bold text-black">🎹 Desde Modos, toca: {progresion.join(" - ")}</p>
          <p className="mt-1 text-center text-xs text-black/70">Toca esos acordes en el piano de abajo, uno por uno</p>
          {sonando && <p className="mt-1 text-center text-xs font-bold text-black">Sonando: {sonando}...</p>}
          <div className="mt-2 flex gap-2">
            <button onClick={escucharProgresion} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">🔊 Escuchar de nuevo</button>
            <button onClick={empezarPractica} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">▶ Practicar progresión</button>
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
              {practicando && actualPractica ? (
                <>
                  <p className="text-sm font-bold text-black">{paso + 1} de {progresion.length} • Toca</p>
                  {bien ? <p className="text-[22px] leading-tight font-extrabold text-black">¡Bien! ✅</p> : <p className="text-[22px] leading-tight font-extrabold text-black">{actualPractica}</p>}
                  <p className="mt-1 text-sm font-bold text-black">{notasDeCodigo(actualPractica).map(n=>NOMBRE[n]).join(" - ")}</p>
                  <button onClick={()=>{ try{ playChord(midiDeAcorde(actualPractica)) }catch{} }} className="mt-2 rounded-full bg-white px-3 py-1 text-xs font-bold text-black border-2 border-black">🔊 Escuchar</button>
                  <button onClick={()=>setPracticando(false)} className="mt-1 block text-xs font-bold underline">Salir</button>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold text-black">Toca</p>
                  <p className="text-[22px] leading-tight font-extrabold text-black">Toca 3 teclas</p>
                  <p className="mt-1 text-sm font-bold text-black">Prueba Do - Mi - Sol</p>
                </>
              )}
            </div>
            <div className="flex-1 bg-white p-4">
              <p className="text-sm font-bold text-black">Estás tocando</p>
              <p className="text-[22px] leading-tight font-extrabold text-black">{acorde}</p>
              <p className="mt-1 text-sm font-bold text-black">Teclas: {seleccionadas.length === 0 ? "ninguna" : notasSolo.map(n=>NOMBRE[n]).join(", ")}</p>
              {sug && (
                <>
                  <p className="mt-2 text-xs font-bold text-black">Agrega <b>{sug.faltan.map(n=>NOMBRE[n]).join(" y ")}</b> y tendrás <b>{sug.nombre}</b></p>
                  <button onClick={ponerFaltantes} className="mt-1 rounded-full bg-yellow-400 px-2 py-1 text-[11px] font-bold text-black border-2 border-black">+ Poner la nota</button>
                </>
              )}
            </div>
          </div>

          <p className="mt-4 text-[16px] text-black/60">Teclas: {seleccionadas.length === 0 ? "ninguna" : notasSolo.map(n=>NOMBRE[n]).join(", ")}</p>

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
              const activa = seleccionadas.includes(claveDe(t.nota, t.oct))
              return <button key={i} data-nota={t.nota} data-octava={t.oct} className={`relative h-[240px] flex-1 rounded-b-[16px] border border-black ${activa ? "bg-yellow-300" : "bg-white"}`} style={{ touchAction: 'none' }} />
            })}
            <div className="pointer-events-none absolute inset-0 flex px-1">
              {teclasBlancas.map((t, i) => {
                const negra = NEGRAS[t.nota]
                return (
                  <div key={i} className="relative flex-1">
                    {negra && i < teclasBlancas.length - 1 && (
                      <button data-nota={negra} data-octava={t.oct} className={`pointer-events-auto absolute top-0 z-10 h-[140px] rounded-b-[12px] ${seleccionadas.includes(claveDe(negra, t.oct)) ? "bg-yellow-400" : "bg-neutral-900"}`} style={{ touchAction: 'none', left: '70%', width: '60%' }} />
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

          {terminado && (
            <div className="mt-3 rounded-xl border-2 border-black bg-green-300 p-4 text-center">
              <p className="text-lg font-extrabold text-black">¡Lo lograste! 🎉 ¡Muy bien!</p>
              <p className="text-sm font-bold text-black">Tocaste: {progresion.join(" - ")}</p>
              <button onClick={empezarPractica} className="mt-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-white">🔁 Practicar otra vez</button>
            </div>
          )}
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
