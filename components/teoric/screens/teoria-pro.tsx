"use client";
import { useState, useRef } from "react";

export function TeoriaProScreen() {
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
      const comp = audioRef.current.createDynamicsCompressor();
      comp.threshold.value = -12; comp.ratio.value = 8;
      gainRef.current.connect(comp); comp.connect(audioRef.current.destination);
    }
    if (audioRef.current.state === "suspended") audioRef.current.resume();
  }
  function setVolume(v: number) { setVol(v); if (gain
