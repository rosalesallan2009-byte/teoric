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
  Oscura: ["Am","Dm","E","F","Bdim","Em","A","Dm
          
