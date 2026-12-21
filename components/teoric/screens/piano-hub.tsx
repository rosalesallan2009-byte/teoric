'use client'

import { useEffect, useState, useRef } from 'react'
import { cn } from '@/lib/utils'
import { href } from '@/lib/router'
import { ChordDetector } from './chord-detector'
import { ScalePiano } from './scale-piano'
import { DotSheet } from './dot-sheet'
import { playChord } from '@/lib/audio'
import { PianoKeyboard, rangeFor } from './piano-keyboard'

const TABS = [
  { id: 'detector', label: 'Detector de acordes', to: 'piano' },
  { id: 'escala', label: 'Piano y escalas', to: 'piano/escala' },
  { id: 'hoja', label: 'Hoja con puntos', to: 'piano/hoja' },
]

const NOMBRE: Record<string,string> = { C:"Do", "C#":"Do#", D:"Re", Eb:"Mi♭", E:"Mi", F:"Fa", "F#":"Fa#", G:"Sol", Ab:"La♭", A:"La", Bb:"Si♭", B:"Si" };
const CROM = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

function aIngles(ch:string){
  const c = ch.trim();
  const mapa:Record<string,string> = { Sol:"G", Do:"C", Re:"D", Mi:"E", Fa:"F", La:"A", Si:"B" };
  for(const esp of ["Sol","Do","Re","Mi","Fa","La","Si"]){
    if(c.startsWith(esp)) return mapa[esp] + c.slice(esp.length);
  }
  return c;
}

function notasDeAcorde(ch:string){
  ch = aIngles(ch);
  let root = ch.slice(0,1);
  let resto = ch.slice(1);
  if(resto.startsWith("#")||resto.startsWith("b")){ root+=resto[0]; resto=resto.slice(1); }
  const alias:Record<string,string>={ "Db":"C#","Eb":"Eb","Gb":"F#","Ab":"Ab","Bb":"Bb" };
  const rootNorm = alias[root]||root;
  const ri = CROM.indexOf(rootNorm);
  if(ri===-1) return [];
  let pat=[0,4,7];
  const r=resto.toLowerCase();
  if(r==="m"||r==="min"||r==="-") pat=[0,3,7];
  else if(r==="maj7") pat=[0,4,7,11];
  else if(r==="m7"||r==="min7") pat=[0,3,7,10];
  else if(r==="7"||r==="dom7") pat=[0,4,7,10];
  else if(r==="dim"||r==="°"||r==="o") pat=[0,3,6];
  else if(r==="aug"||r==="+") pat=[0,4,8];
  else if(r==="sus2") pat=[0,2,7];
  else if(r==="sus4"||r==="sus") pat=[0,5,7];
  else if(r==="add9"||r==="add2") pat=[0,4,7,14];
  else if(r==="9") pat=[0,4,7,10,14];
  else if(r==="6") pat=[0,4,7,9];
  else if(r==="m7b5") pat=[0,3,6,10];
  return pat.map(s=>NOMBRE[CROM[(ri+s)%12]]);
}

function midiDeAcorde(ch:string){
  ch = aIngles(ch);
  let root = ch.slice(0,1);
  let resto = ch.slice(1);
  if(resto.startsWith("#")||resto.startsWith("b")){ root+=resto[0]; resto=resto.slice(1); }
  const alias:Record<string,string>={ "Db":"C#","Eb":"Eb","Gb":"F#","Ab":"Ab","Bb":"Bb" };
  const rootNorm = alias[root]||root;
  const ri = CROM.indexOf(rootNorm);
  if(ri===-1) return [];
  let pat=[0,4,7];
  const r=resto.toLowerCase();
  if(r==="m"||r==="min"||r==="-") pat=[0,3,7];
  else if(r==="maj7") pat=[0,4,7,11];
  else if(r==="m7"||r==="min7") pat=[0,3,7,10];
  else if(r==="7"||r==="dom7") pat=[0,4,7,10];
  else if(r==="dim"||r==="°"||r==="o") pat=[0,3,6];
  else if(r==="aug"||r==="+") pat=[0,4,8];
  else if(r==="sus2") pat=[0,2,7];
  else if(r==="sus4"||r==="sus") pat=[0,5,7];
  else if(r==="add9"||r==="add2") pat=[0,4,7,14];
  else if(r==="9") pat=[0,4,7,10,14];
  else if(r==="6") pat=[0,4,7,9];
  else if(r==="m7b5") pat=[0,3,6,10];
  const base = 60 + ri;
  return pat.map(s=> base + s);
}

export function PianoHub({ tab, params }: { tab: string; params: URLSearchParams }) {
  const active = TABS.some((t) => t.id === tab) ? tab : 'detector'
  const [prog, setProg] = useState<string[] | null>(null)
  const [practicando, setPracticando] = useState(false)
  const [paso, setPaso] = useState(0)
  const [terminado, setTerminado] = useState(false)
  const [bien, setBien] = useState(false)
  const [sonando, setSonando] = useState(-1)
  const [sonandoMidis, setSonandoMidis] = useState<number[]>([])
  const yaAvance = useRef(false)
  const yaAuto = useRef(false)
  const timers = useRef<number[]>([])

  const leer = () => {
    try {
      const raw = localStorage.getItem("teoric-progresion")
      if (raw) {
        const p = JSON.parse(raw)
        if (Array.isArray(p) && p.length > 0) setProg(p)
      }
    } catch {}
  }
  useEffect(() => {
    leer()
    const onFocus = () => leer()
    const onStorage = () => leer()
    window.addEventListener("focus", onFocus)
    window.addEventListener("storage", onStorage)
    const id = setInterval(leer, 500)
    return () => {
      window.removeEventListener("focus", onFocus)
      window.removeEventListener("storage", onStorage)
      clearInterval(id)
      timers.current.forEach(t => clearTimeout(t))
    }
  }, [])

  const tocarSecuencia = (lista: string[]) => {
    timers.current.forEach(t => clearTimeout(t))
    timers.current = []
    lista.forEach((ch, i) => {
      const midis = midiDeAcorde(ch)
      const t1 = window.setTimeout(() => {
        setSonando(i)
        setSonandoMidis(midis)
        playChord(midis)
      }, 700 + i * 1600)
      const t2 = window.setTimeout(() => {
        if (i === lista.length - 1) {
          setSonando(-1)
          setSonandoMidis([])
        }
      }, 700 + i * 1600 + 1400)
      timers.current.push(t1, t2)
    })
  }

  useEffect(() => {
    if (!prog || prog.length === 0 || yaAuto.current) return
    if (localStorage.getItem("teoric-autoplay") !== "1") return
    yaAuto.current = true
    localStorage.removeItem("teoric-autoplay")
    tocarSecuencia(prog)
  }, [prog])

  const tocarDeNuevo = () => {
    if (!prog) return
    tocarSecuencia(prog)
  }

  const empezarPractica = () => { setPracticando(true); setPaso(0); setTerminado(false); setBien(false); yaAvance.current = false; }

  const cuandoCorrecto = () => {
    if (!practicando || yaAvance.current) return;
    yaAvance.current = true;
    setBien(true);
    setTimeout(() => {
      setBien(false);
      yaAvance.current = false;
      if (paso + 1 >= (prog?.length || 0)) { setTerminado(true); setPracticando(false); }
      else setPaso(paso + 1);
    }, 1200);
  }

  const actual = prog ? prog[paso] : null;

  // TECLAS QUE SE PRENDEN - SIEMPRE SE VE, NO SOLO 1 SEGUNDO
  // Si está sonando, muestra ese acorde. Si no, muestra el primero para que veas el color.
  const indiceMostrar = sonando >= 0 ? sonando : 0
  const midisMostrar = prog && prog.length > 0 ? (sonandoMidis.length > 0 ? sonandoMidis : midiDeAcorde(prog[indiceMostrar])) : []
  const rangoMostrar = midisMostrar.length > 0 ? rangeFor(midisMostrar, 1) : null
  const nombreMostrar = prog && prog.length > 0 ? (NOMBRE[aIngles(prog[indiceMostrar])] || prog[indiceMostrar]) : ""

  return (
    <>
      <nav aria-label="Herramientas de piano" className="grid grid-cols-3 gap-1 rounded-xl border-2 border-foreground bg-card p-1">
        {TABS.map((t) => (
          <a key={t.id} href={href(t.to)} aria-current={active === t.id ? 'page' : undefined} className={cn('flex min-h-11 items-center justify-center rounded-lg px-1 text-center text-xs font-bold leading-tight sm:text-sm', active === t.id ? 'bg-secondary text-secondary-foreground' : '')}>
            {t.label}
          </a>
        ))}
      </nav>

      {prog && prog.length > 0 && !practicando && !terminado && active === 'detector' && (
        <div className="mt-3 rounded-xl border-2 border-yellow-400 bg-yellow-100 p-3 text-center">
          <p className="text-sm font-bold text-black">🎹 Desde Modos, toca: {prog.join(" - ")}</p>
          <p className="text-xs text-black/70">{sonando >= 0 ? `🔊 Sonando: ${nombreMostrar} — ${notasDeAcorde(prog[sonando]).join(" - ")}` : "Toca esos acordes en el piano de abajo, uno por uno"}</p>
          <div className="mt-2 flex justify-center gap-1.5">
            {prog.map((ch, i) => (
              <span key={i} className={cn("rounded-full px-3 py-1 text-xs font-extrabold", i === sonando ? "bg-yellow-400 text-black ring-2 ring-black" : "bg-white text-black border border-black/20")}>
                {NOMBRE[aIngles(ch)] || ch}
              </span>
            ))}
          </div>
          <div className="mt-2 flex justify-center gap-2">
            <button onClick={tocarDeNuevo} className="rounded-full bg-black px-4 py-2 text-xs font-bold text-white">🔊 Escuchar de nuevo</button>
            <button onClick={empezarPractica} className="rounded-full bg-black px-4 py-2 text-xs font-bold text-white">▶ Practicar progresión</button>
            <button onClick={() => { localStorage.removeItem("teoric-progresion"); localStorage.removeItem("teoric-autoplay"); setProg(null); yaAuto.current = false; setSonando(-1); setSonandoMidis([]); }} className="rounded-full bg-white px-4 py-2 text-xs font-bold text-black border-2 border-black">✖️ Quitar</button>
          </div>
        </div>
      )}

      {/* TECLAS DE COLOR - GRANDE Y SIEMPRE VISIBLE */}
      {prog && prog.length > 0 && rangoMostrar && active === 'detector' && !practicando && (
        <div className="mt-3 rounded-xl border-2 border-yellow-400 bg-yellow-50 p-2">
          <p className="mb-1 text-center text-xs font-extrabold text-black">👀 Mira: {nombreMostrar} — {prog && notasDeAcorde(prog[indiceMostrar]).join(" - ")}</p>
          <PianoKeyboard start={rangoMostrar.start} end={rangoMostrar.end} lit={midisMostrar} showAllNames size="md" />
        </div>
      )}

      {active === 'detector' && (
        <ChordDetector
          expected={practicando ? actual : null}
          onCorrect={cuandoCorrecto}
          practice={prog ? {
            activo: practicando,
            paso,
            total: prog.length,
            actual,
            notas: actual ? notasDeAcorde(actual) : [],
            bien,
            terminado,
            prog,
            onEscuchar: () => { if (actual) playChord(midiDeAcorde(actual)) },
            onSalir: () => setPracticando(false),
            onEmpezar: empezarPractica,
          } : null}
        />
      )}
      {active === 'escala' && <ScalePiano key={params.get('tono') ?? ''} initialTone={Number(params.get('tono') ?? 0)} />}
      {active === 'hoja' && <DotSheet />}
    </>
  )
}
