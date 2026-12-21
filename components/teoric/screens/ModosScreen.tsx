'use client'

import { useState } from 'react'

const NOTAS = ["Do","Do#","Re","Mib","Mi","Fa","Fa#","Sol","Lab","La","Sib","Si"];
const NOTAS_ID = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

const PROGRESIONES: Record<string, string[][]> = {
  "Todos": [["C","G","Am","F"], ["Am","F","C","G"], ["G","Em","C","D"]],
  "Feliz": [["C","G","Am","F"], ["C","F","G","C"]],
  "Triste": [["Am","F","C","E"], ["Am","Dm","E","Am"]],
  "Épica": [["C","G","Am","F"], ["F","G","Em","Am"]],
  "Oscura": [["Am","F","E","Am"], ["Dm","Bb","F","C"]],
  "Famosas": [["C","G","Am","F"], ["G","D","Em","C"], ["A","E","F#m","D"]],
};

const NOMBRES: Record<string,string> = {
  C:"Do", "C#":"Do#", D:"Re", Eb:"Mib", E:"Mi", F:"Fa", "F#":"Fa#", G:"Sol", Ab:"Lab", A:"La", Bb:"Sib", B:"Si",
  Am:"Lam", Em:"Mim", Dm:"Rem", "F#m":"Fa#m",
};

function nombreAcorde(id:string){
  if(id.endsWith("m")) return (NOMBRES[id.slice(0,-1)] || id.slice(0,-1)) + "m";
  return NOMBRES[id] || id;
}

function notasDe(id:string){
  const mapa: Record<string,string> = {
    C:"Do - Mi - Sol", G:"Sol - Si - Re", Am:"La - Do - Mi", F:"Fa - La - Do",
    D:"Re - Fa# - La", Em:"Mi - Sol - Si", E:"Mi - Sol# - Si", A:"La - Do# - Mi",
    "F#m":"Fa# - La - Do#", Dm:"Re - Fa - La", Bb:"Sib - Re - Fa",
  };
  return mapa[id] || "";
}

export function ModosScreen(){
  const [tab, setTab] = useState("Generador");
  const [filtro, setFiltro] = useState("Todos");
  const [prog, setProg] = useState<string[]>(["C","G","Am","F"]);

  // === CAMBIAR ===
  const [desde, setDesde] = useState(7);
  const [hacia, setHacia] = useState(0);
  const [menor, setMenor] = useState(false);
  const ivIdx = (hacia - 5 + 12) % 12;
  const vIdx = (hacia + 7) % 12;
  const ivNombre = NOTAS[ivIdx] + (menor ? "m" : "");
  const vNombre = NOTAS[vIdx];
  const destinoNombre = NOTAS[hacia] + (menor ? "m" : "");
  const origenNombre = NOTAS[desde] + (menor ? "m" : "");
  const copiarCambiar = () => {
    navigator.clipboard.writeText(`${ivNombre} - ${vNombre} - ${destinoNombre}`);
    alert("Copiado: " + ivNombre + " - " + vNombre + " - " + destinoNombre);
  };

  const generar = () => {
    const lista = PROGRESIONES[filtro] || PROGRESIONES["Todos"];
    const p = lista[Math.floor(Math.random() * lista.length)];
    setProg(p);
  };

  const usarEnPiano = () => {
    localStorage.setItem("teoric-progresion", JSON.stringify(prog));
    window.location.href = "/piano";
  };

  const copiarProg = () => {
    navigator.clipboard.writeText(prog.map(nombreAcorde).join(" - "));
    alert("Copiado: " + prog.map(nombreAcorde).join(" - "));
  };

  const TABS = ["Generador","De Paso","Cambiar","Calculadora","Familia","Ejercicios","Buscador"];

  return (
    <div className="p-3">
      <h1 className="text-2xl font-extrabold">Modos</h1>

      <div className="mt-2 flex flex-wrap gap-1">
        {TABS.map(t=>(
          <button key={t} onClick={()=>setTab(t)} className={tab===t ? "rounded-full bg-yellow-400 px-3 py-2 text-xs font-bold text-black border-2 border-black" : "rounded-full bg-neutral-800 px-3 py-2 text-xs font-bold text-white"}>{t}</button>
        ))}
      </div>

      {/* ===== GENERADOR ===== */}
      {tab==="Generador" && (
        <div>
          <div className="mt-3 flex flex-wrap justify-center gap-1">
            {["Todos","Feliz","Triste","Épica","Oscura","Famosas"].map(f=>(
              <button key={f} onClick={()=>setFiltro(f)} className={filtro===f ? "rounded-full bg-yellow-400 px-3 py-1 text-xs font-bold text-black" : "rounded-full bg-neutral-200 px-3 py-1 text-xs font-bold"}>{f}</button>
            ))}
          </div>
          <p className="mt-3 text-center text-xl font-extrabold">{prog.map(nombreAcorde).join(" - ")}</p>
          <div className="mt-2 space-y-1">
            {prog.map(c=>(
              <div key={c} className="flex justify-between rounded-lg bg-yellow-100 px-3 py-2 text-sm font-bold text-black"><span>{nombreAcorde(c)}</span><span>{notasDe(c)}</span></div>
            ))}
          </div>
          <button onClick={generar} className="mt-3 w-full rounded-full bg-yellow-400 py-3 font-extrabold text-black border-2 border-black">🎲 Generar • {filtro}</button>
          <div className="mt-2 flex gap-2">
            <button onClick={usarEnPiano} className="flex-1 rounded-full bg-black py-2 text-xs font-bold text-white">🎹 Usar en Piano</button>
            <button onClick={copiarProg} className="flex-1 rounded-full bg-white py-2 text-xs font-bold text-black border-2 border-black">📋 Copiar</button>
          </div>
          <p className="mt-1 text-center text-[11px] text-muted-foreground">Usar en Piano te lleva al Piano para tocarla</p>
        </div>
      )}

      {/* ===== DE PASO ===== */}
      {tab==="De Paso" && (
        <div className="mt-3 rounded-xl border-2 border-black bg-yellow-100 p-3 text-sm text-black">
          <p className="font-extrabold">De Paso</p>
          <p className="mt-1">Pronto: acordes de paso para conectar 2 acordes.</p>
          <p className="mt-1">Ejemplo: De Do a Sol, pasa por Re - Sol.</p>
        </div>
      )}

      {/* ===== CAMBIAR - NUEVO ===== */}
      {tab==="Cambiar" && (
        <div>
          <p className="mt-3 font-bold">Estoy en:</p>
          <div className="grid grid-cols-6 gap-1">
            {NOTAS.map((n,i)=>(
              <button key={n} onClick={()=>setDesde(i)} className={desde===i ? "rounded-lg bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "rounded-lg bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
            ))}
          </div>

          <p className="mt-3 font-bold">Me quiero ir a:</p>
          <div className="grid grid-cols-6 gap-1">
            {NOTAS.map((n,i)=>(
              <button key={n} onClick={()=>setHacia(i)} className={hacia===i ? "rounded-lg bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "rounded-lg bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
            ))}
          </div>

          <p className="mt-3 font-bold">¿Mayor o menor?</p>
          <div className="flex gap-2">
            <button onClick={()=>setMenor(false)} className={!menor ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "flex-1 rounded-full bg-neutral-800 py-2 text-sm font-bold text-white"}>Mayor</button>
            <button onClick={()=>setMenor(true)} className={menor ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "flex-1 rounded-full bg-neutral-800 py-2 text-sm font-bold text-white"}>Menor</button>
          </div>

          <div className="mt-3 rounded-xl bg-black p-4 text-center text-white">
            <p className="text-sm">De {origenNombre} a {destinoNombre}, toca:</p>
            <p className="my-1 text-2xl font-extrabold text-yellow-400">{ivNombre} → {vNombre} → {destinoNombre}</p>
            <p className="text-sm">
              {ivNombre} es el <span className="text-xs align-super">4</span> de {destinoNombre} - {vNombre} es el <span className="text-xs align-super">5</span> - Y caes en el <span className="text-xs align-super">1</span>
            </p>
            <p className="mt-1 text-sm">O sea: {origenNombre} → {ivNombre} - {vNombre} - {destinoNombre} 🎸</p>
            <div className="mt-2 flex justify-center">
              <button onClick={copiarCambiar} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black">📋 Copiar</button>
            </div>
          </div>

          <div className="mt-3 rounded-xl border-2 border-black bg-yellow-100 p-3 text-left text-sm text-black">
            <p className="font-extrabold">¿Qué hace Cambiar? Técnica: Modulación</p>
            <p className="mt-1">Te ayuda a cambiar de tono sin que suene feo. No saltas de golpe, Cambiar te calcula un puente de 2 acordes para llegar bonito.</p>
            <p className="mt-1">Usa la Modulación por Cadencia Auténtica: <b>4 → 5 → 1</b></p>
            <p className="mt-1"><b>1</b> es tu casa, donde suena a descanso. <b>4</b> te aleja un poquito. <b>5</b> crea tensión y quiere volver al <b>1</b>.</p>
            <p className="mt-1">Ejemplo: De La a Do, tocas <b>Fa (4) → Sol (5) → Do (1)</b> y suena bien, no brusco.</p>
          </div>
        </div>
      )}

      {/* ===== CALCULADORA / FAMILIA / EJERCICIOS / BUSCADOR ===== */}
      {(tab==="Calculadora" || tab==="Familia" || tab==="Ejercicios" || tab==="Buscador") && (
        <div className="mt-3 rounded-xl border-2 border-black bg-yellow-100 p-3 text-sm text-black">
          <p className="font-extrabold">{tab}</p>
          <p className="mt-1">Ya viene, lo dejamos funcional en el siguiente paso.</p>
        </div>
      )}
    </div>
  );
}
