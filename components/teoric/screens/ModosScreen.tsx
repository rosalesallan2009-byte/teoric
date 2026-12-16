"use client";
import { useState } from "react";

const FAMOSAS = [
["Sensual / Pop","C - G - Am - F","La más usada en pop"],
["Triste / Emotiva","Am - F - C - G","Baladas que pegan"],
["Feliz / Anime","C - Am - F - G","Openings felices"],
["Épica","Dm - Bb - F - C","Cine / Trailers"],
["Rock","G - Em - C - D","Rock clásico"],
["Reguetón / Trap","Dm - Am - Bb - C","Dembow suave"],
["R&B / Soul","Cmaj7 - Am7 - Fmaj7 - G","Suena pro, con 7mas"],
["Nostalgia","F - Am - Dm - Bb","Suena a recuerdo"],
["Oscura","Am - Am - F - E","Flamenco / oscura"],
["Himno","C - F - Am - G","Himnos / worship"],
["Lo-fi","Cmaj7 - Bm7 - Am7 - G","Para estudiar / chill"],
["Dramática","Em - C - G - D","Sube y sube"],
["Pop 2000s","C - G - Em - D","Pop de los 2000"],
["Balada triste","Em - C - G - D","Para llorar"],
["Cumbia","C - F - G - C","Cumbia clásica"],
["Vallenato","G - C - D - G","Vallenato"],
["Salsa suave","Dm - G - C - Am","Salsa romántica"],
["Jazz suave","Dm7 - G7 - Cmaj7 - Am7","Jazz fácil"],
["Bossa","Cmaj7 - Am7 - Dm7 - G7","Bossa nova"],
["Indie","F - C - Am - G","Indie / alternativo"],
["K-pop","C - Em - Am - F","K-pop feliz"],
["Corridos","Am - G - F - E","Corridos tumbados"],
["Phonk","Dm - Dm - Bb - C","Phonk oscuro"],
["Navideña","C - Am - F - G","Villancicos"],
];

const DE_PASO = [
["C","E","Am","E es el V de Am, te lleva directo"],
["Am","G","F","Bajas por pasos, suena suave"],
["F","G","C","G es el V de C, cierra perfecto"],
["C","Dm","G","Dm te prepara para llegar a G"],
["G","B","Em","B es el V de Em"],
["Dm","A","Dm","A te devuelve a Dm con fuerza"],
["F","Em","Dm","Bajada cromática, suena a jazz"],
["C","A","Dm","A es el V de Dm"],
["Am","E","Am","E - Am, el clásico flamenco"],
["G","Em","C","Em suaviza la llegada a C"],
["C","G","Am","G es el puente a Am"],
["Am","F","E","F baja a E y suena flamenco"],
["Dm","Bb","C","Bb prepara la llegada a C"],
["Em","B","Em","B hace que Em suene más fuerte"],
["F","C","Dm","C conecta F con Dm"],
["G","D","Em","D te lleva a Em"],
["C","F","G","F es el paso clásico a G"],
["Am","Dm","E","Dm prepara el E flamenco"],
["Bb","F","C","F conecta Bb con C"],
["Dm","F","Bb","F suaviza Dm a Bb"],
["Em","Am","D","Am conecta Em con D"],
["C","Em","Am","Em es el paso suave a Am"],
["G","C","Am","C suaviza G a Am"],
["F","Dm","Bb","Dm conecta F con Bb"],
];

const POOLS: Record<string, string[]> = {
  Todos: ["C","Dm","Em","F","G","Am","Bdim","Bb","Cmaj7","Am7","Fmaj7","G7","Em7","Dm7"],
  Feliz: ["C","F","G","Am","Em","Cmaj7","Fmaj7","G7"],
  Triste: ["Am","Em","Dm","F","C","Am7","Dm7","Em7"],
  Épica: ["Dm","Bb","F","C","Gm","Am","Eb","Bb"],
  Oscura: ["Am","Dm","E","F","Bdim","Em","A","Dm"],
};

export function ModosScreen() {
  const [tab, setTab] = useState<"gen" | "famosas" | "paso">("gen");
  const [animo, setAnimo] = useState("Todos");
  const [generada, setGenerada] = useState<string[]>(["C", "G", "Am", "F"]);
  const generar = () => {
    const pool = POOLS[animo];
    const nueva: string[] = [];
    for (let i = 0; i < 4; i++) nueva.push(pool[Math.floor(Math.random() * pool.length)]);
    setGenerada(nueva);
  };
  return (
    <div className="flex flex-col items-center bg-black min-h-screen w-full py-8 px-4">
      <h2 className="text-white text-xl font-bold mb-2">Modos</h2>
      <p className="text-white/60 text-[13px] mb-4">Genera ideas para tus canciones</p>
      <div className="w-full max-w-[360px] grid grid-cols-3 gap-1 bg-[#222] rounded-full p-1 mb-4">
        <button onClick={() => setTab("gen")} className={tab === "gen" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>Generador</button>
        <button onClick={() => setTab("famosas")} className={tab === "famosas" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>Famosas • 24</button>
        <button onClick={() => setTab("paso")} className={tab === "paso" ? "bg-yellow-400 text-black rounded-full py-2 text-[12px] font-bold" : "text-white/70 py-2 text-[12px] font-bold"}>De Paso • 24</button>
      </div>
      {tab === "gen" && (
        <div className="w-full max-w-[360px] bg-[#111] rounded-2xl p-4 border border-[#333] text-center">
          <p className="text-white/80 text-[13px]">Elige un ánimo:</p>
          <div className="flex flex-wrap justify-center gap-2 my-3">
            {Object.keys(POOLS).map((a) => (
              <button key={a} onClick={() => setAnimo(a)} className={animo === a ? "bg-yellow-400 text-black rounded-full px-3 py-1 text-[12px] font-bold" : "bg-[#222] text-white rounded-full px-3 py-1 text-[12px] font-bold"}>{a}</button>
            ))}
          </div>
          <p className="text-white/80 text-[13px]">Tu progresión generada:</p>
          <p className="text-yellow-400 font-bold text-[20px] mt-2">{generada.join(" - ")}</p>
          <button onClick={generar} className="bg-yellow-400 text-black rounded-full px-6 py-2 text-[14px] font-bold mt-4">🎲 Generar • {animo}</button>
          <p className="text-white/60 text-[11px] mt-2">Dale a Generar y te da 4 acordes que suenan bien juntos.</p>
        </div>
      )}
      {tab === "famosas" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          {FAMOSAS.map(([nombre, prog, ejemplo]) => (
            <div key={nombre} className="bg-[#111] rounded-2xl p-4 border border-[#333]">
              <p className="text-white font-bold text-[14px]">{nombre}</p>
              <p className="text-yellow-400 font-bold text-[18px]">{prog}</p>
              <p className="text-white/60 text-[12px]">{ejemplo}</p>
              <button onClick={() => { setGenerada(prog.split(" - ")); setTab("gen"); }} className="bg-[#222] text-white rounded-full px-4 py-1 text-[12px] font-bold mt-2">Usar esta</button>
            </div>
          ))}
        </div>
      )}
      {tab === "paso" && (
        <div className="w-full max-w-[360px] flex flex-col gap-3">
          <p className="text-white/60 text-[12px] text-center">Un acorde De Paso es uno que pones en medio para llegar más suave al siguiente.</p>
          {DE_PASO.map(([de, paso, a, por], i) => (
            <div key={i} className="bg-[#111] rounded-2xl p-4 border border-[#333]">
              <p className="text-white font-bold text-[18px]">{de} → <span className="text-yellow-400">{paso}</span> → {a}</p>
              <p className="text-white/60 text-[12px]">{por}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
          }
