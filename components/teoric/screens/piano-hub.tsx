'use client'

import { useState, useRef, useEffect } from 'react'
import { playChord } from '@/lib/audio'

const BLANCAS = ["C","D","E","F","G","A","B"]
const NEGRAS: Record<string,string> = { "C":"C#", "D":"D#", "F":"F#", "G":"G#", "A":"A#" }
const NOMBRE: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Re#","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Sol#","A":"La","A#":"La#","B":"Si" }
const ORDEN = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
const NOMBRE_ES: Record<string,string> = { "C":"Do","C#":"Do#","D":"Re","D#":"Re#","E":"Mi","F":"Fa","F#":"Fa#","G":"Sol","G#":"Sol#","A":"La","A#":"La#","B":"Si" }
const aSostenido = (n:string) => ({ Eb:"D#", Ab:"G#", Bb:"A#" } as Record<string,string>)[n] || n

const PATRONES: { sufijo:string, sufijoEs:string, intervalos:number[] }[] = [
  { sufijo:"", sufijoEs:"mayor", intervalos:[0,4,7] },
  { sufijo:"m", sufijoEs:"menor", intervalos:[0,3,7] },
  { sufijo:"7", sufijoEs:"7", intervalos:[0,4,7,10] },
  { sufijo:"maj7", sufijoEs:"maj7", intervalos:[0,4,7,11] },
  { sufijo:"m7", sufijoEs:"m7", intervalos:[0,3,7,10] },
  { sufijo:"mMaj7", sufijoEs:"mMaj7", intervalos:[0,3,7,11] },
  { sufijo:"dim", sufijoEs:"disminuido", intervalos:[0,3,6] },
  { sufijo:"dim7", sufijoEs:"dim7", intervalos:[0,3,6,9] },
  { sufijo:"m7b5", sufijoEs:"m7b5", intervalos:[0,3,6,10] },
  { sufijo:"aug", sufijoEs:"aumentado", intervalos:[0,4,8] },
  { sufijo:"aug7", sufijoEs:"aug7", intervalos:[0,4,8,10] },
  { sufijo:"sus2", sufijoEs:"sus2", intervalos:[0,2,7] },
  { sufijo:"sus4", sufijoEs:"sus4", intervalos:[0,5,7] },
  { sufijo:"7sus4", sufijoEs:"7sus4", intervalos:[0,5,7,10] },
  { sufijo:"6", sufijoEs:"6", intervalos:[0,4,7,9] },
  { sufijo:"m6", sufijoEs:"m6", intervalos:[0,3,7,9] },
  { sufijo:"add9", sufijoEs:"add9", intervalos:[0,4,7,2] },
  { sufijo:"madd9", sufijoEs:"madd9", intervalos:[0,3,7,2] },
  { sufijo:"9", sufijoEs:"9", intervalos:[0,4,7,10,2] },
  { sufijo:"maj9", sufijoEs:"maj9", intervalos:[0,4,7,11,2] },
  { sufijo:"m9", sufijoEs:"m9", intervalos:[0,3,7,10,2] },
]

type AcordeDef = { nombre:string, codigo:string, notas:string[] }
const TODOS_LOS_ACORDES: AcordeDef[] = []
for (let r=0;r<12;r++){
  const root = ORDEN[r]
  const rootEs = NOMBRE_ES[root]
  for (const p of PATRONES){
    const notas = p.intervalos.map(s=>ORDEN[(r+s)%12])
    const codigo = root + p.sufijo
    const nombre = rootEs + " " + p.sufijoEs + " (" + codigo + ")"
    TODOS_LOS_ACORDES.push({ nombre, codigo, notas })
  }
}

function midiDeNota(nota:string, octava:number){
  return 12 * (octava + 1) + ORDEN.indexOf(aSostenido(nota))
}
function midiDeAcorde(codigo:string){
  const c = codigo.trim()
  const def = TODOS_LOS_ACORDES.find(a=>a.codigo.toLowerCase()===c.toLowerCase())
  if (def){
    const rootPc = ORDEN.indexOf(aSostenido(def.notas[0]))
    const baseMidi = 60 + rootPc
    const intervalos = def.notas.map(n=> (ORDEN.indexOf(n) - rootPc + 12) % 12)
    let res:number[] = []
    const es9 = c.endsWith("9") && !c.endsWith("add9") && !c.endsWith("madd9")
    intervalos.forEach((iv, i)=>{
      if (es9 && i===intervalos.length-1) res.push(baseMidi + iv + 12)
      else res.push(baseMidi + iv)
    })
    if (c.endsWith("add9") || c.endsWith("madd9")) res = res.map((m,i)=> i===res.length-1 ? m+12 : m)
    return res
  }
  const raices = ["C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"]
  let idx = 0; let resto = c
  for (const r of raices){ if (c.startsWith(r)){ const mapa: Record<string,number> = { C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11 }; idx = mapa[r] ?? 0; resto = c.slice(r.length); break; } }
  const esMenor = resto.startsWith("m") && !resto.startsWith("maj")
  const base = esMenor ? [0,3,7] : [0,4,7]
  return base.map(s=> 60 + ((idx + s) % 12))
}
function notasDeCodigo(codigo:string): string[] {
  const c = codigo.trim()
  const def = TODOS_LOS_ACORDES.find(a=>a.codigo.toLowerCase()===c.toLowerCase())
  if (def) return def.notas
  const midis = midiDeAcorde(c)
  return midis.map(m=>ORDEN[m % 12])
}
function detectarAcorde(notas:string[]){
  if (notas.length === 0) return "Ninguna"
  const unicas = [...new Set(notas.map(aSostenido))]
  if (unicas.length === 1) return NOMBRE[unicas[0]] || unicas[0]
  if (unicas.length === 2) return "Casi, te falta 1"
  const exacto = TODOS_LOS_ACORDES.find(a=> a.notas.length===unicas.length && a.notas.every(n=>unicas.includes(n)))
  if (exacto) return exacto.nombre
  return "No es un acorde"
}
function sugerencia(notas:string[]){
  const unicas = [...new Set(notas.map(aSostenido))]
  if (unicas.length !== 1) return null
  const set = new Set(unicas)
  const candidatos = TODOS_LOS_ACORDES.filter(a=> [...set].every(n=>a.notas.includes(n)) && a.notas.length > set.size)
  if (candidatos.length===0) return null
  candidatos.sort((a,b)=>a.notas.length-b.notas.length)
  const candidato = candidatos[0]
  const faltan = candidato.notas.filter(n=>!set.has(n))
  return { faltan, nombre: candidato.nombre, notas: candidato.notas }
}

// ESCALAS
function escalaDe(tono:string, tipo:string){
  const root = ORDEN.indexOf(tono)
  let intervalos:number[] = []
  let nombreTipo = "mayor"
  if (tipo==="Mayor"){ intervalos=[0,2,4,5,7,9,11,12]; nombreTipo="mayor" }
  if (tipo==="Menor natural"){ intervalos=[0,2,3,5,7,8,10,12]; nombreTipo="menor natural" }
  if (tipo==="Pentatónica"){ intervalos=[0,2,4,7,9,12]; nombreTipo="pentatónica" }
  const notas = intervalos.map(s=>ORDEN[(root+s)%12])
  return { notas, nombreTipo, pcs: [...new Set(notas)] }
}

export function PianoHub({ tab, params }: { tab?: string; params?: any }){
  const [tabActiva, setTabActiva] = useState(tab === 'hoja' ? 'hoja' : tab === 'detector' ? 'detector' : 'detector')
  const [seleccionadas, setSeleccionadas] = useState<string[]>([])
  const [sonando, setSonando] = useState("")
  const [progresion, setProgresion] = useState<string[]>([])
  const [octava] = useState(4)
  const timersRef = useRef<number[]>([])
  const [practicando, setPracticando] = useState(false)
  const [paso, setPaso] = useState(0)
  const [bien, setBien] = useState(false)
  const [terminado, setTerminado] = useState(false)
  const yaAvanceRef = useRef(false)

  // Piano y escalas
  const [tonoEscala, setTonoEscala] = useState("C")
  const [tipoEscala, setTipoEscala] = useState("Mayor")
  // Hoja con puntos
  const [tonoHoja, setTonoHoja] = useState("D")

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

  useEffect(()=>{
    try{
      const p = JSON.parse(localStorage.getItem("teoric-progresion") || "[]")
      if (Array.isArray(p) && p.length > 0){
        setProgresion(p)
        if (localStorage.getItem("teoric-autoplay") === "1"){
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
    const tocado = [...new Set(notasSolo)].sort()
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

  const tocarTecla = (nota:string, oct:number) => {
    setSonando(NOMBRE[aSostenido(nota)] || nota)
    try { playChord([midiDeNota(nota, oct)]) } catch {}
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
    localStorage.removeItem("teoric-autoplay")
  }
  const ponerFaltantes = () => {
    const s = sugerencia(notasSolo)
    if (!s) return
    const faltanClaves = s.faltan.map(n=>{
      const ya = seleccionadas.find(x=>x.startsWith(n+"-"))
      if (ya) return ya
      return claveDe(n, 4)
    })
    const next = [...new Set([...seleccionadas, ...faltanClaves])]
    setSeleccionadas(next)
    try{ playChord(next.map(x=>{ const [n,o]=x.split("-"); return midiDeNota(n, Number(o)) })) }catch{}
  }

  const teclasBlancas: { nota:string, oct:number }[] = []
  for (let o = 0; o < 2; o++){ for (const n of BLANCAS) teclasBlancas.push({ nota: n, oct: octava + o }) }
  const acorde = detectarAcorde(notasSolo)
  const sug = !practicando ? sugerencia(notasSolo) : null
  const actualPractica = practicando ? progresion[paso] : null

  // Datos para escalas y hoja
  const esc = escalaDe(tonoEscala, tipoEscala)
  const escHoja = escalaDe(tonoHoja, "Mayor")

  const tocarEscala = (notas:string[]) => {
    timersRef.current.forEach(t=>clearTimeout(t))
    timersRef.current = []
    const rootPc = ORDEN.indexOf(tonoEscala)
    // Toca desde Do4 hacia arriba, con la octava correcta
    notas.forEach((n, i)=>{
      const t = window.setTimeout(()=>{
        let midi = 60 + ((ORDEN.indexOf(n) - 0 + 12) % 12)
        // Si la nota es menor que el tono y no es la primera, súbela una octava para que suene en orden
        // Simple: toca en orden ascendente desde el tono
        const base = 60 + rootPc
        const intervalo = (ORDEN.indexOf(n) - rootPc + 12) % 12
        const octavaExtra = i===notas.length-1 && notas.length>1 ? 1 : 0
        // Para la última nota (tónica arriba), +12
        let m = base + intervalo
        if (i===notas.length-1) m = base + 12
        try{ playChord([m]) }catch{}
        setSonando(NOMBRE[n] || n)
      }, i * 600)
      timersRef.current.push(t)
    })
  }

  // Piano con puntos rojos, como en tu video: 1 octava Do-Si + Do final
  const PianoConPuntos = ({ pcs, titulo }: { pcs:string[], titulo?:string }) => {
    const blancasOctava = ["C","D","E","F","G","A","B","C"]
    return (
      <div className="relative flex select-none overflow-hidden rounded-[20px] border-[2px] border-black bg-black p-1">
        {blancasOctava.map((n, i) => {
          const enEscala = pcs.includes(n)
          return (
            <div key={i} className="relative flex-1 h-[180px] bg-white rounded-b-[14px] border border-black flex flex-col justify-end items-center pb-2">
              {enEscala && <div className="w-[28px] h-[28px] rounded-full bg-red-500 border-2 border-white shadow flex items-center justify-center"><span className="text-[8px] font-bold text-white">{NOMBRE[n]}</span></div>}
              {!enEscala && <span className="text-[10px] text-black/40 font-bold">{NOMBRE[n]}</span>}
              {enEscala && <span className="mt-1 text-[10px] font-bold text-black">{NOMBRE[n]}</span>}
            </div>
          )
        })}
        <div className="pointer-events-none absolute inset-0 flex px-1">
          {blancasOctava.map((n, i) => {
            const negra = NEGRAS[n]
            return (
              <div key={i} className="relative flex-1">
                {negra && i < blancasOctava.length - 1 && (
                  <div className="absolute top-0 z-10 h-[110px] rounded-b-[10px] bg-neutral-900 flex flex-col justify-end items-center pb-2" style={{ left: '70%', width: '60%' }}>
                    {pcs.includes(negra) && <div className="w-[26px] h-[26px] rounded-full bg-red-500 border-2 border-white shadow flex items-center justify-center"><span className="text-[7px] font-bold text-white">{NOMBRE[negra]}</span></div>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const todosTonos = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
  const tonosHoja = ["C","D","E","F","G","A","B"]

  return (
    <div className="bg-[#FFF6E5] -mx-4 -mt-4 px-4 pt-4 pb-4 min-h-full">
      <div className="flex rounded-[999px] border-[2px] border-black bg-white p-1">
        <button onClick={()=>setTabActiva('detector')} className={tabActiva==='detector' ? "flex-1 rounded-[999px] bg-black px-2 py-2 text-[16px] leading-[1.1] font-bold text-white text-center" : "flex-1 rounded-[999px] bg-white px-2 py-2 text-[16px] leading-[1.1] font-bold text-black text-center"}>Detector<br/>de acordes</button>
        <button onClick={()=>setTabActiva('escalas')} className={tabActiva==='escalas' ? "flex-1 rounded-[999px] bg-black px-2 py-2 text-[16px] leading-[1.1] font-bold text-white text-center" : "flex-1 rounded-[999px] bg-white px-2 py-2 text-[16px] leading-[1.1] font-bold text-black text-center"}>Piano y<br/>escalas</button>
        <button onClick={()=>setTabActiva('hoja')} className={tabActiva==='hoja' ? "flex-1 rounded-[999px] bg-black px-2 py-2 text-[16px] leading-[1.1] font-bold text-white text-center" : "flex-1 rounded-[999px] bg-white px-2 py-2 text-[16px] leading-[1.1] font-bold text-black text-center"}>Hoja con<br/>puntos</button>
      </div>

      {progresion.length > 0 && tabActiva==='detector' && (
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
              <p className="mt-1 text-sm font-bold text-black">Teclas: {seleccionadas.length === 0 ? "ninguna" : [...new Set(notasSolo)].map(n=>NOMBRE[n]).join(", ")}</p>
              {sug && (
                <>
                  <p className="mt-2 text-xs font-bold text-black">Agrega <b>{sug.faltan.map(n=>NOMBRE[n]).join(" y ")}</b> y tendrás <b>{sug.nombre}</b></p>
                  <button onClick={ponerFaltantes} className="mt-1 rounded-full bg-yellow-400 px-2 py-1 text-[11px] font-bold text-black border-2 border-black">+ Poner la nota</button>
                </>
              )}
            </div>
          </div>
          <p className="mt-4 text-[16px] text-black/60">Teclas: {seleccionadas.length === 0 ? "ninguna" : [...new Set(notasSolo)].map(n=>NOMBRE[n]).join(", ")}</p>
          <div className="relative mt-4 flex select-none overflow-hidden rounded-[24px] border-[3px] border-black bg-black p-1">
            {teclasBlancas.map((t, i) => {
              const activa = seleccionadas.includes(claveDe(t.nota, t.oct))
              return <button key={i} onClick={()=>tocarTecla(t.nota, t.oct)} className={`relative h-[240px] flex-1 rounded-b-[16px] border border-black ${activa ? "bg-yellow-300" : "bg-white"}`} />
            })}
            <div className="pointer-events-none absolute inset-0 flex px-1">
              {teclasBlancas.map((t, i) => {
                const negra = NEGRAS[t.nota]
                return (
                  <div key={i} className="relative flex-1">
                    {negra && i < teclasBlancas.length - 1 && (
                      <button onClick={()=>tocarTecla(negra, t.oct)} className={`pointer-events-auto absolute top-0 z-10 h-[140px] rounded-b-[12px] ${seleccionadas.includes(claveDe(negra, t.oct)) ? "bg-yellow-400" : "bg-neutral-900"}`} style={{ left: '70%', width: '60%' }} />
                    )}
                  </div>
                )
              })}
            </div>
          </div>
          <p className="mt-2 text-center text-xs text-black/50">Toca para agregar al detector</p>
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
        <>
          <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Piano y escalas</h1>
          <p className="mt-1 text-[16px] text-black/60">Elige un tono. Los puntos rojos son las notas de su escala.</p>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {todosTonos.map(t=>(
              <button key={t} onClick={()=>setTonoEscala(t)} className={tonoEscala===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{NOMBRE[t]}</button>
            ))}
          </div>
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
            {["Mayor","Menor natural","Pentatónica"].map(t=>(
              <button key={t} onClick={()=>setTipoEscala(t)} className={tipoEscala===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{t}</button>
            ))}
          </div>

          <div className="mt-4 rounded-[20px] border-[2px] border-black bg-white p-4">
            <p className="text-[13px] font-bold text-black/60">Escala {esc.nombreTipo} de {NOMBRE[tonoEscala]}</p>
            <p className="mt-1 text-[24px] leading-tight font-extrabold text-black">{esc.notas.map(n=>NOMBRE[n]).join(" - ")}</p>
          </div>

          <div className="mt-3">
            <PianoConPuntos pcs={esc.pcs} />
          </div>

          <button onClick={()=>tocarEscala(esc.notas)} className="mt-4 w-full rounded-[24px] bg-yellow-400 border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">▶ Tocar mi escala</button>
        </>
      )}

      {tabActiva === 'hoja' && (
        <>
          <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Truco: Hoja con puntos</h1>
          <p className="mt-1 text-[16px] text-black/60">Elige un tono y te marco su escala mayor.</p>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {tonosHoja.map(t=>(
              <button key={t} onClick={()=>setTonoHoja(t)} className={tonoHoja===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{NOMBRE[t]}</button>
            ))}
          </div>

          <p className="mt-4 text-[13px] font-bold tracking-wide text-black/60">ESCALA DE {NOMBRE[tonoHoja].toUpperCase()} MAYOR</p>
          <p className="mt-1 text-[26px] leading-tight font-extrabold text-black">{escHoja.notas.map(n=>NOMBRE[n]).join(" - ")}</p>

          <div className="mt-3">
            <PianoConPuntos pcs={escHoja.pcs} />
          </div>

          <div className="mt-4 flex gap-3">
            <button onClick={()=>window.print()} className="flex-1 rounded-[24px] bg-yellow-400 border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">🖨️ Imprimir</button>
            <button onClick={()=>{ setTonoEscala(tonoHoja); setTipoEscala("Mayor"); setTabActiva('escalas') }} className="flex-1 rounded-[24px] bg-white border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">🎹 Ver en<br/>piano</button>
          </div>

          <p className="mt-4 text-[16px] leading-snug text-black/80">Pon la hoja encima de tu piano, pon un punto en cada tecla marcada y ya tienes la escala. Solo toca los puntos y te va a sonar bien.</p>
        </>
      )}
    </div>
  )
}
