import { useState } from "react";

export default function PanelAdmin({ onClose }) {
  const [bloqueado, setBloqueado] = useState(
    localStorage.getItem("teoric_global") !== "libre"
  );

  const cambiarTodo = () => {
    const nuevo = !bloqueado;
    setBloqueado(nuevo);
    localStorage.setItem("teoric_global", nuevo ? "bloqueado" : "libre");
    alert(nuevo ? "Bloqueado para todos" : "Desbloqueado para todos!");
  };

  return (
    <div style={{ padding: 20, background: "#111", color: "white", minHeight: "100vh" }}>
      <h1>Panel Admin</h1>
      <p>Solo Allan puede ver esto</p>
      <div style={{ background: "#222", padding: 15, borderRadius: 15, marginTop: 20 }}>
        <h3>Lecciones Bloqueadas</h3>
        <p>{bloqueado ? "ON - Publico en orden" : "OFF - Todo libre para todos"}</p>
        <button
          onClick={cambiarTodo}
          style={{ background: "#FFD700", padding: "15px", width: "100%", borderRadius: 12, fontWeight: "bold", fontSize: 16, border: "none" }}
        >
          {bloqueado ? "DESBLOQUEAR TODO PARA TODOS" : "BLOQUEAR TODO DE NUEVO"}
        </button>
      </div>
      <div style={{ marginTop: 20, fontSize: 18 }}>
        <p>M1 - Fundamentos {bloqueado ? "🔒" : "🔓"}</p>
        <p>M2 - Escalas {bloqueado ? "🔒" : "🔓"}</p>
        <p>M3 - Acordes {bloqueado ? "🔒" : "🔓"}</p>
        <p>M4 - Ritmo {bloqueado ? "🔒" : "🔓"}</p>
        <p>M5 - Canciones {bloqueado ? "🔒" : "🔓"}</p>
      </div>
      <button onClick={onClose} style={{ marginTop: 30, padding: 12, width: "100%", borderRadius: 10 }}>
        Cerrar Panel
      </button>
    </div>
  );
}
