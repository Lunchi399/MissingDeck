import { z } from "zod";

export const TCGS = ["pokemon", "magic", "yugioh", "otro"];
export const TCG_LABELS = { pokemon: "Pokémon", magic: "Magic", yugioh: "Yu-Gi-Oh!", otro: "Otro TCG" };

export const cartaSchema = z
  .object({
    titulo: z
      .string()
      .trim()
      .min(3, "El nombre debe tener al menos 3 caracteres")
      .max(60, "El nombre no puede pasar de 60 caracteres"),
    descripcion: z.string().trim().max(300, "Máximo 300 caracteres"),
    tcg: z.enum(TCGS, { message: "Elige el TCG de la carta" }),
    // Opcional: vacío = solo canje. Entero o hasta 2 decimales.
    precio: z.string().trim().regex(/^(\d{1,5}(\.\d{1,2})?)?$/, "Precio inválido (ej: 45 o 45.50)"),
    ubicacion: z.string().trim().min(3, "Indica tu distrito o zona"),
    aceptaIntercambio: z.boolean(),
  })
  .superRefine((datos, ctx) => {
    if (datos.precio === "" && !datos.aceptaIntercambio) {
      ctx.addIssue({
        code: "custom",
        path: ["precio"],
        message: "Indica un precio o acepta intercambios",
      });
    }
  });

export const cartaVacia = {
  titulo: "",
  descripcion: "",
  tcg: "",
  precio: "",
  ubicacion: "",
  aceptaIntercambio: false,
};
