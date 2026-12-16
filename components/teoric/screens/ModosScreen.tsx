"use client";
import { useState } from "react";

const FAMOSAS = [
  { nombre: "Sensual / Pop", prog: "C - G - Am - F", ejemplo: "Muchas canciones pop" },
  { nombre: "Triste / Emotiva", prog: "Am - F - C - G", ejemplo: "Baladas" },
  { nombre: "Feliz / Anime", prog: "C - Am - F - G", ejemplo: "Openings felices" },
  { nombre: "Épica", prog: "Dm - Bb - F - C", ejemplo: "Cine / Trailers" },
  { nombre: "Rock", prog: "G - Em - C - D", ejemplo: "Rock clásico" },
];

const DE_PASO = [
  { de: "C", paso: "E", a: "Am", por: "E es el V de Am, te lleva directo" },
  { de: "Am", paso: "G", a: "F", por: "Bajas por pasos, suena suave" },
  { de: "F", paso: "G", a: "C", por: "G es el V de C, cierra perfecto" },
  { de: "C", paso: "Dm", a: "G", por: "Dm te prepara para llegar a G" },
];

export function ModosScreen() {
  const [tab, setTab] = useState<"gen" | "famosas" | "paso">("gen");
  const [generada, setGenerada] = useState<string[]>(["C", "G", "Am", "F"]);
  const generar = () => {
    const todas = ["C", "Dm", "Em", "F", "G", "Am", "Bdim"];
    const nueva: string[] = [];
    for (let i = 0; i < 4; i++) {
      nueva.push(todas[Math.floor(Math.random() * todas.length)]);
    }
    setGenerada(nueva);
  };

  return (
    <div className="flex flex-col items-center bg-black min-h-screen w-full py-8 px-4">
      <h2 className="text-white text-xl font-bold mb-2">Modos</h2>
      <p className="text-white/60 text-[13px] mb-4">Genera ideas para tus canciones</p>

      <div className="w-full max-w-[360px] grid grid-cols-3 gap-1 bg-[#222] rounded-full p-1 mb-4">
        <button onClick={() => setTab("gen")} className={tab === "gen" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>Generador</button>
        <button onClick={() => setTab("famosas")} className={tab === "famosas" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>Famosas</button>
        <button onClick={() => setTab("paso")} className={tab === "paso" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>De Paso</button>
      </div>

      {tab === "gen" && (
        <div className="w-full max-w-[360px] bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
          <p className="text-white/80 text-[13px]">Tu progresión generada:</p>
          <p className="text-yellow-400 font-bold text-[20px] mt-2">{generada.join(" - ")}</p>
          <button onClick={generar} className="bg-yellow-400 text-black rounded-full px-6 py-2 text-[14px] font-bold mt-4">
            🎲 Generar
          </button>
          <p className="text-white/60 text-[11px] mt-2">Dale a Generar y te da 4 acordes que suenan bien juntos.</p>
        </div>
      )}

      {tab === "famosas" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          {FAMOSAS.map((f) => (
            <div key={f.nombre} className="bg-[#111] rounded-2xl p-4 border border-[#333]">
              <p className="text-white font-bold text-[14px]">{f.nombre}</p>
              <p className="text-yellow-400 font-bold text-[18px]">{f.prog}</p>
              <p className="text-white/60 text-[12px]">{f.ejemplo}</p>
              <button onClick={() => { setGenerada(f.prog.split(" - ")); setTab("gen"); }} className="bg-[#222] text-white rounded-full px-4 py-1 text-[12px] font-bold mt-2">Usar esta</button>
            </div>
          ))}
        </div>
      )}

      {tab === "paso" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <p className="text-white/60 text-[12px] text-center">Un acorde De Paso es uno que pones en medio para llegar más suave al siguiente.</p>
          {DE_PASO.map((d, i) => (
            <div key={i} className="bg-[#111] rounded-2xl p-4 border border-[#333]">
              <p className="text-white font-bold text-[18px]">{d.de} → <span className="text-yellow-400">{d.paso}</span> → {d.a}</p>
              <p className="text-white/60 text-[12px]">{d.por}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
          }
