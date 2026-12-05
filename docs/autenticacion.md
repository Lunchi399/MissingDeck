# Autenticación - TCG Trade

## Servicio: Supabase Auth
**Justificación:** la app necesita cuentas de usuario y una base de datos relacional (jugadores, cartas, tiendas) con reglas de seguridad por fila. Supabase ofrece ambas con plan gratuito, funciona en Expo Go y se integra con Realtime para mantener mercado y mapa al día.

## Flujos

| Flujo | Qué ocurre | Dónde queda guardado |
|-------|------------|----------------------|
| Registro | `registrar()` → `signUp` con el nombre en `user_metadata`; un trigger crea el perfil. Con "Confirm email" activo se pide confirmar el correo | Sesión en el almacenamiento seguro del SDK |
| Login | `iniciarSesion()` → `signInWithPassword`. `escucharSesion` emite la sesión y `SesionContext` pasa a `conSesion` (sin `navigate()`) | Igual |
| Restaurar sesión | Estado `cargando` (splash) mientras el SDK lee y renueva la sesión | Lee del almacenamiento seguro |
| Renovación del token | La hace el SDK, solo con la app en primer plano | Se reescribe la sesión |
| Logout | `useCerrarSesion`: `signOut()`, `reiniciarCartas()` y `limpiarPersistencia()` | Se borran tokens y caché |

## Dónde quedan los tokens
La sesión supera los 2 KB de SecureStore, por lo que se usa **LargeSecureStore** (guía de Supabase para Expo): clave AES de 256 bits en SecureStore y sesión cifrada en AsyncStorage. En web se usa AsyncStorage.

## Configuración sin secretos
Claves públicas en `.env` (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY`); `.env` en `.gitignore` y `.env.example` en el repo. Nunca se usa la clave `service_role` en la app. Tras cambiar el `.env`: `npx expo start -c`.

## Capa de servicio
`src/services/auth.js` es el único archivo que usa el SDK de autenticación y exporta `registrar`, `iniciarSesion`, `cerrarSesion`, `escucharSesion` y `mensajeDeAuth`. Las credenciales incorrectas siempre muestran "Correo o contraseña incorrectos" (evita enumerar cuentas).

## Reglas en el servidor (RLS)
- `cartas`: cualquiera con sesión las lee; solo el dueño crea, edita y borra.
- `perfiles`: cualquiera con sesión los lee; cada uno edita el suyo.
- `tiendas`: cualquiera con sesión las lee y puede sugerir nuevas (siempre sin verificar).

### Prueba de dos cuentas
1. Con la cuenta A publica una carta.
2. Con la cuenta B abre el Mercado: la ve, pero en su detalle solo aparece "Contactar por WhatsApp" (no puede cambiarla ni borrarla; el servidor también lo rechaza).
3. Cierra sesión: el mercado y la caché local se limpian antes de entrar con otra cuenta.
