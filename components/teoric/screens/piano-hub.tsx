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
function midiDeNota(nota:string, octava:number){ return 12 * (octava + 1) + ORDEN.indexOf(aSostenido(nota)) }
function midiDeAcorde(codigo:string){
  const c = codigo.trim()
  const def = TODOS_LOS_ACORDES.find(a=>a.codigo.toLowerCase()===c.toLowerCase())
  if (def){
    const rootPc = ORDEN.indexOf(aSostenido(def.notas[0]))
    const baseMidi = 60 + rootPc
    const intervalos = def.notas.map(n=> (ORDEN.indexOf(n) - rootPc + 12) % 12)
    let res:number[] = []
    const es9 = c.endsWith("9") && !c.endsWith("add9") && !c.endsWith("madd9")
    intervalos.forEach((iv, i)=>{ if (es9 && i===intervalos.length-1) res.push(baseMidi + iv + 12); else res.push(baseMidi + iv) })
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
  return midiDeAcorde(c).map(m=>ORDEN[m % 12])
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
function escalaDe(tono:string, tipo:string){
  const root = ORDEN.indexOf(tono)
  let intervalos:number[] = []
  let nombreTipo = "mayor"
  if (tipo==="Mayor"){ intervalos=[0,2,4,5,7,9,11,12]; nombreTipo="mayor" }
  if (tipo==="Menor natural"){ intervalos=[0,2,3,5,7,8,10,12]; nombreTipo="menor natural" }
  if (tipo==="Pentatónica"){ intervalos=[0,2,4,7,9,12]; nombreTipo="pentatónica" }
  if (tipo==="Blues"){ intervalos=[0,3,5,6,7,10,12]; nombreTipo="blues" }
  if (tipo==="Rock"){ intervalos=[0,2,4,5,7,9,10,12]; nombreTipo="rock" }
  if (tipo==="Soul"){ intervalos=[0,2,3,5,7,9,10,12]; nombreTipo="soul" }
  const notas = intervalos.map(s=>ORDEN[(root+s)%12])
  return { notas, nombreTipo, pcs: [...new Set(notas)] }
}
function textoAacorde(txt:string){
  let t = txt.trim()
  if (!t) return ""
  const mapa: Record<string,string> = { Do:"C","Do#":"C#","Re":"D","Re#":"D#","Mi":"E","Fa":"F","Fa#":"F#","Sol":"G","Sol#":"G#","La":"A","La#":"A#","Si":"B" }
  t = t.replace(/\s+/g,"")
  const raicesEs = ["Do#","Re#","Fa#","Sol#","La#","Do","Re","Mi","Fa","Sol","La","Si"]
  for (const r of raicesEs){ if (t.startsWith(r)){ return mapa[r] + t.slice(r.length) } }
  return t
}
function textoANota(txt:string){
  let t = txt.trim()
  if (!t) return ""
  const mapa: Record<string,string> = { Do:"C","Do#":"C#","Re":"D","Re#":"D#","Mi":"E","Fa":"F","Fa#":"F#","Sol":"G","Sol#":"G#","La":"A","La#":"A#","Si":"B" }
  t = t.replace(/\s+/g,"")
  const raicesEs = ["Do#","Re#","Fa#","Sol#","La#","Do","Re","Mi","Fa","Sol","La","Si"]
  for (const r of raicesEs){ if (t.startsWith(r)) return mapa[r] }
  if (ORDEN.includes(t.toUpperCase())) return t.toUpperCase()
  return ""
}
function acordesDeTexto(texto:string){ return texto.split("-").map(s=>textoAacorde(s)).filter(Boolean) }
function melodiaDeTexto(texto:string){ return texto.split("-").map(s=>textoANota(s)).filter(Boolean) }
const PROG_MAYOR: number[][] = [[0,7,9,5],[9,5,0,7],[0,5,9,7],[0,7,5,7],[9,7,5,7],[0,2,5,7],[0,9,5,7],[5,7,9,7],[0,3,5,7],[0,7,9,5,7],]
const PROG_MENOR: number[][] = [[9,5,0,7],[9,7,5,7],[9,5,7,9],[9,0,5,7],[9,7,5,0],[9,5,0,3],[9,7,0,5],[9,5,7,5],[9,0,7,5],[9,7,5,7,9],]
type Genero = { nombre:string, bpm:number, tiempos:number, desc:string, sufijos: Record<number,string> }
const GENEROS: Genero[] = [
  { nombre:"Merengue", bpm:128, tiempos:2, desc:"Alegre, rápido, para bailar", sufijos:{0:"",2:"m",3:"",5:"",7:"",9:"m"} },
  { nombre:"Balada", bpm:72, tiempos:4, desc:"Tranquila, lenta, acordes extendidos", sufijos:{0:"maj7",2:"m7",3:"maj7",5:"maj7",7:"",9:"m7"} },
  { nombre:"Rock", bpm:120, tiempos:4, desc:"Fuerte, con guitarra", sufijos:{0:"",2:"m",3:"",5:"",7:"",9:"m"} },
  { nombre:"Himnos", bpm:80, tiempos:4, desc:"Solemne, como de himnario", sufijos:{0:"",2:"m",3:"",5:"",7:"",9:"m"} },
  { nombre:"Corito", bpm:110, tiempos:2, desc:"Movidito, para cantar todos", sufijos:{0:"",2:"m",3:"",5:"",7:"",9:"m"} },
  { nombre:"Alabanza", bpm:96, tiempos:4, desc:"Para cantar en grupo", sufijos:{0:"",2:"m",3:"",5:"",7:"",9:"m"} },
  { nombre:"Contemporánea", bpm:100, tiempos:4, desc:"Pop cristiano, con add9", sufijos:{0:"add9",2:"m",3:"add9",5:"add9",7:"",9:"m"} },
  { nombre:"Worship", bpm:60, tiempos:4, desc:"Bien lento, acordes extendidos, un acorde cada 4 tiempos", sufijos:{0:"maj9",2:"m9",3:"maj9",5:"add9",7:"sus4",9:"m9"} },
  { nombre:"Gospel", bpm:85, tiempos:4, desc:"Con coro y sentimiento, con 7 y 9", sufijos:{0:"maj7",2:"m7",3:"maj7",5:"9",7:"9",9:"m7"} },
]
function acordesDeProgresion(g:Genero, grados:number[], tono:string){
  const root = ORDEN.indexOf(tono)
  return grados.map(d=>{ const nota = ORDEN[(root + d) % 12]; return nota + (g.sufijos[d] ?? "") })
}
type MelodiaGuardada = { nombre:string, notas:string[], bpm:number, fecha:number }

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
  const [tonoEscala, setTonoEscala] = useState("C")
  const [tipoEscala, setTipoEscala] = useState("Mayor")
  const [tonoHoja, setTonoHoja] = useState("D")
  const [escalaPendiente, setEscalaPendiente] = useState<{ notas:string[], tono:string } | null>(null)
  const [practicaEscala, setPracticaEscala] = useState<{ notas:string[], tono:string, paso:number } | null>(null)
  const [teclaError, setTeclaError] = useState<string | null>(null)
  const [mensajeError, setMensajeError] = useState("")
  const [bienEscala, setBienEscala] = useState(false)
  const [terminadoEscala, setTerminadoEscala] = useState(false)
  const [generoAbierto, setGeneroAbierto] = useState<string | null>(null)
  const [tonoGenero, setTonoGenero] = useState("C")
  const [modoGenero, setModoGenero] = useState<"Mayor"|"Menor">("Mayor")
  const [generoPendiente, setGeneroPendiente] = useState<{ acordes:string[], bpm:number, tiempos:number, nombre:string, tipo?:string, melodia?:string[] } | null>(null)
  const [generoSonando, setGeneroSonando] = useState("")
  const [editando, setEditando] = useState<string | null>(null)
  const [textoEdit, setTextoEdit] = useState("")
  const [customAcordes, setCustomAcordes] = useState<Record<string, string[]>>({})
  const [practicaGeneroPendiente, setPracticaGeneroPendiente] = useState<{ acordes:string[], nombre:string } | null>(null)
  const [practicaMelodiaPendiente, setPracticaMelodiaPendiente] = useState<{ notas:string[], nombre:string } | null>(null)
  // Crear / Grabar melodía
  const [miMelodiaTexto, setMiMelodiaTexto] = useState("Do - Mi - Sol - La - Sol - Mi - Do")
  const [miMelodiaBpm, setMiMelodiaBpm] = useState(80)
  const [miMelodiaNombre, setMiMelodiaNombre] = useState("Mi melodía 1")
  const [misMelodias, setMisMelodias] = useState<MelodiaGuardada[]>([])
  const [grabando, setGrabando] = useState(false)
  const [notasGrabadas, setNotasGrabadas] = useState<string[]>([])
  const [grabandoPendiente, setGrabandoPendiente] = useState(false)
  const [mostrarGuardarGrabacion, setMostrarGuardarGrabacion] = useState(false)

  const claveDeMidi = (midi:number) => { const nota = ORDEN[midi % 12]; const oct = Math.floor(midi / 12) - 1; return nota + "-" + oct }
  const tocarEscalaEnPiano = (notas:string[], tono:string) => {
    timersRef.current.forEach(t=>clearTimeout(t)); timersRef.current = []
    const rootPc = ORDEN.indexOf(tono); const base = 60 + rootPc
    notas.forEach((n, i)=>{
      const t = window.setTimeout(()=>{
        const intervalo = (ORDEN.indexOf(n) - rootPc + 12) % 12
        let m = base + intervalo; if (i===notas.length-1) m = base + 12
        setSonando(NOMBRE[n] || n); const notaNombre = ORDEN[m % 12]; const oct = Math.floor(m / 12) - 1
        setSeleccionadas([notaNombre + "-" + oct]); try{ playChord([m]) }catch{}
        if (i===notas.length-1){ const t2 = window.setTimeout(()=>{ setSeleccionadas([]); setSonando("") }, 1200); timersRef.current.push(t2) }
      }, i * 700); timersRef.current.push(t)
    })
  }
  const tocarGeneroEnPiano = (acordes:string[], bpm:number, tiempos:number, nombre:string, tipo:string="acordes", melodia?:string[]) => {
    timersRef.current.forEach(t=>clearTimeout(t)); timersRef.current = []
    const msPorTiempo = 60000 / bpm
    if (tipo==="melodia" && melodia){
      setGeneroSonando(nombre + " - mi melodía")
      melodia.forEach((n, i)=>{
        const t = window.setTimeout(()=>{
          setSonando(NOMBRE[aSostenido(n)] || n); const m = midiDeNota(n, 4); setSeleccionadas([claveDeMidi(m)]); try{ playChord([m]) }catch{}
          if (i===melodia.length-1){ const t2 = window.setTimeout(()=>{ setSeleccionadas([]); setSonando(""); setGeneroSonando("") }, msPorTiempo * 2); timersRef.current.push(t2) }
        }, i * msPorTiempo * 2); timersRef.current.push(t)
      }); return
    }
    const msPorAcorde = msPorTiempo * tiempos; setGeneroSonando(nombre)
    acordes.forEach((c, i)=>{
      const t = window.setTimeout(()=>{
        setSonando(c); const midis = midiDeAcorde(c); setSeleccionadas(midis.map(claveDeMidi)); try{ playChord(midis) }catch{}
        if (i===acordes.length-1){ const t2 = window.setTimeout(()=>{ setSeleccionadas([]); setSonando(""); setGeneroSonando("") }, msPorAcorde); timersRef.current.push(t2) }
      }, i * msPorAcorde); timersRef.current.push(t)
    })
  }
  useEffect(()=>{
    if (tabActiva==='detector' && escalaPendiente){ const pendiente = escalaPendiente; setEscalaPendiente(null); const t = window.setTimeout(()=>tocarEscalaEnPiano(pendiente.notas, pendiente.tono), 600); timersRef.current.push(t) }
    if (tabActiva==='detector' && generoPendiente){ const pendiente = generoPendiente; setGeneroPendiente(null); const t = window.setTimeout(()=>tocarGeneroEnPiano(pendiente.acordes, pendiente.bpm, pendiente.tiempos, pendiente.nombre, pendiente.tipo, pendiente.melodia), 600); timersRef.current.push(t) }
    if (tabActiva==='detector' && practicaGeneroPendiente){ const p = practicaGeneroPendiente; setPracticaGeneroPendiente(null); setProgresion(p.acordes); setPracticando(true); setPaso(0); setTerminado(false); setBien(false); setSeleccionadas([]); yaAvanceRef.current=false; try{ localStorage.setItem("teoric-progresion", JSON.stringify(p.acordes)) }catch{} }
    if (tabActiva==='detector' && practicaMelodiaPendiente){ const p = practicaMelodiaPendiente; setPracticaMelodiaPendiente(null); setTerminadoEscala(false); setPracticaEscala({ notas: p.notas, tono: "C", paso: 0 }) }
    if (tabActiva==='detector' && grabandoPendiente){ setGrabandoPendiente(false); setGrabando(true); setNotasGrabadas([]); setSeleccionadas([]); setMostrarGuardarGrabacion(false) }
  },[tabActiva, escalaPendiente, generoPendiente, practicaGeneroPendiente, practicaMelodiaPendiente, grabandoPendiente])
  useEffect(()=>{ window.scrollTo(0,0); if (tabActiva!=='detector') setSeleccionadas([]) },[tabActiva])
  const tocarProgresionCompleta = (lista:string[]) => {
    timersRef.current.forEach(t=>clearTimeout(t)); timersRef.current = []
    lista.forEach((c, i)=>{
      const t = window.setTimeout(()=>{ setSonando(c); const midis = midiDeAcorde(c); setSeleccionadas(midis.map(claveDeMidi)); try{ playChord(midis) }catch{}; if (i === lista.length - 1){ const t2 = window.setTimeout(()=>{ setSonando(""); setSeleccionadas([]) }, 1500); timersRef.current.push(t2) } }, i * 1500); timersRef.current.push(t)
    })
  }
  useEffect(()=>{
    try{
      const p = JSON.parse(localStorage.getItem("teoric-progresion") || "[]")
      if (Array.isArray(p) && p.length > 0){ setProgresion(p); if (localStorage.getItem("teoric-autoplay") === "1"){ localStorage.removeItem("teoric-autoplay"); setTimeout(()=>tocarProgresionCompleta(p), 800) } }
      const custom = JSON.parse(localStorage.getItem("teoric-custom-generos") || "{}"); if (custom && typeof custom==="object") setCustomAcordes(custom)
      const miMel = localStorage.getItem("teoric-mi-melodia"); if (miMel) setMiMelodiaTexto(miMel)
      const miBpm = localStorage.getItem("teoric-mi-melodia-bpm"); if (miBpm) setMiMelodiaBpm(Number(miBpm))
      const guardadas = JSON.parse(localStorage.getItem("teoric-mis-melodias") || "[]"); if (Array.isArray(guardadas)) setMisMelodias(guardadas)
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
    yaAvanceRef.current = true; setBien(true)
    setTimeout(()=>{ setBien(false); yaAvanceRef.current = false; setSeleccionadas([]); if (paso + 1 >= progresion.length){ setTerminado(true); setPracticando(false) } else { setPaso(paso + 1) } }, 1200)
  },[seleccionadas, practicando, paso, progresion])
  const tocarTecla = (nota:string, oct:number) => {
    // Si está grabando, graba la nota y no hace nada más
    if (grabando){
      try { playChord([midiDeNota(nota, oct)]) } catch {}
      const notaLimpia = aSostenido(nota)
      setNotasGrabadas(prev=>[...prev, notaLimpia])
      setSonando(NOMBRE[notaLimpia] || nota)
      setSeleccionadas([claveDe(nota, oct)])
      setTimeout(()=>setSeleccionadas([]), 500)
      return
    }
    if (practicaEscala){
      const esperada = practicaEscala.notas[practicaEscala.paso]
      const clave = claveDe(nota, oct)
      try { playChord([midiDeNota(nota, oct)]) } catch {}
      if (aSostenido(nota) === aSostenido(esperada)){
        setTeclaError(null); setMensajeError(""); setBienEscala(true); setSeleccionadas([clave]); setSonando(NOMBRE[aSostenido(nota)] || nota)
        setTimeout(()=>{ setBienEscala(false); setSeleccionadas([]); if (practicaEscala.paso + 1 >= practicaEscala.notas.length){ setTerminadoEscala(true); setPracticaEscala(null) } else { setPracticaEscala({ ...practicaEscala, paso: practicaEscala.paso + 1 }) } }, 600)
      } else {
        setTeclaError(clave); setMensajeError(`Esa no, es ${NOMBRE[aSostenido(esperada)]}`); setSeleccionadas([]); setTimeout(()=>{ setTeclaError(null) }, 900)
      }
      return
    }
    setSonando(NOMBRE[aSostenido(nota)] || nota)
    try { playChord([midiDeNota(nota, oct)]) } catch {}
    const clave = claveDe(nota, oct)
    setSeleccionadas(prev => prev.includes(clave) ? prev.filter(n=>n!==clave) : [...prev, clave])
  }
  const escucharSeleccion = () => { if (seleccionadas.length === 0) return; try { playChord(seleccionadas.map(s=>{ const [n,o]=s.split("-"); return midiDeNota(n, Number(o)) })) } catch {} }
  const escucharProgresion = () => { tocarProgresionCompleta(progresion) }
  const empezarPractica = () => { setPracticando(true); setPaso(0); setTerminado(false); setBien(false); setSeleccionadas([]); yaAvanceRef.current=false }
  const quitarProgresion = () => { timersRef.current.forEach(t=>clearTimeout(t)); setProgresion([]); setSonando(""); setPracticando(false); setTerminado(false); setSeleccionadas([]); localStorage.removeItem("teoric-progresion"); localStorage.removeItem("teoric-autoplay") }
  const ponerFaltantes = () => {
    const s = sugerencia(notasSolo); if (!s) return
    const faltanClaves = s.faltan.map(n=>{ const ya = seleccionadas.find(x=>x.startsWith(n+"-")); if (ya) return ya; return claveDe(n, 4) })
    const next = [...new Set([...seleccionadas, ...faltanClaves])]; setSeleccionadas(next); try{ playChord(next.map(x=>{ const [n,o]=x.split("-"); return midiDeNota(n, Number(o)) })) }catch{}
  }
  const teclasBlancas: { nota:string, oct:number }[] = []
  for (let o = 0; o < 2; o++){ for (const n of BLANCAS) teclasBlancas.push({ nota: n, oct: octava + o }) }
  const acorde = detectarAcorde(notasSolo)
  const sug = !practicando && !practicaEscala && !grabando ? sugerencia(notasSolo) : null
  const actualPractica = practicando ? progresion[paso] : null
  const esc = escalaDe(tonoEscala, tipoEscala)
  const escHoja = escalaDe(tonoHoja, "Mayor")
  const tocarEscala = (notas:string[]) => { tocarEscalaEnPiano(notas, tonoEscala) }
  const todosTonos = ["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"]
  const tonosHoja = ["C","D","E","F","G","A","B"]
  const notaActualEscala = practicaEscala ? practicaEscala.notas[practicaEscala.paso] : null
  const tonoGeneroReal = modoGenero==="Mayor" ? tonoGenero : ORDEN[(ORDEN.indexOf(tonoGenero) + 9) % 12]
  const listaProgresiones = modoGenero==="Mayor" ? PROG_MAYOR : PROG_MENOR
  const miMelodiaNotas = melodiaDeTexto(miMelodiaTexto)

  const guardarGrabacion = () => {
    if (notasGrabadas.length===0) return
    const nueva: MelodiaGuardada = { nombre: miMelodiaNombre || `Mi melodía ${misMelodias.length+1}`, notas: notasGrabadas, bpm: miMelodiaBpm, fecha: Date.now() }
    const next = [nueva, ...misMelodias]
    setMisMelodias(next)
    try{ localStorage.setItem("teoric-mis-melodias", JSON.stringify(next)) }catch{}
    setGrabando(false); setMostrarGuardarGrabacion(false); setNotasGrabadas([])
    setTabActiva('generos')
  }

  return (
    <div className="bg-[#FFF6E5] -mx-4 -mt-4 px-4 pt-4 pb-4 min-h-full overflow-x-hidden">
      <div className="flex rounded-[999px] border-[2px] border-black bg-white p-1 overflow-x-auto">
        <button onClick={()=>setTabActiva('detector')} className={tabActiva==='detector' ? "flex-1 shrink-0 rounded-[999px] bg-black px-2 py-2 text-[13px] leading-[1.1] font-bold text-white text-center" : "flex-1 shrink-0 rounded-[999px] bg-white px-2 py-2 text-[13px] leading-[1.1] font-bold text-black text-center"}>Detector<br/>de acordes</button>
        <button onClick={()=>setTabActiva('escalas')} className={tabActiva==='escalas' ? "flex-1 shrink-0 rounded-[999px] bg-black px-2 py-2 text-[13px] leading-[1.1] font-bold text-white text-center" : "flex-1 shrink-0 rounded-[999px] bg-white px-2 py-2 text-[13px] leading-[1.1] font-bold text-black text-center"}>Piano y<br/>escalas</button>
        <button onClick={()=>setTabActiva('hoja')} className={tabActiva==='hoja' ? "flex-1 shrink-0 rounded-[999px] bg-black px-2 py-2 text-[13px] leading-[1.1] font-bold text-white text-center" : "flex-1 shrink-0 rounded-[999px] bg-white px-2 py-2 text-[13px] leading-[1.1] font-bold text-black text-center"}>Hoja con<br/>puntos</button>
        <button onClick={()=>setTabActiva('generos')} className={tabActiva==='generos' ? "flex-1 shrink-0 rounded-[999px] bg-black px-2 py-2 text-[13px] leading-[1.1] font-bold text-white text-center" : "flex-1 shrink-0 rounded-[999px] bg-white px-2 py-2 text-[13px] leading-[1.1] font-bold text-black text-center"}>Géneros<br/>cristianos</button>
      </div>
      <div key={tabActiva} className="bg-[#FFF6E5]">
        {grabando && tabActiva==='detector' && (
          <div className="mt-3 rounded-[24px] border-[3px] border-red-600 bg-red-100 p-3 text-center">
            <p className="text-sm font-bold text-red-600">🔴 GRABANDO - Toca tu melodía a tu manera, sin apuro</p>
            <p className="mt-1 text-[16px] font-extrabold text-black">{notasGrabadas.length===0 ? "Todavía no tocaste ninguna nota..." : notasGrabadas.map(n=>NOMBRE[n]).join(" - ")}</p>
            <p className="mt-1 text-xs text-black/60">{notasGrabadas.length} notas grabadas</p>
            {!mostrarGuardarGrabacion ? (
              <div className="mt-2 flex gap-2">
                <button onClick={()=>{ setGrabando(false); setMostrarGuardarGrabacion(true) }} className="flex-1 rounded-full bg-black py-2 text-xs font-bold text-white">⏹️ Detener</button>
                <button onClick={()=>{ setGrabando(false); setNotasGrabadas([]); setSeleccionadas([]) }} className="flex-1 rounded-full bg-white border-2 border-black py-2 text-xs font-bold text-black">✕ Cancelar</button>
              </div>
            ) : (
              <div className="mt-2 bg-white rounded-[16px] border-2 border-black p-3 text-left">
                <p className="text-[13px] font-bold text-black">¿Guardar esta melodía?</p>
                <p className="mt-1 text-[14px] font-bold text-black">{notasGrabadas.map(n=>NOMBRE[n]).join(" - ")}</p>
                <input value={miMelodiaNombre} onChange={e=>setMiMelodiaNombre(e.target.value)} placeholder="Nombre de mi melodía" className="mt-2 w-full rounded-[12px] border-2 border-black px-3 py-2 text-[15px] font-bold text-black bg-white" />
                <p className="mt-2 text-[13px] font-bold text-black">Mi tiempo: {miMelodiaBpm}</p>
                <input type="range" min={40} max={160} value={miMelodiaBpm} onChange={e=>setMiMelodiaBpm(Number(e.target.value))} className="mt-1 w-full" />
                <div className="mt-2 flex gap-2">
                  <button onClick={guardarGrabacion} className="flex-1 rounded-full bg-black py-2 text-xs font-bold text-white">💾 Guardar melodía</button>
                  <button onClick={()=>{ setGrabando(true); setMostrarGuardarGrabacion(false) }} className="flex-1 rounded-full bg-white border-2 border-black py-2 text-xs font-bold text-black">Seguir grabando</button>
                </div>
              </div>
            )}
          </div>
        )}
        {progresion.length > 0 && tabActiva==='detector' && !practicaEscala && !generoSonando && !grabando && (
          <div className="mt-3 rounded-[24px] border-[3px] border-black bg-yellow-200 p-3">
            <p className="text-center text-sm font-bold text-black">🎹 Desde Modos / Géneros, toca: {progresion.join(" - ")}</p>
            <p className="mt-1 text-center text-xs text-black/70">Toca esos acordes en el piano de abajo, uno por uno</p>
            {sonando && <p className="mt-1 text-center text-xs font-bold text-black">Sonando: {sonando}...</p>}
            <div className="mt-2 flex gap-2">
              <button onClick={escucharProgresion} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">🔊 Escuchar de nuevo</button>
              <button onClick={empezarPractica} className="flex-1 rounded-full bg-black px-2 py-2 text-xs font-bold text-white">▶ Practicar progresión</button>
              <button onClick={quitarProgresion} className="rounded-full bg-white border px-3 py-2 text-xs font-bold text-black">✕ Quitar</button>
            </div>
          </div>
        )}
        {generoSonando && tabActiva==='detector' && (
          <div className="mt-3 rounded-[24px] border-[3px] border-black bg-purple-200 p-3 text-center">
            <p className="text-sm font-bold text-black">🎵 Tocando {generoSonando} solito, a su tiempo</p>
            {sonando && <p className="mt-1 text-[18px] font-extrabold text-black">Sonando: {sonando}</p>}
          </div>
        )}
        {practicaEscala && tabActiva==='detector' && (
          <div className="mt-3 rounded-[24px] border-[3px] border-black bg-blue-200 p-3 text-center">
            <p className="text-sm font-bold text-black">{practicaEscala.paso + 1} de {practicaEscala.notas.length} • Practicando mi melodía / escala</p>
            {bienEscala ? <p className="text-[22px] font-extrabold text-black">¡Bien! ✅</p> : mensajeError ? <p className="text-[22px] font-extrabold text-red-600">{mensajeError} ❌</p> : <p className="text-[22px] font-extrabold text-black">Toca {NOMBRE[aSostenido(notaActualEscala || "")]}</p>}
            <p className="mt-1 text-xs font-bold text-black/70">{practicaEscala.notas.map(n=>NOMBRE[n]).join(" - ")}</p>
            <button onClick={()=>{ setPracticaEscala(null); setTeclaError(null); setMensajeError(""); setSeleccionadas([]) }} className="mt-2 text-xs font-bold underline">Salir de práctica</button>
          </div>
        )}
        {tabActiva === 'detector' && (
          <div>
            <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Piano detector de acordes</h1>
            <p className="mt-1 text-[16px] text-black/60">{grabando ? "Estás grabando tu melodía, toca las teclas a tu manera." : "Presiona teclas y te digo qué acorde formaste."}</p>
            {!practicaEscala && !generoSonando && !grabando && (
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
            )}
            <p className="mt-4 text-[16px] text-black/60">Teclas: {seleccionadas.length === 0 ? "ninguna" : [...new Set(notasSolo)].map(n=>NOMBRE[n]).join(", ")}</p>
            <div className="relative mt-4 flex select-none overflow-hidden rounded-[24px] border-[3px] border-black bg-black p-1">
              {teclasBlancas.map((t, i) => {
                const clave = claveDe(t.nota, t.oct)
                const activa = seleccionadas.includes(clave)
                const esError = teclaError===clave
                return <button key={i} onClick={()=>tocarTecla(t.nota, t.oct)} className={`relative h-[240px] flex-1 rounded-b-[16px] border border-black ${esError ? "bg-red-500" : activa ? "bg-yellow-300" : "bg-white"}`} />
              })}
              <div className="pointer-events-none absolute inset-0 flex px-1">
                {teclasBlancas.map((t, i) => {
                  const negra = NEGRAS[t.nota]
                  return (
                    <div key={i} className="relative flex-1">
                      {negra && i < teclasBlancas.length - 1 && (
                        <button onClick={()=>tocarTecla(negra, t.oct)} className={`pointer-events-auto absolute top-0 z-10 h-[140px] rounded-b-[12px] ${teclaError===claveDe(negra, t.oct) ? "bg-red-500" : seleccionadas.includes(claveDe(negra, t.oct)) ? "bg-yellow-400" : "bg-neutral-900"}`} style={{ left: '70%', width: '60%' }} />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            <p className="mt-2 text-center text-xs text-black/50">{grabando ? "Cada tecla que tocas se graba en tu melodía" : "Toca para agregar al detector"}</p>
            {!grabando && (
              <div className="mt-4 flex gap-3">
                <button onClick={escucharSeleccion} className="flex-1 rounded-[24px] border-[3px] border-black/20 bg-yellow-200 py-4 text-[20px] font-bold text-black/50 flex items-center justify-center gap-2">🔊 Escuchar</button>
                <button onClick={()=>setSeleccionadas([])} className="flex-1 rounded-[24px] bg-neutral-500 py-4 text-[20px] font-bold text-white flex items-center justify-center gap-2">◇ Limpiar</button>
              </div>
            )}
            {terminado && (
              <div className="mt-3 rounded-xl border-2 border-black bg-green-300 p-4 text-center">
                <p className="text-lg font-extrabold text-black">¡Lo lograste! 🎉 ¡Muy bien!</p>
                <p className="text-sm font-bold text-black">Tocaste: {progresion.join(" - ")}</p>
                <button onClick={empezarPractica} className="mt-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-white">🔁 Practicar otra vez</button>
              </div>
            )}
            {terminadoEscala && (
              <div className="mt-3 rounded-xl border-2 border-black bg-green-300 p-4 text-center">
                <p className="text-lg font-extrabold text-black">¡Lo lograste! 🎉 ¡Muy bien!</p>
                <p className="text-sm font-bold text-black">Tocaste toda mi melodía / escala</p>
                <button onClick={()=>{ setTerminadoEscala(false); setPracticaEscala(null) }} className="mt-2 rounded-full bg-black px-4 py-2 text-xs font-bold text-white">Cerrar</button>
              </div>
            )}
          </div>
        )}
        {tabActiva === 'escalas' && (
          <div>
            <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Piano y escalas</h1>
            <p className="mt-1 text-[16px] text-black/60">Elige un tono. Los puntos rojos son las notas de su escala.</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {todosTonos.map(t=>(
                <button key={t} onClick={()=>setTonoEscala(t)} className={tonoEscala===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{NOMBRE[t]}</button>
              ))}
            </div>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {["Mayor","Menor natural","Pentatónica","Blues","Rock","Soul"].map(t=>(
                <button key={t} onClick={()=>setTipoEscala(t)} className={tipoEscala===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{t}</button>
              ))}
            </div>
            <div className="mt-4 rounded-[20px] border-[2px] border-black bg-white p-4">
              <p className="text-[13px] font-bold text-black/60">Escala {esc.nombreTipo} de {NOMBRE[tonoEscala]}</p>
              <p className="mt-1 text-[24px] leading-tight font-extrabold text-black">{esc.notas.map(n=>NOMBRE[n]).join(" - ")}</p>
            </div>
            <button onClick={()=>tocarEscala(esc.notas)} className="mt-4 w-full rounded-[24px] bg-yellow-400 border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">▶ Tocar mi escala</button>
            <button onClick={()=>{ setEscalaPendiente({ notas: esc.notas, tono: tonoEscala }); setTabActiva('detector') }} className="mt-3 w-full rounded-[24px] bg-black py-4 text-[18px] font-extrabold text-white flex items-center justify-center gap-2">🎹 Llévame al piano</button>
            <button onClick={()=>{ setTerminadoEscala(false); setPracticaEscala({ notas: esc.notas, tono: tonoEscala, paso: 0 }); setTabActiva('detector') }} className="mt-3 w-full rounded-[24px] bg-white border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">✋ Practicar escala</button>
          </div>
        )}
        {tabActiva === 'hoja' && (
          <div>
            <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Truco: Hoja con puntos</h1>
            <p className="mt-1 text-[16px] text-black/60">Elige un tono y te marco su escala mayor.</p>
            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
              {tonosHoja.map(t=>(
                <button key={t} onClick={()=>setTonoHoja(t)} className={tonoHoja===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{NOMBRE[t]}</button>
              ))}
            </div>
            <p className="mt-4 text-[13px] font-bold tracking-wide text-black/60">ESCALA DE {NOMBRE[tonoHoja].toUpperCase()} MAYOR</p>
            <p className="mt-1 text-[26px] leading-tight font-extrabold text-black">{escHoja.notas.map(n=>NOMBRE[n]).join(" - ")}</p>
            <div className="mt-4 flex gap-3">
              <button onClick={()=>window.print()} className="flex-1 rounded-[24px] bg-yellow-400 border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">🖨️ Imprimir</button>
              <button onClick={()=>{ setTonoEscala(tonoHoja); setTipoEscala("Mayor"); setTabActiva('escalas') }} className="flex-1 rounded-[24px] bg-white border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">🎹 Ver en<br/>piano</button>
            </div>
            <p className="mt-4 text-[16px] leading-snug text-black/80">Pon la hoja encima de tu piano, pon un punto en cada tecla marcada y ya tienes la escala. Solo toca los puntos y te va a sonar bien.</p>
            <button onClick={()=>{ setEscalaPendiente({ notas: escHoja.notas, tono: tonoHoja }); setTabActiva('detector') }} className="mt-4 w-full rounded-[24px] bg-black py-4 text-[18px] font-extrabold text-white flex items-center justify-center gap-2">🎹 Llévame al piano</button>
            <button onClick={()=>{ setTerminadoEscala(false); setPracticaEscala({ notas: escHoja.notas, tono: tonoHoja, paso: 0 }); setTabActiva('detector') }} className="mt-3 w-full rounded-[24px] bg-white border-[2px] border-black py-4 text-[18px] font-extrabold text-black flex items-center justify-center gap-2">✋ Practicar escala</button>
          </div>
        )}
        {tabActiva === 'generos' && (
          <div>
            <h1 className="mt-4 text-[30px] leading-tight font-extrabold text-black">Géneros cristianos</h1>
            <p className="mt-1 text-[16px] text-black/60">Graba tu melodía tocando, guárdala y practícala. Abajo los géneros con sus 10 progresiones.</p>

            {/* CREAR / GRABAR MELODÍA */}
            <div className="mt-4 rounded-[20px] border-[2px] border-black bg-purple-100 p-4">
              <p className="text-[18px] font-extrabold text-black">🎵 Crear mi melodía</p>
              <p className="mt-1 text-[12px] font-bold text-black/60">Opción 1: Grábala tocando - más rápido, no tienes que escribir.</p>
              <button onClick={()=>{ setGrabandoPendiente(true); setTabActiva('detector') }} className="mt-2 w-full rounded-[16px] bg-red-500 py-3 text-[16px] font-extrabold text-white">🔴 Grabar mi melodía tocando el piano</button>
              <p className="mt-3 text-[12px] font-bold text-black/60">Opción 2: Escríbela si quieres - Do - Mi - Sol - La...</p>
              <input value={miMelodiaNombre} onChange={e=>setMiMelodiaNombre(e.target.value)} placeholder="Nombre de mi melodía" className="mt-2 w-full rounded-[12px] border-2 border-black px-3 py-2 text-[15px] font-bold text-black bg-white" />
              <textarea value={miMelodiaTexto} onChange={e=>{ setMiMelodiaTexto(e.target.value); try{ localStorage.setItem("teoric-mi-melodia", e.target.value) }catch{} }} rows={2} placeholder="Do - Mi - Sol - La - Sol - Mi - Do" className="mt-2 w-full rounded-[12px] border-2 border-black px-3 py-2 text-[15px] font-bold text-black bg-white" />
              <p className="mt-2 text-[13px] font-bold text-black/60">Tu melodía: {miMelodiaNotas.length>0 ? miMelodiaNotas.map(n=>NOMBRE[n]).join(" - ") : "escribe notas arriba"}</p>
              <div className="mt-3">
                <p className="text-[13px] font-bold text-black">Mi tiempo: <span className="text-[18px] font-extrabold">{miMelodiaBpm}</span> {miMelodiaBpm<=70 ? "• Lento 🐢" : miMelodiaBpm<=110 ? "• Normal 🙂" : "• Rápido 🔥"}</p>
                <input type="range" min={40} max={160} value={miMelodiaBpm} onChange={e=>{ const v=Number(e.target.value); setMiMelodiaBpm(v); try{ localStorage.setItem("teoric-mi-melodia-bpm", String(v)) }catch{} }} className="mt-1 w-full" />
                <div className="flex justify-between text-[11px] font-bold text-black/60"><span>40 lento</span><span>100</span><span>160 rápido</span></div>
                <div className="mt-2 flex gap-2">
                  <button onClick={()=>setMiMelodiaBpm(60)} className="flex-1 rounded-full bg-white border-2 border-black py-1 text-[12px] font-bold text-black">60 Lento</button>
                  <button onClick={()=>setMiMelodiaBpm(80)} className="flex-1 rounded-full bg-white border-2 border-black py-1 text-[12px] font-bold text-black">80 Normal</button>
                  <button onClick={()=>setMiMelodiaBpm(120)} className="flex-1 rounded-full bg-white border-2 border-black py-1 text-[12px] font-bold text-black">120 Rápido</button>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <button onClick={()=>{ if(miMelodiaNotas.length===0) return; setGeneroPendiente({ acordes:[], bpm:miMelodiaBpm, tiempos:2, nombre:miMelodiaNombre || "Mi melodía", tipo:"melodia", melodia:miMelodiaNotas }); setTabActiva('detector') }} className="flex-1 rounded-[14px] bg-purple-500 py-3 text-[14px] font-extrabold text-white">🎹 Tocar mi melodía</button>
                <button onClick={()=>{ if(miMelodiaNotas.length===0) return; setPracticaMelodiaPendiente({ notas: miMelodiaNotas, nombre: miMelodiaNombre }); setTabActiva('detector') }} className="flex-1 rounded-[14px] bg-white border-2 border-black py-3 text-[14px] font-extrabold text-black">✋ Practicar</button>
              </div>
              <button onClick={()=>{
                if (miMelodiaNotas.length===0) return
                const nueva: MelodiaGuardada = { nombre: miMelodiaNombre || `Mi melodía ${misMelodias.length+1}`, notas: miMelodiaNotas, bpm: miMelodiaBpm, fecha: Date.now() }
                const next = [nueva, ...misMelodias]
                setMisMelodias(next)
                try{ localStorage.setItem("teoric-mis-melodias", JSON.stringify(next)) }catch{}
              }} className="mt-2 w-full rounded-[14px] bg-black py-2.5 text-[14px] font-extrabold text-white">💾 Guardar esta melodía escrita</button>

              {/* MIS MELODÍAS GUARDADAS */}
              {misMelodias.length>0 && (
                <div className="mt-4">
                  <p className="text-[15px] font-extrabold text-black">💾 Mis melodías guardadas ({misMelodias.length})</p>
                  <div className="mt-2 flex flex-col gap-2">
                    {misMelodias.map((m, i)=>(
                      <div key={m.fecha + "-" + i} className="rounded-[14px] border-2 border-black bg-white p-3">
                        <p className="text-[15px] font-extrabold text-black">{m.nombre}</p>
                        <p className="text-[12px] font-bold text-black/60">{m.bpm} • {m.notas.map(n=>NOMBRE[n]).join(" - ")}</p>
                        <div className="mt-2 flex gap-2">
                          <button onClick={()=>{ setGeneroPendiente({ acordes:[], bpm:m.bpm, tiempos:2, nombre:m.nombre, tipo:"melodia", melodia:m.notas }); setTabActiva('detector') }} className="flex-1 rounded-full bg-purple-500 py-2 text-[12px] font-bold text-white">🎹 Tocar</button>
                          <button onClick={()=>{ setPracticaMelodiaPendiente({ notas: m.notas, nombre: m.nombre }); setTabActiva('detector') }} className="flex-1 rounded-full bg-yellow-400 border-2 border-black py-2 text-[12px] font-bold text-black">✋ Practicar</button>
                          <button onClick={()=>{ const next = misMelodias.filter((_,idx)=>idx!==i); setMisMelodias(next); try{ localStorage.setItem("teoric-mis-melodias", JSON.stringify(next)) }catch{} }} className="rounded-full bg-white border-2 border-black px-3 py-2 text-[12px] font-bold text-black">🗑️</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <p className="mt-4 text-[13px] font-bold text-black/60">TONO PARA GÉNEROS</p>
            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
              {todosTonos.map(t=>(
                <button key={t} onClick={()=>setTonoGenero(t)} className={tonoGenero===t ? "shrink-0 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "shrink-0 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>{NOMBRE[t]}</button>
              ))}
            </div>
            <div className="mt-3 flex gap-2">
              <button onClick={()=>setModoGenero("Mayor")} className={modoGenero==="Mayor" ? "flex-1 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "flex-1 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>Mayor ☀️</button>
              <button onClick={()=>setModoGenero("Menor")} className={modoGenero==="Menor" ? "flex-1 rounded-full bg-black px-4 py-2 text-[15px] font-bold text-white" : "flex-1 rounded-full bg-white border-2 border-black px-4 py-2 text-[15px] font-bold text-black"}>Menor 🌙</button>
            </div>
            <p className="mt-2 text-[12px] text-black/60">En {modoGenero} de {NOMBRE[tonoGenero]} {modoGenero==="Menor" ? `suena como ${NOMBRE[tonoGeneroReal]} menor` : ""}</p>
            <div className="mt-4 flex flex-col gap-3">
              {GENEROS.map(g=>{
                const abierto = generoAbierto===g.nombre
                return (
                  <div key={g.nombre} className="rounded-[20px] border-[2px] border-black bg-white overflow-hidden">
                    <button onClick={()=>setGeneroAbierto(abierto ? null : g.nombre)} className="w-full flex justify-between items-center p-4 text-left">
                      <span>
                        <span className="block text-[18px] font-extrabold text-black">{g.nombre}</span>
                        <span className="block text-[12px] font-bold text-black/60">{g.bpm} • Cada {g.tiempos} tiempos • {g.desc}</span>
                      </span>
                      <span className="text-[20px] font-bold text-black">{abierto ? "▲" : "▼"}</span>
                    </button>
                    {abierto && (
                      <div className="px-4 pb-4 flex flex-col gap-3">
                        <p className="text-[12px] font-bold text-black/60">10 progresiones en {modoGenero} de {NOMBRE[tonoGenero]} - a {g.bpm}, un acorde cada {g.tiempos} tiempos</p>
                        {listaProgresiones.map((grados, idx)=>{
                          const key = `${g.nombre}-${modoGenero}-${idx}`
                          const acordes = customAcordes[key] || acordesDeProgresion(g, grados, tonoGeneroReal)
                          const estaEditando = editando===key
                          return (
                            <div key={idx} className="rounded-[16px] border-2 border-black/10 bg-[#FFF6E5] p-3">
                              <p className="text-[13px] font-bold text-black/60">Progresión {idx+1} {modoGenero==="Menor" ? "• Menor" : "• Mayor"}</p>
                              <p className="mt-1 text-[17px] leading-tight font-extrabold text-black">{acordes.join(" - ")}</p>
                              {estaEditando ? (
                                <div className="mt-2">
                                  <p className="text-[12px] font-bold text-black/70">Escribe así: Do - Sol - Lam - Fa</p>
                                  <input value={textoEdit} onChange={e=>setTextoEdit(e.target.value)} placeholder="Do - Sol - Lam - Fa" className="mt-1 w-full rounded-[12px] border-2 border-black px-3 py-2 text-[15px] font-bold text-black bg-white" />
                                  <div className="mt-2 flex gap-2">
                                    <button onClick={()=>{
                                      const nuevos = acordesDeTexto(textoEdit)
                                      if (nuevos.length===0) return
                                      const next = { ...customAcordes, [key]: nuevos }
                                      setCustomAcordes(next)
                                      try{ localStorage.setItem("teoric-custom-generos", JSON.stringify(next)) }catch{}
                                      setEditando(null)
                                    }} className="flex-1 rounded-full bg-black py-2 text-[13px] font-bold text-white">Guardar</button>
                                    <button onClick={()=>setEditando(null)} className="flex-1 rounded-full bg-white border-2 border-black py-2 text-[13px] font-bold text-black">Cancelar</button>
                                  </div>
                                </div>
                              ) : (
                                <div className="mt-2 flex gap-2">
                                  <button onClick={()=>{ setGeneroPendiente({ acordes, bpm:g.bpm, tiempos:g.tiempos, nombre:g.nombre, tipo:"acordes" }); setTabActiva('detector') }} className="flex-1 rounded-[14px] bg-black py-2.5 text-[13px] font-extrabold text-white">🎹 Tocar esta</button>
                                  <button onClick={()=>{ setPracticaGeneroPendiente({ acordes, nombre: g.nombre }); setTabActiva('detector') }} className="flex-1 rounded-[14px] bg-yellow-400 border-2 border-black py-2.5 text-[13px] font-extrabold text-black">✋ Practicar</button>
                                  <button onClick={()=>{ setEditando(key); setTextoEdit(acordes.map(c=>{ const m = c.match(/^(C#|D#|F#|G#|A#|C|D|E|F|G|A|B)(.*)$/); if(!m) return c; const nota = m[1]; const suf = m[2] || ""; const es = NOMBRE[nota] || nota; return es + suf }).join(" - ")) }} className="rounded-[14px] bg-white border-2 border-black px-3 py-2.5 text-[13px] font-extrabold text-black">✏️</button>
                                </div>
                              )}
                              {customAcordes[key] && !estaEditando && (
                                <button onClick={()=>{ const next={...customAcordes}; delete next[key]; setCustomAcordes(next); try{ localStorage.setItem("teoric-custom-generos", JSON.stringify(next)) }catch{} }} className="mt-1 text-[11px] font-bold underline">↩ Volver a la original</button>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
