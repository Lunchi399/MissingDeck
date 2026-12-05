# TCG Trade

Aplicación móvil (React Native + Expo) para la comunidad de jugadores de TCG de **Riftbound, Yu-Gi-Oh!, Magic y Pokémon**.

## Qué problema resuelve
Los jugadores no tienen una plataforma para **vender o intercambiar sus cartas**, ni una forma sencilla de **encontrar tiendas** donde jugar, comprar y vender, ni de **ubicar a otros jugadores** por TCG o distrito.

## Funciones
- **Mercado:** publicar cartas para vender o intercambiar, ver las de todos y contactar al dueño por WhatsApp. Se actualiza en tiempo real.
- **Mapa en tiempo real:** inicia en tu ubicación (o en Lima, Perú, si no das permiso), sigue tu posición y marca las tiendas con filtros por TCG y por servicio (se juega, compran cartas, venden cartas). Cada marcador abre el detalle con "Cómo llegar".
- **Agregar tiendas:** cualquier jugador puede sugerir una; aparece como "sin verificar".
- **Jugadores:** busca jugadores por TCG o distrito y mira sus cartas.
- **Perfil:** nombre, distrito, TCG que juegas y WhatsApp (opcional).
- **Cuenta:** registro, login y sesión persistente con Supabase Auth.

## Tecnologías
React Native, Expo, React Navigation 7 (API estática), Redux Toolkit, React Hook Form + Zod, `react-native-maps`, `expo-location`, **Supabase** (Auth, PostgreSQL con RLS y Realtime).

## Cómo ejecutarlo
Ver `INSTALAR.md`. Documentación en `docs/`:
`navegacion.md`, `estado.md`, `formularios.md`, `autenticacion.md`, `datos-supabase.md`.
