// ÚNICO archivo que importa el SDK de autenticación. Si se cambia de proveedor, solo cambia este.
import { supabase } from "../lib/supabase";

// Usuario del proveedor -> modelo de la app
const aUsuario = (u) =>
  u ? { id: u.id, correo: u.email, nombre: u.user_metadata?.nombre ?? u.email?.split("@")[0] ?? "" } : null;

export async function registrar({ nombre, correo, clave }) {
  const { data, error } = await supabase.auth.signUp({
    email: correo,
    password: clave,
    options: { data: { nombre } },
  });
  if (error) throw error;
  // Si "Confirm email" está activo en Supabase no hay sesión hasta confirmar el correo
  return { requiereConfirmacion: !data.session };
}

export async function iniciarSesion({ correo, clave }) {
  const { error } = await supabase.auth.signInWithPassword({ email: correo, password: clave });
  if (error) throw error;
  // No se devuelve el usuario: escucharSesion lo recibe y el Context cambia el estado
}

export async function cerrarSesion() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

// Emite el usuario (o null) al restaurar la sesión, al iniciar/cerrar sesión y al renovar el token
export function escucharSesion(callback) {
  const { data } = supabase.auth.onAuthStateChange((_evento, sesion) => {
    callback(aUsuario(sesion?.user));
  });
  return () => data.subscription.unsubscribe();
}

// Mensajes en español. Un solo mensaje para credenciales incorrectas (evita enumerar usuarios).
export function mensajeDeAuth(error) {
  const msg = (error?.message ?? "").toLowerCase();
  if (
    error?.name === "AuthRetryableFetchError" ||
    msg.includes("network request failed") ||
    msg.includes("failed to fetch")
  ) {
    return "Sin conexión. Revisa tu internet e inténtalo de nuevo";
  }
  switch (error?.code) {
    case "invalid_credentials":
      return "Correo o contraseña incorrectos";
    case "user_already_exists":
    case "email_exists":
      return "Ya existe una cuenta con ese correo";
    case "weak_password":
      return "La contraseña es muy débil. Usa al menos 8 caracteres con letras y números";
    case "email_not_confirmed":
      return "Confirma tu correo antes de ingresar";
    case "over_request_rate_limit":
    case "over_email_send_rate_limit":
      return "Demasiados intentos. Espera un momento e inténtalo otra vez";
  }
  if (msg.includes("invalid login credentials")) return "Correo o contraseña incorrectos";
  return "No pudimos completar la operación. Inténtalo de nuevo";
}
