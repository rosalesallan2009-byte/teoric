"use client";
import { useState } from "react";
import { navigate } from "@/lib/router";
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
["D","G","A
 export function ModosScreen() {
  const [tab, setTab] = useState<"gen"|"famosas"|"paso"|"cambiar"|"calc"|"familia"|"ejer"|"busc">("gen");
  const [animo, setAnimo] = useState("Todos");
  const [generada, setGenerada] = useState<string[]>(["C","G","Am","F"]);
  const [de, setDe] = useState("C");
  const [a, setA] = useState("D");
  const [modo, setModo] = useState<"mayor"|"menor">("mayor");
  const [calc1, setCalc1] = useState("C");
  const [calc2, setCalc2] = useState("E");
  const [famTono, setFamTono] = useState("C");
  const [ejerEscala, setEjerEscala] = useState("C");
  const [ejerNivel, setEjerNivel] = useState("Principiante");
  const [buscNota, setBuscNota] = useState("F#");
  const [favs, setFavs] = useState<string[]>(()=>{ try{ return JSON.parse(localStorage.getItem("teoric-fav-prog")||"[]") }catch{ return [] } });
  const [copiado, setCopiado] = useState("");
  const toggleFav = (p:string)=>{
    const nf = favs.includes(p) ? favs.filter(x=>x!==p) : [...favs, p];
    setFavs(nf); localStorage.setItem("teoric-fav-prog", JSON.stringify(nf));
  };
  const copiar = async (p:string)=>{
    try{ await navigator.clipboard.writeText(p); }catch{ const ta=document.createElement("textarea"); ta.value=p; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
    setCopiado(p); setTimeout(()=>setCopiado(""),1500);
  };
  const usarEnPiano = (prog:string[])=>{
    try{ localStorage.setItem("teoric-progresion", JSON.stringify(prog)); }catch{}
    navigate("piano");
  };
  const generar = () => {
          {tab==="gen" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
            <div className="flex flex-wrap justify-center gap-2 my-3">{Object.keys(POOLS).map(x=>(<button key={x} onClick={()=>setAnimo(x)} className={animo===x?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[12px] font-bold"}>{x}</button>))}</div>
            <p className="text-yellow-400 font-bold text-[20px] mt-2">{generada.join(" - ")}</p>
            <div className="text-left bg-[#1a1a1a] rounded-xl p-3 mt-3"><MiniPiano prog={generada} /></div>
            <button onClick={generar} className="bg-yellow-400 text-black rounded-full px-6 py-2 text-[14px] font-bold mt-4">🎲 Generar • {animo}</button>
            <div className="flex gap-2 justify-center mt-2">
              <button onClick={()=>usarEnPiano(generada)} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold">🎹 Usar en Piano</button>
              <button onClick={()=>copiar(generada.join(" - "))} className="bg-[#222] text-white rounded-full px-4 py-2 text-[12px] font-bold">📋 Copiar</button>
              <button onClick={()=>toggleFav(generada.join(" - "))} className="bg-[#222] text-white rounded-full px-3 py-2 text-[12px] font-bold">{favs.includes(generada.join(" - "))?"❤️":"🤍"}</button>
            </div>
            <p className="text-white/50 text-[11px] mt-2">Usar en Piano te lleva al Piano para tocarla</p>
          </div>
          {favs.length>0 && (
            <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400">
              <p className="text-white font-bold text-[14px]">❤️ Tus favoritas ({favs.length})</p>
              {favs.map((f,i)=>(
                <div key={i} className="flex items-center justify-between gap-2 mt-2">
                  <span className="text-yellow-400 font-bold text-[13px]">{f}</span>
                  <div className="flex gap-1">
                    <button onClick={()=>usarEnPiano(f.split(" - "))} className="bg-white text-black rounded-full px-2 py-1 text-[11px] font-bold">🎹 Usar</button>
                    <button onClick={()=>toggleFav(f)} className="bg-[#222] text-white rounded-full px-2 py-1 text-[11px]">❌</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      {tab==="famosas" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">{FAMOSAS.map(([n,p,e])=>{
          const prog=p.split(" - "); const isFav=favs.includes(p);
          return (
          <div key={n} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><div className="flex justify-between items-start"><p className="text-white font-bold text-[14px]">{n}</p><button onClick={()=>toggleFav(p)} className="text-[18px]">{isFav?"❤️":"🤍"}</button></div><p className="text-yellow-400 font-bold text-[18px]">{p}</p><p className="text-white/60 text-[12px]">{e}</p><div className="bg-[#1a1a1a] rounded-xl p-3"><MiniPiano prog={prog} /></div><div className="flex gap-2 mt-2"><button onClick={()=>usarEnPiano(prog)} className="bg-yellow-400 text-black rounded-full px-4 py-1.5 text-[12px] font-bold flex-1">🎹 Usar en Piano</button><button onClick={()=>copiar(p)} className="bg-[#222] text-white rounded-full px-3 py-1.5 text-[12px] font-bold">📋</button></div><button onClick={()=>{setGenerada(prog); setTab("gen");}} className="bg-[#222] text-white rounded-full px-4 py-1 text-[12px] font-bold mt-2 w-full">Ver en Generador</button></div>
        )})}</div>
      )}
      {tab==="paso" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3"><p className="text-white/60 text-[12px] text-center">Un acorde De Paso es uno que pones en medio para llegar más suave al siguiente.</p>{DE_PASO.map(([d,p,aa,por],i)=>{
          const prog=[d,p,aa];
          return (
          <div key={i} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[18px]">{d} → <span className="text-yellow-400">{p}</span> → {aa}</p><p className="text-white/60 text-[12px]">{por}</p><div className="bg-[#1a1a1a] rounded-xl p-3"><MiniPiano prog={prog} /></div><div className="flex gap-2 mt-2"><button onClick={()=>usarEnPiano(prog)} className="bg-yellow-400 text-black rounded-full px-3 py-1.5 text-[12px] font-bold flex-1">🎹 Usar en Piano</button><button onClick={()=>copiar(prog.join(" - "))} className="bg-[#222] text-white rounded-full px-3 py-1.5 text-[12px] font-bold">📋 Copiar</button></div></div>
        )})}</div>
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
            <div className="flex gap-2 justify-center mt-3"><button onClick={()=>usarEnPiano([ivShow, vShow, aShow])} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold">🎹 Usar en Piano</button><button onClick={()=>copiar(`${ivShow} - ${vShow} - ${aShow}`)} className="bg-[#222] text-white rounded-full px-4 py-2 text-[12px] font-bold">📋 Copiar</button></div>
          </div>
        </div>
      )}
          {tab==="calc" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
            <p className="text-white font-bold">¿Qué intervalo hay entre 2 notas?</p>
            <p className="text-white/60 text-[12px] mt-1">Toca la primera nota, luego la segunda</p>
            <div className="flex gap-4 justify-center my-3">
              <div><p className="text-white/60 text-[11px]">1ra nota</p><div className="flex flex-wrap gap-1 justify-center max-w-[150px]">{CROM.map(t=>(<button key={t} onClick={()=>setCalc1(t)} className={calc1===t?"bg-yellow-400 text-black rounded-full px-2 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-2 py-1 text-[12px]"}>{NOMBRE[t]}</button>))}</div></div>
              <div><p className="text-white/60 text-[11px]">2da nota</p><div className="flex flex-wrap gap-1 justify-center max-w-[150px]">{CROM.map(t=>(<button key={t} onClick={()=>setCalc2(t)} className={calc2===t?"bg-yellow-400 text-black rounded-full px-2 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-2 py-1 text-[12px]"}>{NOMBRE[t]}</button>))}</div></div>
            </div>
            <p className="text-yellow-400 font-bold text-[20px]">{NOMBRE[calc1]} → {NOMBRE[calc2]} = {interv[0]}</p>
            <p className="text-white/60 text-[12px]">{interv[2]}</p>
          </div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px] mb-2">📚 Todos los intervalos desde {NOMBRE[calc1]}</p>{INTERVALOS.map(([n,d,desc])=>{ const nota = notaEn(i1+d); return (<div key={n} className="flex justify-between py-1.5 border-b border-[#222] last:border-0"><span className="text-white text-[13px]">{n} <span className="text-white/50">({d} semitonos)</span></span><span className="text-yellow-400 font-bold text-[13px]">{NOMBRE[calc1]} → {nota}</span></div>)})}</div>
        </div>
      )}
      {tab==="familia" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Elige tu tonalidad:</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setFamTono(t)} className={famTono===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400"><p className="text-white font-bold text-[16px]">Familia de {NOMBRE[famTono]} Mayor</p><p className="text-white/60 text-[12px]">Escala: {famEscala}</p><p className="text-white/60 text-[12px]">Relativo menor: {famRel}m • Suena igual pero triste</p><div className="mt-3 flex flex-col gap-2">{fam.map((f)=>{ const prog=[f.chord]; return (<div key={f.grado} className="bg-[#1a1a1a] rounded-xl p-3"><div className="flex justify-between"><span className="text-yellow-400 font-bold">{f.grado} • {f.chord}</span><span className="text-white/60 text-[12px]">{f.notas}</span></div><p className="text-white/60 text-[12px]">{f.func}</p><button onClick={()=>usarEnPiano(prog)} className="bg-white text-black rounded-full px-3 py-1 text-[11px] font-bold mt-1">🎹 Probar en Piano</button></div>)})}</div><button onClick={()=>usarEnPiano(fam.map(f=>f.chord))} className="bg-yellow-400 text-black rounded-full px-4 py-2 text-[13px] font-bold w-full mt-3">🎹 Tocar toda la familia en Piano</button></div>
        </div>
      )}
      {tab==="ejer" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Escala para practicar:</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setEjerEscala(t)} className={ejerEscala===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div><p className="text-white font-bold text-[14px] mt-4">Tu nivel:</p><div className="flex gap-2 mt-2">{["Principiante","Intermedio","Avanzado"].map(n=>(<button key={n} onClick={()=>setEjerNivel(n)} className={ejerNivel===n?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[12px] font-bold"}>{n}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400"><p className="text-white font-bold text-[16px]">✍️ Ejercicios en {NOMBRE[ejerEscala]} Mayor</p><p className="text-white/60 text-[12px]">Notas: {ejerNotas.join(" - ")}</p><div className="flex flex-col gap-3 mt-3">{ejerLista.map(([tit,notas,desc])=>(<div key={tit} className="bg-[#1a1a1a] rounded-xl p-3"><p className="text-yellow-400 font-bold text-[13px]">{tit}</p><p className="text-white text-[13px] mt-1">{notas}</p><p className="text-white/60 text-[12px]">{desc}</p></div>))}</div><button onClick={()=>usarEnPiano(ejerNotas.slice(0,4))} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold w-full mt-3">🎹 Probar en Piano</button></div>
        </div>
      )}
      {tab==="busc" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">¿En qué tonalidades suena bien mi nota?</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setBuscNota(t)} className={buscNota===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400 text-center"><p className="text-white font-bold text-[16px]">Nota: {NOMBRE[buscNota]}</p><p className="text-white/60 text-[12px] mt-1">Suena bien en estas tonalidades Mayores:</p><p className="text-yellow-400 font-bold text-[15px] mt-1">{buscMayores.map(n=>NOMBRE[n]).join(" • ")}</p><p className="text-white/60 text-[12px] mt-3">Y en estas menores:</p><p className="text-yellow-400 font-bold text-[15px] mt-1">{buscMenores.map(n=>NOMBRE[n]+"m").join(" • ")}</p><p className="text-white/50 text-[11px] mt-3">Tip: Si tu nota es {NOMBRE[buscNota]}, prueba empezar tu canción en {NOMBRE[buscMayores[0]]} Mayor o {NOMBRE[buscMenores[0]]}m</p><button onClick={()=>usarEnPiano([buscNota])} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold mt-3">🎹 Escuchar en Piano</button></div>
        </div>
      )}
    </div>
  );
}
            {tab==="calc" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
            <p className="text-white font-bold">¿Qué intervalo hay entre 2 notas?</p>
            <p className="text-white/60 text-[12px] mt-1">Toca la primera nota, luego la segunda</p>
            <div className="flex gap-4 justify-center my-3">
              <div><p className="text-white/60 text-[11px]">1ra nota</p><div className="flex flex-wrap gap-1 justify-center max-w-[150px]">{CROM.map(t=>(<button key={t} onClick={()=>setCalc1(t)} className={calc1===t?"bg-yellow-400 text-black rounded-full px-2 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-2 py-1 text-[12px]"}>{NOMBRE[t]}</button>))}</div></div>
              <div><p className="text-white/60 text-[11px]">2da nota</p><div className="flex flex-wrap gap-1 justify-center max-w-[150px]">{CROM.map(t=>(<button key={t} onClick={()=>setCalc2(t)} className={calc2===t?"bg-yellow-400 text-black rounded-full px-2 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-2 py-1 text-[12px]"}>{NOMBRE[t]}</button>))}</div></div>
            </div>
            <p className="text-yellow-400 font-bold text-[20px]">{NOMBRE[calc1]} → {NOMBRE[calc2]} = {interv[0]}</p>
            <p className="text-white/60 text-[12px]">{interv[2]}</p>
          </div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px] mb-2">📚 Todos los intervalos desde {NOMBRE[calc1]}</p>{INTERVALOS.map(([n,d,desc])=>{ const nota = notaEn(i1+d); return (<div key={n} className="flex justify-between py-1.5 border-b border-[#222] last:border-0"><span className="text-white text-[13px]">{n} <span className="text-white/50">({d} semitonos)</span></span><span className="text-yellow-400 font-bold text-[13px]">{NOMBRE[calc1]} → {nota}</span></div>)})}</div>
        </div>
      )}
      {tab==="familia" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Elige tu tonalidad:</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setFamTono(t)} className={famTono===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400"><p className="text-white font-bold text-[16px]">Familia de {NOMBRE[famTono]} Mayor</p><p className="text-white/60 text-[12px]">Escala: {famEscala}</p><p className="text-white/60 text-[12px]">Relativo menor: {famRel}m • Suena igual pero triste</p><div className="mt-3 flex flex-col gap-2">{fam.map((f)=>{ const prog=[f.chord]; return (<div key={f.grado} className="bg-[#1a1a1a] rounded-xl p-3"><div className="flex justify-between"><span className="text-yellow-400 font-bold">{f.grado} • {f.chord}</span><span className="text-white/60 text-[12px]">{f.notas}</span></div><p className="text-white/60 text-[12px]">{f.func}</p><button onClick={()=>usarEnPiano(prog)} className="bg-white text-black rounded-full px-3 py-1 text-[11px] font-bold mt-1">🎹 Probar en Piano</button></div>)})}</div><button onClick={()=>usarEnPiano(fam.map(f=>f.chord))} className="bg-yellow-400 text-black rounded-full px-4 py-2 text-[13px] font-bold w-full mt-3">🎹 Tocar toda la familia en Piano</button></div>
        </div>
      )}
      {tab==="ejer" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Escala para practicar:</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setEjerEscala(t)} className={ejerEscala===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div><p className="text-white font-bold text-[14px] mt-4">Tu nivel:</p><div className="flex gap-2 mt-2">{["Principiante","Intermedio","Avanzado"].map(n=>(<button key={n} onClick={()=>setEjerNivel(n)} className={ejerNivel===n?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[12px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[12px] font-bold"}>{n}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400"><p className="text-white font-bold text-[16px]">✍️ Ejercicios en {NOMBRE[ejerEscala]} Mayor</p><p className="text-white/60 text-[12px]">Notas: {ejerNotas.join(" - ")}</p><div className="flex flex-col gap-3 mt-3">{ejerLista.map(([tit,notas,desc])=>(<div key={tit} className="bg-[#1a1a1a] rounded-xl p-3"><p className="text-yellow-400 font-bold text-[13px]">{tit}</p><p className="text-white text-[13px] mt-1">{notas}</p><p className="text-white/60 text-[12px]">{desc}</p></div>))}</div><button onClick={()=>usarEnPiano(ejerNotas.slice(0,4))} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold w-full mt-3">🎹 Probar en Piano</button></div>
        </div>
      )}
      {tab==="busc" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">¿En qué tonalidades suena bien mi nota?</p><div className="flex flex-wrap gap-2 mt-2">{CROM.map(t=>(<button key={t} onClick={()=>setBuscNota(t)} className={buscNota===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-yellow-400 text-center"><p className="text-white font-bold text-[16px]">Nota: {NOMBRE[buscNota]}</p><p className="text-white/60 text-[12px] mt-1">Suena bien en estas tonalidades Mayores:</p><p className="text-yellow-400 font-bold text-[15px] mt-1">{buscMayores.map(n=>NOMBRE[n]).join(" • ")}</p><p className="text-white/60 text-[12px] mt-3">Y en estas menores:</p><p className="text-yellow-400 font-bold text-[15px] mt-1">{buscMenores.map(n=>NOMBRE[n]+"m").join(" • ")}</p><p className="text-white/50 text-[11px] mt-3">Tip: Si tu nota es {NOMBRE[buscNota]}, prueba empezar tu canción en {NOMBRE[buscMayores[0]]} Mayor o {NOMBRE[buscMenores[0]]}m</p><button onClick={()=>usarEnPiano([buscNota])} className="bg-white text-black rounded-full px-4 py-2 text-[12px] font-bold mt-3">🎹 Escuchar en Piano</button></div>
        </div>
      )}
    </div>
  );
}
