"use client";
import { useState, useRef } from "react";

const NOTAS = ["Do","Re","Mi","Fa","Sol","La","Si"];
const FREQ: any = { Do:261.63, Re:293.66, Mi:329.63, Fa:349.23, Sol:392, La:440, Si:493.88, "Do#":277.18, "Mib":311.13, "Fa#":369.99, "Sib":466.16, "Sol#":415.3 };
const ACORDES: any[] = [
  { nombre:"Do Mayor", notas:["Do","Mi","Sol"], freq:["C4","E4","G4"] },
  { nombre:"Do Menor", notas:["Do","Mib","Sol"], freq:["C4","Eb4","G4"] },
  { nombre:"Re Mayor", notas:["Re","Fa#","La"], freq:["D4","F#4","A4"] },
  { nombre:"Re Menor", notas:["Re","Fa","La"], freq:["D4","F4","A4"] },
  { nombre:"Mi Mayor", notas:["Mi","Sol#","Si"], freq:["E4","G#4","B4"] },
  { nombre:"Mi Menor", notas:["Mi","Sol","Si"], freq:["E4","G4","B4"] },
  { nombre:"Fa Mayor", notas:["Fa","La","Do"], freq:["F4","A4","C5"] },
  { nombre:"Fa Menor", notas:["Fa","Sib","Do"], freq:["F4","Bb4","C5"] },
  { nombre:"Sol Mayor", notas:["Sol","Si","Re"], freq:["G4","B4","D5"] },
  { nombre:"Sol Menor", notas:["Sol","Sib","Re"], freq:["G4","Bb4","D5"] },
  { nombre:"La Mayor", notas:["La","Do#","Mi"], freq:["A4","C#5","E5"] },
  { nombre:"La Menor", notas:["La","Do","Mi"], freq:["A4","C5","E5"] },
  { nombre:"Si Disminuido", notas:["Si","Re","Fa"], freq:["B4","D5","F5"] },
  { nombre:"Do Maj7", notas:["Do","Mi","Sol","Si"], freq:["C4","E4","G4","B4"] },
  { nombre:"Do 7", notas:["Do","Mi","Sol","Sib"], freq:["C4","E4","G4","Bb4"] },
  { nombre:"Do Sus4", notas:["Do","Fa","Sol"], freq:["C4","F4","G4"] },
];
const FREQ2: any = { C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392, A4:440, B4:493.88, C5:523.25, D5:587.33, E5:659.25, F5:698.46, G5:783.99, "Eb4":311.13, "F#4":369.99, "Bb4":466.16, "G#4":415.3, "C#5":554.37 };

function shuffle(a:any[]){ return [...a].sort(()=>Math.random()-0.5); }

export default function JuegoOido(){
  const [modo,setModo]=useState<"acordes"|"notas">("acordes");
  const [ronda,setRonda]=useState(1);
  const [puntos,setPuntos]=useState(0);
  const [correcto,setCorrecto]=useState<any>(null);
  const [opciones,setOpciones]=useState<any[]>([]);
  const [elegido,setElegido]=useState<any>(null);
  const [empezado,setEmpezado]=useState(false);
  const audioRef=useRef<any>(null);

  function tone(f:number){
    if(!audioRef.current) audioRef.current=new (window.AudioContext||(window as any).webkitAudioContext)();
    const ctx=audioRef.current; if(ctx.state==="suspended") ctx.resume();
    const o=ctx.createOscillator(); o.type="triangle"; o.frequency.value=f;
    const g=ctx.createGain(); g.gain.setValueAtTime(0.4,ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+1.2);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+1.3);
  }
  function sonar(){
    if(modo==="notas"){ tone(FREQ[correcto]); }
    else { correcto.freq.forEach((n:string)=>tone(FREQ2[n])); }
  }
  function sonarSecuencia(){
    if(modo==="notas"){ tone(FREQ[correcto]); return; }
    correcto.notas.forEach((n:string,i:number)=> setTimeout(()=>tone(FREQ[n]||261), i*600));
  }
  function nuevaRonda(m:"acordes"|"notas", r:number){
    if(m==="notas"){
      const c=NOTAS[Math.floor(Math.random()*NOTAS.length)];
      let o=NOTAS[Math.floor(Math.random()*NOTAS.length)];
      while(o===c) o=NOTAS[Math.floor(Math.random()*NOTAS.length)];
      setCorrecto(c); setOpciones(shuffle([c,o]));
    } else {
      const c=ACORDES[Math.floor(Math.random()*ACORDES.length)];
      let o=ACORDES[Math.floor(Math.random()*ACORDES.length)];
      while(o.nombre===c.nombre) o=ACORDES[Math.floor(Math.random()*ACORDES.length)];
      setCorrecto(c); setOpciones(shuffle([c,o]));
    }
    setElegido(null); setRonda(r);
  }
  function empezar(m:"acordes"|"notas"){ setModo(m); setPuntos(0); setEmpezado(true); nuevaRonda(m,1); }
  function elegir(op:any){
    if(elegido) return;
    setElegido(op);
    const ok = modo==="notas" ? op===correcto : op.nombre===correcto.nombre;
    if(ok) setPuntos(p=>p+10);
    setTimeout(()=>{ sonarSecuencia(); }, 300);
  }
  function siguiente(){
    if(ronda>=10){ setEmpezado(false); return; }
    nuevaRonda(modo, ronda+1);
  }

  if(!empezado) return (
    <div style={{background:"#0f0f1a",minHeight:"100vh",color:"#fff",padding:16}}>
      <a href="/#/" style={{color:"#aaa"}}>← Volver</a>
      <h1 style={{textAlign:"center"}}>👂 Adivina por Oído</h1>
      <p style={{textAlign:"center",color:"#aaa"}}>10 rondas • 2 opciones • Te muestra las notas al final</p>
      <div style={{display:"flex",gap:10,marginTop:16}}>
        <button onClick={()=>empezar("acordes")} style={bigBtn}>🎹 Acordes<br/><span style={{fontSize:13,fontWeight:400}}>Los 7 • Mayor, Menor, 7, Sus...</span></button>
        <button onClick={()=>empezar("notas")} style={bigBtn}>🎵 Notas<br/><span style={{fontSize:13,fontWeight:400}}>Los 7 • Do a Si</span></button>
      </div>
      {ronda>1 && <div style={{background:"#1a1a2e",padding:16,borderRadius:16,marginTop:16,textAlign:"center"}}><h2>¡Partida terminada! 🎉</h2><p>Tu puntaje: <b>{puntos} / 100</b></p><p>{puntos>=70?"¡Oído pro! 🔥":"Sigue practicando, ya casi 💪"}</p></div>}
      <p style={{color:"#aaa",fontSize:13,marginTop:16}}>Puntos: {puntos} • Última ronda: {ronda}/10</p>
    </div>
  );

  return (
    <div style={{background:"#0f0f1a",minHeight:"100vh",color:"#fff",padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between"}}><span>🎹 {modo==="acordes"?"Acordes":"Notas"}</span><b>Ronda {ronda}/10 • ⭐ {puntos}</b></div>
      <h2 style={{textAlign:"center",marginTop:20}}>¿Qué sonó?</h2>
      <button onClick={sonar} style={{width:"100%",padding:18,borderRadius:16,background:"#7c5cff",color:"#fff",fontWeight:800,fontSize:18,border:0,marginTop:10}}>▶ Escuchar de nuevo</button>
      <div style={{display:"flex",gap:10,marginTop:16}}>
        {opciones.map((op:any)=>{
          const label = modo==="notas"? op : op.nombre;
          const isCorrect = modo==="notas"? op===correcto : op.nombre===correcto.nombre;
          const isChosen = modo==="notas"? elegido===op : elegido?.nombre===op.nombre;
          let bg="#22223a"; if(elegido){ if(isCorrect) bg="#22c55e"; else if(isChosen) bg="#ef4444"; }
          return <button key={label} onClick={()=>elegir(op)} style={{flex:1,padding:18,borderRadius:16,background:bg,color:"#fff",fontWeight:800,fontSize:16,border:0}}>{label}</button>
        })}
      </div>
      {elegido && (
        <div style={{background:"#1a1a2e",padding:16,borderRadius:16,marginTop:16}}>
          {modo==="notas" ? <><h3>{elegido===correcto?"✅ ¡Correcto!":"❌ Era: "+correcto}</h3><p>Nota: <b>{correcto}</b></p></> : <><h3>{elegido.nombre===correcto.nombre?"✅ ¡Correcto!":"❌ Era: "+correcto.nombre}</h3><p>Notas: <b>{correcto.notas.join(" - ")}</b></p><p style={{color:"#aaa",fontSize:13}}>Escucha nota por nota 👂</p></>}
          <button onClick={siguiente} style={{width:"100%",padding:14,borderRadius:12,background:"#fff",color:"#000",fontWeight:800,border:0,marginTop:10}}>{ronda>=10?"Ver resultado 🏆":"Siguiente →"}</button>
        </div>
      )}
    </div>
  );
}
const bigBtn:any={flex:1,padding:18,borderRadius:16,background:"#1a1a2e",color:"#fff",fontWeight:800,border:"1px solid #444",cursor:"pointer"};
