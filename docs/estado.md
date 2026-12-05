# Mapa de estado - TCG Trade

## Clasificación

| Dato | Tipo | Dónde vive | Quién lo lee | Quién lo modifica |
|------|------|------------|--------------|-------------------|
| Sesión (`cargando` / `sinSesion` / `conSesion`) y usuario `{ id, correo, nombre }` | Context | `SesionContext` | Stack raíz, Perfil, Detalle, Mis publicaciones, Jugadores | Solo el listener `escucharSesion` |
| Cartas del mercado (con vendedor) | Store (caché) + Servidor | slice `cartas`; tabla `cartas` | Mercado, Buscar, Detalle, Mis publicaciones, Jugador, Perfil | Thunks: `cargarCartas`, `publicarCarta`, `cambiarEstadoCarta`, `eliminarCarta`; Realtime recarga |
| Tiendas | Servidor | tabla `tiendas` (`useFetch` + Realtime) | Mapa, Tienda | SugerirTienda (nuevas, sin verificar); verificación desde el panel |
| Perfil propio | Servidor | tabla `perfiles` | Mi perfil, EditarPerfil | EditarPerfil |
| Jugadores | Servidor | tabla `perfiles` (`useFetch`) | Jugadores, Jugador | - |
| Ubicación del usuario (tiempo real) y permiso | Local | `useState` + `watchPositionAsync` en Mapa | Mapa y mapa nativo | Mapa |
| Filtros (TCG, servicio, texto) | Local | `useForm` en Mapa, Buscar y Jugadores | Esas pantallas | Esas pantallas |
| Campos de formularios | Local | `useForm` en cada pantalla | Cada pantalla | Cada pantalla |

## Forma del store

```js
{
  cartas: {
    items: [ { id, titulo, descripcion, tcg, precio, busco, ubicacion, aceptaIntercambio,
               estado, creadoEn, vendedor: { id, nombre, distrito, whatsapp } } ],
    estado: "idle" | "cargando" | "ok" | "error",
    error: string | null,
  },
}
```
`tcg`: `riftbound | yugioh | magic | pokemon | otro`. `estado` de la carta: `disponible | en_negociacion | cerrada`.

## Acciones del slice `cartas`

| Acción | Payload | Efecto |
|--------|---------|--------|
| `cargarCartas` (thunk) | - | Trae el mercado desde Supabase |
| `publicarCarta` (thunk) | datos del formulario | Inserta en Supabase y agrega la carta al inicio |
| `cambiarEstadoCarta` (thunk) | `{ id, estado }` | Actualiza en Supabase y en el store |
| `eliminarCarta` (thunk) | `id` | Borra en Supabase y quita del store |
| `reemplazarTodos` | `items[]` | Hidrata desde la caché local (no pisa datos ya cargados) |
| `reiniciarCartas` | - | Limpia el slice al cerrar sesión |

## Selectores
`selectCartas`, `selectEstadoCartas`, `selectCartaPorId(id)`, `selectDisponibles` (conteo derivado).

## Tiempo real
- **Ubicación:** `Location.watchPositionAsync` (cada 20 m) mueve tu punto en el mapa y calcula la distancia a cada tienda.
- **Datos:** Supabase Realtime avisa cuando cambian `cartas` (el mercado se recarga) y `tiendas` (el mapa se recarga).

## Persistencia y sesión
- `cartas/v1` en AsyncStorage es solo una **caché** del mercado para abrir rápido; la fuente de verdad es Supabase. Se borra al cerrar sesión.
- La sesión la persiste el SDK de Supabase (ver `docs/autenticacion.md`).
