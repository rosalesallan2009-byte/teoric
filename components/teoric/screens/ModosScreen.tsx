'use client'

import { useState } from 'react'
import { navigate } from '@/lib/router'

const NOTAS = ["Do","Do#","Re","Mib","Mi","Fa","Fa#","Sol","Lab","La","Sib","Si"];
const NOTAS_CODIGO = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

const PROGRESIONES: Record<string, string[][]> = {
  "Todos": [["C","G","Am","F"],["Am","F","C","G"],["G","Em","C","D"],["C","Am","F","G"],["F","C","G","Am"],["D","A","Bm","G"],["Em","C","G","D"],["G","C","Em","D"],["C","F","Am","G"],["A","F#m","D","E"],["Bm","G","D","A"],["E","C#m","A","B"]],
  "Feliz": [["C","G","Am","F"],["C","F","G","C"],["G","D","Em","C"],["C","Am","F","G"],["F","G","C","Am"],["D","G","Bm","A"],["G","C","D","G"],["C","G","F","C"],["A","D","E","A"],["E","A","B","E"]],
  "Triste": [["Am","F","C","E"],["Am","Dm","E","Am"],["Am","F","C","G"],["Em","C","G","D"],["Cm","Ab","Eb","Bb"],["Dm","Bb","F","A"],["F#m","D","A","E"],["Bm","G","D","A"],["Am","Em","F","E"],["Gm","Eb","Bb","F"]],
  "Épica": [["C","G","Am","F"],["F","G","Em","Am"],["C","Am","F","G"],["G","Em","C","D"],["D","Bm","G","A"],["A","E","F#m","D"],["E","C#m","A","B"],["F","C","Dm","Bb"],["Bb","F","Gm","Eb"],["C","G","F","G"]],
  "Oscura": [["Am","F","E","Am"],["Dm","Bb","F","C"],["Em","C","B","Em"],["Am","Dm","E","Am"],["F#m","D","A","C#"],["Bm","G","F#","Bm"],["Cm","Ab","G","Cm"],["Dm","C","Bb","A"],["Gm","Eb","D","Gm"],["Am","G","F","E"]],
  "Famosas": [["C","G","Am","F"],["G","D","Em","C"],["A","E","F#m","D"],["D","A","Bm","G"],["E","B","C#m","A"],["F","C","Dm","Bb"],["Bb","F","Gm","Eb"],["G","Em","C","D"],["C","Am","F","G"],["Am","F","C","G"]],
};

function notasDe(id:string){
  const mapa: Record<string,string> = { C:"Do - Mi - Sol", G:"Sol - Si - Re", Am:"La - Do - Mi", F:"Fa - La - Do", D:"Re - Fa# - La", Em:"Mi - Sol - Si", E:"Mi - Sol# - Si", A:"La - Do# - Mi", "F#m":"Fa# - La - Do#", Dm:"Re - Fa - La", Bb:"Sib - Re - Fa", Bm:"Si - Re - Fa#", "C#m":"Do# - Mi - Sol#", B:"Si - Re# - Fa#", Cm:"Do - Mib - Sol", Ab:"Lab - Do - Mib", Eb:"Mib - Sol - Sib", Gm:"Sol - Sib - Re", "F#":"Fa# - La# - Do#", "C#":"Do# - Fa - Sol#" };
  return mapa[id] || "";
}
function notasCambiar(nombre:string){
  const mapa: Record<string,string> = { Do:"Do - Mi - Sol", "Do#":"Do# - Fa - Sol#", Re:"Re - Fa# - La", Mib:"Mib - Sol - Sib", Mi:"Mi - Sol# - Si", Fa:"Fa - La - Do", "Fa#":"Fa# - La# - Do#", Sol:"Sol - Si - Re", Lab:"Lab - Do - Mib", La:"La - Do# - Mi", Sib:"Sib - Re - Fa", Si:"Si - Re# - Fa#", Dom:"Do - Mib - Sol", "Do#m":"Do# - Mi - Sol#", Rem:"Re - Fa - La", Mibm:"Mib - Solb - Sib", Mim:"Mi - Sol - Si", Fam:"Fa - Lab - Do", "Fa#m":"Fa# - La - Do#", Solm:"Sol - Sib - Re", Labm:"Lab - Sib - Mib", Lam:"La - Do - Mi", Sibm:"Sib - Reb - Fa", Sim:"Si - Re - Fa#" };
  return mapa[nombre] || "";
}
function aCodigoPiano(nombre:string){
  const mapa: Record<string,string> = { Do:"C", "Do#":"C#", Re:"D", Mib:"Eb", Mi:"E", Fa:"F", "Fa#":"F#", Sol:"G", Lab:"Ab", La:"A", Sib:"Bb", Si:"B", Dom:"Cm", "Do#m":"C#m", Rem:"Dm", Mibm:"Ebm", Mim:"Em", Fam:"Fm", "Fa#m":"F#m", Solm:"Gm", Labm:"Abm", Lam:"Am", Sibm:"Bbm", Sim:"Bm" };
  return mapa[nombre] || nombre;
}
function notasDeCodigo(codigo:string){
  const mapa: Record<string,string> = { "C":"Do - Mi - Sol", "C#":"Do# - Fa - Sol#", "D":"Re - Fa# - La", "Eb":"Mib - Sol - Sib", "E":"Mi - Sol# - Si", "F":"Fa - La - Do", "F#":"Fa# - La# - Do#", "G":"Sol - Si - Re", "Ab":"Lab - Do - Mib", "A":"La - Do# - Mi", "Bb":"Sib - Re - Fa", "B":"Si - Re# - Fa#", "Cdim":"Do - Mib - Solb", "C#dim":"Do# - Mi - Sol", "Ddim":"Re - Fa - Lab", "Ebdim":"Mib - Solb - Sibb", "Edim":"Mi - Sol - Sib", "Fdim":"Fa - Lab - Sib", "F#dim":"Fa# - La - Do", "Gdim":"Sol - Sib - Reb", "Abdim":"Lab - Sib - Re", "Adim":"La - Do - Mib", "Bbdim":"Sib - Reb - Fa", "Bdim":"Si - Re - Fa", "C7":"Do - Mi - Sol - Sib", "D7":"Re - Fa# - La - Do", "E7":"Mi - Sol# - Si - Re", "F7":"Fa - La - Do - Mib", "G7":"Sol - Si - Re - Fa", "A7":"La - Do# - Mi - Sol", "B7":"Si - Re# - Fa# - La", "C#7":"Do# - Fa - Sol# - Si", "Eb7":"Mib - Sol - Sib - Reb", "F#7":"Fa# - La# - Do# - Mi", "Ab7":"Lab - Do - Mib - Solb", "Bb7":"Sib - Re - Fa - Lab", "Cm":"Do - Mib - Sol", "Dm":"Re - Fa - La", "Em":"Mi - Sol - Si", "Fm":"Fa - Lab - Do", "Gm":"Sol - Sib - Re", "Am":"La - Do - Mi", "Bm":"Si - Re - Fa#", "C#m":"Do# - Mi - Sol#", "Ebm":"Mib - Solb - Sib", "F#m":"Fa# - La - Do#", "Abm":"Lab - Sib - Mib", "Bbm":"Sib - Reb - Fa", "Cm7":"Do - Mib - Sol - Sib", "Dm7":"Re - Fa - La - Do", "Em7":"Mi - Sol - Si - Re", "Fm7":"Fa - Lab - Do - Mib", "Gm7":"Sol - Sib - Re - Fa", "Am7":"La - Do - Mi - Sol", "Bm7":"Si - Re - Fa# - La", "Cmaj7":"Do - Mi - Sol - Si", "Gmaj7":"Sol - Si - Re - Fa#", "Amaj7":"La - Do# - Mi - Sol#", "Dmaj7":"Do - Mi - Sol - Si" };
  return mapa[codigo] || "";
}
function nombreIntervalo(semi:number){
  const mapa: Record<number,string> = { 0:"Unísono - misma nota", 1:"2da Menor", 2:"2da Mayor", 3:"3ra Menor", 4:"3ra Mayor", 5:"4ta Justa", 6:"Tritono / 4ta Aumentada", 7:"5ta Justa", 8:"6ta Menor", 9:"6ta Mayor", 10:"7ma Menor", 11:"7ma Mayor", 12:"8va - Octava" };
  return mapa[semi] || `${semi} semitonos`;
}
function raizDeAcorde(ch:string){
  const limpio = ch.trim();
  const raices = ["Do#","Mib","Fa#","Lab","Sib","Do","Re","Mi","Fa","Sol","La","Si","C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"];
  const mapaRaiz: Record<string,number> = { "Do":0, "Do#":1, "Re":2, "Mib":3, "Mi":4, "Fa":5, "Fa#":6, "Sol":7, "Lab":8, "La":9, "Sib":10, "Si":11, "C":0, "C#":1, "D":2, "Eb":3, "E":4, "F":5, "F#":6, "G":7, "Ab":8, "A":9, "Bb":10, "B":11 };
  for (const raiz of raices) {
    if (limpio.startsWith(raiz)) return { idx: mapaRaiz[raiz], resto: limpio.slice(raiz.length) };
    if (limpio.toLowerCase().startsWith(raiz.toLowerCase())) return { idx: mapaRaiz[raiz], resto: limpio.slice(raiz.length) };
  }
  return { idx: 0, resto: limpio };
}

export function ModosScreen(){
  const [tab, setTab] = useState("Generador");
  const [filtro, setFiltro] = useState("Todos");
  const [prog, setProg] = useState<string[]>(["C","G","Am","F"]);
  const [desde, setDesde] = useState(7);
  const [hacia, setHacia] = useState(0);
  const [menor, setMenor] = useState(false);
  const [pasoDesde, setPasoDesde] = useState(7);
  const [pasoHacia, setPasoHacia] = useState(9);
  const [estiloPaso, setEstiloPaso] = useState("Todos");
  const [calcTab, setCalcTab] = useState("Distancia");
  const [calcDe, setCalcDe] = useState(0);
  const [calcA, setCalcA] = useState(7);
  const [calcEscalaTono, setCalcEscalaTono] = useState(0);
  const [calcEscalaMenor, setCalcEscalaMenor] = useState(false);
  const [calcAcordeRoot, setCalcAcordeRoot] = useState(7);
  const [calcAcordeTipo, setCalcAcordeTipo] = useState("Mayor");
  const [calcTransA, setCalcTransA] = useState(2);
  const [calcTransTexto, setCalcTransTexto] = useState("Mim Do Sol Re");
  const [transSeccion, setTransSeccion] = useState<string | null>(null);
  const [calcTransMenor, setCalcTransMenor] = useState(true);
  const [calcQueDe, setCalcQueDe] = useState(0);
  const [calcQueSemi, setCalcQueSemi] = useState(7);

  const ivIdx = (hacia + 5) % 12;
  const vIdx = (hacia + 7) % 12;
  const ivNombre = NOTAS[ivIdx] + (menor ? "m" : "");
  const vNombre = NOTAS[vIdx];
  const destinoNombre = NOTAS[hacia] + (menor ? "m" : "");
  const origenNombre = NOTAS[desde] + (menor ? "m" : "");
  const copiarCambiar = () => { navigator.clipboard.writeText(`${ivNombre} - ${vNombre} - ${destinoNombre}`); alert("Copiado: " + ivNombre + " - " + vNombre + " - " + destinoNombre); };
  const usarEnPianoCambiar = () => { const acordesPiano = [aCodigoPiano(ivNombre), aCodigoPiano(vNombre), aCodigoPiano(destinoNombre)]; localStorage.setItem("teoric-progresion", JSON.stringify(acordesPiano)); localStorage.setItem("teoric-autoplay", "1"); localStorage.removeItem("teoric-ritmo-paso"); localStorage.removeItem("teoric-notas-solas"); navigate('piano'); };
  const generarCon = (f:string, actual:string[] = prog) => { const lista = PROGRESIONES[f] || PROGRESIONES["Todos"]; const actualStr = actual.join("-"); let opciones = lista.filter(p => p.join("-") !== actualStr); if (opciones.length === 0) opciones = lista; const nueva = opciones[Math.floor(Math.random() * opciones.length)]; setProg([...nueva]); };
  const generar = () => generarCon(filtro);
  const usarEnPiano = () => { localStorage.setItem("teoric-progresion", JSON.stringify(prog)); localStorage.setItem("teoric-autoplay", "1"); localStorage.removeItem("teoric-ritmo-paso"); localStorage.removeItem("teoric-notas-solas"); navigate('piano'); };
  const copiarProg = () => { navigator.clipboard.writeText(prog.join(" - ")); alert("Copiado: " + prog.join(" - ")); };

  const deCodigo = NOTAS_CODIGO[pasoDesde];
  const aCodigo = NOTAS_CODIGO[pasoHacia];
  const deNombre = NOTAS[pasoDesde];
  const aNombre = NOTAS[pasoHacia];
  const cromaticoIdx = (pasoDesde + 1) % 12;
  const cromatico = NOTAS_CODIGO[cromaticoIdx];
  const disminuido = aCodigo + "dim";
  const domIdx = (pasoHacia + 7) % 12;
  const dominante = NOTAS_CODIGO[domIdx] + "7";
  const menorPaso = NOTAS_CODIGO[(pasoHacia + 9) % 12] + "m";
  const mayorPaso = NOTAS_CODIGO[(pasoDesde + 2) % 12];
  const tritonoIdx = (pasoHacia + 1) % 12;
  const tritono = NOTAS_CODIGO[tritonoIdx] + "7";
  const iiIdx = (pasoHacia + 2) % 12;
  const ii = NOTAS_CODIGO[iiIdx] + "m7";
  const vecinoBajoIdx = (pasoDesde + 11) % 12;
  const vecinoBajo = NOTAS_CODIGO[vecinoBajoIdx];
  const maj7Destino = aCodigo + "maj7";
  const septimaBase = deCodigo + "7";

  const opcionesPaso = [
    { estilo: "Fácil", tipo: "Cromático", titulo: `${deNombre} → ${NOTAS[cromaticoIdx]} → ${aNombre}`, acordes: [deCodigo, cromatico, aCodigo], desc: "Subes de a semitono, como caminando. El más fácil de todos." },
    { estilo: "Pop", tipo: "Dominante", titulo: `${deNombre} → ${NOTAS[domIdx]}7 → ${aNombre}`, acordes: [deCodigo, dominante, aCodigo], desc: "El que más se usa en pop y baladas. Suena a que ya llegaste." },
    { estilo: "Jazz", tipo: "Disminuido", titulo: `${deNombre} → ${aNombre}dim → ${aNombre}`, acordes: [deCodigo, disminuido, aCodigo], desc: "Crea tensión y te empuja al destino. Suena jazzero, bonito." },
    { estilo: "Pop", tipo: "Vecino", titulo: `${deNombre} → ${mayorPaso} → ${aNombre}`, acordes: [deCodigo, mayorPaso, aCodigo], desc: "Pasas por el acorde vecino, suena suave y moderno." },
    { estilo: "Jazz", tipo: "ii - V", titulo: `${deNombre} → ${NOTAS[iiIdx]}m7 → ${NOTAS[domIdx]}7 → ${aNombre}`, acordes: [deCodigo, ii, dominante, aCodigo], desc: "El clásico del jazz: ii - V - I. Suena pro." },
    { estilo: "Jazz", tipo: "Tritono", titulo: `${deNombre} → ${NOTAS[tritonoIdx]}7 → ${aNombre}`, acordes: [deCodigo, tritono, aCodigo], desc: "El sustituto tritono, suena bien jazzero y atrevido." },
    { estilo: "Fácil", tipo: "Relativo menor", titulo: `${deNombre} → ${menorPaso} → ${aNombre}`, acordes: [deCodigo, menorPaso, aCodigo], desc: "Pasas por su relativo menor, suena triste-bonito y es fácil." },
    { estilo: "Rock", tipo: "Cromático fuerte", titulo: `${deNombre} → ${NOTAS[cromaticoIdx]} → ${NOTAS[vecinoBajoIdx]} → ${aNombre}`, acordes: [deCodigo, cromatico, vecinoBajo, aCodigo], desc: "Dos pasos cromáticos, suena a rock, con fuerza." },
    { estilo: "Balada", tipo: "Dominante suave", titulo: `${deNombre} → ${NOTAS[domIdx]}7 → ${aNombre}maj7`, acordes: [deCodigo, dominante, maj7Destino], desc: "Caes en un maj7, suena suave, como balada romántica." },
    { estilo: "Gospel", tipo: "Disminuido + Dominante", titulo: `${deNombre} → ${aNombre}dim → ${NOTAS[domIdx]}7 → ${aNombre}`, acordes: [deCodigo, disminuido, dominante, aCodigo], desc: "Dos pasos seguidos, suena a gospel, a iglesia." },
    { estilo: "Blues", tipo: "7ma", titulo: `${deNombre}7 → ${NOTAS[cromaticoIdx]}7 → ${aNombre}`, acordes: [septimaBase, cromatico + "7", aCodigo], desc: "Todo en 7ma, suena a blues, con groove." },
    { estilo: "Salsa", tipo: "ii - V", titulo: `${deNombre} → ${NOTAS[iiIdx]}m7 → ${NOTAS[domIdx]}7 → ${aNombre}`, acordes: [deCodigo, ii, dominante, aCodigo], desc: "El ii-V de salsa, para que suene a bailar." },
  ];
  const filtradasPaso = estiloPaso === "Todos" ? opcionesPaso : opcionesPaso.filter(o => o.estilo === estiloPaso);
  const usarEnPianoPaso = (acordes: string[]) => {
    let paraPiano: string[] = [];
    if (acordes.length === 3) paraPiano = [acordes[0], acordes[0], acordes[1], acordes[2]];
    else if (acordes.length === 4) paraPiano = [acordes[0], acordes[1], acordes[2], acordes[3]];
    else paraPiano = acordes;
    localStorage.setItem("teoric-progresion", JSON.stringify(paraPiano));
    localStorage.setItem("teoric-autoplay", "1");
    localStorage.setItem("teoric-ritmo-paso", "1");
    localStorage.removeItem("teoric-notas-solas");
    navigate('piano');
  };

  const semiDist = (calcA - calcDe + 12) % 12;
  const tonosDist = semiDist / 2;
  const intervaloDist = nombreIntervalo(semiDist);
  const escalaPasos = calcEscalaMenor ? [2,1,2,2,1,2,2] : [2,2,1,2,2,2,1];
  const escalaNotasIdx: number[] = [];
  let acc = calcEscalaTono;
  escalaNotasIdx.push(acc);
  for (let i=0;i<6;i++){ acc = (acc + escalaPasos[i]) % 12; escalaNotasIdx.push(acc); }
  const escalaNotas = escalaNotasIdx.map(i => NOTAS[i]);
  const escalaFormula = calcEscalaMenor ? "Tono - Semitono - Tono - Tono - Semitono - Tono - Tono" : "Tono - Tono - Semitono - Tono - Tono - Tono - Semitono";
  const acordeTipoPat: Record<string, number[]> = { "Mayor":[0,4,7], "Menor":[0,3,7], "7":[0,4,7,10], "maj7":[0,4,7,11], "m7":[0,3,7,10], "dim":[0,3,6], "aug":[0,4,8] };
  const acordeNotasIdx = (acordeTipoPat[calcAcordeTipo] || [0,4,7]).map(s => (calcAcordeRoot + s) % 12);
  const acordeNotas = acordeNotasIdx.map(i => NOTAS[i]);
  const acordeCodigo = NOTAS_CODIGO[calcAcordeRoot] + (calcAcordeTipo === "Mayor" ? "" : calcAcordeTipo === "Menor" ? "m" : calcAcordeTipo === "7" ? "7" : calcAcordeTipo === "maj7" ? "maj7" : calcAcordeTipo === "m7" ? "m7" : calcAcordeTipo === "dim" ? "dim" : "+");
  const queResultadoIdx = (calcQueDe + calcQueSemi) % 12;
  const queResultado = NOTAS[queResultadoIdx];

  const transAcordesEntrada = calcTransTexto.split(/[\s,\-]+/).filter(Boolean);
  const primerRaiz = transAcordesEntrada.length > 0 ? raizDeAcorde(transAcordesEntrada[0]).idx : 0;
  const transDiff = (calcTransA - primerRaiz + 12) % 12;
  const transAcordesSalida = transAcordesEntrada.map(ch => {
    const { idx, resto } = raizDeAcorde(ch);
    const nuevoIdx = (idx + transDiff) % 12;
    return NOTAS[nuevoIdx] + resto;
  });
  const transParaPiano = transAcordesSalida.map(ch => {
    const { idx } = raizDeAcorde(ch);
    return NOTAS_CODIGO[idx];
  });

  const usarEnPianoNotas = (notasCodigos: string[]) => {
    localStorage.setItem("teoric-notas-solas", JSON.stringify(notasCodigos));
    localStorage.removeItem("teoric-progresion");
    localStorage.setItem("teoric-autoplay", "1");
    localStorage.removeItem("teoric-ritmo-paso");
    navigate('piano');
  };

  return (
    <div>
      <h1 className="text-2xl font-extrabold px-1">Modos</h1>
      <p className="px-1 text-sm text-muted-foreground">Genera ideas para tus canciones</p>
      <div key={tab} className="mt-3 rounded-[28px] bg-neutral-900 p-3">
        <div className="flex flex-wrap justify-center gap-1">
          {["Generador","Acordes de paso","Cambiar"].map(t=>{ return <button key={t} onClick={()=>setTab(t)} className={tab===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>{t}</button> })}
        </div>
        <div className="mt-2 flex flex-wrap justify-center gap-1">
          {["Calculadora","Familia","Ejercicios"].map(t=>(<button key={t} onClick={()=>setTab(t)} className={tab===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>{t==="Calculadora" ? "🧮 Calculadora" : t==="Familia" ? "👨‍👩‍👧 Familia" : "✍️ Ejercicios"}</button>))}
        </div>
        <div className="mt-1 flex justify-center"><button onClick={()=>setTab("Buscador")} className={tab==="Buscador" ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full px-3 py-2 text-sm font-bold text-white"}>🔍 Buscador</button></div>

        {tab==="Generador" && (
          <div className="mt-3">
            <div className="flex flex-wrap justify-center gap-2">{["Todos","Feliz","Triste","Épica","Oscura","Famosas"].map(f=>(<button key={f} onClick={()=>{ setFiltro(f); generarCon(f); }} className={filtro===f ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{f}</button>))}</div>
            <div key={prog.join("-")} style={{ animation: "none", transition: "none" }}>
              <p className="mt-4 text-center text-2xl font-extrabold text-yellow-400">{prog.join(" - ")}</p>
              <div className="mt-3 rounded-2xl bg-neutral-800/60 p-3 space-y-2">{prog.map((c,i)=>(<div key={i + "-" + c} className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{c}</span><span className="text-sm text-white/80">{notasDe(c)}</span></div>))}</div>
            </div>
            <button onClick={generar} className="mx-auto mt-4 flex rounded-full bg-yellow-400 px-6 py-3 font-extrabold text-black">🎲 Generar • {filtro}</button>
            <div className="mt-3 flex justify-center gap-2"><button onClick={usarEnPiano} className="rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-black">🎹 Usar en Piano</button><button onClick={copiarProg} className="rounded-full bg-neutral-800 px-4 py-2.5 text-sm font-extrabold text-white">📋 Copiar</button><button className="rounded-full bg-neutral-800 px-3 py-2.5 text-white">🤍</button></div>
            <p className="mt-2 text-center text-xs text-white/50">Usar en Piano te lleva al Piano para tocarla</p>
          </div>
        )}

        {tab==="Acordes de paso" && (
          <div className="mt-3">
            <p className="font-extrabold text-white">Estoy en:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setPasoDesde(i)} className={pasoDesde===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
            <p className="mt-3 font-extrabold text-white">Quiero ir a:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setPasoHacia(i)} className={pasoHacia===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
            <p className="mt-3 font-extrabold text-white">¿Qué estilo? Elige uno:</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {["Todos","Fácil","Pop","Jazz","Rock","Balada","Gospel","Blues","Salsa"].map(t=>(
                <button key={t} onClick={()=>setEstiloPaso(t)} className={estiloPaso===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{t}</button>
              ))}
            </div>
            <p className="mt-4 text-center text-xs font-bold text-white/60">De {deNombre} a {aNombre} — {filtradasPaso.length} opciones</p>
            <p className="mt-1 text-center text-sm font-extrabold text-yellow-400">1 - 2 base • 3 paso • 4 cae</p>
            <div className="mt-2 space-y-3">
              {filtradasPaso.map((op, idx)=>(
                <div key={idx} className="rounded-2xl bg-neutral-800/60 p-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">{op.estilo} • {op.tipo}</span>
                    <span className="text-xs text-white/50">{op.acordes.length === 3 ? "1-2 base, 3 paso, 4 cae" : "1 base, 2 paso, 3 paso, 4 cae"}</span>
                  </div>
                  <p className="mt-2 text-center text-xl font-extrabold text-yellow-400">{op.titulo}</p>
                  <p className="mt-1 text-center text-sm text-white/80">{op.desc}</p>
                  <div className="mt-2 space-y-1.5">
                    {op.acordes.map((c, i)=>(
                      <div key={i} className="flex items-center gap-3">
                        <span className={i>0 && i<op.acordes.length-1 ? "w-16 rounded-full bg-white py-1.5 text-center text-sm font-extrabold text-black ring-2 ring-yellow-400" : "w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black"}>{c}</span>
                        <span className="text-sm text-white/80">{notasDeCodigo(c)}</span>
                        {i>0 && i<op.acordes.length-1 && <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-extrabold text-black">DE PASO</span>}
                        {i===0 && <span className="text-xs text-white/50">1-2</span>}
                        {i===op.acordes.length-1 && <span className="text-xs text-white/50">4 cae</span>}
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoPaso(op.acordes)} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(op.acordes.join(" - ")); alert("Copiado: " + op.acordes.join(" - ")); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">¿Cómo se toca?</p>
              <p className="mt-1 text-white/80">Ejemplo con Sol a La:</p>
              <p className="mt-1 text-white/80"><b className="text-yellow-400">1</b> Sol &nbsp; <b className="text-yellow-400">2</b> Sol &nbsp; <b className="text-yellow-400">3</b> Sol#dim &nbsp; <b className="text-yellow-400">4</b> La 🎯</p>
              <p className="mt-1 text-white/80">El 1 y 2 aguantas el base, en el 3 metes el paso rapidito, y en el 4 caes al destino.</p>
            </div>
          </div>
        )}

        {tab==="Calculadora" && (
          <div className="mt-3">
            <p className="text-center text-xs font-bold text-white/60">Elige qué quieres calcular:</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {["Distancia","Escala","Acorde","Transponer","¿Qué nota es?"].map(t=>(
                <button key={t} onClick={()=>setCalcTab(t)} className={calcTab===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{t === "Distancia" ? "🎵 Distancia" : t === "Escala" ? "🎼 Escala" : t === "Acorde" ? "🎹 Acorde" : t === "Transponer" ? "🔁 Transponer" : "❓ ¿Qué nota es?"}</button>
              ))}
            </div>
            <div key={calcTab}>
            {calcTab==="Distancia" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">Desde esta nota:</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcDe(i)} className={calcDe===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-3 font-extrabold text-white">Hasta esta nota:</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcA(i)} className={calcA===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <div key={`${calcDe}-${calcA}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-2xl font-extrabold text-yellow-400">{NOTAS[calcDe]} → {NOTAS[calcA]}</p>
                  <p className="mt-2 text-lg font-extrabold text-white">{intervaloDist}</p>
                  <p className="mt-1 text-sm text-white/80">{semiDist} semitonos • {tonosDist} tonos</p>
                  <p className="mt-1 text-xs text-white/60">1 tono = 2 semitonos. Para subir de {NOTAS[calcDe]} a {NOTAS[calcA]} das {semiDist} pasitos de semitono.</p>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoNotas([NOTAS_CODIGO[calcDe], NOTAS_CODIGO[calcA]])} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(`${NOTAS[calcDe]} → ${NOTAS[calcA]} = ${semiDist} semitonos, ${tonosDist} tonos, ${intervaloDist}`); alert("Copiado"); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                </div>
              </div>
            )}
            {calcTab==="Escala" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">¿De qué nota es la escala?</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcEscalaTono(i)} className={calcEscalaTono===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-3 font-extrabold text-white">¿Mayor o menor?</p>
                <div className="mt-2 grid grid-cols-2 gap-2"><button onClick={()=>setCalcEscalaMenor(false)} className={!calcEscalaMenor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Mayor</button><button onClick={()=>setCalcEscalaMenor(true)} className={calcEscalaMenor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Menor</button></div>
                <div key={`${calcEscalaTono}-${calcEscalaMenor}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-2xl font-extrabold text-yellow-400">Escala de {NOTAS[calcEscalaTono]} {calcEscalaMenor ? "Menor" : "Mayor"}</p>
                  <p className="mt-2 text-lg font-extrabold text-white">{escalaNotas.join(" - ")}</p>
                  <p className="mt-2 text-sm font-bold text-yellow-400">{escalaFormula}</p>
                  <p className="mt-1 text-xs text-white/60">Tono = 2 semitonos, Semitono = 1 semitono. Así se arma la escala.</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {escalaNotas.map((n,i)=>(
                      <span key={i} className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black">{n}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoNotas(escalaNotasIdx.map(i => NOTAS_CODIGO[i]))} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(`Escala ${NOTAS[calcEscalaTono]} ${calcEscalaMenor ? "Menor" : "Mayor"}: ${escalaNotas.join(" - ")}`); alert("Copiado"); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                </div>
              </div>
            )}
            {calcTab==="Acorde" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">¿De qué nota es el acorde?</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcAcordeRoot(i)} className={calcAcordeRoot===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-3 font-extrabold text-white">¿Qué tipo?</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">{["Mayor","Menor","7","maj7","m7","dim","aug"].map(t=>(<button key={t} onClick={()=>setCalcAcordeTipo(t)} className={calcAcordeTipo===t ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{t}</button>))}</div>
                <div key={`${calcAcordeRoot}-${calcAcordeTipo}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-2xl font-extrabold text-yellow-400">{acordeCodigo}</p>
                  <p className="mt-2 text-lg font-extrabold text-white">{acordeNotas.join(" - ")}</p>
                  <p className="mt-1 text-xs text-white/60">Esas son las notas que tienes que tocar juntas.</p>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoNotas([acordeCodigo])} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(`${acordeCodigo} = ${acordeNotas.join(" - ")}`); alert("Copiado"); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                </div>
              </div>
            )}
            {calcTab==="Transponer" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">Escribe los acordes de tu canción:</p>
                <input
                  value={calcTransTexto}
                  onChange={(e)=>setCalcTransTexto(e.target.value)}
                  placeholder="Ejemplo: Mim Sol Re La"
                  className="mt-2 w-full rounded-xl bg-neutral-800 px-4 py-3 text-base font-bold text-white placeholder:text-white/40 outline-none ring-2 ring-yellow-400"
                />
                <p className="mt-1 text-xs text-white/50">Sepáralos con espacio, así: Mim Sol Re La</p>

                <p className="mt-3 font-extrabold text-white">Toca los acordes de tu canción:</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                  {["Mayores","Menores","Con 7ma","Otros tipos"].map(s=>(
                    <button key={s} onClick={()=>setTransSeccion(transSeccion===s ? null : s)} className={transSeccion===s ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{s} {transSeccion===s ? "▲" : "▼"}</button>
                  ))}
                </div>

                {transSeccion==="Mayores" && (
                  <div className="mt-2 grid grid-cols-6 gap-1.5">
                    {NOTAS.map((n)=>(
                      <button key={"M-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n : n))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}</button>
                    ))}
                  </div>
                )}
                {transSeccion==="Menores" && (
                  <div className="mt-2 grid grid-cols-6 gap-1.5">
                    {NOTAS.map((n)=>(
                      <button key={"m-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n + "m" : n + "m"))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}m</button>
                    ))}
                  </div>
                )}
                {transSeccion==="Con 7ma" && (
                  <div className="mt-2 grid grid-cols-6 gap-1.5">
                    {NOTAS.map((n)=>(
                      <button key={"7-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n + "7" : n + "7"))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}7</button>
                    ))}
                  </div>
                )}
                {transSeccion==="Otros tipos" && (
                  <div>
                    <p className="mt-2 text-xs text-white/50">Toca uno y se pone en el último acorde:</p>
                    <div className="mt-1 flex flex-wrap justify-center gap-1.5">
                      {["maj7","m7","dim","aug","sus2","sus4","6","m6","9","m9","11","13","m7b5","7b9","7#9","maj9"].map((tipo)=>(
                        <button key={tipo} onClick={()=>setCalcTransTexto((t)=>{
                          const partes = t.trim().split(/\s+/);
                          if (partes.length === 0 || partes[0] === "") return t;
                          const ultimo = partes[partes.length - 1];
                          const { idx } = raizDeAcorde(ultimo);
                          const base = NOTAS[idx];
                          partes[partes.length - 1] = base + tipo;
                          return partes.join(" ");
                        })} className="rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{tipo}</button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-2 flex justify-center gap-2">
                  <button onClick={()=>setCalcTransTexto("")} className="rounded-full bg-red-500 px-4 py-2 text-sm font-extrabold text-white">🗑️ Borrar todo</button>
                  <button onClick={()=>setCalcTransTexto((t)=> t.trim().split(/\s+/).slice(0,-1).join(" "))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">⌫ Borrar último</button>
                </div>

                <p className="mt-4 font-extrabold text-white">Mi canción está en:</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcTransA(i)} className={calcTransA===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-2 font-extrabold text-white">¿Mayor o menor?</p>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <button onClick={()=>setCalcTransMenor(false)} className={!calcTransMenor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Mayor</button>
                  <button onClick={()=>setCalcTransMenor(true)} className={calcTransMenor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Menor</button>
                </div>
                <p className="mt-1 text-xs text-white/50">Elige a qué tono la quieres pasar</p>

                <div key={`${calcTransTexto}-${calcTransA}-${calcTransMenor}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-sm text-white/60">Tu canción:</p>
                  <p className="mt-1 text-lg font-extrabold text-white">{transAcordesEntrada.join(" - ") || "Escribe tus acordes arriba"}</p>
                  <p className="mt-2 text-sm text-white/60">Subes {transDiff} semitonos • Ahora en {NOTAS[calcTransA]}{calcTransMenor ? "m" : ""}:</p>
                  <p className="mt-1 text-2xl font-extrabold text-yellow-400">{transAcordesSalida.join(" - ")}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {transAcordesSalida.map((c,i)=>(
                      <span key={i} className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black">{c}</span>
                    ))}
                  </div>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoNotas(transParaPiano)} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(transAcordesSalida.join(" - ")); alert("Copiado: " + transAcordesSalida.join(" - ")); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                  <div className="mt-3 text-left text-xs text-white/70 space-y-1">
                    {transAcordesEntrada.map((orig,i)=>(
                      <p key={i}>• {orig} → <b className="text-yellow-400">{transAcordesSalida[i]}</b></p>
                    ))}
                  </div>
                </div>
                <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">Ejemplos:</p>
                  <p className="mt-1 text-white/80">Mim Sol Re → Sol = <b className="text-yellow-400">Solm Sib Fa</b></p>
                  <p className="mt-1 text-white/80">Domaj7 → Sol = <b className="text-yellow-400">Solmaj7</b></p>
                  <p className="mt-1 text-white/80">Do7b9 → Sol = <b className="text-yellow-400">Sol7b9</b></p>
                  <p className="mt-1 text-white/80">Dom7b5 → Sol = <b className="text-yellow-400">Solm7b5</b></p>
                </div>
              </div>
            )}
            {calcTab==="¿Qué nota es?" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">Estoy en:</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcQueDe(i)} className={calcQueDe===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-3 font-extrabold text-white">Subo cuántos semitonos?</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">{[0,1,2,3,4,5,6,7,8,9,10,11,12].map(n=>(<button key={n} onClick={()=>setCalcQueSemi(n)} className={calcQueSemi===n ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <div key={`${calcQueDe}-${calcQueSemi}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-sm text-white/60">{NOTAS[calcQueDe]} + {calcQueSemi} semitonos ({calcQueSemi/2} tonos) =</p>
                  <p className="mt-1 text-3xl font-extrabold text-yellow-400">{queResultado}</p>
                  <p className="mt-1 text-sm text-white/80">Es {nombreIntervalo(calcQueSemi)} desde {NOTAS[calcQueDe]}.</p>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>usarEnPianoNotas([NOTAS_CODIGO[calcQueDe], NOTAS_CODIGO[queResultadoIdx]])} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(`${NOTAS[calcQueDe]} + ${calcQueSemi} semitonos = ${queResultado}`); alert("Copiado"); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                </div>
              </div>
            )}
            </div>
            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">¿Qué es un tono y un semitono?</p>
              <p className="mt-1 text-white/80"><b>Semitono</b> = el pasito más chiquito, de una tecla a la de al lado. Do → Do# es 1 semitono.</p>
              <p className="mt-1 text-white/80"><b>Tono</b> = 2 semitonos. Do → Re es 1 tono = 2 semitonos.</p>
            </div>
          </div>
        )}

        {tab==="Cambiar" && (
          <div className="mt-3">
            <p className="font-extrabold text-white">Estoy en:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setDesde(i)} className={desde===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
            <p className="mt-3 font-extrabold text-white">Me quiero ir a:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setHacia(i)} className={hacia===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
            <p className="mt-3 font-extrabold text-white">¿Mayor o menor?</p>
            <div className="mt-2 grid grid-cols-2 gap-2"><button onClick={()=>setMenor(false)} className={!menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Mayor</button><button onClick={()=>setMenor(true)} className={menor ? "rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 py-2.5 text-sm font-bold text-white"}>Menor</button></div>
            <p className="mt-4 text-center text-xs font-bold text-white/60">De {origenNombre} a {destinoNombre}, toca:</p>
            <p className="mt-1 text-center text-2xl font-extrabold text-yellow-400">{ivNombre} → {vNombre} → {destinoNombre}</p>
            <div className="mt-3 rounded-2xl bg-neutral-800/60 p-3 space-y-2">
              <div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{ivNombre}</span><span className="text-sm text-white/80">{notasCambiar(ivNombre)}</span></div><span className="rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-black">4</span></div>
              <div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{vNombre}</span><span className="text-sm text-white/80">{notasCambiar(vNombre)}</span></div><span className="rounded-full bg-white px-2 py-0.5 text-xs font-extrabold text-black">5</span></div>
              <div className="flex items-center justify-between"><div className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{destinoNombre}</span><span className="text-sm text-white/80">{notasCambiar(destinoNombre)}</span></div><span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">1 ★</span></div>
            </div>
            <p className="mt-2 text-center text-xs text-white/60">O sea: {origenNombre} → {ivNombre} - {vNombre} - {destinoNombre} 🎸</p>
            <div className="mt-3 flex justify-center gap-2"><button onClick={usarEnPianoCambiar} className="rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-black">🎹 Usar en Piano</button><button onClick={copiarCambiar} className="rounded-full bg-neutral-800 px-4 py-2.5 text-sm font-extrabold text-white">📋 Copiar</button></div>
            <p className="mt-2 text-center text-xs text-white/50">Usar en Piano te lleva al Piano y toca los 3 acordes</p>
            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white"><p className="font-extrabold text-yellow-400">¿Qué hace Cambiar? Técnica: Modulación</p><p className="mt-1 text-white/80">Te ayuda a cambiar de tono sin que suene feo. No saltas de golpe, Cambiar te calcula un puente de 2 acordes para llegar bonito.</p><p className="mt-1 text-white/80">Usa la Modulación por Cadencia Auténtica: <b className="text-yellow-400">4 → 5 → 1</b></p><p className="mt-1 text-white/80"><b>1</b> es tu casa, donde suena a descanso. <b>4</b> te aleja un poquito. <b>5</b> crea tensión y quiere volver al <b>1</b>.</p><p className="mt-1 text-white/80">Ejemplo: De La a Do, tocas <b>Fa (4) → Sol (5) → Do (1)</b> y suena bien, no brusco.</p></div>
          </div>
        )}
        {(tab==="Familia" || tab==="Ejercicios" || tab==="Buscador") && (<div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-sm text-white"><p className="font-extrabold text-yellow-400">{tab}</p><p className="mt-1 text-white/80">Ya viene, lo dejamos funcional en el siguiente paso.</p></div>)}
      </div>
    </div>
  );
}
