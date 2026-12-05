import { z } from "zod";
import { TCGS_PRINCIPALES } from "./cartaSchema";

export const tiendaSchema = z
  .object({
    nombre: z.string().trim().min(3, "Escribe el nombre de la tienda").max(60, "Máximo 60 caracteres"),
    direccion: z.string().trim().min(5, "Escribe la dirección").max(120, "Máximo 120 caracteres"),
    distrito: z.string().trim().min(3, "Indica el distrito").max(40, "Máximo 40 caracteres"),
    horario: z.string().trim().max(60, "Máximo 60 caracteres"),
    tcgs: z.array(z.enum(TCGS_PRINCIPALES)).min(1, "Elige al menos un TCG"),
    seJuega: z.boolean(),
    compraCartas: z.boolean(),
    vendeCartas: z.boolean(),
    coordenadas: z.object(
      { lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) },
      { message: "Toca «Usar mi ubicación actual» estando en la tienda" }
    ),
  })
  .superRefine((d, ctx) => {
    if (!d.seJuega && !d.compraCartas && !d.vendeCartas) {
      ctx.addIssue({ code: "custom", path: ["seJuega"], message: "Marca al menos un servicio" });
    }
  });

export const tiendaVacia = {
  nombre: "",
  direccion: "",
  distrito: "",
  horario: "",
  tcgs: [],
  seJuega: false,
  compraCartas: false,
  vendeCartas: false,
  coordenadas: null,
};
