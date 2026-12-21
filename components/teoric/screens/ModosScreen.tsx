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

function notasDe(id:string){
  const mapa: Record<string,string> = {
    C:"Do - Mi - Sol", G:"Sol - Si - Re", Am:"La - Do - Mi", F:"Fa - La - Do",
    D:"Re - Fa# - La", Em:"Mi - Sol - Si", E:"Mi - Sol# - Si", A:"La - Do# - Mi",
    "F#m":"Fa# - La - Do#", Dm:"Re - Fa - La", Bb:"Sib - Re - Fa",
  };
  return mapa[id] || "";
}

function notasCambiar(nombre:string){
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
    setProg(lista[Math.floor(Math.random() * lista.length)]);
  };
  const usarEnPiano = () => {
    localStorage.setItem("teoric-progresion", JSON.stringify(prog));
    window.location.href = "/piano";
  };
  const copiarProg = () => {
    navigator.clipboard.writeText(prog.join(" - "));
    alert("Copiado: " + prog.join(" - "));
  };

  return (
    <div>
      <h1 className="text-2xl font-extrabold px-1">Modos</h1>
      <p className="px-1 text-sm text-muted-foreground">Genera ideas para tus canciones</p>

      {/* TABS - DISEÑO ORIGINAL NEGRO */}
      <div className="mt-3 rounded-[28px] bg-neutral-900 p-3">
        <div className="flex flex-wrap justify-center gap-1">
          {["Generador","Famosas • 50","De Paso • 50","Cambiar"].map(t=>{
            const real = t.startsWith("Generador") ? "Generador" : t.startsWith("Famosas") ? "Famosas" : t.startsWith("De Paso") ? "De Paso" : "Cambiar";
            return <button key={t} onClick={()=>{ setTab(real); if(real==="Famosas") setFiltro("Famosas"); }} className={ (tab===real || (real==="Famosas" && filtro==="Famosas")) ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>{t}</button>
          })}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-1">
          {["Calculadora","Familia","Ejercicios"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} className={tab===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>{t==="Calculadora" ? "🧮 Calculadora" : t==="Familia" ? "👨‍👩‍👧 Familia" : "✍️ Ejercicios"}</button>
          ))}
        </div>
        <div className="mt-1 flex justify-center">
          <button onClick={()=>setTab("Buscador")} className={tab==="Buscador" ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>🔍 Buscador</button>
        </div>

        {/* ===== GENERADOR - ORIGINAL ===== */}
        {(tab==="Generador" || tab==="Famosas") && (
          <div className="mt-3">
            <div className="flex flex-wrap justify-center gap-2">
              {["Todos","Feliz","Triste","Épica"].map(f=>(
                <button key={f} onClick={()=>{setFiltro(f); setTab("Generador");}} className={filtro===f ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{f}</button>
              ))}
            </div>
            <div className="mt-2 flex justify-center">
              <button onClick={()=>setFiltro("Oscura")} className={filtro==="Oscura" ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>Oscura</button>
            </div>

            <p className="mt-4 text-center text-2xl font-extrabold text-yellow-400">{prog.join(" - ")}</p>

            <div className="mt-3 rounded-2xl bg-neutral-800/60 p-3 space-y-2">
              {prog.map(c=>(
                <div key={c} className="flex items-center gap-3">
                  <span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{c}</span>
                  <span className="text-sm text-white/80">{notasDe(c)}</span>
                </div>
              ))}
            </div>

            <button onClick={generar} className="mx-auto mt-4 flex rounded-full bg-yellow-400 px-6 py-3 font-extrabold text-black">🎲 Generar • {filtro}</button>
            <div className="mt-3 flex justify-center gap-2">
              <button onClick={usarEnPiano} className="rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
              <button onClick={copiarProg} className="rounded-full bg-neutral-800 px-4 py-2.5 text-sm font-extrabold text-white">📋 Copiar</button>
              <button className="rounded-full bg-neutral-800 px-3 py-2.5 text-white">🤍</button>
            </div>
            <p className="mt-2 text-center text-xs text-white/50">Usar en Piano te lleva al Piano para tocarla</p>
          </div>
        )}

        {/* ===== CAMBIAR - MISMO DISEÑO NEGRO ===== */}
        {tab==="Cambiar" && (
          <div className="mt-3">
            <p className="font-extrabold text-white">Estoy en:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {NOTAS.map((n,i)=>(
                <button key={n} onClick={()=>setDesde(i)} className={desde===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
              ))}
            </div>

            <p className="mt-3 font-extrabold text-white">Me quiero ir a:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">
              {NOTAS.map((n,i)=>(
                <button key={n} onClick={()=>setHacia(i)} className={hacia===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
              ))}
            </div>

            <p className="mt-3 font-extrabold text-white">¿Mayor o menor?</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button onClick={()=>setMenor(false)} className={!menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Mayor</button>
              <button onClick={()=>setMenor(true)} className={menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Menor</button>
            </div>

            <p className="mt-4 text-center text-xs font-bold text-white/60">De {origenNombre} a {destinoNombre}, toca:</p>
            <p className="mt-1 text-center text-2xl font-extrabold text-yellow-400">{ivNombre} → {vNombre} → {destinoNombre}</p>

            <div className="mt-3 rounded-2xl bg-neutral-800/60 p-3 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{ivNombre}</span><span className="text-sm text-white/80">{notasCambiar(ivNombre)}</span></div>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-black">4</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{vNombre}</span><span className="text-sm text-white/80">{notasCambiar(vNombre)}</span></div>
                <span className="rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-black">5</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{destinoNombre}</span><span className="text-sm text-white/80">{notasCambiar(destinoNombre)}</span></div>
                <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">1 ★</span>
              </div>
            </div>

            <p className="mt-2 text-center text-xs text-white/60">O sea: {origenNombre} → {ivNombre} - {vNombre} - {destinoNombre} 🎸</p>

            <button onClick={copiarCambiar} className="mx-auto mt-3 flex rounded-full bg-yellow-400 px-6 py-3 font-extrabold text-black">📋 Copiar</button>

            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">¿Qué hace Cambiar? Técnica: Modulación</p>
              <p className="mt-1 text-white/80">Te ayuda a cambiar de tono sin que suene feo. No saltas de golpe, Cambiar te calcula un puente de 2 acordes para llegar bonito.</p>
              <p className="mt-1 text-white/80">Usa la Modulación por Cadencia Auténtica: <b className="text-yellow-400">4 → 5 → 1</b></p>
              <p className="mt-1 text-white/80"><b>1</b> es tu casa, donde suena a descanso. <b>4</b> te aleja un poquito. <b>5</b> crea tensión y quiere volver al <b>1</b>.</p>
              <p className="mt-1 text-white/80">Ejemplo: De La a Do, tocas <b>Fa (4) → Sol (5) → Do (1)</b> y suena bien, no brusco.</p>
            </div>
          </div>
        )}

        {/* ===== OTROS ===== */}
        {(tab==="De Paso" || tab==="Calculadora" || tab==="Familia" || tab==="Ejercicios" || tab==="Buscador") && (
          <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-sm text-white">
            <p className="font-extrabold text-yellow-400">{tab}</p>
            <p className="mt-1 text-white/80">Ya viene, lo dejamos funcional en el siguiente paso.</p>
          </div>
        )}
      </div>
    </div>
  );
}
