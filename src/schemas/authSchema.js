import { z } from "zod";

export const loginSchema = z.object({
  correo: z.string().trim().toLowerCase().email("Ingresa un correo válido"),
  clave: z.string().min(1, "Escribe tu contraseña"),
});

export const loginVacio = { correo: "", clave: "" };

export const registroSchema = z
  .object({
    nombre: z.string().trim().min(3, "Escribe tu nombre (mínimo 3 caracteres)").max(40, "Máximo 40 caracteres"),
    correo: z.string().trim().toLowerCase().email("Ingresa un correo válido"),
    clave: z
      .string()
      .min(8, "Mínimo 8 caracteres")
      .regex(/[A-Za-z]/, "Debe incluir al menos una letra")
      .regex(/\d/, "Debe incluir al menos un número"),
    confirmarClave: z.string().min(1, "Repite tu contraseña"),
  })
  .refine((d) => d.clave === d.confirmarClave, {
    message: "Las contraseñas no coinciden",
    path: ["confirmarClave"],
  });

export const registroVacio = { nombre: "", correo: "", clave: "", confirmarClave: "" };
