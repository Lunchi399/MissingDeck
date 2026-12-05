import { z } from "zod";

export const TCGS = ["riftbound", "yugioh", "magic", "pokemon", "otro"];
// TCG principales (para perfiles y tiendas)
export const TCGS_PRINCIPALES = ["riftbound", "yugioh", "magic", "pokemon"];
export const TCG_LABELS = {
  riftbound: "Riftbound",
  yugioh: "Yu-Gi-Oh!",
  magic: "Magic",
  pokemon: "Pokémon",
  otro: "Otro TCG",
};

export const cartaSchema = z
  .object({
    aceptaIntercambio: z.boolean(),
    foto: z.object({ uri: z.string(), base64: z.string(), mimeType: z.string() }).nullable(),
    titulo: z
      .string()
      .trim()
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(60, "El nombre no puede pasar de 60 caracteres"),
    descripcion: z.string().trim().max(300, "Máximo 300 caracteres"),
    tcg: z.enum(TCGS, { message: "Elige el TCG de la carta" }),
    // Opcional: vacío = solo canje. Entero o hasta 2 decimales.
    precio: z.string().trim().regex(/^(\d{1,5}(\.\d{1,2})?)?$/, "Precio inválido (ej: 45 o 45.50)"),
    busco: z.string().trim().max(120, "Máximo 120 caracteres"),
    ubicacion: z.string().trim().min(3, "Indica tu distrito o zona"),
    aceptaIntercambio: z.boolean(),
  })
  .superRefine((datos, ctx) => {
    if (datos.precio === "" && !datos.aceptaIntercambio) {
      ctx.addIssue({ code: "custom", path: ["precio"], message: "Indica un precio o acepta intercambios" });
    }
  });

export const cartaVacia = {
  titulo: "",
  descripcion: "",
  tcg: "",
  precio: "",
  busco: "",
  ubicacion: "",
  aceptaIntercambio: false,
  foto: null,
};
