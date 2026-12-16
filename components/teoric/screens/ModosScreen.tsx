"use client";
import { useState } from "react";

export function ModosScreen() {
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

      <div className="w-full max-w-[360px] bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
        <p className="text-white/80 text-[13px]">Tu progresión generada:</p>
        <p className="text-yellow-400 font-bold text-[20px] mt-2">{generada.join(" - ")}</p>
        <button onClick={generar} className="bg-yellow-400 text-black rounded-full px-6 py-2 text-[14px] font-bold mt-4">
          🎲 Generar
        </button>
        <p className="text-white/60 text-[11px] mt-2">Dale a Generar y te da 4 acordes que suenan bien juntos.</p>
      </div>
    </div>
  );
}
