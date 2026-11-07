# Inventario de formularios - TCG Trade

Todos los formularios usan `react-hook-form` + `zod` (`zodResolver`), con `mode: "onBlur"` y `reValidateMode: "onChange"`. Ningún campo usa `useState` ni validaciones manuales con `if`. Los inputs se conectan a RHF en `FormField` (texto) y en los wrappers `ChipSelectField`, `SwitchField` y `StarRatingField` (cada uno envuelve un `Controller`).

> Equivalencia con el código: *reporte* (slice `report`) = publicación de carta.

| Formulario | Pantalla | Campo | Regla | Mensaje de error | Destino |
|------------|----------|-------|-------|------------------|---------|
| Publicar carta | CrearReporte | titulo | texto, 3 a 60 caracteres | "El nombre debe tener al menos 3 caracteres" / "El nombre no puede pasar de 60 caracteres" | slice `report` |
| Publicar carta | CrearReporte | descripcion | texto, máximo 300 | "Máximo 300 caracteres" | slice `report` |
| Publicar carta | CrearReporte | tcg | una de: pokemon, magic, yugioh, otro | "Elige el TCG de la carta" | slice `report` |
| Publicar carta | CrearReporte | precio | vacío (solo canje) o número con hasta 2 decimales (regex) | "Precio inválido (ej: 45 o 45.50)" | slice `report` (se guarda como `number` o `null`) |
| Publicar carta | CrearReporte | ubicacion | texto, mínimo 3 | "Indica tu distrito o zona" | slice `report` |
| Publicar carta | CrearReporte | aceptaIntercambio | boolean | - | slice `report` |
| Publicar carta | CrearReporte | (regla cruzada) | `superRefine`: sin precio debe aceptar intercambios | "Indica un precio o acepta intercambios" (en `precio`) | - |
| Login | Login | correo | email válido | "Ingresa un correo válido" | `SesionContext` |
| Login | Login | clave | mínimo 8 caracteres | "Mínimo 8 caracteres" | `SesionContext` (solo el correo; autenticación real en S12) |
| Contacto y feedback | Contacto | nombre | texto, mínimo 3 | "Escribe tu nombre completo" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | correo | email válido | "Ingresa un correo válido" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | celular | regex `^9\d{8}$` | "El celular debe tener 9 dígitos y empezar con 9" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | tipo | uno de: sugerencia, error, consulta, denuncia | "Elige el tipo de mensaje" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | calificacion | number entero de 1 a 5 | "Toca una estrella" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | mensaje | texto, 10 a 500 caracteres | "Cuéntanos un poco más (mínimo 10 caracteres)" / "Máximo 500 caracteres" | `Alert` (API en S11) |
| Contacto y feedback | Contacto | aceptaTerminos | boolean + `refine` (debe ser true) | "Debes aceptar el uso de tus datos para responderte" | `Alert` (API en S11) |
| Filtro de búsqueda | Buscar | texto | sin validación (filtro en vivo con `useWatch`) | - | filtra el slice `report` (solo lectura) |

## Formularios de este lab

1. Publicar carta (requisito 5): `CrearReporte`, esquema `src/schemas/cartaSchema.js` 
2. Contacto y feedback (requisito 6): `Contacto`, esquema `src/schemas/contactoSchema.js`, accesible desde Mi perfil 
3. Login (migrado a RHF para no dejar `useState` por campo): `src/schemas/loginSchema.js` 
4. Filtro de búsqueda (RHF sin esquema) 

## Cobertura de reglas entre esquemas
min/max de longitud (carta, contacto, login), email (login, contacto), regex (celular, precio), enum (tcg, tipo), number (calificacion), boolean (aceptaIntercambio, aceptaTerminos), `refine` (aceptaTerminos) y `superRefine` (precio o intercambio).

## Experiencia de uso
`returnKeyType="next"` + `onSubmitEditing` con refs hacia el siguiente campo; el último campo envía con `returnKeyType="send"`. `keyboardType`/`autoCapitalize` por campo (`email-address`, `number-pad`, `decimal-pad`). `KeyboardAvoidingView` en todos los formularios. Contacto confirma con `Alert` y `reset()`; Publicar carta hace `reset()` y `goBack()`. Los botones se deshabilitan con `isSubmitting`.
