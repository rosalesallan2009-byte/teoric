"use client";
import { createContext, useContext, useEffect, useState } from "react";

const ThemeCtx = createContext({ dark:false, ponerOscuro:()=>{}, ponerClaro:()=>{} });
export const useTheme = () => useContext(ThemeCtx);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  useEffect(()=>{ if(localStorage.getItem("teoric-theme")==="dark") setDark(true); },[]);
  useEffect(()=>{
    localStorage.setItem("teoric-theme", dark?"dark":"light");
    document.documentElement.classList.toggle("dark", dark);
  },[dark]);
  return (
    <ThemeCtx.Provider value={{ dark, ponerOscuro:()=>setDark(true), ponerClaro:()=>setDark(false) }}>
      {dark && (
        <style>{`
          html.dark body, html.dark main, html.dark div { background-color: #0A0A0A !important; }
          html.dark * { color: #FFFFFF !important; border-color: #333333 !important; }
          html.dark button { background-color: #1A1A1A !important; color: #FFFFFF !important; }
          html.dark [class*="bg-[#FFF8E7]"] { background-color: #0A0A0A !important; }
          html.dark [class*="bg-white"] { background-color: #1A1A1A !important; }
          html.dark [class*="bg-[#FFD400]"] { background-color: #FFD400 !important; color: #000000 !important; }
        `}</style>
      )}
      {children}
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
