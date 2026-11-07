import { z } from "zod";

export const TIPOS_MENSAJE = ["sugerencia", "error", "consulta", "denuncia"];

export const contactoSchema = z
  .object({
    nombre: z.string().trim().min(3, "Escribe tu nombre completo"),
    correo: z.string().trim().toLowerCase().email("Ingresa un correo válido"),
    celular: z.string().regex(/^9\d{8}$/, "El celular debe tener 9 dígitos y empezar con 9"),
    tipo: z.enum(TIPOS_MENSAJE, { message: "Elige el tipo de mensaje" }),
    calificacion: z.number({ message: "Toca una estrella" }).int().min(1, "Toca una estrella").max(5),
    mensaje: z
      .string()
      .trim()
      .min(10, "Cuéntanos un poco más (mínimo 10 caracteres)")
      .max(500, "Máximo 500 caracteres"),
    aceptaTerminos: z.boolean(),
  })
  .refine((datos) => datos.aceptaTerminos, {
    message: "Debes aceptar el uso de tus datos para responderte",
    path: ["aceptaTerminos"],
  });

export const contactoVacio = {
  nombre: "",
  correo: "",
  celular: "",
  tipo: "",
  calificacion: 0,
  mensaje: "",
  aceptaTerminos: false,
};
