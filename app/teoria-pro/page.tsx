"use client";
import { useState, useRef } from "react";

export default function TeoriaProScreen() {
  const [tab, setTab] = useState(0);
  const [vol, setVol] = useState(90);
  const [tonalidad, setTonalidad] = useState("Do");
  const [melodia, setMelodia] = useState("Do Mi Sol");
  const [animo, setAnimo] = useState("oscuro");
  const [esMayor, setEsMayor] = useState(true);
  const [resultado, setResultado] = useState("");
  const [resultadoMelodia, setResultadoMelodia] = useState("");
  const [resultadoConstruir, setResultadoConstruir] = useState("");
  const audioRef = useRef<any>(null);
  const gainRef = useRef<any>(null);

  const tabs = ["Grados", "Prestados", "Mayor/Menor", "Melodía", "Cantar", "Construir", "Intervalos", "Bajo", "Finales"];

  function initAudio() {
    if (!audioRef.current) {
      const AC = window.AudioContext || (window as any).webkitAudioContext;
      audioRef.current = new AC();
      gainRef.current = audioRef.current.createGain();
      gainRef.current.gain.value = vol / 100;
      // Compresor = suena FUERTE sin distorsionar
      const comp = audioRef.current.createDynamicsCompressor();
      comp.threshold.value = -12;
      comp.ratio.value = 8;
      gainRef.current.connect(comp);
      comp.connect(audioRef.current.destination);
    }
    if (audioRef.current.state === "suspended") audioRef.current.resume();
  }

  function setVolume(v: number) {
    setVol(v);
    if (gainRef.current) gainRef.current.gain.value = v / 100;
  }

  const freqMap: any = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196, A3: 220, B3: 246.94,
    C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23,
    G4: 392, Ab4: 415.3, A4: 440, Bb4: 466.16, B4: 493.88, C5: 523.25, Gb4: 369.99, "F#4": 369.99,
  Ab3: 207.65, Bb3: 233.08,};

  function playTone(freq: number, dur = 1.2, when = 0) {
    initAudio();
    const t = audioRef.current.currentTime + when;
    // 2 osciladores = suena más fuerte y lleno
    ["sawtooth", "triangle"].forEach((type, idx) => {
      const o = audioRef.current.createOscillator();
      o.type = type as OscillatorType;
      o.frequency.value = freq;
      const g = audioRef.current.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(idx === 0 ? 0.55 : 0.45, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(g); g.connect(gainRef.current);
      o.start(t); o.stop(t + dur + 0.1);
    });
  }

    function playNotes(notes: string[], seq = false) {
    if (seq) notes.forEach((n, i) => playTone(freqMap[n], 1.0, i * 0.6));
    else notes.forEach((n) => playTone(freqMap[n], 1.2));
    }
      function playChord(notes: string[]) { playNotes(notes, false); }
  function playSeq(chords: string[][]) {
    chords.forEach((ch, i) => ch.forEach((n) => playTone(freqMap[n], 1.3, i * 0.9)));
  }

  const escalas: any = {
    Do: ["Do", "Re", "Mi", "Fa", "Sol", "La", "Si"],
    Sol: ["Sol", "La", "Si", "Do", "Re", "Mi", "Fa#"],
    Fa: ["Fa", "Sol", "La", "Sib", "Do", "Re", "Mi"],
    La: ["La", "Si", "Do#", "Re", "Mi", "Fa#", "Sol#"],
    Re: ["Re", "Mi", "Fa#", "Sol", "La", "Si", "Do#"],
  };
  const chordMap: any = {
    Do: ["C4", "E4", "G4"], Sol: ["G3", "B3", "D4"], Fa: ["F3", "A3", "C4"], La: ["A3", "C4", "E4"], Re: ["D4", "F#4", "A4"],
  };

  const piano = [
    { label: "Do", code: "C4" }, { label: "Re", code: "D4" }, { label: "Mi", code: "E4" },
    { label: "Fa", code: "F4" }, { label: "Sol", code: "G4" }, { label: "La", code: "A4" },
    { label: "Si", code: "B4" }, { label: "Do2", code: "C5" },
  ];

  function handleGrados() {
    const e = escalas[tonalidad];
    setResultado(`En ${tonalidad} Mayor: I=${e[0]} IV=${e[3]} V=${e[4]}`);
  }
  function handleToggleMM() {
    const nuevo = !esMayor;
    setEsMayor(nuevo);
    if (nuevo) playChord(["C4", "E4", "G4"]); else playChord(["C4", "Eb4", "G4"]);
  }
  function handleMelodia() {
    const v = melodia.toLowerCase();
    if (v.includes("la")) { setResultadoMelodia("La menor (La-Do-Mi)"); playChord(["A3", "C4", "E4"]); }
    else if (v.includes("sol")) { setResultadoMelodia("Sol Mayor (Sol-Si-Re)"); playChord(["G3", "B3", "D4"]); }
    else { setResultadoMelodia("Do Mayor (Do-Mi-Sol)"); playChord(["C4", "E4", "G4"]); }
  }
  function handleConstruir() {
    const m: any = {
      oscuro: ["Do disminuido = Do - Mib - Solb | 1 - b3 - b5", ["C4", "Eb4", "Gb4"]],
      feliz: ["Do Mayor = Do - Mi - Sol | 1 - 3 - 5", ["C4", "E4", "G4"]],
      triste: ["Do menor = Do - Mib - Sol | 1 - b3 - 5", ["C4", "Eb4", "G4"]],
      misterioso: ["Do Maj7 = Do - Mi - Sol - Si | 1 - 3 - 5 - 7", ["C4", "E4", "G4", "B4"]],
    };
    setResultadoConstruir(m[animo][0]);
    playChord(m[animo][1]);
  }

  return (
    <div style={{ background: "#0f0f1a", minHeight: "100vh", color: "#fff", padding: 14, paddingBottom: 40 }}>
      <h1 style={{ textAlign: "center" }}>🎼 Teoría Pro 🔊 FUERTE</h1>
      <div style={{ background: "#1a1a2e", padding: 12, borderRadius: 12, display: "flex", gap: 10, alignItems: "center" }}>
        <span>🔊 Volumen</span>
        <input type="range" min={0} max={100} value={vol} onChange={(e) => setVolume(Number(e.target.value))} style={{ flex: 1 }} />
        <b>{vol}%</b>
      </div>
      <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "10px 0" }}>
        {tabs.map((t, i) => (
          <button key={t} onClick={() => setTab(i)} style={{ whiteSpace: "nowrap", border: 0, padding: "10px 14px", borderRadius: 20, background: tab === i ? "#7c5cff" : "#22223a", color: "#fff", fontWeight: 700, cursor: "pointer" }}>{t}</button>
        ))}
      </div>
      <div style={{ background: "#1a1a2e", borderRadius: 16, padding: 14 }}>
        <b>🎹 Piano - Toca y escucha</b>
        <div style={{ display: "flex", gap: 3, margin: "12px 0" }}>
          {piano.map((p) => (
            <button key={p.label} onClick={() => playTone(freqMap[p.code], 1.2)} style={{ flex: 1, height: 110, background: "#fff", color: "#000", borderRadius: "0 0 10px 10px", fontWeight: 800, cursor: "pointer" }}>{p.label}</button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button onClick={() => playChord(["C4", "E4", "G4"])} style={chip}>▶ Do Mayor</button>
          <button onClick={() => playChord(["C4", "Eb4", "G4"])} style={chip}>▶ Do Menor</button>
          <button onClick={() => playChord(["G3", "B3", "D4"])} style={chip}>▶ Sol Mayor</button>
          <button onClick={() => playChord(["F3", "A3", "C4"])} style={chip}>▶ Fa Mayor</button>
          <button onClick={() => playChord(["A3", "C4", "E4"])} style={chip}>▶ La menor</button>
        </div>
      </div>
      <div style={{ background: "#1a1a2e", borderRadius: 16, padding: 16, marginTop: 12 }}>
        {tab === 0 && (<div><h2>8. 🔢 Grados I-IV-V</h2><p style={concept}>Toda canción usa grados. En Do: I=Do, IV=Fa, V=Sol.</p><select value={tonalidad} onChange={(e) => setTonalidad(e.target.value)} style={input}><option>Do</option><option>Sol</option><option>Fa</option><option>La</option><option>Re</option></select><button onClick={() => { handleGrados(); playSeq([chordMap[escalas[tonalidad][0]] || ["C4","E4","G4"], chordMap[escalas[tonalidad][3]] || ["F3","A3","C4"], chordMap[escalas[tonalidad][4]] || ["G3","B3","D4"]]); }} style={btn}>🔊 Escuchar I - IV - V</button><div style={result}>{resultado || "Elige tonalidad y dale escuchar"}</div></div>)}
        {tab === 1 && (<div><h2>9. 🎹 Acordes Prestados</h2><p style={concept}>Tomas un acorde de la menor paralela y lo metes en mayor.</p><button onClick={() => playChord(["Ab3","C4","Eb4"])} style={chip}>▶ Ab Mayor</button><button onClick={() => playChord(["Bb3","D4","F4"])} style={chip}>▶ Bb Mayor</button><button onClick={() => playChord(["F3","Ab3","C4"])} style={chip}>▶ Fm</button><button onClick={() => playSeq([["C4","E4","G4"],["Ab3","C4","Eb4"],["F3","A3","C4"],["G3","B3","D4"]])} style={btn}>🔊 Escuchar truco: Do - Ab - Fa - Sol</button></div>)}
        {tab === 2 && (<div><h2>10. 🔄 Mayor a Menor</h2><p style={concept}>Solo bajas la 3ra medio tono. Mayor 1-3-5, Menor 1-b3-5.</p><button onClick={handleToggleMM} style={btn}>Cambiar Mayor ↔ Menor + Sonido</button><div style={result}>{esMayor ? "Ahora: Do Mayor = Do - Mi - Sol ☀️ Feliz" : "Ahora: Do Menor = Do - Mib - Sol 🌧️ Triste"}</div></div>)}
        {tab === 3 && (<div><h2>11. ✍️ Melodía → Acordes</h2><p style={concept}>Si tu melodía usa Do, Mi, Sol, el acorde es Do.</p><input value={melodia} onChange={(e) => setMelodia(e.target.value)} style={input} placeholder="Do Mi Sol" /><button onClick={handleMelodia} style={btn}>¿Qué acorde le queda? + Sonido</button><div style={result}>{resultadoMelodia}</div></div>)}
        {tab === 4 && (<div><h2>12. 🎤 Cantar y Tocar</h2><p style={concept}>Usa acordes fáciles y ritmo lento para cantar sin enredarte.</p><button onClick={() => playSeq([["C4","E4","G4"],["G3","B3","D4"],["A3","C4","E4"],["F3","A3","C4"]])} style={btn}>🔊 Escuchar: Do - Sol - La m - Fa</button></div>)}
        {tab === 5 && (<div><h2>13. 🧩 Construir tu Acorde</h2><p style={concept}>Todo acorde es fórmula. Elige ánimo y te doy la fórmula + sonido.</p><select value={animo} onChange={(e) => setAnimo(e.target.value)} style={input}><option value="oscuro">Oscuro</option><option value="feliz">Feliz</option><option value="triste">Triste</option><option value="misterioso">Misterioso</option></select><button onClick={handleConstruir} style={btn}>Armar + Escuchar</button><div style={result}>{resultadoConstruir}</div></div>)}
        {tab === 6 && (<div><h2>14. 📐 Intervalos</h2><p style={concept}>Distancia entre 2 notas. 3ra = alegre/triste, 5ta = fuerte.</p><button onClick={() => playNotes(["C4","E4"], true)} style={btn}>🔊 Do → Mi = 3ra Mayor Alegre</button><button onClick={() => playNotes(["C4","Eb4"], true)} style={{...btn, background: "#ff5c7a"}}>🔊 Do → Mib = 3ra Menor Triste</button><button onClick={() => playNotes(["C4","G4"], true)} style={btn}>🔊 Do → Sol = 5ta Fuerte</button></div>)}
        {tab === 7 && (<div><h2>15. 🎼 Bajo que Camina</h2><p style={concept}>El bajo camina nota por nota hasta el siguiente acorde, no salta.</p><button onClick={() => playNotes(["C3","D3","E3","F3"], true)} style={btn}>🔊 Bajo: Do - Re - Mi - Fa</button><div style={result}>❌ Do ... Fa (salto feo) ✅ Do - Re - Mi - Fa (camina bonito)</div></div>)}
        {tab === 8 && (<div><h2>16. 🎶 Finales Pro</h2><p style={concept}>Nunca termines en V. Termina en I. Prepara con V-I.</p><button onClick={() => playSeq([["G3","B3","D4"],["C4","E4","G4"]])} style={btn}>🔊 Final 1: Sol → Do</button><button onClick={() => playSeq([["F3","A3","C4"],["G3","B3","D4"],["C4","E4","G4"]])} style={btn}>🔊 Final 2: Fa → Sol → Do</button></div>)}
      </div>
    </div>
  );
}
const btn: any = { width: "100%", padding: 13, border: 0, borderRadius: 12, background: "#7c5cff", color: "#fff", fontWeight: 800, fontSize: 16, cursor: "pointer", marginTop: 8 };
const chip: any = { background: "#2a2a45", border: "1px solid #444", color: "#fff", padding: "10px 12px", borderRadius: 10, fontWeight: 700, cursor: "pointer" };
const input: any = { width: "100%", padding: 12, borderRadius: 10, border: 0, background: "#2a2a45", color: "#fff", margin: "8px 0", fontSize: 16 };
const result: any = { background: "#12122a", padding: 14, borderRadius: 12, marginTop: 10, lineHeight: 1.6 };
const concept: any = { background: "#2a2a45", padding: 12, borderRadius: 12, fontSize: 14, lineHeight: 1.5, borderLeft: "4px solid #7c5cff" };
