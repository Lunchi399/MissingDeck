# Inventario de formularios - TCG Trade

Todos usan `react-hook-form` + `zod` (`zodResolver`), `mode: "onBlur"` y `reValidateMode: "onChange"`, sin `useState` por campo. Los inputs se conectan a RHF en `FormField`, `ChipSelectField`, `ChipMultiSelectField`, `SwitchField`, `StarRatingField` y `UbicacionField`.

| Formulario | Pantalla | Campo | Regla | Mensaje de error | Destino |
|------------|----------|-------|-------|------------------|---------|
| Publicar carta | CrearCarta | titulo | texto, 3 a 60 | "El nombre debe tener al menos 3 caracteres" / "El nombre no puede pasar de 60 caracteres" | tabla `cartas` (vía slice) |
| Publicar carta | CrearCarta | descripcion | máximo 300 | "Máximo 300 caracteres" | tabla `cartas` |
| Publicar carta | CrearCarta | tcg | enum: riftbound, yugioh, magic, pokemon, otro | "Elige el TCG de la carta" | tabla `cartas` |
| Publicar carta | CrearCarta | precio | vacío (solo canje) o número con hasta 2 decimales (regex) | "Precio inválido (ej: 45 o 45.50)" | tabla `cartas` (`numeric` o `null`) |
| Publicar carta | CrearCarta | busco | máximo 120 | "Máximo 120 caracteres" | tabla `cartas` |
| Publicar carta | CrearCarta | ubicacion | mínimo 3 | "Indica tu distrito o zona" | tabla `cartas` |
| Publicar carta | CrearCarta | aceptaIntercambio | boolean | - | tabla `cartas` |
| Publicar carta | CrearCarta | (cruzada) | `superRefine`: sin precio debe aceptar intercambios | "Indica un precio o acepta intercambios" | - |
| Agregar tienda | SugerirTienda | nombre | 3 a 60 | "Escribe el nombre de la tienda" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | direccion | 5 a 120 | "Escribe la dirección" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | distrito | 3 a 40 | "Indica el distrito" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | horario | opcional, máximo 60 | "Máximo 60 caracteres" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | tcgs | arreglo de enum, mínimo 1 | "Elige al menos un TCG" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | seJuega, compraCartas, vendeCartas | boolean; `superRefine`: al menos uno | "Marca al menos un servicio" | tabla `tiendas` |
| Agregar tienda | SugerirTienda | coordenadas | objeto `{ lat, lng }` desde el GPS | "Toca «Usar mi ubicación actual» estando en la tienda" | tabla `tiendas` (`lat`, `lng`) |
| Editar perfil | EditarPerfil | nombre | 3 a 40 | "Escribe tu nombre (mínimo 3 caracteres)" | tabla `perfiles` |
| Editar perfil | EditarPerfil | distrito | 3 a 40 | "Indica tu distrito" | tabla `perfiles` |
| Editar perfil | EditarPerfil | tcgs | arreglo de enum, mínimo 1 | "Elige al menos un TCG que juegues" | tabla `perfiles` |
| Editar perfil | EditarPerfil | whatsapp | vacío o regex `^9\d{8}$` | "Debe tener 9 dígitos y empezar con 9" | tabla `perfiles` |
| Login | Login | correo, clave | email válido; clave obligatoria | "Ingresa un correo válido" / "Escribe tu contraseña" | Supabase Auth |
| Registro | Registro | nombre, correo, clave, confirmarClave | 3 a 40; email; mínimo 8 con letra y número; `refine` iguales | ver `authSchema.js` | Supabase Auth |
| Contacto y feedback | Contacto | nombre, correo, celular, tipo, calificacion, mensaje, aceptaTerminos | ver `contactoSchema.js` | ver esquema | `Alert` |
| Filtros | Buscar, Mapa, Jugadores | texto, tcg, servicio | sin validación (filtros) | - | lectura |

Esquemas en `src/schemas/`: `cartaSchema.js`, `tiendaSchema.js`, `perfilSchema.js`, `authSchema.js`, `contactoSchema.js`.
Los errores del servidor se muestran con `Alert` (publicar, tienda, perfil) o con `errors.root.servidor` (login y registro).
