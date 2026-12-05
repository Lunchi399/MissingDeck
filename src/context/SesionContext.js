import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { escucharSesion } from "../services/auth";

const SesionContext = createContext(null);

// estado: "cargando" (restaurando la sesión) | "sinSesion" | "conSesion"
export function SesionProvider({ children }) {
  const [estado, setEstado] = useState("cargando");
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    // Única fuente de verdad: login, registro, restaurar sesión, token vencido y logout pasan por aquí
    return escucharSesion((u) => {
      // Evita re-renders cuando el SDK solo renueva el token (mismo usuario)
      setUsuario((prev) => (prev?.id === u?.id && prev?.correo === u?.correo && prev?.nombre === u?.nombre ? prev : u));
      setEstado(u ? "conSesion" : "sinSesion");
    });
  }, []);

  const value = useMemo(
    () => ({ estado, usuario, estaLogueado: estado === "conSesion", cargando: estado === "cargando" }),
    [estado, usuario]
  );

  return <SesionContext.Provider value={value}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  const ctx = useContext(SesionContext);
  if (!ctx) throw new Error("useSesion debe usarse dentro de <SesionProvider>");
  return ctx;
}
