'use client'

import { useState, useMemo, useEffect } from 'react'
import { navigate } from '@/lib/router'
import { playChord } from '@/lib/audio'

type Linea = { acordes: { acorde: string; pos: number }[]; texto: string }
type Cancion = { id: string; titulo: string; artista: string; tipo: "Alabanza" | "Adoración"; tono: string; dificultad: "Fácil" | "Medio" | "Difícil"; likes: number; lineas: Linea[] }

const NOTAS = ["Do","Do#","Re","Mib","Mi","Fa","Fa#","Sol","Lab","La","Sib","Si"];
const IDX: Record<string,number> = { Do:0,"Do#":1,Re:2,Mib:3,Mi:4,Fa:5,"Fa#":6,Sol:7,Lab:8,La:9,Sib:10,Si:11, C:0,"C#":1,D:2,Eb:3,E:4,F:5,"F#":6,G:7,Ab:8,A:9,Bb:10,B:11 };

function transponerAcorde(acorde:string, semitonos:number){
  const raices = ["Do#","Mib","Fa#","Lab","Sib","Do","Re","Mi","Fa","Sol","La","Si","C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"];
  for (const r of raices){
    if (acorde.startsWith(r)){
      const idx = IDX[r] ?? 0;
      const nuevo = NOTAS[(idx + semitonos + 12) % 12];
      return nuevo + acorde.slice(r.length);
    }
  }
  return acorde;
}
function midiDeAcorde(codigo:string){
  const raices = ["C#","Eb","F#","Ab","Bb","C","D","E","F","G","A","B"];
  let idx = 0; let resto = codigo;
  for (const r of raices){ if (codigo.startsWith(r)){ idx = IDX[r] ?? 0; resto = codigo.slice(r.length); break; } }
  const esMenor = resto.startsWith("m") && !resto.startsWith("maj");
  const base = esMenor ? [0,3,7] : resto.includes("7") ? [0,4,7,10] : resto.includes("maj7") ? [0,4,7,11] : [0,4,7];
  return base.map(s=> 60 + ((idx + s) % 12));
}

export function BuscadorScreen(){
  const [busqueda, setBusqueda] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("Todas");
  const [sel, setSel] = useState<Cancion | null>(null);
  const [trans, setTrans] = useState(0);
  const [mostrarAgregar, setMostrarAgregar] = useState(false);
  const [favoritas, setFavoritas] = useState<string[]>(()=>{
    try{ return JSON.parse(localStorage.getItem("buscador-fav")||"[]"); }catch{ return []; }
  });
  // Ya NO hay canciones de ejemplo en el código. Solo las que agregas tú + las que vengan de la base de datos.
  const [misCanciones, setMisCanciones] = useState<Cancion[]>(()=>{
    try{ return JSON.parse(localStorage.getItem("buscador-mis")||"[]"); }catch{ return []; }
  });
  const [nuevoTitulo, setNuevoTitulo] = useState("");
  const [nuevoArtista, setNuevoArtista] = useState("");
  const [nuevoTipo, setNuevoTipo] = useState<"Alabanza"|"Adoración">("Alabanza");
  const [nuevoTono, setNuevoTono] = useState("Do");
  const [nuevaLetra, setNuevaLetra] = useState("Sol - Te alabo Señor\nRe - Con todo mi corazón");
  const [autoScroll, setAutoScroll] = useState(false);

  // AQUÍ VA DESPUÉS LA BASE DE DATOS: cuando la conectemos, aquí hacemos fetch y se suman a misCanciones
  // Por ahora solo usa lo guardado en el celular

  const todas = [...misCanciones];
  const filtradas = useMemo(()=>{
    const q = busqueda.trim().toLowerCase();
    return todas.filter(c=>{
      if (filtroTipo!=="Todas" && c.tipo!==filtroTipo) return false;
      if (!q) return true;
      return c.titulo.toLowerCase().includes(q) || c.artista.toLowerCase().includes(q) || c.lineas.some(l=>l.texto.toLowerCase().includes(q));
    });
  },[busqueda, filtroTipo, misCanciones]);

  const toggleFav = (id:string)=>{
    const n = favoritas.includes(id) ? favoritas.filter(f=>f!==id) : [...favoritas, id];
    setFavoritas(n); localStorage.setItem("buscador-fav", JSON.stringify(n));
  };

  const agregarCancion = ()=>{
    if(!nuevoTitulo.trim()){ alert("Pon el título"); return; }
    const lineas: Linea[] = nuevaLetra.split("\n").filter(Boolean).map(line=>{
      const partes = line.split(" - ");
      if(partes.length>=2) return { acordes:[{acorde:partes[0].trim(), pos:0}], texto: partes.slice(1).join(" - ") };
      return { acordes:[], texto: line };
    });
    const nueva: Cancion = { id: Date.now().toString(), titulo: nuevoTitulo.trim(), artista: nuevoArtista.trim()||"Sin artista", tipo: nuevoTipo, tono: nuevoTono, dificultad:"Fácil", likes:0, lineas };
    const n = [...misCanciones, nueva];
    setMisCanciones(n); localStorage.setItem("buscador-mis", JSON.stringify(n));
    setMostrarAgregar(false); setNuevoTitulo(""); setNuevoArtista(""); setNuevaLetra(""); setSel(nueva); setTrans(0);
  };

  const usarEnPiano = (c:Cancion)=>{
    const acordes = [...new Set(c.lineas.flatMap(l=> l.acordes.map(a=>a.acorde)))];
    const codigos = acordes.map(a=>{
      const mapa: Record<string,string> = { Do:"C","Do#":"C#",Re:"D",Mib:"Eb",Mi:"E",Fa:"F","Fa#":"F#",Sol:"G",Lab:"Ab",La:"A",Sib:"Bb",Si:"B" };
      let raiz = ""; let resto = a;
      for(const r of Object.keys(mapa).sort((a,b)=>b.length-a.length)){ if(a.startsWith(r)){ raiz=mapa[r]; resto=a.slice(r.length); break; } }
      return raiz + resto;
    });
    localStorage.setItem("teoric-progresion", JSON.stringify(codigos.length>0?codigos:["C","G","Am","F"]));
    localStorage.setItem("teoric-autoplay","1");
    navigate('piano');
  };

  if(sel){
    const tonoTrans = trans===0 ? sel.tono : NOTAS[(IDX[sel.tono] + trans + 12) % 12];
    return (
      <div>
        <button onClick={()=>{ setSel(null); setTrans(0); }} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white">← Volver al Buscador</button>
        <div className="mt-3 rounded-[28px] bg-neutral-900 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-2xl font-extrabold text-white">{sel.titulo}</p>
              <p className="text-sm text-white/60">{sel.artista} • {sel.tipo} • {sel.dificultad}</p>
              <p className="mt-1 text-sm font-bold text-yellow-400">Tono: {tonoTrans} {trans!==0 && `(original: ${sel.tono} • moviste ${trans>0?"+":""}${trans})`}</p>
            </div>
            <button onClick={()=>toggleFav(sel.id)} className="text-2xl">{favoritas.includes(sel.id) ? "❤️" : "🤍"}</button>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <button onClick={()=>setTrans(t=>t-1)} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">- Tono</button>
            <button onClick={()=>setTrans(0)} className="rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black">Tono original: {sel.tono}</button>
            <button onClick={()=>setTrans(t=>t+1)} className="rounded-full bg-neutral-800 px-4 py-2 text-sm font-extrabold text-white">+ Tono</button>
          </div>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <button onClick={()=>usarEnPiano(sel)} className="rounded-full bg-white px-4 py-2.5 text-sm font-extrabold text-black">🎹 Usar en Piano</button>
            <button onClick={()=>setAutoScroll(!autoScroll)} className={autoScroll ? "rounded-full bg-yellow-400 px-4 py-2.5 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2.5 text-sm font-extrabold text-white"}>{autoScroll ? "⏸️ Parar auto-scroll" : "▶️ Auto-scroll"}</button>
          </div>
          <div className="mt-4 space-y-4 rounded-2xl bg-black/40 p-3">
            {sel.lineas.map((l,li)=>(
              <div key={li}>
                <div className="flex flex-wrap gap-1">
                  {l.acordes.map((a,ai)=>{
                    const acTrans = transponerAcorde(a.acorde, trans);
                    return <button key={ai} onClick={()=>{ const codigo = acTrans.replace("Do","C").replace("Sol","G").replace("Mim","Em").replace("La","A").replace("Re","D").replace("Mi","E").replace("Fa","F").replace("Sib","Bb"); try{ playChord(midiDeAcorde(codigo)); }catch{} }} className="rounded-full bg-yellow-400 px-3 py-1 text-sm font-extrabold text-black">{acTrans}</button>
                  })}
                  {l.acordes.length===0 && <span className="text-xs text-white/30">sin acorde</span>}
                </div>
                <p className="mt-1 text-base font-bold text-white">{l.texto}</p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-center text-xs text-white/50">Toca el acorde amarillo para escucharlo • Letra + acordes al mismo tiempo</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-extrabold px-1">🔍 Buscador</h1>
      <div className="mt-3 rounded-[28px] bg-neutral-900 p-3">
        <input value={busqueda} onChange={(e)=>setBusqueda(e.target.value)} placeholder="Busca alabanza, artista o parte de la letra..." className="w-full rounded-full bg-neutral-800 px-4 py-3 text-sm font-bold text-white placeholder:text-white/40 outline-none ring-2 ring-yellow-400" />
        <div className="mt-2 flex flex-wrap justify-center gap-1.5">
          {["Todas","Alabanza","Adoración"].map(t=>(<button key={t} onClick={()=>setFiltroTipo(t)} className={filtroTipo===t ? "rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black" : "rounded-full bg-neutral-800 px-4 py-2 text-sm font-bold text-white"}>{t==="Todas" ? "Todas" : t==="Alabanza" ? "🙌 Alabanza" : "🙏 Adoración"}</button>))}
        </div>
        <div className="mt-3 flex justify-center gap-2">
          <button onClick={()=>setMostrarAgregar(!mostrarAgregar)} className="rounded-full bg-yellow-400 px-4 py-2.5 text-sm font-extrabold text-black">➕ Agregar alabanza</button>
          <button onClick={()=>{ setBusqueda(""); setFiltroTipo("Todas"); }} className="rounded-full bg-neutral-800 px-4 py-2.5 text-sm font-bold text-white">Limpiar</button>
        </div>
        {mostrarAgregar && (
          <div className="mt-3 rounded-2xl bg-neutral-800 p-3 text-left space-y-2">
            <p className="font-extrabold text-yellow-400">Agregar alabanza / adoración</p>
            <input value={nuevoTitulo} onChange={(e)=>setNuevoTitulo(e.target.value)} placeholder="Título: Ej: Te Alabo Señor" className="w-full rounded-xl bg-neutral-900 px-3 py-2.5 text-sm font-bold text-white outline-none" />
            <input value={nuevoArtista} onChange={(e)=>setNuevoArtista(e.target.value)} placeholder="Artista / Iglesia" className="w-full rounded-xl bg-neutral-900 px-3 py-2.5 text-sm font-bold text-white outline-none" />
            <div className="flex gap-2">
              <button onClick={()=>setNuevoTipo("Alabanza")} className={nuevoTipo==="Alabanza" ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-extrabold text-black" : "flex-1 rounded-full bg-neutral-900 py-2 text-sm font-bold text-white"}>🙌 Alabanza</button>
              <button onClick={()=>setNuevoTipo("Adoración")} className={nuevoTipo==="Adoración" ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-extrabold text-black" : "flex-1 rounded-full bg-neutral-900 py-2 text-sm font-bold text-white"}>🙏 Adoración</button>
            </div>
            <div className="flex flex-wrap gap-1.5">{NOTAS.map(n=>(<button key={n} onClick={()=>setNuevoTono(n)} className={nuevoTono===n ? "rounded-full bg-yellow-400 px-3 py-1.5 text-xs font-extrabold text-black" : "rounded-full bg-neutral-900 px-3 py-1.5 text-xs font-bold text-white"}>{n}</button>))}</div>
            <textarea value={nuevaLetra} onChange={(e)=>setNuevaLetra(e.target.value)} rows={5} placeholder={"Formato por línea: Acorde - Letra\nEj:\nSol - Te alabo Señor\nRe - Con todo mi corazón"} className="w-full rounded-xl bg-neutral-900 px-3 py-2.5 text-sm font-bold text-white outline-none" />
            <p className="text-xs text-white/50">Cada línea: Acorde - letra. Así queda como Cifra Club.</p>
            <button onClick={agregarCancion} className="w-full rounded-full bg-yellow-400 py-3 font-extrabold text-black">Guardar alabanza</button>
          </div>
        )}
        <p className="mt-4 text-center text-xs font-bold text-white/60">{filtradas.length} alabanzas encontradas • {todas.length} en total</p>
        <div className="mt-2 space-y-2">
          {filtradas.map(c=>(
            <button key={c.id} onClick={()=>setSel(c)} className="w-full rounded-2xl bg-neutral-800 p-3 text-left">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-extrabold text-white">{c.titulo}</p>
                  <p className="text-xs text-white/60">{c.artista} • {c.tipo} • Tono {c.tono} • {c.dificultad}</p>
                  <p className="mt-1 text-xs text-white/50 line-clamp-1">{c.lineas[0]?.texto}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span onClick={(e)=>{ e.stopPropagation(); toggleFav(c.id); }} className="text-xl">{favoritas.includes(c.id) ? "❤️" : "🤍"}</span>
                  <span className="text-xs text-white/50">❤️ {c.likes}</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-1">{[...new Set(c.lineas.flatMap(l=>l.acordes.map(a=>a.acorde)))].slice(0,5).map((a,i)=>(<span key={i} className="rounded-full bg-yellow-400 px-2 py-0.5 text-xs font-extrabold text-black">{a}</span>))}</div>
            </button>
          ))}
          {filtradas.length===0 && (
            <div className="rounded-2xl bg-neutral-800 p-4 text-center">
              <p className="font-extrabold text-white">No está esa alabanza todavía 😢</p>
              <p className="mt-1 text-sm text-white/60">Toca “Agregar alabanza” arriba y la agregas con su letra + acordes, así queda guardada.</p>
              <button onClick={()=>setMostrarAgregar(true)} className="mt-2 rounded-full bg-yellow-400 px-4 py-2 text-sm font-extrabold text-black">➕ Agregar esta alabanza</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
