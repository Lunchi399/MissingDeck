// Región de respaldo (Lima, Perú) si el usuario no da permiso de ubicación
export const REGION_LIMA = {
  latitude: -12.0464,
  longitude: -77.0428,
  latitudeDelta: 0.22,
  longitudeDelta: 0.22,
};

export const SERVICIOS_LABELS = {
  todos: "Todos",
  juegan: "Se juega",
  compran: "Compran cartas",
  venden: "Venden cartas",
};

export const tieneServicio = (t, servicio) =>
  servicio === "todos" ||
  (servicio === "juegan" && t.seJuega) ||
  (servicio === "compran" && t.compraCartas) ||
  (servicio === "venden" && t.vendeCartas);

export const linkComoLlegar = (t) =>
  `https://www.google.com/maps/dir/?api=1&destination=${t.lat},${t.lng}`;

// Distancia en km entre dos puntos { latitude, longitude } y { lat, lng } (fórmula de Haversine)
export function distanciaKm(desde, hacia) {
  const rad = (g) => (g * Math.PI) / 180;
  const R = 6371;
  const dLat = rad(hacia.lat - desde.latitude);
  const dLng = rad(hacia.lng - desde.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(desde.latitude)) * Math.cos(rad(hacia.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const ESTILO_MAPA_OSCURO = [
  { elementType: "geometry", stylers: [{ color: "#1a1d3a" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#9a9cb8" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#0d0f1e" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#2a2f5c" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#3a3f78" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0a1330" }] },
  { featureType: "poi", elementType: "geometry", stylers: [{ color: "#1f2347" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#16301f" }] },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
];
