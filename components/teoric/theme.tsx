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
          html.dark body { background-color: #0A0A0A !important; color: #FFFFFF !important; }
          html.dark header, html.dark nav, html.dark footer { background-color: #0A0A0A !important; }
          html.dark h1, html.dark h2, html.dark h3, html.dark p, html.dark span { color: #FFFFFF !important; }
          html.dark [class*="bg-card"] { background-color: #1A1A1A !important; }
          html.dark [class*="bg-secondary"] { background-color: #1A1A1A !important; }
          html.dark [class*="bg-white"]:not([class*="piano"]):not([class*="key"]) { background-color: #1A1A1A !important; }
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
