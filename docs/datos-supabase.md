# Modelo de datos en Supabase

Script completo y re-ejecutable: `supabase/schema.sql` (SQL Editor). Todos los datos de la app viven en estas tablas.

| Tabla | Para qué | Quién lee | Quién escribe (RLS) |
|-------|----------|-----------|---------------------|
| `perfiles` | Nombre, distrito, TCG que juega y WhatsApp de cada jugador. Se crea sola al registrarse (trigger) | Usuarios con sesión | Cada usuario, solo su fila |
| `cartas` | Publicaciones de venta o intercambio de Riftbound, Yu-Gi-Oh!, Magic, Pokémon u otro | Usuarios con sesión (mercado público) | Solo el dueño: insertar, editar y borrar (`user_id = auth.uid()`) |
| `tiendas` | Establecimientos con coordenadas, TCG y servicios (se juega, compran, venden) | Usuarios con sesión | Cualquier usuario puede **insertar** una tienda, siempre `verificada = false`; verificar se hace desde el panel |

Relaciones: `cartas.user_id → perfiles.id → auth.users.id`. La app trae cada carta con su vendedor usando `select("*, perfiles(nombre, distrito, whatsapp)")`.

## Tiendas
- Las 6 filas del script son **datos de ejemplo** (no son tiendas reales). Bórralas y agrega las reales desde la app (Mi perfil > Agregar una tienda, usando el GPS en el local) o desde Table Editor.
- Para marcar una tienda como confiable: Table Editor > `tiendas` > `verificada = true` (en el mapa pasa de naranja a verde).
- Los usuarios no pueden editar ni borrar tiendas desde la app.

## Realtime
Las tablas `cartas` y `tiendas` están en la publicación `supabase_realtime`; la app se suscribe y se recarga cuando hay cambios.

## Privacidad
El WhatsApp es opcional y lo ven los usuarios con sesión que abren el perfil o una publicación del jugador. La lista de jugadores no trae el número; solo el detalle.

## Mapa
- `react-native-maps` en móvil con `expo-location`: inicia en la ubicación del usuario y, si no da permiso, en Lima, Perú (`src/lib/mapa.js`).
- `MapaTiendas.native.js` (marcadores) y `MapaTiendas.web.js` (mapa base + lista).
