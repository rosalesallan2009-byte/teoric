'use client'

import { useState } from 'react'

const NOTAS = ["Do","Do#","Re","Mib","Mi","Fa","Fa#","Sol","Lab","La","Sib","Si"];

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

// Notas de cada acorde para Cambiar
function notasCambiar(nombre:string){
  const base = nombre.replace("m","");
  const mapa: Record<string,string> = {
    Do:"Do - Mi - Sol", "Do#":"Do# - Fa - Sol#", Re:"Re - Fa# - La", Mib:"Mib - Sol - Sib",
    Mi:"Mi - Sol# - Si", Fa:"Fa - La - Do", "Fa#":"Fa# - La# - Do#", Sol:"Sol - Si - Re",
    Lab:"Lab - Do - Mib", La:"La - Do# - Mi", Sib:"Sib - Re - Fa", Si:"Si - Re# - Fa#",
    Dom:"Do - Mib - Sol", "Do#m":"Do# - Mi - Sol#", Rem:"Re - Fa - La", Mibm:"Mib - Solb - Sib",
    Mim:"Mi - Sol - Si", Fam:"Fa - Lab - Do", "Fa#m":"Fa# - La - Do#", Solm:"Sol - Sib - Re",
    Labm:"Lab - Sib - Mib", Lam:"La - Do - Mi", Sibm:"Sib - Reb - Fa", Sim:"Si - Re - Fa#",
  };
  return mapa[nombre] || "";
}

export function ModosScreen(){
  const [tab, setTab] = useState("Generador");
  const [filtro, setFiltro] = useState("Todos");
  const [prog, setProg] = useState<string[]>(["C","G","Am","F"]);

  // === CAMBIAR ===
  const [desde, setDesde] = useState(7);
  const [hacia, setHacia] = useState(0);
  const [menor, setMenor] = useState(false);
  // CORREGIDO: 4 = +5 semitonos, 5 = +7 semitonos
  const ivIdx = (hacia + 5) % 12;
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

      {/* ===== CAMBIAR - DISEÑO NUEVO ===== */}
      {tab==="Cambiar" && (
        <div>
          <div className="mt-3 rounded-2xl bg-white p-3 shadow-sm border border-black/10">
            <p className="font-extrabold">Estoy en:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {NOTAS.map((n,i)=>(
                <button key={n} onClick={()=>setDesde(i)} className={desde===i ? "rounded-xl bg-yellow-400 py-2.5 text-sm font-extrabold text-black border-2 border-black shadow-sm" : "rounded-xl bg-[#FFF8E1] py-2.5 text-sm font-bold text-black border border-black/10"}>{n}</button>
              ))}
            </div>

            <p className="mt-4 font-extrabold">Me quiero ir a:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {NOTAS.map((n,i)=>(
                <button key={n} onClick={()=>setHacia(i)} className={hacia===i ? "rounded-xl bg-yellow-400 py-2.5 text-sm font-extrabold text-black border-2 border-black shadow-sm" : "rounded-xl bg-[#FFF8E1] py-2.5 text-sm font-bold text-black border border-black/10"}>{n}</button>
              ))}
            </div>

            <p className="mt-4 font-extrabold">¿Mayor o menor?</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button onClick={()=>setMenor(false)} className={!menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black border-2 border-black" : "rounded-full bg-[#FFF8E1] py-2.5 text-sm font-bold text-black border border-black/10"}>Mayor</button>
              <button onClick={()=>setMenor(true)} className={menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black border-2 border-black" : "rounded-full bg-[#FFF8E1] py-2.5 text-sm font-bold text-black border border-black/10"}>Menor</button>
            </div>
          </div>

          <div className="mt-3 rounded-2xl bg-white p-4 shadow-sm border border-black/10">
            <p className="text-center text-xs font-bold text-black/60">De {origenNombre} a {destinoNombre}, toca:</p>
            <p className="mt-1 text-center text-2xl font-extrabold">{ivNombre} <span className="text-yellow-500">→</span> {vNombre} <span className="text-yellow-500">→</span> {destinoNombre}</p>
            <p className="mt-1 text-center text-xs font-semibold text-black/60">O sea: {origenNombre} → {ivNombre} - {vNombre} - {destinoNombre} 🎸</p>

            <div className="mt-3 space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-yellow-100 px-3 py-2.5">
                <div><p className="font-extrabold">{ivNombre}</p><p className="text-xs text-black/60">{notasCambiar(ivNombre)}</p></div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold border border-black/10">4</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-yellow-100 px-3 py-2.5">
                <div><p className="font-extrabold">{vNombre}</p><p className="text-xs text-black/60">{notasCambiar(vNombre)}</p></div>
                <span className="rounded-full bg-white px-2.5 py-1 text-xs font-extrabold border border-black/10">5</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-yellow-400 px-3 py-2.5 border-2 border-black">
                <div><p className="font-extrabold">{destinoNombre}</p><p className="text-xs text-black/70">{notasCambiar(destinoNombre)}</p></div>
                <span className="rounded-full bg-black px-2.5 py-1 text-xs font-extrabold text-white">1 ★</span>
              </div>
            </div>

            <button onClick={copiarCambiar} className="mt-3 w-full rounded-full bg-yellow-400 py-3 font-extrabold text-black border-2 border-black">📋 Copiar</button>
          </div>

          <div className="mt-3 rounded-2xl bg-yellow-100 p-4 text-sm text-black border border-black/10">
            <p className="font-extrabold">¿Qué hace Cambiar? Técnica: Modulación</p>
            <p className="mt-1">Te ayuda a cambiar de tono sin que suene feo. No saltas de golpe, Cambiar te calcula un puente de 2 acordes para llegar bonito.</p>
            <p className="mt-1">Usa la Modulación por Cadencia Auténtica: <b>4 → 5 → 1</b></p>
            <p className="mt-1"><b>1</b> es tu casa, donde suena a descanso. <b>4</b> te aleja un poquito. <b>5</b> crea tensión y quiere volver al <b>1</b>.</p>
            <p className="mt-1">Ejemplo: De La a Do, tocas <b>Fa (4) → Sol (5) → Do (1)</b> y suena bien, no brusco.</p>
          </div>
        </div>
      )}

      {/* ===== OTROS ===== */}
      {(tab==="Calculadora" || tab==="Familia" || tab==="Ejercicios" || tab==="Buscador") && (
        <div className="mt-3 rounded-xl border-2 border-black bg-yellow-100 p-3 text-sm text-black">
          <p className="font-extrabold">{tab}</p>
          <p className="mt-1">Ya viene, lo dejamos funcional en el siguiente paso.</p>
        </div>
      )}
    </div>
  );
}
