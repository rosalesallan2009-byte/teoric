"use client";
import { useState, useRef } from "react";

const NOTAS = ["Do","Re","Mi","Fa","Sol","La","Si"];
const FREQNOTA:any = { Do:261.63, Re:293.66, Mi:329.63, Fa:349.23, Sol:392, La:440, Si:493.88, "Mib":311.13, "Fa#":369.99, "Sib":466.16, "Sol#":415.3, "Do#":277.18 };
const ACORDES:any = [
  { nombre:"Do Mayor", notas:["Do","Mi","Sol"], f:[261.63,329.63,392] },
  { nombre:"Do Menor", notas:["Do","Mib","Sol"], f:[261.63,311.13,392] },
  { nombre:"Re Mayor", notas:["Re","Fa#","La"], f:[293.66,369.99,440] },
  { nombre:"Re Menor", notas:["Re","Fa","La"], f:[293.66,349.23,440] },
  { nombre:"Mi Mayor", notas:["Mi","Sol#","Si"], f:[329.63,415.3,493.88] },
  { nombre:"Mi Menor", notas:["Mi","Sol","Si"], f:[329.63,392,493.88] },
  { nombre:"Fa Mayor", notas:["Fa","La","Do"], f:[349.23,440,523.25] },
  { nombre:"Sol Mayor", notas:["Sol","Si","Re"], f:[392,493.88,587.33] },
  { nombre:"Sol Menor", notas:["Sol","Sib","Re"], f:[392,466.16,587.33] },
  { nombre:"La Mayor", notas:["La","Do#","Mi"], f:[440,554.37,659.25] },
  { nombre:"La Menor", notas:["La","Do","Mi"], f:[440,523.25,659.25] },
  { nombre:"Si Disminuido", notas:["Si","Re","Fa"], f:[493.88,587.33,698.46] },
  { nombre:"Do Maj7", notas:["Do","Mi","Sol","Si"], f:[261.63,329.63,392,493.88] },
  { nombre:"Do 7", notas:["Do","Mi","Sol","Sib"], f:[261.63,329.63,392,466.16] },
];

export default function Juego(){
  const [modo,setModo]:any = useState("acordes");
  const [ronda,setRonda]:any = useState(1);
  const [puntos,setPuntos]:any = useState(0);
  const [correcto,setCorrecto]:any = useState(null);
  const [opciones,setOpciones]:any = useState([]);
  const [elegido,setElegido]:any = useState(null);
  const [empezado,setEmpezado]:any = useState(false);
  const [terminado,setTerminado]:any = useState(false);
  const ctxRef:any = useRef(null);

  function tone(f:number){
    if(!ctxRef.current) ctxRef.current = new (window as any).AudioContext();
    const ctx = ctxRef.current;
    if(ctx.state==="suspended") ctx.resume();
    const o = ctx.createOscillator(); o.type="triangle"; o.frequency.value=f;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.4, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime+1.2);
    o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+1.3);
  }
  function sonar(){
    if(modo==="notas") tone(FREQNOTA[correcto]);
    else correcto.f.forEach((f:number)=>tone(f));
  }
  function nueva(m:string, r:number){
    if(m==="notas"){
      const c = NOTAS[Math.floor(Math.random()*NOTAS.length)];
      let o = NOTAS[Math.floor(Math.random()*NOTAS.length)];
      while(o===c) o = NOTAS[Math.floor(Math.random()*NOTAS.length)];
      setCorrecto(c); setOpciones([c,o].sort(()=>Math.random()-0.5));
    } else {
      const c = ACORDES[Math.floor(Math.random()*ACORDES.length)];
      let o = ACORDES[Math.floor(Math.random()*ACORDES.length)];
      while(o.nombre===c.nombre) o = ACORDES[Math.floor(Math.random()*ACORDES.length)];
      setCorrecto(c); setOpciones([c,o].sort(()=>Math.random()-0.5));
    }
    setElegido(null); setRonda(r);
  }
  function empezar(m:string){ setModo(m); setPuntos(0); setTerminado(false); setEmpezado(true); nueva(m,1); }
  function elegir(op:any){
    if(elegido) return;
    setElegido(op);
    const ok = modo==="notas" ? op===correcto : op.nombre===correcto.nombre;
    if(ok) setPuntos((p:number)=>p+10);
    setTimeout(()=>{
      if(modo==="notas") tone(FREQNOTA[correcto]);
      else correcto.notas.forEach((n:string,i:number)=> setTimeout(()=>tone(FREQNOTA[n]), i*600));
    }, 300);
  }
  function siguiente(){
    if(ronda>=10){ setTerminado(true); setEmpezado(false); return; }
    nueva(modo, ronda+1);
  }

  if(!empezado) return (
    <div style={{background:"#0f0f1a",minHeight:"100vh",color:"#fff",padding:16}}>
      <a href="/" style={{color:"#aaa"}}>← Volver</a>
      <h1 style={{textAlign:"center"}}>👂 Adivina por Oído</h1>
      <p style={{textAlign:"center",color:"#aaa"}}>10 rondas • 2 opciones • Los 7</p>
      {terminado && <div style={{background:"#1a1a2e",padding:16,borderRadius:16,marginTop:16,textAlign:"center"}}><h2>¡Terminaste! 🎉</h2><p>Puntaje: <b>{puntos} / 100</b></p></div>}
      <button onClick={()=>empezar("acordes")} style={big}>🎹 Acordes<br/><span style={{fontSize:13,fontWeight:400}}>Mayor, Menor, 7, Sus...</span></button>
      <button onClick={()=>empezar("notas")} style={big}>🎵 Notas<br/><span style={{fontSize:13,fontWeight:400}}>Do - Re - Mi - Fa - Sol - La - Si</span></button>
    </div>
  );

  return (
    <div style={{background:"#0f0f1a",minHeight:"100vh",color:"#fff",padding:16}}>
      <div style={{display:"flex",justifyContent:"space-between"}}><span>{modo==="acordes"?"🎹 Acordes":"🎵 Notas"}</span><b>Ronda {ronda}/10 • ⭐ {puntos}</b></div>
      <h2 style={{textAlign:"center",marginTop:20}}>¿Qué sonó?</h2>
      <button onClick={sonar} style={play}>▶ Escuchar de nuevo</button>
      <div style={{display:"flex",gap:10,marginTop:16}}>
        {opciones.map((op:any)=>{
          const label = modo==="notas" ? op : op.nombre;
          const esCorrecto = modo==="notas" ? op===correcto : op.nombre===correcto.nombre;
          const esElegido = modo==="notas" ? elegido===op : elegido && elegido.nombre===op.nombre;
          let bg="#22223a"; if(elegido){ if(esCorrecto) bg="#22c55e"; else if(esElegido) bg="#ef4444"; }
          return <button key={label} onClick={()=>elegir(op)} style={{flex:1,padding:18,borderRadius:16,background:bg,color:"#fff",fontWeight:800,fontSize:16,border:0}}>{label}</button>
        })}
      </div>
      {elegido && (
        <div style={{background:"#1a1a2e",padding:16,borderRadius:16,marginTop:16}}>
          {modo==="notas" ? <h3>{elegido===correcto?"✅ ¡Correcto!":"❌ Era: "+correcto}</h3> : <><h3>{elegido.nombre===correcto.nombre?"✅ ¡Correcto!":"❌ Era: "+correcto.nombre}</h3><p>Notas: <b>{correcto.notas.join(" - ")}</b></p></>}
          <button onClick={siguiente} style={{width:"100%",padding:14,borderRadius:12,background:"#fff",color:"#000",fontWeight:800,border:0,marginTop:10}}>{ronda>=10?"Ver resultado 🏆":"Siguiente →"}</button>
        </div>
      )}
    </div>
  );
}
const big:any={display:"block",width:"100%",padding:18,borderRadius:16,background:"#1a1a2e",color:"#fff",fontWeight:800,border:"1px solid #444",cursor:"pointer",marginTop:12,textAlign:"center"};
const play:any={width:"100%",padding:18,borderRadius:16,background:"#7c5cff",color:"#fff",fontWeight:800,fontSize:18,border:0,marginTop:10};
