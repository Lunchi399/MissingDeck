# Mapa de estado - MissingCard

Equivalencia con el código: *reporte* (slice `reportes`) = **publicación de carta**; `titulo` = nombre de la carta; `descripcion` = detalles (TCG, edición, condición, precio o canje, ubicación).

## Clasificación

| Dato | Tipo | Dónde vive | Quién lo lee | Quién lo modifica |
|------|------|------------|--------------|-------------------|
| Texto del buscador | Local | `useForm` + `useWatch` en Buscar | Buscar | Buscar |
| Campos del formulario publicar carta | Local | `useForm` en CrearReporte | CrearReporte | CrearReporte |
| Campos del formulario de contacto | Local | `useForm` en Contacto | Contacto | Contacto |
| Correo y contraseña del login | Local | `useForm` en Login | Login | Login |
| Usuario logueado | Context | `SesionContext` | Mi perfil, stack raíz (`if`) | Login (`iniciarSesion`), Mi perfil (`cerrarSesion`) |
| Cartas publicadas | Store | slice `reportes` | Mercado, Buscar, Detalle, Mi perfil (conteos) | CrearReporte, Detalle, hidratación en App |

## Forma del store

```js
{
  reportes: { items: [ { id, titulo, descripcion, tcg, precio, ubicacion, aceptaIntercambio, estado, creadoEn } ] },
}
```
`estado` (valor interno → texto visible): `pendiente` → Disponible, `en_proceso` → En negociación, `resuelto` → Vendida / Intercambiada.

## Acciones del slice `reportes`

| Acción | Payload | Efecto |
|--------|---------|--------|
| `agregarReporte` | `{ titulo, descripcion, tcg, precio, ubicacion, aceptaIntercambio }` | Publica una carta al inicio con id, fecha y estado "Disponible" generados en `prepare` |
| `cambiarEstado` | `{ id, estado }` | Cambia el estado de la publicación |
| `eliminarReporte` | `id` | Elimina la publicación |
| `reemplazarTodos` | `items[]` | Hidrata desde AsyncStorage |

## Selectores
`selectReportes`, `selectReportePorId(id)`, `selectPendientes` (cartas disponibles, conteo derivado), `selectTotal`.

## Persistencia
AsyncStorage con clave versionada `reportes/v1`. `suscribirPersistencia(store)` guarda en cada cambio y `cargarReportes()` hidrata al arrancar. La sesión no se persiste a propósito. Si ya probaste la versión anterior, borra los datos del sitio o la app para ver las cartas de ejemplo nuevas.

## Formularios
El estado de los campos lo maneja React Hook Form (ver `docs/formularios.md`); no hay `useState` por campo. Las publicaciones guardadas antes de este lab no tienen `tcg`/`precio`/`ubicacion` y la UI lo tolera.

## Estado futuro
Un slice `jugadores` para ubicar personas por perfil o TCG.
