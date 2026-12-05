import { supabase } from "../lib/supabase";
import { subirFotoCarta, borrarFoto, urlFoto } from "./imagenes";

const SELECT = "*, perfiles(nombre, distrito, whatsapp)";

const aCarta = (f) => ({
  id: f.id,
  titulo: f.titulo,
  descripcion: f.descripcion,
  tcg: f.tcg,
  precio: f.precio === null ? null : Number(f.precio),
  busco: f.busco,
  ubicacion: f.ubicacion,
  aceptaIntercambio: f.acepta_intercambio,
  estado: f.estado,
  fotoRuta: f.foto_ruta,
  fotoUrl: urlFoto(f.foto_ruta),
  creadoEn: f.creado_en,
  vendedor: {
    id: f.user_id,
    nombre: f.perfiles?.nombre ?? "Jugador",
    distrito: f.perfiles?.distrito ?? null,
    whatsapp: f.perfiles?.whatsapp ?? null,
  },
});

// Mercado público: todas las cartas visibles para usuarios con sesión
export async function getCartas() {
  const { data, error } = await supabase.from("cartas").select(SELECT).order("creado_en", { ascending: false });
  if (error) throw error;
  return data.map(aCarta);
}

// Sube primero la foto (si hay) y luego inserta la carta; si el insert falla, borra la foto subida
export async function crearCarta({ foto, titulo, descripcion, tcg, precio, busco, ubicacion, aceptaIntercambio }) {
  const fotoRuta = foto ? await subirFotoCarta(foto) : null;
  const { data, error } = await supabase
    .from("cartas")
    .insert({ titulo, descripcion, tcg, precio, busco, ubicacion, acepta_intercambio: aceptaIntercambio, foto_ruta: fotoRuta })
    .select(SELECT)
    .single();
  if (error) {
    await borrarFoto(fotoRuta).catch(() => {});
    throw error;
  }
  return aCarta(data);
}

export async function actualizarEstado(id, estado) {
  const { error } = await supabase.from("cartas").update({ estado }).eq("id", id);
  if (error) throw error;
}

export async function eliminarCarta(id, fotoRuta) {
  const { error } = await supabase.from("cartas").delete().eq("id", id);
  if (error) throw error;
  await borrarFoto(fotoRuta).catch(() => {}); // la foto huérfana no debe bloquear el borrado
}