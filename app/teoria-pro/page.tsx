"use client";
import { useState, useRef } from "react";

export default function TeoriaPro() {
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
  };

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
    else notes.forEach((n) => playTone(freqMap
