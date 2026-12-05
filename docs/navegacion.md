# Mapa de navegación - TCG Trade

## Contexto
Plataforma para que la comunidad de **Riftbound, Yu-Gi-Oh!, Magic y Pokémon** publique, venda e intercambie cartas, encuentre tiendas en un mapa en tiempo real y ubique a otros jugadores por TCG o distrito.

## Estructura de navigators

```
App
├── estado "cargando" ........ SplashScreen (restaurando la sesión)
└── Navigation → RootStack (native-stack, API estática)
    ├── [if conSesion]
    │   ├── Main ........ Tabs (bottom-tabs, headerShown: false)
    │   │   ├── InicioTab ....... InicioStack ("Mercado")
    │   │   │   ├── Inicio ...... InicioScreen   (cartas en venta e intercambio)
    │   │   │   └── Detalle ..... DetalleScreen  (param: id)
    │   │   ├── MapaTab ......... MapaStack ("Mapa")
    │   │   │   ├── Mapa ........ MapaScreen     (ubicación en tiempo real + tiendas)
    │   │   │   └── Tienda ...... TiendaScreen   (param: id)
    │   │   ├── BuscarTab ....... BuscarScreen
    │   │   ├── JugadoresTab .... JugadoresStack ("Jugadores")
    │   │   │   ├── Jugadores ... JugadoresScreen
    │   │   │   └── Jugador ..... JugadorScreen  (param: id)
    │   │   └── PerfilTab ....... PerfilScreen ("Mi perfil")
    │   ├── CrearCarta ..... CrearCartaScreen (modal "Publicar carta")
    │   ├── SugerirTienda .. SugerirTiendaScreen (modal "Agregar tienda")
    │   ├── MisCartas ...... MisCartasScreen ("Mis publicaciones")
    │   ├── EditarPerfil ... EditarPerfilScreen
    │   ├── Contacto ....... ContactoScreen ("Contacto y feedback")
    │   └── AcercaDe ....... AcercaDeScreen (maqueta)
    └── [if sinSesion]
        ├── Login ........ LoginScreen
        └── Registro ..... RegistroScreen
```

## Pantallas

| Ruta | Navigator | Se llega desde | Params | Qué muestra |
|------|-----------|----------------|--------|-------------|
| `Login` | RootStack (sinSesion) | Arranque sin sesión, logout | - | Correo y contraseña; error único de credenciales |
| `Registro` | RootStack (sinSesion) | Login | - | Nombre, correo, contraseña y confirmación |
| `Inicio` | InicioStack (tab Mercado) | Tras iniciar sesión | - | Cartas de todos los jugadores (cargando, error, vacío, datos), actualizadas en tiempo real; botón `+` para publicar |
| `Detalle` | InicioStack (tab Mercado) | Inicio, Buscar, Jugador, Mis publicaciones | `id: string` | Carta y vendedor. Ajena: "Contactar por WhatsApp". Propia: cambiar estado y eliminar. Título dinámico y `headerRight` compartir |
| `Mapa` | MapaStack (tab Mapa) | Tab Mapa | - | Mapa que inicia en tu ubicación (o Lima), te sigue en tiempo real y marca las tiendas; filtros por TCG y servicio; botón `+` para agregar tienda |
| `Tienda` | MapaStack (tab Mapa) | Globo de un marcador | `id: string` | Dirección, horario, servicios (se juega / compran / venden), TCG, verificada o no, "Cómo llegar". Título dinámico |
| `BuscarTab` | Tabs | Tab Buscar | - | Búsqueda de cartas por texto y TCG |
| `Jugadores` | JugadoresStack (tab Jugadores) | Tab Jugadores | - | Jugadores filtrables por TCG y nombre o distrito |
| `Jugador` | JugadoresStack | Jugadores | `id: string` | Perfil, TCG que juega, sus cartas y contacto por WhatsApp |
| `PerfilTab` | Tabs | Tab Mi perfil | - | Datos propios, accesos y cerrar sesión |
| `CrearCarta` | RootStack (modal) | Header de Mercado, Mi perfil | - | Formulario de publicación |
| `SugerirTienda` | RootStack (modal) | Header del Mapa, Mi perfil | - | Formulario de tienda con ubicación actual |
| `MisCartas` | RootStack | Mi perfil | - | Solo mis publicaciones |
| `EditarPerfil` | RootStack | Mi perfil | - | Nombre, distrito, TCG que juegas, WhatsApp |
| `Contacto` | RootStack | Mi perfil | - | Contacto y feedback |
| `AcercaDe` | RootStack | Mi perfil | - | Maqueta con `Placeholder` |

## Flujos principales
- **Vender o intercambiar:** `Mercado → + → Publicar carta → Mercado`; otro jugador abre `Detalle → Contactar por WhatsApp`.
- **Encontrar una tienda:** `Mapa (tu ubicación) → filtrar por TCG y servicio → marcador → Tienda → Cómo llegar`.
- **Ubicar jugadores:** `Jugadores → filtrar por TCG → Jugador → sus cartas o WhatsApp`.
- **Sin sesión:** `Login ⇄ Registro`; al autenticarse el grupo cambia solo (sin `navigate()`).

## Nota sobre web
`react-native-maps` no funciona en web: ahí se muestra el mapa base de OpenStreetMap y la lista de tiendas (`MapaTiendas.web.js`). Los marcadores en tiempo real están en la app móvil.
