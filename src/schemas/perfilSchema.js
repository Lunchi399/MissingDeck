import { z } from "zod";
import { TCGS_PRINCIPALES } from "./cartaSchema";

export const perfilSchema = z.object({
  nombre: z.string().trim().min(3, "Escribe tu nombre (mínimo 3 caracteres)").max(40, "Máximo 40 caracteres"),
  distrito: z.string().trim().min(3, "Indica tu distrito").max(40, "Máximo 40 caracteres"),
  tcgs: z.array(z.enum(TCGS_PRINCIPALES)).min(1, "Elige al menos un TCG que juegues"),
  // Opcional; si se llena, celular peruano de 9 dígitos que empieza con 9
  whatsapp: z.string().trim().regex(/^(9\d{8})?$/, "Debe tener 9 dígitos y empezar con 9"),
});

export const perfilVacio = { nombre: "", distrito: "", tcgs: [], whatsapp: "" };
