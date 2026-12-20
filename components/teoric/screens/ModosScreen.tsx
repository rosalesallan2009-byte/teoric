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
// --- NUEVO: notas de cada acorde para el mini piano ---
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
  const [guardado, setGuardado] = useState("");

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
    setGuardado(prog.join(" - ")); setTimeout(()=>setGuardado(""),2500);
    window.location.hash = "/piano";
    setTimeout(()=>{ window.dispatchEvent(new HashChangeEvent("hashchange")); },100);
  };

  const generar = () => { const p = POOLS[animo]; const n: string[] = []; for(let i=0;i<4;i++) n.push(p[Math.floor(Math.random()*p.length)]); setGenerada(n); };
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
    <div className="flex flex-col items-center bg-black min-h-screen w-full py-8 px-4">
      <h2 className="text-white text-xl font-bold mb-2">Modos</h2>
      <p className="text-white/60 text-[13px] mb-4">Genera ideas para tus canciones</p>
      {guardado!=="" && <div className="w-full max-w-[360px] bg-yellow-400 text-black rounded-xl p-3 text-center text-[13px] font-bold mb-3">✅ Guardada: {guardado} — Ve a Piano para tocarla</div>}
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
            <p className="text-white/50 text-[11px] mt-2">Usar en Piano la guarda y te lleva al Piano para tocarla</p>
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
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">📖 ¿Qué es? Concepto completo</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">Semitono:</b> Distancia más chiquita. De una tecla a la siguiente, blanca o negra. Do → Do# = 1 semitono. Mi → Fa = 1 semitono.<br/><b className="text-white">Tono:</b> 2 semitonos. Do → Re = 1 tono. Do → Mi = 2 tonos.<br/><b className="text-white">Intervalo:</b> Distancia entre 2 notas. 2da, 3ra, 4ta, 5ta, 6ta, 7ma, 8va. Y calidad: Mayor, menor, justa.<br/><b className="text-white">¿Para qué sirve?</b> Para armar acordes, escalas, saber por qué suena alegre o triste, y combinar notas sin que suene mal.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🎹 Cómo usarla</p><p className="text-white/70 text-[13px] leading-6 mt-2">1. Elige Nota 1, ej: Do.<br/>2. Elige Nota 2, ej: Mi.<br/>3. Te dice semitonos, tonos, intervalo y cómo suena.<br/>4. Toca esas 2 notas en tu piano y escucha.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🔗 Cómo combinar notas</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">Acorde Mayor:</b> Nota + 4 semitonos + 3 semitonos. Ej: Do + Mi + Sol = C. Suena alegre.<br/><b className="text-white">Acorde Menor:</b> Nota + 3 + 4. Ej: Do + Mib + Sol = Cm. Suena triste.<br/><b className="text-white">Escala Mayor:</b> Tono - Tono - Semitono - Tono - Tono - Tono - Semitono.<br/><b className="text-white">Combinan bien:</b> 3ra Mayor = alegre, 3ra menor = triste, 5ta justa = fuerte, 4ta justa = himno, 6ta Mayor = dulce, 7ma menor = blues.<br/><b className="text-white">Tensas:</b> 2da menor y Tritono (6 semitonos) dan suspenso. Úsalas y luego resuelve a un acorde tranquilo.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]">
            <p className="text-white/80 text-[13px] mb-2">Nota 1 - Desde:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setCalc1(t)} className={calc1===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <p className="text-white/80 text-[13px] mt-4 mb-2">Nota 2 - Hasta:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setCalc2(t)} className={calc2===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <div className="bg-yellow-400 rounded-2xl p-4 mt-4 text-center"><p className="text-black font-bold text-[22px]">{NOMBRE[calc1]} → {NOMBRE[calc2]}</p><p className="text-black/80 text-[13px] font-bold mt-1">{dist} semitonos = {dist/2} tonos • {interv[0]}</p><p className="text-black/70 text-[12px] mt-1">{interv[2]}</p></div>
            <p className="text-white/70 text-[13px] mt-3">De {NOMBRE[calc1]} a {NOMBRE[calc2]} hay {dist} semitonos. Es {interv[0]}. Practica: toca {NOMBRE[calc1]}, luego {NOMBRE[calc2]}.</p>
          </div>
          <p className="text-white font-bold text-[14px] mt-1">Tabla completa - Toca uno para probar</p>
          {INTERVALOS.map(([n,d,desc])=>(
            <button key={n} onClick={()=>{setCalc1("C"); setCalc2(CROM[d%12]);}} className="bg-[#111] rounded-2xl p-4 border border-[#333] text-left"><p className="text-white font-bold text-[14px]">{n}</p><p className="text-white/60 text-[12px]">{desc}</p></button>
          ))}
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">❓ Preguntas</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">¿Por qué Do-Mi es Mayor y Do-Mib menor?</b> Mi está a 4 semitonos, Mib a 3. Ese 1 semitono cambia todo.<br/><b className="text-white">¿Qué es 8va?</b> Misma nota más aguda. Do grave → Do agudo = 12 semitonos.</p></div>
        </div>
      )}

      {tab==="familia" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">📖 ¿Qué es la Familia?</p><p className="text-white/70 text-[13px] leading-6 mt-2">Son los 7 acordes de una tonalidad. Con ellos haces cualquier canción en ese tono sin salirte. Se arma con la escala. Ej en Do: Do-Re-Mi-Fa-Sol-La-Si → C - Dm - Em - F - G - Am - Bdim.<br/><b className="text-white">Regla:</b> I-IV-V Mayores (fuertes). ii-iii-vi menores (suaves). vii° disminuido (tensión).</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🎭 Función de cada acorde</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">I - Casa:</b> Empieza y termina. Descanso. Ej: C.<br/><b className="text-white">IV - Paseo:</b> Te mueve tranquilo. Ej: F.<br/><b className="text-white">V - Tensión:</b> Quiere volver a casa. Ej: G → C.<br/><b className="text-white">vi - Relativo menor:</b> Triste, hermano menor de I. Ej: Am. Para baladas.<br/><b className="text-white">ii - Suave:</b> Prepara a V. Ej: Dm → G → C.<br/><b className="text-white">iii - Suave triste:</b> Para pasar de I a vi. Ej: Em.<br/><b className="text-white">vii° - Tensión máxima:</b> Para pasar a I. Ej: Bdim → C.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🔗 Cómo combinar acordes</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">1. La más usada:</b> I - vi - IV - V = C - Am - F - G. Pop, reggaetón, balada.<br/><b className="text-white">2. Rock:</b> I - IV - V = C - F - G.<br/><b className="text-white">3. Balada triste:</b> vi - IV - I - V = Am - F - C - G.<br/><b className="text-white">4. Épica:</b> I - V - vi - IV = C - G - Am - F.<br/><b className="text-white">5. Jazz:</b> ii - V - I = Dm - G - C.<br/><b className="text-white">Regla:</b> Empieza en I, pasea por IV o vi, mete tensión con V, vuelve a I. Nunca suena mal.<br/><b className="text-white">Truco:</b> Cambia C por Am, F por Dm, G por Em. Suena parecido pero más interesante.<br/><b className="text-white">Canción:</b> Verso = suaves (vi, ii, iii). Coro = fuertes (I, IV, V). Así el coro se siente más grande.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]">
            <p className="text-white/80 text-[13px] mb-2">Tonalidad - Elige una:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setFamTono(t)} className={famTono===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <p className="text-white font-bold text-[16px] mt-4">Familia de {NOMBRE[famTono]} Mayor</p>
            <p className="text-white/60 text-[12px]">Relativo menor: {famRel}m • Escala: {famEscala}</p>
          </div>
          {fam.map(f=>(
            <div key={f.grado} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[15px]">{f.grado} - <span className="text-yellow-400">{f.chord}</span></p><p className="text-white/60 text-[12px]">Notas: {f.notas}</p><p className="text-white/60 text-[12px]">Función: {f.func}</p></div>
          ))}
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Progresiones con esta familia</p>
            <p className="text-yellow-400 font-bold mt-2">{fam[0].chord} - {fam[5].chord} - {fam[3].chord} - {fam[4].chord}</p><p className="text-white/60 text-[12px]">Pop - 1 6 4 5 - La más usada</p>
            <p className="text-yellow-400 font-bold mt-2">{fam[0].chord} - {fam[3].chord} - {fam[4].chord}</p><p className="text-white/60 text-[12px]">Rock - 1 4 5</p>
            <p className="text-yellow-400 font-bold mt-2">{fam[5].chord} - {fam[3].chord} - {fam[0].chord} - {fam[4].chord}</p><p className="text-white/60 text-[12px]">Balada - 6 4 1 5</p>
            <p className="text-yellow-400 font-bold mt-2">{fam[1].chord} - {fam[4].chord} - {fam[0].chord}</p><p className="text-white/60 text-[12px]">Jazz - 2 5 1</p>
          </div>
          <p className="text-white font-bold text-[14px]">Todas las familias - Toca una</p>
          {CROM.map((t,ti)=>{ const f=familiaDe(ti); return (
            <button key={t} onClick={()=>setFamTono(t)} className="bg-[#111] rounded-2xl p-4 border border-[#333] text-left"><p className="text-white font-bold text-[14px]">{NOMBRE[t]} Mayor</p><p className="text-yellow-400 font-bold text-[13px]">{f.map(x=>x.chord).join(" - ")}</p></button>
          );})}
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🎼 Ejemplo completo en Do</p><p className="text-white/70 text-[13px] leading-6 mt-2">Verso: C - Am - F - G (2 veces, suave).<br/>Coro: F - G - Em - Am (más fuerte).<br/>Puente: Dm - G - C. Con solo la familia de Do ya hiciste una canción.</p></div>
        </div>
      )}

      {tab==="ejer" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">📖 ¿Qué es practicar?</p><p className="text-white/70 text-[13px] leading-6 mt-2">Un ejercicio es una secuencia corta que repites para que tus dedos aprendan solos. Entrenas: dedos, oído, ritmo y las dos manos.<br/><b className="text-white">Regla de oro:</b> Lento y bien, no rápido y mal. 10 minutos todos los días es mejor que 1 hora un día.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🎹 Cómo usarlo</p><p className="text-white/70 text-[13px] leading-6 mt-2">1. Elige escala. Si eres nuevo, Do Mayor.<br/>2. Elige nivel: Principiante, Intermedio, Avanzado.<br/>3. Practica cada uno 5 veces lento.<br/>4. Cuando te salga sin mirar, sube de nivel.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🔗 Cómo combinar - Rutina completa</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">Calentamiento (2 min):</b> Ejercicio 1, muy lento, dedos 1-2-3-4-5.<br/><b className="text-white">Práctica (5 min):</b> Ejercicios 2 y 3. Saltos, arpegios, terceras.<br/><b className="text-white">Reto (3 min):</b> Ejercicios 4 y 5. Dos manos, al revés, con ritmo.<br/><b className="text-white">Manos:</b> Izquierda bajo (nota grave). Derecha acorde o melodía. Primero cada mano sola, luego juntas, lento.<br/><b className="text-white">Ritmo:</b> Primero negras (1 golpe). Luego corcheas (2 golpes). Luego metrónomo 60, 70, 80.<br/><b className="text-white">Escalas:</b> Domina Do Mayor → Sol Mayor (Fa#) → Re Mayor → La menor.<br/><b className="text-white">Errores:</b> Tocar rápido con errores, mirar solo una mano, no contar tiempo. Si te pasa, baja velocidad a la mitad.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]">
            <p className="text-white/80 text-[13px] mb-2">Escala:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setEjerEscala(t)} className={ejerEscala===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]} Mayor</button>))}</div>
            <p className="text-white/80 text-[13px] mt-4 mb-2">Nivel:</p>
            <div className="flex flex-wrap gap-2">{["Principiante","Intermedio","Avanzado"].map(n=>(<button key={n} onClick={()=>setEjerNivel(n)} className={ejerNivel===n?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{n}</button>))}</div>
            <p className="text-white/60 text-[12px] mt-3">Escala: <b className="text-white">{NOMBRE[ejerEscala]} Mayor</b> • Nivel: <b className="text-white">{ejerNivel}</b> • Notas: {ejerNotas.join(" - ")}</p>
          </div>
          {ejerLista.map(([tit,notas,como])=>(
            <div key={tit} className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">{tit}</p><p className="text-yellow-400 font-bold text-[13px] mt-1">{notas}</p><p className="text-white/60 text-[12px] mt-1">{como}</p></div>
          ))}
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Rutina de 10 minutos</p><p className="text-white/70 text-[13px] leading-6 mt-2">1. Calentamiento: Ejercicio 1, 2 min lento.<br/>2. Práctica: Ejercicios 2 y 3, 5 min.<br/>3. Reto: Ejercicio 4 y 5, 3 min.<br/>Si te sale sin mirar, sube de nivel.</p></div>
        </div>
      )}

      {tab==="busc" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">📖 ¿Qué es tonalidad?</p><p className="text-white/70 text-[13px] leading-6 mt-2">Es el tono de la canción, su casa. Ej: Si está en Do Mayor, su casa es Do, sus acordes son de la familia de Do, sus notas Do-Re-Mi-Fa-Sol-La-Si.<br/><b className="text-white">¿Por qué saberlo?</b> Para saber qué acordes tocar y no tocar notas que suenan mal.<br/><b className="text-white">Sostenido #:</b> Sube medio tono. <b className="text-white">Bemol b:</b> Baja medio tono. Do Mayor tiene 0. Sol Mayor tiene 1 (Fa#). Re Mayor tiene 2 (Fa#, Do#).</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🔍 Cómo usar el Buscador</p><p className="text-white/70 text-[13px] leading-6 mt-2">1. Elige una nota, ej: Fa#.<br/>2. Te muestro en qué tonalidades mayores y menores aparece.<br/>3. Úsalo cuando no sabes en qué tono está una canción.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">🔗 Cómo combinar para encontrar el tono</p><p className="text-white/70 text-[13px] leading-6 mt-2"><b className="text-white">Paso 1 - Anota:</b> Todos los acordes. Ej: G - Em - C - D.<br/><b className="text-white">Paso 2 - Nota rara:</b> Si hay Fa#, busca Fa#. Aparece en Sol, Re, La, Mi. NO en Do. Entonces no es Do.<br/><b className="text-white">Paso 3 - Descarta:</b> Si tiene Fa# y Do#, solo puede ser Re, La, Mi.<br/><b className="text-white">Paso 4 - Casa:</b> El primer y último acorde casi siempre son la casa. Si empieza y termina en G, es Sol Mayor.<br/><b className="text-white">Paso 5 - Combina con Familia:</b> Si es Sol, ve a Familia, elige Sol, y ahí tienes los 7 acordes para tocarla completa.<br/><b className="text-white">Práctica:</b> Busca Fa# → Familia Sol → toca G-Em-C-D. Busca Mib → Familia Mib → Eb-Cm-Ab-Bb. Así conectas Buscador + Familia + Ejercicios.<br/><b className="text-white">Truco:</b> Muchos bemoles (Mib, Lab, Sib) = tonalidad con bemoles: Fa, Sib, Mib, Lab.</p></div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]">
            <p className="text-white/80 text-[13px] mb-2">Nota que buscas:</p>
            <div className="flex flex-wrap gap-2">{CROM.map(t=>(<button key={t} onClick={()=>setBuscNota(t)} className={buscNota===t?"bg-yellow-400 text-black rounded-full px-3 py-1 text-[13px] font-bold":"bg-[#222] text-white rounded-full px-3 py-1 text-[13px] font-bold"}>{NOMBRE[t]}</button>))}</div>
            <p className="text-white font-bold text-[16px] mt-4">{NOMBRE[buscNota]} aparece en:</p>
            <p className="text-white/60 text-[12px]">En {buscMayores.length} mayores y {buscMenores.length} menores. Si tu canción tiene {NOMBRE[buscNota]}, no puede estar en las que NO aparecen aquí.</p>
          </div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Mayores ({buscMayores.length})</p>{buscMayores.map(t=>(<p key={t} className="text-yellow-400 font-bold text-[13px] mt-1">{NOMBRE[t]} Mayor</p>))}</div>
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">Menores ({buscMenores.length})</p>{buscMenores.map(t=>(<p key={t} className="text-yellow-400 font-bold text-[13px] mt-1">{NOMBRE[t]} menor</p>))}</div>
          <p className="text-white font-bold text-[14px]">Tabla: cada nota y sus tonalidades</p>
          {CROM.map((t,ti)=>{ const may=CROM.filter((_,tono)=>[0,2,4,5,7,9,11].map(s=>(tono+s)%12).includes(ti)); return (
            <button key={t} onClick={()=>setBuscNota(t)} className="bg-[#111] rounded-2xl p-4 border border-[#333] text-left"><p className="text-white font-bold text-[14px]">{NOMBRE[t]}</p><p className="text-white/60 text-[12px]">Mayores: {may.map(x=>NOMBRE[x]).join(", ")}</p></button>
          );})}
          <div className="bg-[#111] rounded-2xl p-4 border border-[#333]"><p className="text-white font-bold text-[14px]">¿Cómo saber el tono de una canción?</p><p className="text-white/70 text-[13px] leading-6 mt-2">1. Anota todas las notas / acordes.<br/>2. Busca la nota rara (la que tiene # o b).<br/>3. La tonalidad que tenga todas esas notas es la correcta.<br/>4. Si tiene Fa# y Do#, es Sol o Re o La. Prueba con el primer acorde.</p></div>
        </div>
      )}
    </div>
  );
}
