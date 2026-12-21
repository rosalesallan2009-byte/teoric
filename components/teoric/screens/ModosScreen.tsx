'use client'

import { useState } from 'react'

const NOTAS = ["Do","Do#","Re","Mib","Mi","Fa","Fa#","Sol","Lab","La","Sib","Si"];

export default function Cambiar() {
  const [desde, setDesde] = useState(7); // La
  const [hacia, setHacia] = useState(0); // Do
  const [menor, setMenor] = useState(false);

  const ivIdx = (hacia - 5 + 12) % 12;
  const vIdx = (hacia + 7) % 12;

  const ivNombre = NOTAS[ivIdx] + (menor ? "m" : "");
  const vNombre = NOTAS[vIdx];
  const destinoNombre = NOTAS[hacia] + (menor ? "m" : "");
  const origenNombre = NOTAS[desde] + (menor ? "m" : "");

  const copiar = () => {
    navigator.clipboard.writeText(`${ivNombre} - ${vNombre} - ${destinoNombre}`);
    alert("Copiado: " + ivNombre + " - " + vNombre + " - " + destinoNombre);
  };

  return (
    <div className="p-3">
      <h1 className="text-2xl font-extrabold">Cambiar de tono</h1>
      <p className="text-sm text-muted-foreground">Cambia de tono sin que suene feo.</p>

      <p className="mt-3 font-bold">Estoy en:</p>
      <div className="grid grid-cols-6 gap-1">
        {NOTAS.map((n,i)=>(
          <button key={n} onClick={()=>setDesde(i)} className={desde===i ? "rounded-lg bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "rounded-lg bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
        ))}
      </div>

      <p className="mt-3 font-bold">Me quiero ir a:</p>
      <div className="grid grid-cols-6 gap-1">
        {NOTAS.map((n,i)=>(
          <button key={n} onClick={()=>setHacia(i)} className={hacia===i ? "rounded-lg bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "rounded-lg bg-neutral-800 py-2 text-sm font-bold text-white"}>{n}</button>
        ))}
      </div>

      <p className="mt-3 font-bold">¿Mayor o menor?</p>
      <div className="flex gap-2">
        <button onClick={()=>setMenor(false)} className={!menor ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "flex-1 rounded-full bg-neutral-800 py-2 text-sm font-bold text-white"}>Mayor</button>
        <button onClick={()=>setMenor(true)} className={menor ? "flex-1 rounded-full bg-yellow-400 py-2 text-sm font-bold text-black border-2 border-black" : "flex-1 rounded-full bg-neutral-800 py-2 text-sm font-bold text-white"}>Menor</button>
      </div>

      <div className="mt-3 rounded-xl bg-black p-4 text-center text-white">
        <p className="text-sm">De {origenNombre} a {destinoNombre}, toca:</p>
        <p className="my-1 text-2xl font-extrabold text-yellow-400">{ivNombre} → {vNombre} → {destinoNombre}</p>
        <p className="text-sm">
          {ivNombre} es el <span className="text-xs align-super">4</span> de {destinoNombre} - {vNombre} es el <span className="text-xs align-super">5</span> - Y caes en el <span className="text-xs align-super">1</span>
        </p>
        <p className="mt-1 text-sm">O sea: {origenNombre} → {ivNombre} - {vNombre} - {destinoNombre} 🎸</p>
        <div className="mt-2 flex justify-center">
          <button onClick={copiar} className="rounded-full bg-white px-4 py-2 text-sm font-bold text-black">📋 Copiar</button>
        </div>
      </div>

      <div className="mt-3 rounded-xl border-2 border-black bg-yellow-100 p-3 text-left text-sm text-black">
        <p className="font-extrabold">¿Qué hace Cambiar? Técnica: Modulación</p>
        <p className="mt-1">Te ayuda a cambiar de tono sin que suene feo. No saltas de golpe, Cambiar te calcula un puente de 2 acordes para llegar bonito.</p>
        <p className="mt-1">Usa la Modulación por Cadencia Auténtica: <b>4 → 5 → 1</b></p>
        <p className="mt-1"><b>1</b> es tu casa, donde suena a descanso. <b>4</b> te aleja un poquito. <b>5</b> crea tensión y quiere volver al <b>1</b>.</p>
        <p className="mt-1">Ejemplo: De La a Do, tocas <b>Fa (4) → Sol (5) → Do (1)</b> y suena bien, no brusco.</p>
      </div>
    </div>
  );
}
