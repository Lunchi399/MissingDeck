// Paleta inspirada en mesas de juego de cartas: fondo nocturno, pergamino y dorado
export const colors = {
  bg: "#0D0F1E",
  surface: "#171A33",
  surfaceAlt: "#1F2347",
  card: "#171A33", // alias de surface
  border: "#34386B",
  text: "#F3EFE0", // pergamino
  muted: "#9A9CB8",
  primary: "#E2B53D", // dorado
  onPrimary: "#1B1405",
  accent: "#7C5CFF", // arcano
  danger: "#E5484D",
  success: "#3DD68C",
};

export const fonts = { titulo: "Cinzel_700Bold" };

// Color de acento por juego
export const tcgColors = {
  riftbound: "#3AA6D8",
  yugioh: "#9B6BFF",
  magic: "#E07B39",
  pokemon: "#F2C94C",
  otro: "#9A9CB8",
};

export const estados = {
  disponible: { label: "Disponible", color: "#3DD68C" },
  en_negociacion: { label: "En negociación", color: "#F5A524" },
  cerrada: { label: "Vendida / Intercambiada", color: "#9A9CB8" },
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };
export const typography = { caption: { fontSize: 12 } };

// Opciones de cabecera compartidas por todos los navigators
export const headerOpts = {
  headerStyle: { backgroundColor: colors.surface },
  headerTintColor: colors.primary,
  headerTitleStyle: { fontFamily: fonts.titulo, color: colors.text },
  contentStyle: { backgroundColor: colors.bg },
};