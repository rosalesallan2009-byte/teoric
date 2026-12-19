"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeCtx = createContext({ dark:false, ponerOscuro:()=>{}, ponerClaro:()=>{} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(()=>{ if(localStorage.getItem("teoric-theme")==="dark") setDark(true); },[]);
  useEffect(()=>{ localStorage.setItem("teoric-theme", dark?"dark":"light"); },[dark]);
  return (
    <ThemeCtx.Provider value={{ dark, ponerOscuro:()=>setDark(true), ponerClaro:()=>setDark(false) }}>
      <div className={dark ? "bg-[#0A0A0A] text-white min-h-screen" : "bg-[#FFF8E7] text-black min-h-screen"}>
        {children}
      </div>
    </ThemeCtx.Provider>
  );
}

export async function compartirApp(){
  const texto = "Mira Teoric, la app para aprender piano 🎹";
  const url = window.location.origin;
  try{
    if(navigator.share) await navigator.share({ title:"Teoric", text:texto, url });
    else { await navigator.clipboard.writeText(texto+" "+url); alert("Link copiado"); }
  }catch{}
}
