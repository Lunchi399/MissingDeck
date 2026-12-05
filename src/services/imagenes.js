import { decode } from "base64-arraybuffer";
import { supabase } from "../lib/supabase";

const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };

export const urlFoto = (ruta) =>
  ruta ? supabase.storage.from("cartas").getPublicUrl(ruta).data.publicUrl : null;

// Sube la foto del usuario a Storage (bucket "cartas", carpeta = id del usuario). Devuelve la ruta.
export async function subirFotoCarta({ base64, mimeType }) {
  const { data } = await supabase.auth.getSession();
  const uid = data.session?.user?.id;
  if (!uid) throw new Error("Sin sesión");
  const tipo = EXT[mimeType] ? mimeType : "image/jpeg";
  const ruta = `${uid}/${Date.now()}.${EXT[tipo]}`;
  const { error } = await supabase.storage.from("cartas").upload(ruta, decode(base64), { contentType: tipo });
  if (error) throw error;
  return ruta;
}

export async function borrarFoto(ruta) {
  if (!ruta) return;
  await supabase.storage.from("cartas").remove([ruta]);
}

// Imagen referencial por TCG (una por juego): { riftbound: url, yugioh: url, ... }
export async function getReferencias() {
  const { data, error } = await supabase.from("tcg_referencias").select("tcg, ruta");
  if (error) throw error;
  return Object.fromEntries(
    data.map((r) => [r.tcg, supabase.storage.from("referencias").getPublicUrl(r.ruta).data.publicUrl])
  );
}