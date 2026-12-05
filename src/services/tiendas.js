import { supabase } from "../lib/supabase";

const aTienda = (f) => ({
  id: f.id,
  nombre: f.nombre,
  direccion: f.direccion,
  distrito: f.distrito,
  lat: Number(f.lat),
  lng: Number(f.lng),
  tcgs: f.tcgs ?? [],
  horario: f.horario,
  telefono: f.telefono,
  seJuega: f.se_juega,
  compraCartas: f.compra_cartas,
  vendeCartas: f.vende_cartas,
  verificada: f.verificada,
});

export async function getTiendas() {
  const { data, error } = await supabase.from("tiendas").select("*").order("nombre");
  if (error) throw error;
  return data.map(aTienda);
}

export async function getTienda(id) {
  const { data, error } = await supabase.from("tiendas").select("*").eq("id", id).single();
  if (error) throw error;
  return aTienda(data);
}

// Sugerida por un usuario: queda "sin verificar" (lo fuerza la política RLS)
export async function crearTienda(d) {
  const { error } = await supabase.from("tiendas").insert({
    nombre: d.nombre,
    direccion: d.direccion,
    distrito: d.distrito,
    horario: d.horario === "" ? null : d.horario,
    tcgs: d.tcgs,
    se_juega: d.seJuega,
    compra_cartas: d.compraCartas,
    vende_cartas: d.vendeCartas,
    lat: d.coordenadas.lat,
    lng: d.coordenadas.lng,
  });
  if (error) throw error;
}
