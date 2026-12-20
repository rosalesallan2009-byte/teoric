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
const INTERVALOS: [string, number, string][] = [
  ["Unísono",0,"Misma nota"],
  ["2da menor",1,"1 semitono • Tenso, misterioso"],
  ["2da Mayor",2,"2 semitonos = 1 tono • Suave, paso"],
  ["3ra menor",3,"3 semitonos • Triste • Acordes menores"],
  ["3ra Mayor",4,"4 semitonos = 2 tonos • Alegre • Acordes mayores"],
  ["4ta justa",5,"5 semitonos • Abierto, himno"],
  ["Tritono",6,"6 semitonos = 3 tonos • Muy tenso"],
  ["5ta justa",7,"7 semitonos • Fuerte, rock, perfecta"],
  ["6ta menor",8,"8 semitonos • Melancólico"],
  ["6ta Mayor",9,"9 semitonos • Dulce"],
  ["7ma menor",10,"10 semitonos • Blues, tensión suave"],
  ["7ma Mayor",11,"11 semitonos • Elegante, jazz"],
  ["Octava",12,"12 semitonos • Misma nota más aguda"],
];
function notaEn(idx:number){ return NOMBRE[CROM[((idx%12)+12)%12]]; }
function familiaDe(tono:number){
  const esc=[0,2,4,5,7,9,11]; const cal=["","m","m","","","m","dim"];
  const grados=["I","ii","iii","IV","V","vi","vii°"];
  const func=["Casa - descanso","Suave - paseo","Suave - triste","Paseo - movimiento","Tensión - quiere volver a I","Triste - relativo menor","Tensión máxima - disminuido"];
  return esc.map((s,i)=>{
    const idx=tono+s; const chord=CROM[idx%12]+cal[i];
    const base=[0,4,7]; const pat = cal[i]==="m" ? [0,3,7] : cal[i]==="dim" ? [0,3,6] : base;
    const notas=pat.map(x=>notaEn(idx+x)).join(" - ");
    return { grado:grados[i], chord, notas, func:func[i] };
  });
}
function escalaNotas(tono:number, tipo:string){
  const pat = tipo==="Menor" ? [0,2,3,5,7,8,10,12] : [0,2,4,5,7,9,11,12];
  return pat.map(s=>notaEn(tono+s));
}
function notasDeAcorde(ch:string){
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
  else if(r==="11") pat=[0,4,7,10,14,17];
  else if(r==="13") pat=[0,4,7,10,14,21];
  return pat.map(s=>notaEn(ri+s));
}
function MiniPiano({ prog }:{ prog:string[] }){
  return (
    <div className="flex flex-col gap-1.5 mt-2">
      {prog.map((c,i)=>(
        <div key={i} className="flex items-center gap-1.5">
          <span className="bg-yellow-400 text-black rounded-md px-1.5 py-0.5 text-[11px] font-bold min-w-[52px] text-center shrink-0">{c}</span>
          <span className="text-white/60 text-[11px]">{notasDeAcorde(c).join(" - ")}</span>
        </div>
      ))}
    </div>
  );
}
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
    try{ (navigate as any)("piano"); }catch{}
    try{ (navigate as any)("Piano"); }catch{}
    try{ window.dispatchEvent(new CustomEvent("teoric-go-piano", { detail: prog })); }catch{}
    try{ localStorage.setItem("teoric-ir-piano", "1"); }catch{}
    // Plan B: tocar el botón Piano de abajo automáticamente
    setTimeout(()=>{
      const btns = Array.from(document.querySelectorAll("button"));
      const b = btns.find(x=>x.textContent?.trim()==="Piano");
      if(b) (b as HTMLButtonElement).click();
      else window.location.hash = "piano";
    }, 100);
  };
  onsttgenerar = () => { const p = POOLS[animo]; const n: string[] = []; for(let i=0;i<4;i++) n.push(p[Math.floor(Math.random()*p.length)]); setGenerada(n); };
  const idx = CROM.indexOf(a);
  const ivBase = CROM[(idx+5)%12]; const vBase = CROM[(idx+7)%12];
  const ivShow = modo==="mayor" ? NOMBRE[ivBase] : NOMBRE[ivBase]+"m";
  const vShow = NOMBRE[vBase]; const aShow = modo==="mayor" ? NOMBRE[a] : NOMBRE[a]+"m";
  const i1 = CROM.indexOf(calc1); const i2 = CROM.indexOf(calc2);
  let dist = (i2 - i1 + 12) % 12; if(dist===0) dist=12;
  const interv = INTERVALOS[dist] || INTERVALOS[0];
  const famIdx = CROM.indexOf(famTono); const fam = familiaDe(famIdx);
  const famEscala = escalaNotas(famIdx, "Mayor").join(" - ");
  const famRel = notaEn(famIdx+9);
  const ejerIdx = CROM.indexOf(ejerEscala); const ejerNotas = escalaNotas(ejerIdx, "Mayor");
  const ejerLista = ejerNivel==="Principiante"
    ? [["1. Sube y baja", ejerNotas.slice(0,5).join(" - ")+" - "+ejerNotas.slice(0,4).reverse().join(" - "), "Toca lento, 5 veces. Dedos 1-2-3-4-5."],["2. Saltos de 3ra", `${ejerNotas[0]} - ${ejerNotas[2]} - ${ejerNotas[4]} - ${ejerNotas[2]} - ${ejerNotas[0]}`, "Salta una nota cada vez. Suena a acorde."],["3. Solo 3 notas", `${ejerNotas[0]} - ${ejerNotas[1]} - ${ejerNotas[2]} - ${ejerNotas[1]} - ${ejerNotas[0]}`, "Para calentar. Muy lento."],["4. Escala completa", ejerNotas.join(" - ")+" - "+ejerNotas.slice(0,7).reverse().join(" - "), "Sube y baja sin parar."],["5. Mano izquierda", `${ejerNotas[0]} - ${ejerNotas[4]} - ${ejerNotas[0]} - ${ejerNotas[4]}`, "Izquierda sola. Bajo + 5ta."]]
    : ejerNivel==="Intermedio"
    ? [["1. Escala con ritmo", ejerNotas.join(" - ")+" (negra, corchea, corchea, negra)", "Cambia el ritmo. No toques todo igual."],["2. Arpegio", `${ejerNotas[0]} - ${ejerNotas[2]} - ${ejerNotas[4]} - ${ejerNotas[6]} - ${ejerNotas[4]} - ${ejerNotas[2]} - ${ejerNotas[0]}`, "Notas del acorde una por una."],["3. Terceras", `${ejerNotas[0]}-${ejerNotas[2]} | ${ejerNotas[1]}-${ejerNotas[3]} | ${ejerNotas[2]}-${ejerNotas[4]}`, "De dos en dos. Suena a ejercicio clásico."],["4. Al revés", [...ejerNotas].reverse().join(" - "), "Baja primero, luego sube."],["5. Dos manos", `${ejerNotas[0]} (izquierda) + ${ejerNotas.slice(0,3).join(" - ")} (derecha)`, "Izquierda bajo, derecha acorde. Juntas."]]
    : [["1. Escala rápida", ejerNotas.join(" - ")+" x2 rápido", "Con metrónomo 80 BPM. Sin errores."],["2. Pentatónica + Blues", `${ejerNotas[0]} - ${ejerNotas[1]} - ${ejerNotas[3]} - ${ejerNotas[4]} - ${ejerNotas[6]}`, "Improvisa solo con esas. Inventa ritmo."],["3. Inversiones", `${ejerNotas[2]}-${ejerNotas[4]}-${ejerNotas[6]} | ${ejerNotas[4]}-${ejerNotas[6]}-${ejerNotas[0]}`, "Mismo acorde, diferente orden."],["4. Cromatismo", `${ejerNotas[0]} - ${notaEn(ejerIdx+1)} - ${ejerNotas[1]} - ${notaEn(ejerIdx+3)} - ${ejerNotas[2]}`, "Pasa por las teclas negras entre blancas."],["5. Improvisación", `Elige 3 notas de ${NOMBRE[ejerEscala]} Mayor y crea tu melodía`, "Graba tu melodía y escúchala."]];
  const buscIdx = CROM.indexOf(buscNota);
  const buscMayores = CROM.filter((_,tono)=>{
    const esc=[0,2,4,5,7,9,11].map(s=>(tono+s)%12); return esc.includes(buscIdx);
  });
  const buscMenores = CROM.filter((_,tono)=>{
    const esc=[0,2,3,5,7,8,10].map(s=>(tono+s)%12); return esc.includes(buscIdx);
  });
  const TabBtn = ({id,label}:{id:typeof tab;label:string}) => (
    <button onClick={()=>setTab(id)} className={tab===id?"bg-yellow-400 text-black rounded-full py-2 px-2 text-[11px] font-bold":"text-white/70 py-2 px-2 text-[11px] font-bold"}>{label}</button>
  );
  return (
    <div className="flex flex-col items-center w-full">
      <h2 className="text-white text-xl font-bold mb-2">Modos</h2>
      <p className="text-white/60 text-[13px] mb-4">Genera ideas para tus canciones</p>
      {copiado!=="" && <div className="w-full max-w-[360px] bg-white text-black rounded-xl p-2 text-center text-[12px] font-bold mb-3">📋 Copiado: {copiado}</div>}
      <div className="w-full max-w-[360px] flex flex-wrap gap-1 bg-[#222] rounded-2xl p-1 mb-4 justify-center">
        <TabBtn id="gen" label="Generador" />
        <TabBtn id="famosas" label="Famosas • 50" />
        <TabBtn id="paso" label="De Paso • 50" />
        <TabBtn id="cambiar" label="Cambiar" />
        <TabBtn id="calc" label="🧮 Calculadora" />
        <TabBtn id="familia" label="👨‍👩‍👧 Familia" />
        <TabBtn id="ejer" label="✍️ Ejercicios" />
        <TabBtn id="busc" label="🔍 Buscador" />
      </div>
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
