# Diseño y experiencia de usuario - TCG Trade

## Identidad visual
Tema oscuro inspirado en una mesa de juego de cartas: fondo nocturno, superficies tipo carta con marco, texto color pergamino y dorado como acento.

| Elemento | Valor |
|----------|-------|
| Fondo | `#0D0F1E` |
| Superficie (tarjetas, cabeceras) | `#171A33` |
| Borde | `#34386B` |
| Texto (pergamino) | `#F3EFE0` |
| Texto secundario | `#9A9CB8` |
| Acento principal (dorado) | `#E2B53D` (texto sobre dorado: `#1B1405`) |
| Acento secundario (arcano) | `#7C5CFF` |
| Estados | Disponible `#3DD68C`, En negociación `#F5A524`, Vendida/Intercambiada `#9A9CB8` |
| Peligro | `#E5484D` |

**Color por TCG** (borde de la tarjeta y marcos): Riftbound `#3AA6D8`, Yu-Gi-Oh! `#9B6BFF`, Magic `#E07B39`, Pokémon `#F2C94C`, Otro `#9A9CB8`.

**Tipografía:** títulos en *Cinzel Bold* (`@expo-google-fonts/cinzel`); texto de lectura con la fuente del sistema para máxima legibilidad.

Todo está centralizado en `src/theme.js` (colores, fuentes, `headerOpts`) y en el tema de navegación de `App.js`.

## Componentes con temática
- **Tarjeta de carta (`CartaCard`):** miniatura en proporción de carta (3:4), borde izquierdo con el color del TCG, precio en dorado y etiqueta "REF." si usa la imagen referencial.
- **Detalle:** la imagen se muestra enmarcada como una carta, con pie que aclara si es foto del vendedor o imagen referencial.
- **Mapa:** estilo oscuro; marcadores dorados (verificada) y grises (sin verificar).
- **Botones y chips:** dorado sólido (principal), contorno dorado (secundario) y rojo (peligro).

## Detalles de UX incluidos
- **Estados completos:** cargando, error con "Reintentar", vacío con acción ("Publicar carta") y datos, en Mercado, Mapa, Jugadores, Tienda y perfiles.
- **Pull to refresh** en Mercado y Jugadores; datos en tiempo real sin recargar a mano.
- **Formularios:** foco automático al siguiente campo, tecla "enviar" en el último, teclado adecuado por campo, el teclado no tapa el botón, errores bajo cada campo, botón deshabilitado con indicador de progreso mientras se envía, y los datos se conservan si falla el envío.
- **Imágenes:** foto desde cámara o galería con recorte 3:4, compresión, límite de 3 MB con mensaje claro, vista previa, opción de quitarla, y marco de respaldo si una imagen no carga. Mensaje específico mientras se sube ("Subiendo imagen y publicando...").
- **Acciones destructivas con confirmación:** eliminar una publicación pide confirmar.
- **Retroalimentación:** confirmación al publicar, al agregar una tienda y al guardar el perfil; mensajes de red comprensibles.
- **Permisos:** ubicación y cámara se piden en el momento de uso, con explicación y alternativa si se deniegan (el mapa abre en Lima).
- **Accesibilidad:** botones y chips con `accessibilityRole`, etiquetas y estado; áreas táctiles de al menos 44-48 px; contraste alto sobre fondo oscuro.
- **Sesión:** splash mientras se restaura la sesión y el botón atrás nunca vuelve al login tras ingresar.
