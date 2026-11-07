import { z } from "zod";

export const loginSchema = z.object({
  correo: z.string().trim().toLowerCase().email("Ingresa un correo válido"),
  clave: z.string().min(8, "Mínimo 8 caracteres"),
});

export const loginVacio = { correo: "", clave: "" };
