"use client";
import { useState } from "react";
const CROM = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];
const NOMBRE: Record<string,string> = { C:"Do", "C#":"Do#", D:"Re", Eb:"Mi♭", E:"Mi", F:"Fa", "F#":"Fa#", G:"Sol", Ab:"La♭", A:"La", Bb:"Si♭", B:"Si" };
const FAMOSAS = [
["Sensual / Pop","C - G - Am - F","La más usada en pop"],
["Triste","Am - F - C - G","Baladas que pegan"],
["Feliz / Anime","C - Am - F - G","Openings felices"],
["Épica","Dm - Bb - F - C","Cine / Trailers"],
["Rock","G - Em - C - D","Rock clásico"],
["Reguetón","Dm - Am - Bb - C","Dembow suave"],
["R&B","Cmaj7 - Am7 - Fmaj7 - G","Suena pro"],
["Nostalgia","F - Am - Dm - Bb","Suena a recuerdo"],
["Oscura","Am - Am - F - E","Flamenco"],
["Himno","C - F - Am - G","Worship"],
["Lo-fi","Cmaj7 - Bm7 - Am7 - G","Chill"],
["Dramática","Em - C - G - D","Sube y sube"],
["Pop 2000s","C - G - Em - D","Pop 2000"],
["Balada triste","Em - C - G - D","Para llorar"],
["Cumbia","C - F - G - C","Cumbia"],
["Vallenato","G - C - D - G","Vallenato"],
["Salsa","Dm - G - C - Am","Salsa romántica"],
["Jazz suave","Dm7 - G7 - Cmaj7 - Am7","Jazz fácil"],
["Bossa","Cmaj7 - Am7 - Dm7 - G7","Bossa nova"],
["Indie","F - C - Am - G","Indie"],
["K-pop","C - Em - Am - F","K-pop feliz"],
["Corridos","Am - G - F - E","Corridos"],
["Phonk","Dm - Dm - Bb - C","Phonk oscuro"],
["Navideña","C - Am - F - G","Villancicos"],
["Pop feliz 2","G - D - Em - C","Pop feliz"],
["Triste 2","C - Am - F - G","Triste suave"],
["Anime épico","Am - C - G - F","Anime épico"],
["Rock suave","C - F - G - Am","Rock suave"],
["Trap triste","Am - Dm - Am - E","Trap triste"],
["Soul","F - Dm - Bb - C","Soul"],
["Funk","C - F - C - G","Funk"],
["Disco","Am - F - G - Em","Disco"],
["Reggae","C - G - Am - F","Reggae"],
["Country","G - C - G - D","Country"],
["Blues","C - F - C - G","Blues"],
["Gospel","C - Am - F - G","Gospel"],
["Electrónica","Am - F - G - Em","Electrónica"],
["House","Cm - Ab - Bb - Gm","House"],
["Techno","Dm - Dm - Bb - C","Techno"],
["Dembow","Dm - Bb - C - Dm","Dembow"],
["Bachata","Am - E - Am - E","Bachata"],
["Merengue","C - G - Am - F","Merengue"],
["Ska","G - C - G - D","Ska"],
["Punk","G - C - D - G","Punk"],
["Metal suave","Em - C - D - Em","Metal suave"],
["Balada rock","G - Em - C - D","Balada rock"],
["Romántica","F - G - Em - Am","Romántica"],
["Acústica","C - G - Am - Em","Acústica"],
["Folk","G - Em - C - D","Folk"],
["Worship 2","G - Em - C - D","Worship"],
];
const DE_PASO = [
["C","E","Am","E es el V de Am"],
["Am","G","F","Bajas por pasos"],
["F","G","C","G es el V de C"],
["C","Dm","G","Dm prepara a G"],
["G","B","Em","B es el V de Em"],
["Dm","A","Dm","A devuelve a Dm"],
["F","Em","Dm","Bajada cromática"],
["C","A","Dm","A es el V de Dm"],
["Am","E","Am","Clásico flamenco"],
["G","Em","C","Em suaviza a C"],
["C","G","Am","G puente a Am"],
["Am","F","E","F baja a E"],
["Dm","Bb","C","Bb prepara a C"],
["Em","B","Em","B hace fuerte a Em"],
["F","C","Dm","C conecta F-Dm"],
["G","D","Em","D lleva a Em"],
["C","F","G","F paso a G"],
["Am","Dm","E","Dm prepara E"],
["Bb","F","C","F conecta Bb-C"],
["Dm","F","Bb","F suaviza Dm-Bb"],
["Em","Am","D","Am conecta Em-D"],
["C","Em","Am","Em paso suave a Am"],
["G","C","Am","C suaviza G-Am"],
["F","Dm","Bb","Dm conecta F-Bb"],
["D","A","Bm","A es el V de Bm"],
["Bm","A","G","A baja a G"],
["E","B","C#m","B es el V de C#m"],
["A","E","F#m","E es el V de F#m"],
["G","D","C","D conecta G-C"],
["E","A","B","A conecta E-B"],
["D","G","A","G conecta D-A"],
["A","D","E","D conecta A-E"],
["B","E","F#","E conecta B-F#"],
["F#","C#","D#m","C# es el V de D#m"],
["Ab","Eb","Fm","Eb es el V de Fm"],
["Bb","F","Gm","F es el V de Gm"],
["Eb","Bb","Cm","Bb es el V de Cm"],
["Db","Ab","Bbm","Ab es el V de Bbm"],
["Gb","Db","Ebm","Db es el V de Ebm"],
["C","G","Em","G conecta C-Em"],
["Am","C","F","C conecta Am-F"],
["Dm","G","Em","G conecta Dm-Em"],
["Em","G","Am","G conecta Em-Am"],
["F","G","Am","G conecta F-Am"],
["C","D","G","D conecta C-G"],
["G","A","D","A conecta G-D"],
["D","E","A","E conecta D-A"],
["A","B","E","B conecta A-E"],
["E","F#","B","F# conecta E-B"],
["F","A","Dm","A es el V de Dm"],
];
const POOLS: Record<string,string[]> = {
  Todos: ["C","Dm","Em","F","G","Am","Bdim","Bb","Cmaj7","Am7","Fmaj7","G7","Em7","Dm7"],
  Feliz: ["C","F","G","Am","Em","Cmaj7","Fmaj7","G7"],
  Triste: ["Am","Em","Dm","F","C","Am7","Dm7","Em7"],
  Épica: ["Dm","Bb","F","C","Gm","Am","Eb","Bb"],
  Oscura: ["Am","Dm","E","F","Bdim","Em","A","Dm"],
};
export function ModosScreen() {
  const [tab, setTab] = useState<"gen"|"famosas"|"paso"|"cambiar">("gen");
  const [animo, setAnimo] = useState("Todos");
  const [generada, setGenerada] = useState<string[]>(["C","G","Am","F"]);
  const [de, setDe] = useState("C");
  const [a, setA] = useState("D");
  const [modo, setModo] = useState<"mayor"|"menor">("mayor");
  const generar = () => { const p = POOLS[animo]; const n: string[] = []; for(let i=0;i<4;i++) n.push(p[Math.floor(Math.random()*p.length)]); setGenerada(n); };
  const idx = CROM.indexOf(a);
  const ivBase = CROM[(idx+5)%12]; const vBase = CROM[(idx+7)%12];
  const ivShow = modo==="mayor" ? NOMBRE[ivBase] : NOMBRE[ivBase]+"m";
  const vShow = NOMBRE[vBase]; const aShow = modo==="mayor" ? NOMBRE[a] : NOMBRE[a]+"m";
  return (
    <div className="flex flex-col items-center bg-black min-h-screen w-full py-8 px-4">
      <h2 className="text-white text-xl font-bold mb-2">Modos</h2>
      <p className="text-white/60 text-[13px] mb-4">Genera ideas para tus canciones</p>
      <div className="w-full max-w-[360px] grid grid-cols-4 gap-1 bg-[#222] rounded-full p-1 mb-4">
        <button onClick={()=>setTab("gen")} className={tab==="gen"?"bg-yellow-400 text-black rounded-full py-2 text-[11px] font-bold":"text-white/70 py-2 text-[11px] font-bold"}>Generador</button>
        <button onClick={()=>setTab("famosas")} className={tab==="famosas"?"bg-yellow-400 text-black rounded-full py-2 text-[11px] font-bold":"text-white/70 py-2 text-[11px] font-bold"}>Famosas • 50</button>
        <button onClick={()=>setTab("paso")} className={tab==="paso"?"bg-yellow-400 text-black rounded-full py-2 text-[11px] font-bold":"text-white/70 py-2 text-[11px] font-bold"}>De Paso • 50</button>
        <button onClick={()=>setTab("cambiar")} className={tab==="cambiar"?"bg-yellow-400 text-black rounded-full py-2 text-[11px] font-bold":"text-white/70 py-2 text-[11px] font-bold"}>Cambiar</button>
      </div>
      {tab==="gen" && (
        <div className="w-full max-w-[360px] bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
          <div className="flex flex-wrap justify-center gap-2 my-3">{Object.keys(POOLS).map(x=>(<button key={x} onClick={()=>setAnimo(x)} className={animo===x?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[12px] font-bold"}>{x}</button>))}</div>
          <p className="text-yellow-400 font-bold text-[20px] mt-2">{generada.join(" - ")}</p>
          <button onClick={generar} className="bg-yellow-400 text-black rounded-full px-6 py-2 text-[14px] font-bold mt-4">🎲 Generar • {animo}</button>
        </div>
      )}
      {tab==="famosas" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">{FAMOSAS.map(([n,p,e])=>(
          <div key={n} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">{n}</p><p className="text-yellow-400 font-bold text-[18px]">{p}</p><p className="text-white/60 text-[12px]">{e}</p><button onClick={()=>{setGenerada(p.split(" - ")); setTab("gen");}} className="bg-[#222] text-white rounded-full px-4 py-1 text-[12px] font-bold mt-2">Usar esta</button></div>
        ))}</div>
      )}
      {tab==="paso" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3"><p className="text-white/60 text-[12px] text-center">Un acorde De Paso es uno que pones en medio para llegar más suave al siguiente.</p>{DE_PASO.map(([d,p,aa,por],i)=>(
          <div key={i} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[18px]">{d} → <span className="text-yellow-400">{p}</span> → {aa}</p><p className="text-white/60 text-[12px]">{por}</p></div>
        ))}</div>
      )}
      {tab==="cambiar" && (
        <div className="w-full max-w-[360px] flex flex-col gap-4">
          <p className="text-white/60 text-[12px] text-center">Para cambiar de tonalidad, toca la IV y la V de la tonalidad a la que vas. Si vas a menor, es iv - V - i.</p>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]">
            <p className="text-white/80 text-[13px] mb-2">Estoy en:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setDe(t)} className={de===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <p className="text-white/80 text-[13px] mt-4 mb-2">Me quiero ir a:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setA(t)} className={a===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <p className="text-white/80 text-[13px] mt-4 mb-2">¿Mayor o menor?</p>
            <div className="flex gap-2"><button onClick={()=>setModo("mayor")} className={modo==="mayor"?"bg-yellow-400 text-black rounded-full px-4 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-4 py-1 text-[13px] font-bold"}>Mayor</button><button onClick={()=>setModo("menor")} className={modo==="menor"?"bg-yellow-400 text-black rounded-full px-4 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-4 py-1 text-[13px] font-bold"}>Menor</button></div>
          </div>
          <div className="bg-[#111] rounded-2xl p-5 border border-yellow-400 text-center">
            <p className="text-white/80 text-[13px]">De {NOMBRE[de]} a {aShow}, toca:</p>
            <p className="text-yellow-400 font-bold text-[22px] my-2">{ivShow} → {vShow} → {aShow}</p>
            <p className="text-white/60 text-[12px]">{modo==="mayor" ? `${ivShow} es la IV de ${aShow} • ${vShow} es la V` : `${ivShow} es la iv de ${aShow} • ${vShow} es la V`} • Y caes en {aShow}</p>
            <p className="text-white font-bold text-[14px] mt-3">O sea: {NOMBRE[de]} ... {ivShow} - {vShow} - {aShow} 🎉</p>
          </div>
        </div>
      )}
    </div>
  );
  }
