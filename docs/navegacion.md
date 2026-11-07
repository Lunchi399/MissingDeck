# Mapa de navegación - MissingCard
## Estructura de navigators

```
RootStack (native-stack, API estática)
├── [if estaLogueado]
│   ├── Main ........ Tabs (bottom-tabs, headerShown: false)
│   │   ├── InicioTab ... InicioStack ("Mercado")
│   │   │   ├── Inicio ...... InicioScreen   (cartas publicadas)
│   │   │   └── Detalle ..... DetalleScreen  (param: id)
│   │   ├── BuscarTab ... BuscarScreen
│   │   └── PerfilTab ... PerfilScreen ("Mi perfil")
│   ├── CrearReporte . CrearReporteScreen (modal "Publicar carta")
│   ├── Contacto ..... ContactoScreen ("Contacto y feedback")
│   └── AcercaDe ..... AcercaDeScreen (maqueta)
└── [if !estaLogueado]
    └── Login ........ LoginScreen
```

## Pantallas

| Ruta | Navigator | Se llega desde | Params | Qué muestra |
|------|-----------|----------------|--------|-------------|
| `Login` | RootStack (sin sesión) | Arranque / cerrar sesión | - | Ingreso de prueba con correo |
| `Inicio` | InicioStack (tab Mercado) | Tras login; tab Mercado | - | Lista de cartas en venta o intercambio + botón `+` para publicar |
| `Detalle` | InicioStack (tab Mercado) | Inicio, Buscar | `id: string` | Carta, detalles, estado (disponible / en negociación / vendida o intercambiada), eliminar. Título dinámico y `headerRight` compartir |
| `BuscarTab` | Tabs | Tab Buscar | - | Buscador por carta, TCG o ubicación (filtro local) |
| `PerfilTab` | Tabs | Tab Mi perfil | - | Usuario, cartas disponibles/publicadas, publicar carta, acerca de, cerrar sesión |
| `CrearReporte` | RootStack (modal) | Header de Mercado, Mi perfil | - | Formulario RHF + Zod: nombre, detalles, TCG, precio, zona, intercambio |
| `Contacto` | RootStack | Mi perfil | - | Formulario de contacto y feedback (nombre, correo, celular, tipo, calificación, mensaje, términos) |
| `AcercaDe` | RootStack | Mi perfil | - | Maqueta con `Placeholder` |

## Flujo
`Login → Mercado → Detalle(id)`; `Mercado → Publicar carta → (goBack) → Mercado`; `Buscar → Detalle(id)` (navegación anidada `InicioTab > Detalle`); `Mi perfil → Contacto y feedback`; `Mi perfil → Acerca de`; `Mi perfil → Cerrar sesión → Login`. Todas las pantallas permiten volver con el botón atrás del sistema.

## Pantallas futuras (fuera de este alcance)
Perfil público de otro jugador, búsqueda por TCG y mapa de jugadores cercanos, chat o propuesta de intercambio.
