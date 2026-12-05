import { supabase } from "../lib/supabase";

async function miId() {
  const { data } = await supabase.auth.getSession();
  const id = data.session?.user?.id;
  if (!id) throw new Error("Sin sesión");
  return id;
}

export async function getMiPerfil() {
  const { data, error } = await supabase.from("perfiles").select("*").eq("id", await miId()).single();
  if (error) throw error;
  return data;
}

export async function actualizarMiPerfil({ nombre, distrito, tcgs, whatsapp }) {
  const { error } = await supabase
    .from("perfiles")
    .update({ nombre, distrito, tcgs, whatsapp: whatsapp === "" ? null : whatsapp })
    .eq("id", await miId());
  if (error) throw error;
}

// Jugadores de la comunidad (para ubicarlos por TCG o distrito). El WhatsApp solo se pide en el detalle.
export async function getJugadores() {
  const { data, error } = await supabase.from("perfiles").select("id, nombre, distrito, tcgs").order("nombre");
  if (error) throw error;
  return data;
}

export async function getJugador(id) {
  const { data, error } = await supabase.from("perfiles").select("*").eq("id", id).single();
  if (error) throw error;
  return data;
}
