"use client";
import { useState } from "react";

const TONOS = [
  { nombre: "Do", relativo: "Am", alt: "0#", acordes: "C - Dm - Em - F - G - Am" },
  { nombre: "Sol", relativo: "Em", alt: "1# Fa#", acordes: "G - Am - Bm - C - D - Em" },
  { nombre: "Re", relativo: "Bm", alt: "2# Fa# Do#", acordes: "D - Em - F#m - G - A - Bm" },
  { nombre: "La", relativo: "F#m", alt: "3# Fa# Do# Sol#", acordes: "A - Bm - C#m - D - E - F#m" },
  { nombre: "Mi", relativo: "C#m", alt: "4# Fa# Do# Sol# Re#", acordes: "E - F#m - G#m - A - B - C#m" },
  { nombre: "Si", relativo: "G#m", alt: "5# Fa# Do# Sol# Re# La#", acordes: "B - C#m - D#m - E - F# - G#m" },
  { nombre: "Fa#", relativo: "D#m", alt: "6# Fa# Do# Sol# Re# La# Mi#", acordes: "F# - G#m - A#m - B - C# - D#m" },
  { nombre: "Do#", relativo: "A#m", alt: "7#", acordes: "C# - D#m - Fm - F# - G# - A#m" },
  { nombre: "Lab", relativo: "Fm", alt: "4b Sib Mib Lab Reb", acordes: "Ab - Bbm - Cm - Db - Eb - Fm" },
  { nombre: "Mib", relativo: "Cm", alt: "3b Sib Mib Lab", acordes: "Eb - Fm - Gm - Ab - Bb - Cm" },
  { nombre: "Sib", relativo: "Gm", alt: "2b Sib Mib", acordes: "Bb - Cm - Dm - Eb - F - Gm" },
  { nombre: "Fa", relativo: "Dm", alt: "1b Sib", acordes: "F - Gm - Am - Bb - C - Dm" },
];

export default function Circle() {
  const [sel, setSel] = useState(0);
  const t = TONOS[sel];
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-white text-xl font-bold mb-2">Círculo de Quintas</h2>
      <div className="relative" style={{ width: 360, height: 360 }}>
        <svg width={360} height={360} viewBox="0 0 360 360" className="absolute inset-0">
          <circle cx={180} cy={180} r={135} fill="none" stroke="#333" strokeWidth={1} />
          <circle cx={180} cy={180} r={65} fill="#111" stroke="#444" strokeWidth={1} />
        </svg>
        {TONOS.map((tono, i) => {
          const ang = ((270 + i * 30) * Math.PI) / 180;
          const x = 180 + 135 * Math.cos(ang);
          const y = 180 + 135 * Math.sin(ang);
          const activo = i === sel;
          return (
            <button
              key={tono.nombre}
              onClick={() => setSel(i)}
              style={{ left: x - 26, top: y - 26 }}
              className={`absolute w-[52px] h-[52px] rounded-full flex items-center justify-center border text-[13px] font-bold ${activo ? "bg-yellow-400 text-black border-yellow-400" : "bg-[#222] text-white border-[#555]"}`}
            >
              {tono.nombre}
            </button>
          );
        })}
        <div className="absolute flex flex-col items-center justify-center text-center p-2" style={{ width: 130, height: 130, left: 115, top: 115 }}>
          <p className="text-yellow-400 font-bold text-base">{t.nombre} Mayor</p>
          <p className="text-white text-[11px]">Relativo: {t.relativo}</p>
          <p className="text-white text-[11px]">{t.alt}</p>
          <p className="text-white text-[10px] mt-1">{t.acordes}</p>
        </div>
      </div>
    </div>
  );
  }
