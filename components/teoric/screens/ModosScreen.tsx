'use client'

import { useState } from 'react'
import { navigate } from '@/lib/router'
import { playNote, playChord, playSequence } from '@/lib/audio'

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

type Ej = { id:string; mano:"Derecha"|"Izquierda"|"Juntas"; nivel:"Fácil"|"Medio"|"Reto"; titulo:string; paraQue:string; notas:string[]; dedos:string; pasos:string[]; errores:string[]; logro:string; tiempo:string };
const EJERCICIOS: Ej[] = [
  { id:"d1", mano:"Derecha", nivel:"Fácil", titulo:"5 dedos, 5 notas", paraQue:"Para que cada dedo sepa dónde está sin mirar, y no te equivoques de tecla.", notas:["Do","Re","Mi","Fa","Sol","Fa","Mi","Re","Do"], dedos:"1-2-3-4-5-4-3-2-1", pasos:["1. Pon la mano derecha en Do: pulgar (1) en Do, índice (2) en Re, medio (3) en Mi, anular (4) en Fa, meñique (5) en Sol.","2. Toca despacio: Do-Re-Mi-Fa-Sol, 1 nota por tiempo, que suenen parejas.","3. Baja igual: Sol-Fa-Mi-Re-Do, sin levantar la mano.","4. Repite 3 veces sin mirar las teclas."], errores:["Levantar toda la mano para buscar la tecla. La mano se queda quieta.","Tocar Fa con el dedo 3 porque el 4 es débil. Obliga al 4."], logro:"Lo tocas 3 veces seguidas sin mirar y sin trabarte en Fa.", tiempo:"2 min al día" },
  { id:"d2", mano:"Derecha", nivel:"Fácil", titulo:"Escala de Do", paraQue:"Para tocar cualquier melodía. Todas las escalas usan este mismo movimiento del pulgar.", notas:["Do","Re","Mi","Fa","Sol","La","Si","Do"], dedos:"1-2-3-1-2-3-4-5", pasos:["1. Empiezas: Do (1) - Re (2) - Mi (3).","2. El paso clave: después de Mi, pasas el pulgar (1) POR ABAJO y lo pones en Fa, sin levantar la mano.","3. Sigues: Sol (2) - La (3) - Si (4) - Do (5).","4. Para bajar, haces lo mismo al revés: pasas el dedo 3 por encima."], errores:["Levantar la mano entera en el paso del pulgar. El pulgar pasa por abajo, la mano no se mueve.","Apurarte. Si el paso del pulgar suena cortado, hazlo más lento."], logro:"Subes y bajas la escala sin que se note el paso del pulgar.", tiempo:"3 min al día" },
  { id:"d3", mano:"Derecha", nivel:"Medio", titulo:"Saltos de 3ra", paraQue:"Para que tu ojo aprenda a ver el salto antes de tocarlo. Las melodías no van solo de 1 en 1.", notas:["Do","Mi","Re","Fa","Mi","Sol","Fa","La","Sol","Si"], dedos:"1-3-2-4-3-5-4-2-3-1", pasos:["1. Mira el salto: Do-Mi, hay 1 tecla en medio que NO tocas.","2. Toca Do (1) - Mi (3) juntos en tu cabeza, luego los tocas separados.","3. Sigue: Re (2) - Fa (4), Mi (3) - Sol (5), así hasta Si.","4. Cuando ya sale, hazlo al revés bajando."], errores:["Contar teclas con el dedo. Mejor mira el salto como una forma, no como 2 notas sueltas."], logro:"Tocas los saltos sin dudar ni mirar tecla por tecla.", tiempo:"3 min" },
  { id:"d4", mano:"Derecha", nivel:"Medio", titulo:"Hanon 1 - dedos 4 y 5", paraQue:"Para fortalecer los dedos 4 y 5, que son los más débiles. Es el ejercicio que usan todos los pianistas.", notas:["Do","Mi","Fa","Sol","La","Sol","Fa","Mi"], dedos:"1-2-3-4-5-4-3-2", pasos:["1. Toca el patrón despacio: Do-Mi-Fa-Sol-La-Sol-Fa-Mi.","2. Luego empieza en Re: Re-Fa-Sol-La-Si-La-Sol-Fa.","3. Luego en Mi, luego en Fa. Vas subiendo de 1 en 1.","4. Mantén la muñeca suelta, sin apretar."], errores:["Tocar fuerte con 1 y 2 y bajito con 4 y 5. Que todos suenen igual de fuerte.","Tensar el hombro. Si te duele, para, sacude la mano y sigue más lento."], logro:"Todos los dedos suenan igual de fuerte y parejo, a 60 BPM.", tiempo:"5 min al día, no más" },
  { id:"d5", mano:"Derecha", nivel:"Reto", titulo:"Arpegio de Do", paraQue:"Para abrir la mano y tocar acordes desarmados, como en las baladas.", notas:["Do","Mi","Sol","Do","Sol","Mi","Do"], dedos:"1-2-3-5-3-2-1", pasos:["1. Abre la mano: pulgar en Do, medio en Mi, meñique en Sol.","2. Toca Do-Mi-Sol-Do, subiendo.","3. Baja: Sol-Mi-Do, sin mover la mano.","4. Cuando salga, haz lo mismo en Fa y en Sol."], errores:["Estirar solo los dedos. Mueve toda la mano, no la fuerces."], logro:"El arpegio suena parejo y la mano no te duele.", tiempo:"3 min" },
  { id:"i1", mano:"Izquierda", nivel:"Fácil", titulo:"Bajo 1-5", paraQue:"Es el bajo de casi todas las canciones pop, baladas y salsa. Si dominas este, ya acompañas.", notas:["Do","Sol","Do","Sol","Fa","Do","Sol","Do"], dedos:"5-1-5-1-5-1-5-1", pasos:["1. Meñique (5) en Do grave, pulgar (1) en Sol.","2. Toca: Do (5) - Sol (1) - Do (5) - Sol (1), 1 por tiempo.","3. Cambia a Fa: Fa (5) - Do (1).","4. Repite: Do-Sol, Fa-Do, Sol-Do."], errores:["Tocar el bajo bajito. El bajo tiene que sonar firme, es la base.","Mover toda la mano. Solo mueves 5 y 1."], logro:"Lo tocas sin mirar y sin parar, 1 minuto seguido.", tiempo:"2 min al día" },
  { id:"i2", mano:"Izquierda", nivel:"Fácil", titulo:"Acordes en bloque", paraQue:"Para que la izquierda aprenda a tocar 3 notas juntas, parejas, sin que una suene antes.", notas:["Do","Fa","Sol","Do"], dedos:"5-3-1 en cada acorde", pasos:["1. En Do: dedos 5-3-1 en Do-Mi-Sol, los 3 juntos.","2. Aguanta 4 tiempos: 1-2-3-4, sin levantar.","3. Cambia a Fa: 5-3-1 en Fa-La-Do, aguanta 4 tiempos.","4. Luego Sol, luego vuelve a Do."], errores:["Que una nota suene antes que las otras. Caen las 3 al mismo tiempo.","Levantar el acorde antes de los 4 tiempos."], logro:"Cada acorde suena como 1 solo golpe, no como 3 notas sueltas.", tiempo:"3 min" },
  { id:"i3", mano:"Izquierda", nivel:"Medio", titulo:"Bajo Alberti", paraQue:"Para sonar como piano clásico. Es el acompañamiento de Mozart y de muchas baladas.", notas:["Do","Sol","Mi","Sol","Fa","Do","La","Do"], dedos:"5-1-3-1-5-1-3-1", pasos:["1. En Do: Do (5) - Sol (1) - Mi (3) - Sol (1), como un reloj.","2. Repite 4 veces sin parar.","3. Cambia a Fa: Fa-Do-La-Do, igual.","4. Luego junta: 2 veces Do, 2 veces Fa, 2 veces Sol."], errores:["Que suene como trompicones. Tiene que sonar parejo, como un metrónomo."], logro:"Suena parejo y puedes hacerlo sin mirar 8 veces seguidas.", tiempo:"4 min" },
  { id:"i4", mano:"Izquierda", nivel:"Medio", titulo:"Bajo + acorde (bam-cha-cha)", paraQue:"Para acompañar como en la salsa y el pop: bajo fuerte, acorde suave.", notas:["Do","Do","Do","Do","Sol","Sol","Sol","Sol"], dedos:"5 solo, luego 5-3-1 juntos", pasos:["1. Tiempo 1: solo bajo Do (5), fuerte.","2. Tiempos 2-3-4: acorde Do (5-3-1), suave.","3. Lo mismo en Sol: bajo Sol fuerte, acorde Sol suave.","4. Cuenta: BAM - cha - cha - cha."], errores:["Tocar todo igual de fuerte. El bajo manda, el acorde acompaña."], logro:"Se escucha BAM-cha-cha-cha clarito, sin que se junte.", tiempo:"3 min" },
  { id:"i5", mano:"Izquierda", nivel:"Reto", titulo:"Ostinato - repite sin pensar", paraQue:"Para que la izquierda se vuelva automática y ya no tengas que pensar en ella cuando entra la derecha.", notas:["Do","Sol","Do","Sol","Do","Sol","Do","Sol"], dedos:"5-1-5-1-5-1-5-1", pasos:["1. Repite Do-Sol 8 veces seguidas, sin parar.","2. Mira a otro lado, canta algo, mientras la mano sigue sola.","3. Si te equivocas, no pares, vuelve al Do.","4. Cuando ya no piensas en la izquierda, ya está lista para juntarla."], errores:["Parar cada vez que te equivocas. Sigue, el error se corrige solo con la repetición."], logro:"La mano sigue sola mientras tú cantas o miras otra cosa.", tiempo:"2 min" },
  { id:"j1", mano:"Juntas", nivel:"Fácil", titulo:"Sostén y mueve", paraQue:"El primer paso para la independencia: una mano quieta, la otra se mueve, y el cerebro no se enreda.", notas:["Do"], dedos:"Izq sostiene Do, Der: 1-2-3-4-5", pasos:["1. Izquierda: aprieta Do y NO lo sueltes en todo el ejercicio.","2. Derecha: Do-Re-Mi-Fa-Sol, despacio.","3. Si la izquierda se levanta sola, vuelve a empezar más lento.","4. Cambian: derecha sostiene, izquierda se mueve."], errores:["Que la mano que sostiene se levante cuando la otra se mueve. Esa es justo la trampa."], logro:"La mano que sostiene no se mueve ni un poquito.", tiempo:"2 min" },
  { id:"j2", mano:"Juntas", nivel:"Fácil", titulo:"Espejo / Movimiento contrario", paraQue:"El más fácil para juntar las 2 manos, porque hacen lo mismo al revés.", notas:["Do","Re","Mi","Fa","Sol"], dedos:"Der: 1-2-3-4-5 / Izq: 5-4-3-2-1", pasos:["1. Las 2 en Do: derecha pulgar en Do, izquierda meñique en Do.","2. Se abren: derecha sube Do-Re-Mi, izquierda baja Do-Si-La.","3. Vuelven a juntarse en Do.","4. Repite 3 veces, que suenen juntas, no una antes que otra."], errores:["Que una mano vaya más rápido que la otra. Tienen que sonar como 1 solo sonido."], logro:"Las 2 suenan juntas, como si fueran 1 mano.", tiempo:"2 min" },
  { id:"j3", mano:"Juntas", nivel:"Medio", titulo:"Melodía + Bajo 1-5", paraQue:"Para tocar tu primera canción completa: derecha canta, izquierda acompaña.", notas:["Do","Re","Mi","Sol"], dedos:"Der melodía / Izq: 5-1", pasos:["1. Primero cada mano sola 3 veces: derecha Do-Re-Mi, izquierda Do-Sol.","2. Juntas, súper lento: cuando la derecha toca Do, la izquierda toca Do.","3. Cuando la derecha toca Mi, la izquierda toca Sol.","4. Sube la velocidad solo cuando sale limpio 3 veces seguidas."], errores:["Juntarlas rápido desde el inicio. Primero solas, luego juntas lento."], logro:"Tocas melodía + bajo sin parar, 2 veces seguidas.", tiempo:"4 min" },
  { id:"j4", mano:"Juntas", nivel:"Medio", titulo:"2 contra 1 - ritmo", paraQue:"Para que el ritmo no se te vaya cuando una mano va más rápido que la otra.", notas:["Do","Re","Mi","Fa"], dedos:"Der 2 notas por cada 1 de Izq", pasos:["1. Izquierda: 1 nota por tiempo: Do - Do - Do - Do.","2. Derecha: 2 notas por tiempo: Do-Re, Mi-Fa.","3. Cuenta en voz alta: 1-y-2-y, 1-y-2-y.","4. Si te pierdes, vuelve a contar, no te apures."], errores:["Dejar de contar. Sin contar, el ritmo se va."], logro:"Cuentas 1-y-2-y sin perderte y las 2 manos caen donde deben.", tiempo:"3 min" },
  { id:"j5", mano:"Juntas", nivel:"Reto", titulo:"Legato vs Staccato", paraQue:"Independencia de verdad: que una mano no copie lo que hace la otra.", notas:["Do","Re","Mi","Fa","Sol"], dedos:"Der legato / Izq staccato", pasos:["1. Derecha: suave y pegada (legato), como si cantaras.","2. Izquierda: corta y picada (staccato), como si picaras.","3. Hazlo 4 veces.","4. Invierten: derecha staccato, izquierda legato."], errores:["Que las 2 terminen haciendo lo mismo. Si pasa, baja la velocidad a la mitad."], logro:"Cada mano mantiene su forma aunque la otra haga lo contrario.", tiempo:"3 min" },
  { id:"j6", mano:"Juntas", nivel:"Reto", titulo:"Hanon juntas en paralelo", paraQue:"Fuerza y parejura en las 2 manos a la vez. Es el ejercicio de los pianistas que ya tocan en serio.", notas:["Do","Mi","Fa","Sol","La","Sol","Fa","Mi"], dedos:"Der: 1-2-3-4-5-4-3-2 / Izq: 5-4-3-2-1-2-3-4", pasos:["1. Primero cada mano sola, 1 minuto cada una.","2. Juntas, a 60 BPM, parejo.","3. Sube de 1 en 1: empieza en Do, luego en Re, luego en Mi.","4. 5 minutos al día, no más, con la muñeca suelta."], errores:["Apurarte a 108 BPM antes de que salga limpio a 60. Parejo antes que rápido."], logro:"Las 2 manos suenan parejas, sin que una se oiga más que la otra.", tiempo:"5 min al día" },
];
const EJ_NOTAS_MIDI: Record<string,number> = { Do:60, "Do#":61, Re:62, Mib:63, Mi:64, Fa:65, "Fa#":66, Sol:67, Lab:68, La:69, Sib:70, Si:71 };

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
  const [calcTab, setCalcTab] = useState("Transponer");
  const [calcDe, setCalcDe] = useState(0);
  const [calcA, setCalcA] = useState(7);
  const [calcTransA, setCalcTransA] = useState(2);
  const [calcTransTexto, setCalcTransTexto] = useState("Mim Do Sol Re");
  const [transSeccion, setTransSeccion] = useState<string | null>(null);
  const [calcTransMenor, setCalcTransMenor] = useState(true);
  const [ejFiltro, setEjFiltro] = useState("Todas");
  const [ejSel, setEjSel] = useState<Ej | null>(null);
  const [ejPuntos, setEjPuntos] = useState(0);

  const ivIdx = (hacia + 5) % 12;
  const vIdx = (hacia + 7) % 12;
  const ivNombre = NOTAS[ivIdx] + (menor ? "m" : "");
  const vNombre = NOTAS[vIdx];
  const destinoNombre = NOTAS[hacia] + (menor ? "m" : "");
  const origenNombre = NOTAS[desde] + (menor ? "m" : "");
  const copiarCambiar = () => { navigator.clipboard.writeText(`${ivNombre} - ${vNombre} - ${destinoNombre}`); alert("Copiado: " + ivNombre + " - " + vNombre + " - " + destinoNombre); };
  const usarEnPianoCambiar = () => { const acordesPiano = [aCodigoPiano(ivNombre), aCodigoPiano(vNombre), aCodigoPiano(destinoNombre)]; localStorage.setItem("teoric-progresion", JSON.stringify(acordesPiano)); localStorage.setItem("teoric-autoplay", "1"); localStorage.removeItem("teoric-ritmo-paso"); localStorage.removeItem("teoric-notas-solas"); localStorage.removeItem("teoric-acordes-4x"); navigate('piano'); };
  const generarCon = (f:string, actual:string[] = prog) => { const lista = PROGRESIONES[f] || PROGRESIONES["Todos"]; const actualStr = actual.join("-"); let opciones = lista.filter(p => p.join("-") !== actualStr); if (opciones.length === 0) opciones = lista; const nueva = opciones[Math.floor(Math.random() * opciones.length)]; setProg([...nueva]); };
  const generar = () => generarCon(filtro);
  const usarEnPiano = () => { localStorage.setItem("teoric-progresion", JSON.stringify(prog)); localStorage.setItem("teoric-autoplay", "1"); localStorage.removeItem("teoric-ritmo-paso"); localStorage.removeItem("teoric-notas-solas"); localStorage.removeItem("teoric-acordes-4x"); navigate('piano'); };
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
    localStorage.removeItem("teoric-acordes-4x");
    navigate('piano');
  };

  const semiDist = (calcA - calcDe + 12) % 12;
  const tonosDist = semiDist / 2;
  const intervaloDist = nombreIntervalo(semiDist);
  const transAcordesEntrada = calcTransTexto.split(/[\s,\-]+/).filter(Boolean);
  const primerInfo = transAcordesEntrada.length > 0 ? raizDeAcorde(transAcordesEntrada[0]) : { idx: 0, resto: "" };
  const primerEsMenor = primerInfo.resto.toLowerCase().startsWith("m") && !primerInfo.resto.toLowerCase().startsWith("maj");
  const originalRelativoMayor = primerEsMenor ? (primerInfo.idx + 3) % 12 : primerInfo.idx;
  const destinoRelativoMayor = calcTransMenor ? (calcTransA + 3) % 12 : calcTransA;
  const transDiff = (destinoRelativoMayor - originalRelativoMayor + 12) % 12;
  const transAcordesSalida = transAcordesEntrada.map(ch => {
    const { idx, resto } = raizDeAcorde(ch);
    const nuevoIdx = (idx + transDiff) % 12;
    return NOTAS[nuevoIdx] + resto;
  });
  const modoDetectado = primerEsMenor ? "Menor" : "Mayor";
  const usarEnPianoNotas = (notasCodigos: string[]) => {
    localStorage.setItem("teoric-notas-solas", JSON.stringify(notasCodigos));
    localStorage.removeItem("teoric-progresion");
    localStorage.removeItem("teoric-acordes-4x");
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
              {["Transponer","Distancia"].map(t=>(
                <button key={t} onClick={()=>setCalcTab(t)} className={calcTab===t ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{t === "Distancia" ? "🎵 Distancia" : "🔁 Transponer"}</button>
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
            {calcTab==="Transponer" && (
              <div className="mt-3">
                <p className="font-extrabold text-white">Escribe los acordes de tu canción:</p>
                <input value={calcTransTexto} onChange={(e)=>setCalcTransTexto(e.target.value)} placeholder="Ejemplo: Mim Do Sol Re" className="mt-2 w-full rounded-xl bg-neutral-800 px-4 py-3 text-base font-bold text-white placeholder:text-white/40 outline-none ring-2 ring-yellow-400" />
                <p className="mt-1 text-xs text-white/50">Sepáralos con espacio, así: Mim Do Sol Re</p>
                <p className="mt-3 font-extrabold text-white">Toca los acordes de tu canción:</p>
                <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                  {["Mayores","Menores","Con 7ma","Otros tipos"].map(s=>(
                    <button key={s} onClick={()=>setTransSeccion(transSeccion===s ? null : s)} className={transSeccion===s ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{s} {transSeccion===s ? "▲" : "▼"}</button>
                  ))}
                </div>
                {transSeccion==="Mayores" && (<div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n)=>(<button key={"M-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n : n))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}</button>))}</div>)}
                {transSeccion==="Menores" && (<div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n)=>(<button key={"m-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n + "m" : n + "m"))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}m</button>))}</div>)}
                {transSeccion==="Con 7ma" && (<div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n)=>(<button key={"7-"+n} onClick={()=>setCalcTransTexto((t)=> (t.trim() ? t.trim() + " " + n + "7" : n + "7"))} className="rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{n}7</button>))}</div>)}
                {transSeccion==="Otros tipos" && (<div><p className="mt-2 text-xs text-white/50">Toca uno y se pone en el último acorde:</p><div className="mt-1 flex flex-wrap justify-center gap-1.5">{["maj7","m7","dim","aug","sus2","sus4","6","m6","9","m9","11","13","m7b5","7b9","7#9","maj9"].map((tipo)=>(<button key={tipo} onClick={()=>setCalcTransTexto((t)=>{ const partes = t.trim().split(/\s+/); if (partes.length === 0 || partes[0] === "") return t; const ultimo = partes[partes.length - 1]; const { idx } = raizDeAcorde(ultimo); const base = NOTAS[idx]; partes[partes.length - 1] = base + tipo; return partes.join(" "); })} className="rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white active:bg-yellow-400 active:text-black">{tipo}</button>))}</div></div>)}
                <div className="mt-2 flex justify-center gap-2">
                  <button onClick={()=>setCalcTransTexto("")} className="rounded-full bg-red-500 px-4 py-2 text-sm font-extrabold text-white">🗑️ Borrar todo</button>
                  <button onClick={()=>setCalcTransTexto((t)=> t.trim().split(/\s+/).slice(0,-1).join(" "))} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">⌫ Borrar último</button>
                </div>
                <p className="mt-4 font-extrabold text-white">Mi canción está en:</p>
                <p className="mt-1 text-xs text-yellow-400">Tu canción empieza en {transAcordesEntrada[0] || "-"} → la detecto como {modoDetectado}.</p>
                <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setCalcTransA(i)} className={calcTransA===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
                <p className="mt-2 font-extrabold text-white">¿Mayor o menor?</p>
                <button onClick={()=>setCalcTransMenor(!calcTransMenor)} className="mt-1 w-full rounded-full bg-yellow-400 py-2.5 text-sm font-extrabold text-black">{calcTransMenor ? "Menor ▼  •  Toca para cambiar a Mayor" : "Mayor ▼  •  Toca para cambiar a Menor"}</button>
                <p className="mt-1 text-xs text-white/50">Elige a qué tono la quieres pasar. Si tu canción es menor y eliges Mayor, te la muevo por su relativo mayor, no solo la raíz.</p>
                <div key={`${calcTransTexto}-${calcTransA}-${calcTransMenor}`} className="mt-4 rounded-2xl bg-neutral-800/60 p-3 text-center">
                  <p className="text-sm text-white/60">Tu canción:</p>
                  <p className="mt-1 text-lg font-extrabold text-white">{transAcordesEntrada.join(" - ") || "Escribe tus acordes arriba"}</p>
                  <p className="mt-2 text-sm text-white/60">Mueves {transDiff} semitonos • Ahora en {NOTAS[calcTransA]}{calcTransMenor ? "m" : ""}:</p>
                  <p className="mt-1 text-2xl font-extrabold text-yellow-400">{transAcordesSalida.join(" - ")}</p>
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">{transAcordesSalida.map((c,i)=>(<span key={i} className="rounded-full bg-yellow-400 px-3 py-1 text-xs font-extrabold text-black">{c}</span>))}</div>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>{ localStorage.setItem("teoric-acordes-4x", JSON.stringify(transAcordesSalida)); localStorage.removeItem("teoric-progresion"); localStorage.removeItem("teoric-notas-solas"); localStorage.setItem("teoric-autoplay", "1"); localStorage.removeItem("teoric-ritmo-paso"); navigate('piano'); }} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano • 4 veces cada acorde</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(transAcordesSalida.join(" - ")); alert("Copiado: " + transAcordesSalida.join(" - ")); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button>
                  </div>
                  <div className="mt-3 text-left text-xs text-white/70 space-y-1">{transAcordesEntrada.map((orig,i)=>(<p key={i}>• {orig} → <b className="text-yellow-400">{transAcordesSalida[i]}</b></p>))}</div>
                </div>
                <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">Ejemplos:</p>
                  <p className="mt-1 text-white/80">Mim Do Sol Re → La Menor = <b className="text-yellow-400">Lam Fa Do Sol</b></p>
                  <p className="mt-1 text-white/80">Mim Do Sol Re → La Mayor = <b className="text-yellow-400">Fa#m Re La Mi</b></p>
                  <p className="mt-1 text-white/80">Domaj7 → Sol Mayor = <b className="text-yellow-400">Solmaj7</b></p>
                  <p className="mt-1 text-white/80">Do7b9 → Sol Mayor = <b className="text-yellow-400">Sol7b9</b></p>
                </div>
              </div>
            )}
            </div>
            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">Fórmula que usa todo esto</p>
              <p className="mt-1 text-white/80"><b>Semitono</b> = el pasito más chiquito, de una tecla a la de al lado. Do → Do# es 1 semitono.</p>
              <p className="mt-1 text-white/80"><b>Tono</b> = 2 semitonos. Do → Re es 1 tono = 2 semitonos.</p>
              <p className="mt-2 font-extrabold text-yellow-400">Fórmula de las escalas:</p>
              <p className="mt-1 text-white/80"><b>Mayor:</b> Tono - Tono - Semitono - Tono - Tono - Tono - Semitono</p>
              <p className="mt-1 text-white/80"><b>Menor:</b> Tono - Semitono - Tono - Tono - Semitono - Tono - Tono</p>
              <p className="mt-1 text-xs text-white/50">Ejemplo Mayor: Do Re Mi Fa Sol La Si. Ejemplo Menor: La Si Do Re Mi Fa Sol.</p>
            </div>
          </div>
        )}

        {tab==="Ejercicios" && (
          <div className="mt-3">
            <div className="flex justify-center gap-2">
              <div className="rounded-2xl bg-yellow-400 px-4 py-2 text-center"><p className="text-xs font-bold text-black">Puntos</p><p className="text-xl font-extrabold text-black">{ejPuntos}</p></div>
              <div className="rounded-2xl bg-neutral-800 px-4 py-2 text-center"><p className="text-xs font-bold text-white/60">Ejercicios</p><p className="text-xl font-extrabold text-white">{EJERCICIOS.length}</p></div>
            </div>
            <p className="mt-2 text-center text-xs text-white/50">Regla de oro: primero cada mano sola, luego juntas, y siempre lento. Toca un ejercicio para ver cómo se hace paso a paso.</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {["Todas","Derecha","Izquierda","Juntas"].map(f=>(
                <button key={f} onClick={()=>{ setEjFiltro(f); setEjSel(null); }} className={ejFiltro===f ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{f==="Todas" ? "✋🤚 Todas" : f==="Derecha" ? "✋ Derecha" : f==="Izquierda" ? "🤚 Izquierda" : "🙌 Juntas"}</button>
              ))}
            </div>
            <div className="mt-3 space-y-2">
              {EJERCICIOS.filter(e=> ejFiltro==="Todas" || e.mano===ejFiltro).map(e=>(
                <div key={e.id} className="rounded-2xl bg-neutral-800/60 p-3">
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[11px] font-extrabold text-black">{e.mano} • {e.nivel}</span>
                    <span className="text-xs text-white/50">⏱️ {e.tiempo} • Dedos: {e.dedos}</span>
                  </div>
                  <p className="mt-2 text-lg font-extrabold text-white">{e.titulo}</p>
                  <p className="mt-1 text-sm text-yellow-400"><b>¿Para qué sirve?</b> <span className="text-white/80">{e.paraQue}</span></p>
                  <p className="mt-1 text-center text-sm font-extrabold text-yellow-400">{e.notas.join(" - ")}</p>
                  <div className="mt-2 flex flex-wrap justify-center gap-2">
                    <button onClick={()=>{ const midis = e.notas.map(n=>EJ_NOTAS_MIDI[n] ?? 60); playSequence(midis, 0.6); }} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🔊 Escuchar</button>
                    <button onClick={()=>setEjSel(ejSel?.id===e.id ? null : e)} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">{ejSel?.id===e.id ? "▲ Cerrar explicación" : "📖 Ver cómo se hace"}</button>
                    <button onClick={()=>setEjPuntos(p=>p+5)} className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black">✅ Lo practiqué +5</button>
                  </div>
                  {ejSel?.id===e.id && (
                    <div className="mt-3 rounded-xl bg-neutral-800 p-3 text-left text-sm text-white space-y-2">
                      <div>
                        <p className="font-extrabold text-yellow-400">Cómo se hace, paso a paso:</p>
                        {e.pasos.map((p,i)=>(<p key={i} className="mt-1 text-white/80">{p}</p>))}
                      </div>
                      <div>
                        <p className="font-extrabold text-yellow-400">Errores que te hacen mejorar si los corriges:</p>
                        {e.errores.map((er,i)=>(<p key={i} className="mt-1 text-white/80">❌ {er}</p>))}
                      </div>
                      <div className="rounded-xl bg-yellow-400/10 p-2">
                        <p className="font-extrabold text-yellow-400">✅ Ya lo dominas cuando:</p>
                        <p className="mt-1 text-white/80">{e.logro}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">¿Cómo practicar? Método 3 velocidades</p>
              <p className="mt-1 text-white/80"><b>1. Lento (40%):</b> cada mano sola, sin errores.</p>
              <p className="mt-1 text-white/80"><b>2. Medio (70%):</b> juntas, con metrónomo, contando en voz alta.</p>
              <p className="mt-1 text-white/80"><b>3. Normal:</b> solo cuando sale limpio 3 veces seguidas.</p>
              <p className="mt-1 text-xs text-white/50">5 minutos de Hanon al día es suficiente. No practiques con dolor ni con la muñeca tensa.</p>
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
        {(tab==="Familia" || tab==="Buscador") && (<div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-sm text-white"><p className="font-extrabold text-yellow-400">{tab}</p><p className="mt-1 text-white/80">Ya viene, lo dejamos funcional en el siguiente paso.</p></div>)}
      </div>
    </div>
  );
}
