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

// ===== FAMILIA - AFINES / COMPATIBLES / SUSTITUTOS CON ESTILOS =====
type TipoFam = { sufijo:string; nombre:string; intervalos:number[]; sensacion:string; dificultad:string; estilos:string[] };
const TIPOS_FAM: TipoFam[] = [
  { sufijo:"", nombre:"Mayor", intervalos:[0,4,7], sensacion:"Alegre, casa, descanso", dificultad:"Fácil", estilos:["Pop","Balada","Rock"] },
  { sufijo:"m", nombre:"Menor", intervalos:[0,3,7], sensacion:"Triste, suave", dificultad:"Fácil", estilos:["Pop","Balada","Rock"] },
  { sufijo:"maj7", nombre:"Mayor 7", intervalos:[0,4,7,11], sensacion:"Romántico, bonito, balada", dificultad:"Fácil", estilos:["Jazz","Balada","Pop"] },
  { sufijo:"m7", nombre:"Menor 7", intervalos:[0,3,7,10], sensacion:"Suave, jazzero, chill", dificultad:"Fácil", estilos:["Jazz","Pop","Balada","Salsa"] },
  { sufijo:"7", nombre:"7", intervalos:[0,4,7,10], sensacion:"Con groove, blues, quiere ir a otro acorde", dificultad:"Medio", estilos:["Jazz","Blues","Salsa","Gospel"] },
  { sufijo:"6", nombre:"6", intervalos:[0,4,7,9], sensacion:"Dulce, vintage", dificultad:"Fácil", estilos:["Jazz","Pop","Balada"] },
  { sufijo:"m6", nombre:"Menor 6", intervalos:[0,3,7,9], sensacion:"Nostálgico, con color", dificultad:"Medio", estilos:["Jazz","Balada"] },
  { sufijo:"add9", nombre:"Add9", intervalos:[0,4,7,14], sensacion:"Brillante, moderno, pop", dificultad:"Medio", estilos:["Pop","Balada","Rock"] },
  { sufijo:"sus2", nombre:"Sus2", intervalos:[0,2,7], sensacion:"Abierto, sin definir si es alegre o triste", dificultad:"Fácil", estilos:["Pop","Rock","Balada"] },
  { sufijo:"sus4", nombre:"Sus4", intervalos:[0,5,7], sensacion:"Quiere resolver, suena a que falta algo", dificultad:"Fácil", estilos:["Pop","Rock","Gospel"] },
  { sufijo:"dim", nombre:"Disminuido", intervalos:[0,3,6], sensacion:"Tenso, quiere moverse", dificultad:"Medio", estilos:["Jazz","Gospel","Balada"] },
  { sufijo:"aug", nombre:"Aumentado", intervalos:[0,4,8], sensacion:"Raro, flotando, de película", dificultad:"Medio", estilos:["Jazz"] },
  { sufijo:"m7b5", nombre:"Menor 7 b5", intervalos:[0,3,6,10], sensacion:"Tenso, jazzero, oscuro", dificultad:"Difícil", estilos:["Jazz"] },
  { sufijo:"dim7", nombre:"Disminuido 7", intervalos:[0,3,6,9], sensacion:"Muy tenso, de película", dificultad:"Difícil", estilos:["Jazz","Gospel"] },
];
const ESTILOS_SUST = ["Todos","Pop","Jazz","Balada","Rock","Blues","Salsa","Gospel"];
function notasFam(raizIdx:number, intervalos:number[]){ return intervalos.map(s=> NOTAS[(raizIdx + s) % 12]); }
function midiFam(raizIdx:number, intervalos:number[]){ return intervalos.map(s=> 60 + ((raizIdx + s) % 12) + (s>=12 ? 12 : 0)); }

type Ej = { id:string; mano:"Derecha"|"Izquierda"|"Juntas"; nivel:"Fácil"|"Medio"|"Reto"; titulo:string; paraQue:string; notas:string[]; dedos:string; pasos:string[]; errores:string[]; logro:string; tiempo:string };
const TONOS_EJ = ["Do","Re","Mi","Fa","Sol"];
const IDX_NOTA: Record<string,number> = { Do:0, "Do#":1, Re:2, Mib:3, Mi:4, Fa:5, "Fa#":6, Sol:7, Lab:8, La:9, Sib:10, Si:11 };
function subir(nota:string, semi:number){ const i = IDX_NOTA[nota] ?? 0; return NOTAS[(i + semi) % 12]; }
function hacerEj(id:string, mano:"Derecha"|"Izquierda"|"Juntas", nivel:"Fácil"|"Medio"|"Reto", base:string, tituloBase:string, paraQue:string, patron:number[], dedos:string, pasosBase:string[], errores:string[], logro:string, tiempo:string): Ej {
  const notas = patron.map(s=> subir(base, s));
  return { id: `${id}-${base}`, mano, nivel, titulo: `${tituloBase} en ${base}`, paraQue, notas, dedos, pasos: pasosBase.map(p=> p.replaceAll("{T}", base)), errores, logro, tiempo };
}
const EJERCICIOS: Ej[] = [
  ...TONOS_EJ.flatMap(t=>[
    hacerEj("d-5dedos","Derecha","Fácil",t,"5 dedos","Movilidad base. Que cada dedo sepa dónde está sin mirar.",[0,2,4,5,7,5,4,2,0],"1-2-3-4-5-4-3-2-1",[`1. Mano en {T}, sin moverla.`,`2. Sube 5 notas desde {T}, 1 por tiempo.`,`3. Baja igual.`,`4. 3 veces sin mirar.`],["Levantar la mano para buscar. La mano se queda quieta.","Usar el 3 en la 4ta nota porque el 4 es débil."],"3 veces sin mirar y sin trabarte.", "2 min"),
    hacerEj("d-escala","Derecha","Fácil",t,"Escala","Agilidad de toda la mano. El paso del pulgar es la base de todo.",[0,2,4,5,7,9,11,12],"1-2-3-1-2-3-4-5",[`1. Empiezas en {T} con 1-2-3.`,`2. Pulgar por ABAJO a la 4ta nota.`,`3. Sigues hasta la octava.`,`4. Baja igual.`],["Levantar la mano en el paso del pulgar.","Apurarte y que se corte."],"Subes y bajas sin que se note el pulgar.","3 min"),
    hacerEj("d-saltos","Derecha","Medio",t,"Saltos de 3ra","Movilidad de salto. Que el ojo vea el salto antes.",[0,4,2,5,4,7,5,9,7,11],"1-3-2-4-3-5-4-2-3-1",[`1. Mira el salto desde {T}, hay 1 tecla en medio que NO tocas.`,`2. Toca salto, luego el siguiente.`,`3. Sigue hasta arriba.`,`4. Baja igual.`],["Contar tecla por tecla."],"Saltas sin dudar.","3 min"),
    hacerEj("d-hanon","Derecha","Medio",t,"Hanon 1","Fuerza de 4 y 5, los más débiles.",[0,4,5,7,9,7,5,4],"1-2-3-4-5-4-3-2",[`1. Patrón despacio desde {T}.`,`2. Que todos suenen igual.`,`3. Muñeca suelta.`,`4. Repite 3 veces.`],["1 y 2 fuerte, 4 y 5 bajito.","Tensar hombro. Si duele, para."],"Todos igual a 60 BPM.","5 min"),
    hacerEj("d-arpegio","Derecha","Reto",t,"Arpegio","Apertura y agilidad. Abrir la mano sin forzar.",[0,4,7,12,7,4,0],"1-2-3-5-3-2-1",[`1. Abre la mano en {T}.`,`2. Sube desarmado.`,`3. Baja igual.`,`4. Sin forzar.`],["Estirar solo dedos. Mueve toda la mano."],"Arpegio parejo sin dolor.","3 min"),
    hacerEj("d-cromatica","Derecha","Medio",t,"Cromática","Movilidad en negras. Que no te pierdas entre blancas y negras.",[0,1,2,3,4,5,6,7],"1-3-1-3-1-2-3-1",[`1. Pulgar solo en blancas, 3 en negras desde {T}.`,`2. Sube despacio.`,`3. Que no se corte.`],["Usar el mismo dedo en negras y blancas."],"Subes sin trabarte.","3 min"),
    hacerEj("d-terceras","Derecha","Medio",t,"Terceras paralelas","Agilidad de 2 dedos a la vez.",[0,2,4,5,7],"1-3 / 2-4 / 3-5",[`1. 2 notas juntas desde {T}.`,`2. Sube de 1 en 1.`,`3. Que caigan juntas.`],["Que una suene antes."],"Las 2 suenan como 1.","3 min"),
    hacerEj("d-sextas","Derecha","Reto",t,"Sextas","Apertura. Que la mano se abra sin tensar.",[0,2,4],"1-5",[`1. Pulgar y meñique en sexta desde {T}.`,`2. Sube.`,`3. Si duele, para.`],["Forzar la mano."],"Sextas juntas sin dolor.","2 min"),
    hacerEj("d-octavas","Derecha","Reto",t,"Octavas","Fuerza de muñeca.",[0,2,4,5],"1-5",[`1. Pulgar y meñique en octava desde {T}.`,`2. Salta.`,`3. Muñeca suelta.`],["Tocar rígido. La muñeca rebota."],"Octavas juntas y suelta.","2 min"),
    hacerEj("d-trino","Derecha","Reto",t,"Trino","Velocidad. Mover 2 dedos rápido.",[2,4,2,4,2,4,2,4],"2-3-2-3-2-3-2-3",[`1. Solo 2 y 3 desde {T}.`,`2. Empieza lento.`,`3. Sube solo si sale limpio.`],["Apurarte y que suene sucio."],"Trino rápido y parejo 4 seg.","2 min"),
  ]),
  ...TONOS_EJ.flatMap(t=>[
    hacerEj("i-bajo15","Izquierda","Fácil",t,"Bajo 1-5","El bajo de casi todas las canciones.",[0,7,0,7,0,7],"5-1-5-1",[`1. Meñique 5 en {T} grave, pulgar 1 en su 5ta.`,`2. Toca 1 por tiempo.`,`3. Sin parar 1 min.`],["Tocar el bajo bajito. Tiene que sonar firme."],"1 min sin mirar.","2 min"),
    hacerEj("i-bloque","Izquierda","Fácil",t,"Acordes en bloque","Que la izquierda toque 3 juntas, parejas.",[0,5,7,0],"5-3-1",[`1. En {T}: 5-3-1 juntos.`,`2. Aguanta 4 tiempos.`,`3. Cambia a su 4ta.`],["Una nota antes que otra."],"Cada acorde suena como 1 golpe.","3 min"),
    hacerEj("i-alberti","Izquierda","Medio",t,"Bajo Alberti","Agilidad clásica. Suena a piano de verdad.",[0,7,4,7],"5-1-3-1",[`1. En {T}: bajo - 5ta - 3ra - 5ta como reloj.`,`2. Repite 4 veces.`,`3. Sin parar.`],["Que suene a trompicones."],"8 veces parejo sin mirar.","4 min"),
    hacerEj("i-bam","Izquierda","Medio",t,"Bam-cha-cha","Acompañar: bajo fuerte, acorde suave.",[0,0,0,0,7,7,7,7],"5 solo, luego 5-3-1",[`1. Tiempo 1: bajo {T} fuerte.`,`2. Tiempos 2-3-4: acorde suave.`,`3. Cuenta BAM-cha-cha-cha.`],["Todo igual de fuerte."],"Se escucha BAM-cha-cha-cha.","3 min"),
    hacerEj("i-ostinato","Izquierda","Reto",t,"Ostinato","Que la izquierda se vuelva automática.",[0,7,0,7,0,7,0,7],"5-1",[`1. Repite 8 veces sin parar.`,`2. Mira a otro lado, canta, sigue sola.`,`3. Si te equivocas, no pares.`],["Parar en cada error."],"La mano sigue sola.","2 min"),
    hacerEj("i-caminante","Izquierda","Medio",t,"Bajo caminante","Movilidad caminando, como jazz.",[0,2,4,5,7,5,4,2],"5-4-3-2-1-2-3-4",[`1. Camina desde {T} de 1 en 1.`,`2. Baja igual.`,`3. 1 por tiempo.`],["Saltar notas."],"Caminas sin parar.","3 min"),
    hacerEj("i-rotos","Izquierda","Medio",t,"Acordes rotos","Agilidad: acorde desarmado, 1 por 1 rápido.",[0,4,7,4],"5-3-1-3",[`1. En {T}: bajo - 3ra - 5ta - 3ra.`,`2. Que suene como 1 acorde.`,`3. Sube velocidad solo si sale limpio.`],["Que suene como notas sueltas."],"Acorde roto parejo.","3 min"),
    hacerEj("i-quinta-oct","Izquierda","Reto",t,"Quinta + octava","Salto y movilidad. Salta sin mirar.",[0,7,12,7,0],"5-1-5-1-5",[`1. {T} - 5ta - octava.`,`2. Salta sin mirar.`,`3. 4 veces.`],["Mirar cada salto."],"Saltas sin mirar y caes justo.","3 min"),
    hacerEj("i-boogie","Izquierda","Reto",t,"Boogie Woogie","Agilidad y ritmo de blues.",[0,4,7,9,7,4,0,4],"5-3-1-2-1-3-5-3",[`1. Patrón lento desde {T}.`,`2. Repite como tren.`,`3. Cuenta 1-2-3-4.`],["Que se trabe en la 4ta nota."],"Suena como boogie.","4 min"),
    hacerEj("i-escala","Izquierda","Medio",t,"Escala izquierda","Movilidad de la izquierda en escala.",[0,2,4,5,7,9,11,12],"5-4-3-2-1-3-2-1",[`1. Meñique 5 en {T}.`,`2. Sube escala.`,`3. Pasa el 3 por encima.`],["Usar dedos de la derecha."],"Escala sin trabarte.","3 min"),
  ]),
  ...TONOS_EJ.flatMap(t=>[
    hacerEj("j-sosten","Juntas","Fácil",t,"Sostén y mueve","Independencia: una quieta, otra se mueve.",[0],"Izq sostiene, Der: 1-2-3-4-5",[`1. Izquierda sostiene {T}, no lo sueltes.`,`2. Derecha sube 5 notas.`,`3. Si la izquierda se levanta, más lento.`,`4. Cambian.`],["Que la que sostiene se levante."],"La que sostiene no se mueve.","2 min"),
    hacerEj("j-espejo","Juntas","Fácil",t,"Espejo","El más fácil para juntar. Hacen lo mismo al revés.",[0,2,4,5,7],"Der: 1-2-3-4-5 / Izq: 5-4-3-2-1",[`1. Las 2 en {T}.`,`2. Se abren: derecha sube, izquierda baja.`,`3. Vuelven a {T}.`],["Una más rápida que otra."],"Suenan como 1 mano.","2 min"),
    hacerEj("j-melodia-bajo","Juntas","Medio",t,"Melodía + Bajo","Tu primera canción completa.",[0,2,4,7],"Der melodía / Izq: 5-1",[`1. Cada mano sola 3 veces desde {T}.`,`2. Juntas lento.`,`3. Sube solo si sale 3 veces limpio.`],["Juntar rápido desde el inicio."],"Melodía + bajo sin parar.","4 min"),
    hacerEj("j-2contra1","Juntas","Medio",t,"2 contra 1","Ritmo: una 2 notas por cada 1 de la otra.",[0,2,4,5],"Der 2 por cada 1 de Izq",[`1. Izquierda 1 por tiempo en {T}.`,`2. Derecha 2 por tiempo.`,`3. Cuenta 1-y-2-y.`],["Dejar de contar."],"Cuentas 1-y-2-y sin perderte.","3 min"),
    hacerEj("j-legato","Juntas","Reto",t,"Legato vs Staccato","Independencia de verdad.",[0,2,4,5,7],"Der legato / Izq staccato",[`1. Derecha suave y pegada desde {T}.`,`2. Izquierda corta y picada.`,`3. 4 veces.`,`4. Invierten.`],["Que las 2 terminen igual."],"Cada mano mantiene su forma.","3 min"),
    hacerEj("j-hanon","Juntas","Reto",t,"Hanon juntas","Fuerza y parejura en las 2.",[0,4,5,7,9,7,5,4],"Der: 1-2-3-4-5 / Izq: 5-4-3-2-1",[`1. Cada mano sola 1 min desde {T}.`,`2. Juntas a 60 BPM.`,`3. 5 min, muñeca suelta.`],["Apurarte a 108 antes de 60."],"Las 2 parejas.","5 min"),
    hacerEj("j-canon","Juntas","Medio",t,"Canon - eco","Coordinación y oído.",[0,2,4,5,7],"Der primero, Izq 2 tiempos después",[`1. Derecha desde {T}.`,`2. Izquierda entra 2 tiempos después.`,`3. Se oye como eco.`],["Entrar antes de los 2 tiempos."],"Eco clarito.","3 min"),
    hacerEj("j-alberti","Juntas","Medio",t,"Melodía + Alberti","Combo clásico.",[0,2,4,7],"Der melodía / Izq Alberti",[`1. Izquierda Alberti 4 veces en {T}.`,`2. Derecha melodía 3 veces.`,`3. Juntas lento.`],["Que la izquierda se pare."],"Alberti sigue solo.","4 min"),
    hacerEj("j-3contra2","Juntas","Reto",t,"3 contra 2","Reto final de ritmo.",[0,2,4,5,7],"Der 3 / Izq 2",[`1. Cuenta 1-y-a-2-y-a desde {T}.`,`2. Derecha 3, izquierda 2.`,`3. Súper lento.`],["Apurarte. Va lento."],"3 contra 2 sin perderte.","4 min"),
    hacerEj("j-espejo-comp","Juntas","Medio",t,"Espejo completo","Movilidad de las 2, toda la escala.",[0,2,4,5,7,9,11,12],"Der: 1-2-3-1-2-3-4-5 / Izq: 5-4-3-2-1",[`1. Las 2 en {T}.`,`2. Derecha sube, izquierda baja.`,`3. Vuelven a {T}.`],["Una más rápida."],"Escala completa sin parar.","3 min"),
  ]),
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
  const [ejFiltro, setEjFiltro] = useState("Derecha");
  const [ejSel, setEjSel] = useState<Ej | null>(EJERCICIOS[0]);
  const [ejPuntos, setEjPuntos] = useState(0);
  // Familia
  const [famRaiz, setFamRaiz] = useState(0);
  const [famTipo, setFamTipo] = useState<TipoFam>(TIPOS_FAM[0]);
  const [famSub, setFamSub] = useState("Afines");
  const [famCompSel, setFamCompSel] = useState<string | null>(null);
  const [famFav, setFamFav] = useState<string[]>([]);
  const [famSustEstilo, setFamSustEstilo] = useState("Todos");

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

  const ejListaFiltrada = EJERCICIOS.filter(e=> e.mano===ejFiltro);
  const ejMostrar = ejSel && ejSel.mano===ejFiltro ? ejSel : ejListaFiltrada[0];

  // ===== FAMILIA - CÁLCULOS =====
  const famRaizNombre = NOTAS[famRaiz];
  const famRaizCodigo = NOTAS_CODIGO[famRaiz];
  const famNotas = notasFam(famRaiz, famTipo.intervalos);
  const famMidis = midiFam(famRaiz, famTipo.intervalos);
  const famNombre = famRaizNombre + famTipo.sufijo;
  const famCodigo = famRaizCodigo + famTipo.sufijo;
  const todosFam = NOTAS_CODIGO.flatMap((cod, idx) => TIPOS_FAM.map(t => ({ codigo: cod + t.sufijo, nombre: NOTAS[idx] + t.sufijo, raizIdx: idx, tipo: t, notas: notasFam(idx, t.intervalos) })));
  const afines = todosFam.filter(c => c.codigo !== famCodigo).map(c => {
    const compartidas = c.notas.filter(n => famNotas.includes(n));
    return { ...c, compartidas, nivel: compartidas.length >= 2 ? "Muy afín" : compartidas.length === 1 ? "Poco afín" : "Sin afinidad" };
  }).filter(c => c.compartidas.length > 0).sort((a,b) => b.compartidas.length - a.compartidas.length || a.nombre.localeCompare(b.nombre));
  const muyAfines = afines.filter(a => a.nivel === "Muy afín");
  const pocoAfines = afines.filter(a => a.nivel === "Poco afín");
  const compatibles = muyAfines.filter(a => a.raizIdx !== famRaiz).slice(0, 8);
  const sustitutosBase = TIPOS_FAM.filter(t => t.sufijo !== famTipo.sufijo).map(t => {
    const notasT = notasFam(famRaiz, t.intervalos);
    const compartidas = notasT.filter(n => famNotas.includes(n));
    return { tipo: t, notas: notasT, compartidas, nombre: famRaizNombre + t.sufijo, codigo: famRaizCodigo + t.sufijo };
  }).filter(s => s.compartidas.length >= 2).sort((a,b) => b.compartidas.length - a.compartidas.length);
  // NUEVO: Sustitutos filtrados por estilo
  const sustitutosPorEstilo = famSustEstilo === "Todos" ? sustitutosBase : sustitutosBase.filter(s => s.tipo.estilos.includes(famSustEstilo));
  // NUEVO: Progresión con los sustitutos de ese estilo - usas los sustitutos de ese estilo para armar la progresión
  // Ej: eliges Re + Jazz, te da sustitutos Jazz de Re, y con esos + compatibles Jazz te arma la progresión
  const progSustEstilo = (() => {
    if (sustitutosPorEstilo.length === 0) return [famCodigo];
    const sustCodigos = sustitutosPorEstilo.slice(0,2).map(s => s.codigo);
    const compEstilo = compatibles.filter(c => c.tipo.estilos.includes(famSustEstilo === "Todos" ? c.tipo.estilos[0] : famSustEstilo)).slice(0,1).map(c => c.codigo);
    const base = [famCodigo, ...sustCodigos, ...(compEstilo.length>0 ? compEstilo : compatibles.slice(0,1).map(c=>c.codigo)), famCodigo];
    return [...new Set(base)].slice(0,4);
  })();
  const progFam = [famCodigo, ...(compatibles.slice(0,3).map(c => c.codigo))];
  const toggleFav = (cod:string) => setFamFav(prev => prev.includes(cod) ? prev.filter(c=>c!==cod) : [...prev, cod]);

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

        {tab==="Familia" && (
          <div className="mt-3">
            <p className="text-center text-sm font-bold text-white">Elige UN acorde, te muestro toda su familia</p>
            <p className="mt-1 text-center text-xs text-white/50">No es la lista de Biblioteca, ni la familia de un tono de Rueda de Acordes. Es: ¿con qué combina?, ¿por qué lo reemplazo?, ¿qué tan afín es?</p>

            <p className="mt-3 font-extrabold text-white">1. Elige la nota:</p>
            <div className="mt-2 grid grid-cols-6 gap-1.5">{NOTAS.map((n,i)=>(<button key={n} onClick={()=>setFamRaiz(i)} className={famRaiz===i ? "rounded-xl bg-yellow-400 py-2 text-sm font-extrabold text-black" : "rounded-xl bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>))}</div>
            <p className="mt-3 font-extrabold text-white">2. Elige el tipo:</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">{TIPOS_FAM.map(t=>(<button key={t.sufijo} onClick={()=>setFamTipo(t)} className={famTipo.sufijo===t.sufijo ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{famRaizNombre + t.sufijo} • {t.nombre}</button>))}</div>

            <div className="mt-4 rounded-2xl bg-yellow-400 p-3 text-center">
              <p className="text-xs font-bold text-black/60">Tu acorde</p>
              <p className="text-2xl font-extrabold text-black">{famNombre} — {famRaizNombre} {famTipo.nombre}</p>
              <p className="mt-1 text-sm font-bold text-black/70">Notas: {famNotas.join(" - ")} • {famTipo.sensacion} • {famTipo.dificultad}</p>
              <div className="mt-2 flex flex-wrap justify-center gap-2">
                <button onClick={()=>playChord(famMidis)} className="rounded-full bg-black px-4 py-2 text-sm font-extrabold text-white">🔊 Escuchar {famNombre}</button>
                <button onClick={()=>toggleFav(famCodigo)} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">{famFav.includes(famCodigo) ? "❤️ Guardado" : "🤍 Guardar"}</button>
                <button onClick={()=>{ localStorage.setItem("teoric-progresion", JSON.stringify([famCodigo])); localStorage.setItem("teoric-autoplay","1"); navigate('piano'); }} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
              </div>
              {famFav.length>0 && <p className="mt-2 text-xs font-bold text-black/60">Guardados: {famFav.join(", ")}</p>}
            </div>

            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              {["Afines","Compatibles","Sustitutos","Comparar","Progresión"].map(s=>(
                <button key={s} onClick={()=>setFamSub(s)} className={famSub===s ? "rounded-full bg-yellow-400 px-3 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{s==="Afines" ? "🧬 Afines" : s==="Compatibles" ? "🤝 Compatibles" : s==="Sustitutos" ? "🔁 Sustitutos" : s==="Comparar" ? "⚖️ Comparar" : "🎵 Progresión con su familia"}</button>
              ))}
            </div>

            {famSub==="Afines" && (
              <div className="mt-3 space-y-3">
                <div className="rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">¿Qué es Afín?</p>
                  <p className="mt-1 text-white/80"><b>Muy afín</b> = comparte 2 o más notas contigo, suena casi igual, lo puedes cambiar sin que se note mucho.</p>
                  <p className="mt-1 text-white/80"><b>Poco afín</b> = comparte 1 nota, suena parecido pero el cambio sí se nota.</p>
                </div>
                <p className="font-extrabold text-white">🧬 Muy afín — comparten 2+ notas ({muyAfines.length})</p>
                {muyAfines.slice(0,12).map((a,i)=>(
                  <div key={i} className="rounded-2xl bg-neutral-800 p-3 text-left">
                    <div className="flex items-center justify-between"><p className="font-extrabold text-white">{a.nombre} — {a.tipo.nombre}</p><span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">Muy afín • {a.compartidas.length} notas</span></div>
                    <p className="mt-1 text-sm text-white/80">{a.notas.join(" - ")}</p>
                    <p className="mt-1 text-xs text-white/50">Comparte: {a.compartidas.join(", ")} • {a.tipo.sensacion}</p>
                    <div className="mt-2 flex gap-2"><button onClick={()=>playChord(midiFam(a.raizIdx, a.tipo.intervalos))} className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-black">🔊 Escuchar</button><button onClick={()=>setFamCompSel(a.codigo)} className="rounded-full bg-neutral-700 px-3 py-1.5 text-xs font-bold text-white">⚖️ Comparar con {famNombre}</button></div>
                  </div>
                ))}
                <p className="font-extrabold text-white">Poco afín — comparten 1 nota ({pocoAfines.length})</p>
                {pocoAfines.slice(0,8).map((a,i)=>(
                  <div key={i} className="rounded-2xl bg-neutral-800/60 p-3 text-left">
                    <div className="flex items-center justify-between"><p className="font-extrabold text-white">{a.nombre}</p><span className="rounded-full bg-neutral-700 px-2 py-0.5 text-xs font-bold text-white">Poco afín • 1 nota</span></div>
                    <p className="mt-1 text-sm text-white/80">{a.notas.join(" - ")} • Comparte: {a.compartidas.join(", ")}</p>
                    <button onClick={()=>playChord(midiFam(a.raizIdx, a.tipo.intervalos))} className="mt-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-black">🔊 Escuchar</button>
                  </div>
                ))}
              </div>
            )}

            {famSub==="Compatibles" && (
              <div className="mt-3 space-y-3">
                <div className="rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">🤝 Compatibles — ¿Qué suena bien DESPUÉS de {famNombre}?</p>
                  <p className="mt-1 text-white/80">No es Generador al azar, ni es Acordes de paso. Son los acordes que comparten 2 notas contigo, por eso el oído los acepta fácil después de ti.</p>
                </div>
                {compatibles.map((c,i)=>(
                  <div key={i} className="rounded-2xl bg-neutral-800 p-3 text-left">
                    <p className="font-extrabold text-white">{i+1}. {famNombre} → <span className="text-yellow-400">{c.nombre}</span></p>
                    <p className="mt-1 text-sm text-white/80">{c.notas.join(" - ")} • Comparte: {c.compartidas.join(", ")} • {c.tipo.sensacion}</p>
                    <div className="mt-2 flex gap-2">
                      <button onClick={()=>playChord([...famMidis, ...midiFam(c.raizIdx, c.tipo.intervalos)])} className="rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-extrabold text-black">🔊 Escuchar {famNombre} → {c.nombre}</button>
                      <button onClick={()=>{ localStorage.setItem("teoric-progresion", JSON.stringify([famCodigo, c.codigo])); localStorage.setItem("teoric-autoplay","1"); navigate('piano'); }} className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-black">🎹 Probar en Piano</button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {famSub==="Sustitutos" && (
              <div className="mt-3 space-y-3">
                <div className="rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">🔁 Sustitutos — ¿Por qué lo reemplazo?</p>
                  <p className="mt-1 text-white/80"><b>1. Versión más bonita:</b> mismo acorde, con un color más. Ej: C → Cmaj7.</p>
                  <p className="mt-1 text-white/80"><b>2. Versión más fácil:</b> si el acorde te cuesta, tocas uno que comparte casi todo pero sin cejilla.</p>
                </div>

                {/* NUEVO: Estilos en Sustitutos */}
                <p className="font-extrabold text-white">¿Qué estilo quieres? Elige uno:</p>
                <div className="mt-1 flex flex-wrap justify-center gap-1.5">
                  {ESTILOS_SUST.map(e=>(
                    <button key={e} onClick={()=>setFamSustEstilo(e)} className={famSustEstilo===e ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{e==="Todos" ? "Todos" : e==="Jazz" ? "🎷 Jazz" : e==="Pop" ? "🎤 Pop" : e==="Balada" ? "💛 Balada" : e==="Rock" ? "🎸 Rock" : e==="Blues" ? "🎺 Blues" : e==="Salsa" ? "💃 Salsa" : "⛪ Gospel"}</button>
                  ))}
                </div>
                <p className="text-center text-xs text-white/50">Sustitutos de {famNombre} en estilo {famSustEstilo} — {sustitutosPorEstilo.length} opciones</p>

                <p className="font-extrabold text-white">Sustitutos con la misma raíz — comparten 2+ notas</p>
                {sustitutosPorEstilo.length===0 && <p className="rounded-2xl bg-neutral-800 p-3 text-sm text-white/70">En {famSustEstilo} no hay sustituto directo de {famNombre} con la misma raíz. Prueba con Todos o con Compatibles.</p>}
                {sustitutosPorEstilo.map((s,i)=>(
                  <div key={i} className="rounded-2xl bg-neutral-800 p-3 text-left">
                    <div className="flex items-center justify-between"><p className="font-extrabold text-white">{famNombre} → <span className="text-yellow-400">{s.nombre}</span></p><span className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">{s.tipo.dificultad}</span></div>
                    <p className="mt-1 text-sm text-white/80">{s.notas.join(" - ")} • Comparte: {s.compartidas.join(", ")} • {s.tipo.sensacion}</p>
                    <p className="mt-1 text-xs text-white/50">Estilos: {s.tipo.estilos.join(", ")}</p>
                    <div className="mt-2 flex gap-2"><button onClick={()=>playChord(midiFam(famRaiz, s.tipo.intervalos))} className="rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-black">🔊 Escuchar {s.nombre}</button><button onClick={()=>setFamTipo(s.tipo)} className="rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-extrabold text-black">Ver su familia →</button></div>
                  </div>
                ))}

                {/* NUEVO: Progresión con los sustitutos de ese estilo */}
                <div className="rounded-2xl bg-yellow-400 p-3 text-left">
                  <p className="font-extrabold text-black">🎵 Progresión con estos sustitutos — estilo {famSustEstilo}</p>
                  <p className="mt-1 text-sm font-bold text-black/70">Hecha SOLO con los sustitutos de {famNombre} en {famSustEstilo}, por eso suena a ese estilo.</p>
                  <p className="mt-2 text-center text-xl font-extrabold text-black">{progSustEstilo.join(" - ")}</p>
                  <div className="mt-2 space-y-1.5">{progSustEstilo.map((c,i)=>(<div key={i} className="flex items-center gap-3"><span className="w-16 rounded-full bg-black py-1.5 text-center text-sm font-extrabold text-white">{c}</span><span className="text-sm font-bold text-black/70">{notasDeCodigo(c)}</span></div>))}</div>
                  <div className="mt-3 flex justify-center gap-2">
                    <button onClick={()=>{ localStorage.setItem("teoric-progresion", JSON.stringify(progSustEstilo)); localStorage.setItem("teoric-autoplay","1"); navigate('piano'); }} className="rounded-full bg-black px-4 py-2 text-sm font-extrabold text-white">🎹 Usar en Piano</button>
                    <button onClick={()=>{ navigator.clipboard.writeText(progSustEstilo.join(" - ")); alert("Copiado: " + progSustEstilo.join(" - ")); }} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">📋 Copiar</button>
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
                  <p className="font-extrabold text-yellow-400">Ejemplos:</p>
                  <p className="mt-1 text-white/80">C → <b className="text-yellow-400">Cmaj7</b> suena más bonito, estilo Jazz / Balada</p>
                  <p className="mt-1 text-white/80">F → <b className="text-yellow-400">Fmaj7</b> más fácil, sin cejilla</p>
                  <p className="mt-1 text-white/80">Am → <b className="text-yellow-400">Am7</b> más suave, estilo Jazz / Pop</p>
                </div>
              </div>
            )}

            {famSub==="Comparar" && (
              <div className="mt-3 space-y-3">
                <p className="text-center text-sm text-white/70">Elige un afín para compararlo con {famNombre}</p>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {muyAfines.slice(0,10).map((a,i)=>(<button key={i} onClick={()=>setFamCompSel(a.codigo)} className={famCompSel===a.codigo ? "rounded-full bg-yellow-400 px-3 py-2 text-xs font-extrabold text-black" : "rounded-full bg-neutral-800 px-3 py-2 text-xs font-bold text-white"}>{a.nombre}</button>))}
                </div>
                {(() => {
                  const comp = todosFam.find(c=>c.codigo===famCompSel) || muyAfines[0];
                  if (!comp) return <p className="text-center text-sm text-white/60">Elige un afín arriba</p>;
                  const compCompartidas = comp.notas.filter(n=> famNotas.includes(n));
                  const soloOrig = famNotas.filter(n=> !comp.notas.includes(n));
                  const soloComp = comp.notas.filter(n=> !famNotas.includes(n));
                  return (
                    <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                      <p className="text-center text-lg font-extrabold text-white">{famNombre} <span className="text-yellow-400">vs</span> {comp.nombre}</p>
                      <div className="mt-2 space-y-2 text-sm">
                        <div className="rounded-xl bg-yellow-400/15 p-2"><p className="font-extrabold text-yellow-400">🤝 Comparten ({compCompartidas.length}):</p><p className="text-white/80">{compCompartidas.join(" - ") || "Ninguna"}</p></div>
                        <div className="rounded-xl bg-neutral-900 p-2"><p className="font-extrabold text-white">Solo en {famNombre}:</p><p className="text-white/80">{soloOrig.join(" - ") || "Ninguna"}</p></div>
                        <div className="rounded-xl bg-neutral-900 p-2"><p className="font-extrabold text-white">Solo en {comp.nombre}:</p><p className="text-white/80">{soloComp.join(" - ") || "Ninguna"}</p></div>
                        <p className="text-white/70">{compCompartidas.length>=2 ? "Son muy afines, puedes cambiar uno por otro y casi no se nota." : "Son poco afines, el cambio sí se nota, úsalo para crear contraste."}</p>
                      </div>
                      <div className="mt-2 flex justify-center gap-2"><button onClick={()=>playChord(famMidis)} className="rounded-full bg-white px-3 py-2 text-xs font-extrabold text-black">🔊 {famNombre}</button><button onClick={()=>playChord(midiFam(comp.raizIdx, comp.tipo.intervalos))} className="rounded-full bg-yellow-400 px-3 py-2 text-xs font-extrabold text-black">🔊 {comp.nombre}</button></div>
                    </div>
                  );
                })()}
              </div>
            )}

            {famSub==="Progresión" && (
              <div className="mt-3 space-y-3">
                <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                  <p className="font-extrabold text-yellow-400">🎵 Progresión con su familia — solo con afines de {famNombre}</p>
                  <p className="mt-1 text-sm text-white/80">No es Generador al azar. Esta progresión está hecha SOLO con acordes que son muy afines a {famNombre}, por eso suena bien junta.</p>
                  <p className="mt-2 text-center text-xl font-extrabold text-yellow-400">{progFam.join(" - ")}</p>
                  <div className="mt-2 space-y-1.5">{progFam.map((c,i)=>(<div key={i} className="flex items-center gap-3"><span className="w-16 rounded-full bg-yellow-400 py-1.5 text-center text-sm font-extrabold text-black">{c}</span><span className="text-sm text-white/80">{notasDeCodigo(c)}</span></div>))}</div>
                  <div className="mt-3 flex justify-center gap-2"><button onClick={()=>{ localStorage.setItem("teoric-progresion", JSON.stringify(progFam)); localStorage.setItem("teoric-autoplay","1"); navigate('piano'); }} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">🎹 Usar en Piano</button><button onClick={()=>{ navigator.clipboard.writeText(progFam.join(" - ")); alert("Copiado: " + progFam.join(" - ")); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">📋 Copiar</button></div>
                </div>
                <p className="text-center text-xs text-white/50">Si cambias la nota o el tipo arriba, la progresión cambia también, porque es la familia de ESE acorde.</p>
              </div>
            )}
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
            <p className="mt-2 text-center text-xs text-white/50">1. Elige una mano • 2. Elige un ejercicio • 3. Mira cómo se hace</p>
            <div className="mt-2 flex flex-wrap justify-center gap-1.5">
              {["Derecha","Izquierda","Juntas"].map(f=>(
                <button key={f} onClick={()=>{ setEjFiltro(f); setEjSel(EJERCICIOS.find(e=>e.mano===f) || null); }} className={ejFiltro===f ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{f==="Derecha" ? "✋ Derecha" : f==="Izquierda" ? "🤚 Izquierda" : "🙌 Juntas"}</button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap justify-center gap-1.5">
              {ejListaFiltrada.map(e=>(
                <button key={e.id} onClick={()=>setEjSel(e)} className={ejMostrar?.id===e.id ? "rounded-full bg-white px-3 py-2 text-sm font-extrabold text-black ring-2 ring-yellow-400" : "rounded-full bg-neutral-800 px-3 py-2 text-sm font-bold text-white"}>{e.titulo}</button>
              ))}
            </div>

            {ejMostrar && (
              <div key={ejMostrar.id} className="mt-3 space-y-3">
                <div className="rounded-2xl bg-yellow-400 p-3 text-center">
                  <p className="text-xs font-bold text-black/60">{ejMostrar.mano} • {ejMostrar.nivel} • ⏱️ {ejMostrar.tiempo}</p>
                  <p className="text-xl font-extrabold text-black">{ejMostrar.titulo}</p>
                  <p className="mt-1 text-sm font-bold text-black">Dedos: {ejMostrar.dedos}</p>
                  <div className="mt-2 flex justify-center gap-2">
                    <button onClick={()=>{ const midis = ejMostrar.notas.map(n=>EJ_NOTAS_MIDI[n] ?? 60); playSequence(midis, 0.6); }} className="rounded-full bg-black px-4 py-2 text-sm font-extrabold text-white">🔊 Escuchar</button>
                    <button onClick={()=>setEjPuntos(p=>p+5)} className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-black">✅ Lo practiqué +5</button>
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                  <p className="font-extrabold text-yellow-400">🎯 ¿Para qué sirve?</p>
                  <p className="mt-1 text-sm text-white/80">{ejMostrar.paraQue}</p>
                </div>

                <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                  <p className="font-extrabold text-yellow-400">🎵 Notas que tocas</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {ejMostrar.notas.map((n,i)=>(<span key={i} className="rounded-full bg-yellow-400 px-3 py-1.5 text-sm font-extrabold text-black">{n}</span>))}
                  </div>
                  <p className="mt-2 text-center text-sm text-white/60">{ejMostrar.notas.join(" - ")}</p>
                </div>

                <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                  <p className="font-extrabold text-yellow-400">👣 Cómo se hace, paso a paso</p>
                  <div className="mt-2 space-y-2">
                    {ejMostrar.pasos.map((p,i)=>(
                      <div key={i} className="flex gap-2 rounded-xl bg-neutral-900 p-2">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-xs font-extrabold text-black">{i+1}</span>
                        <p className="text-sm text-white/80">{p.replace(/^\d+\.\s*/, "")}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-neutral-800 p-3 text-left">
                  <p className="font-extrabold text-red-400">❌ Errores que te hacen mejorar si los corriges</p>
                  <div className="mt-2 space-y-1.5">
                    {ejMostrar.errores.map((er,i)=>(<p key={i} className="rounded-xl bg-red-500/10 p-2 text-sm text-white/80">❌ {er}</p>))}
                  </div>
                </div>

                <div className="rounded-2xl bg-yellow-400/15 p-3 text-left ring-1 ring-yellow-400">
                  <p className="font-extrabold text-yellow-400">✅ Ya lo dominas cuando:</p>
                  <p className="mt-1 text-sm text-white/80">{ejMostrar.logro}</p>
                </div>
              </div>
            )}

            <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left text-sm text-white">
              <p className="font-extrabold text-yellow-400">¿Cómo practicar? Método 3 velocidades</p>
              <p className="mt-1 text-white/80"><b>1. Lento (40%):</b> cada mano sola, sin errores.</p>
              <p className="mt-1 text-white/80"><b>2. Medio (70%):</b> juntas, con metrónomo, contando en voz alta.</p>
              <p className="mt-1 text-white/80"><b>3. Normal:</b> solo cuando sale limpio 3 veces seguidas.</p>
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
        {(tab==="Buscador") && (<div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-sm text-white"><p className="font-extrabold text-yellow-400">{tab}</p><p className="mt-1 text-white/80">Ya viene, lo dejamos funcional en el siguiente paso.</p></div>)}
      </div>
    </div>
  );
}
