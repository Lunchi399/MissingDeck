import { supabase } from "../lib/supabase";

// Avisa cuando cambia una tabla (Supabase Realtime). Devuelve la función para cancelar.
export function suscribirTabla(tabla, alCambiar) {
  const canal = supabase
    .channel(`rt-${tabla}-${Math.random().toString(36).slice(2)}`)
    .on("postgres_changes", { event: "*", schema: "public", table: tabla }, () => alCambiar())
    .subscribe();
  return () => {
    supabase.removeChannel(canal);
  };
}
