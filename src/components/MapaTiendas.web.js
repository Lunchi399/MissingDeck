import { createElement } from "react";
import { ScrollView, Pressable, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

// react-native-maps no funciona en web: se muestra el mapa base (OpenStreetMap) y la lista de tiendas
export default function MapaTiendas({ tiendas, regionInicial, onSelect }) {
  const d = 0.08;
  const { latitude: lat, longitude: lng } = regionInicial;
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - d}%2C${lat - d}%2C${lng + d}%2C${lat + d}&layer=mapnik`;
  return (
    <ScrollView contentContainerStyle={styles.lista}>
      {createElement("iframe", { src, title: "Mapa", style: { border: 0, width: "100%", height: 260, borderRadius: 12 } })}
      <Text style={styles.nota}>Los marcadores en tiempo real están disponibles en la app móvil (Expo Go).</Text>
      {tiendas.map((t) => (
        <Pressable key={t.id} style={styles.item} onPress={() => onSelect(t.id)}>
          <Text style={styles.nombre}>{t.nombre}{t.km != null ? ` · ${t.km.toFixed(1)} km` : ""}</Text>
          <Text style={styles.sub}>{t.distrito} · {t.direccion}</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  lista: { padding: 12, gap: 10 },
  nota: { color: colors.muted, fontSize: 12 },
  item: { backgroundColor: colors.card, borderRadius: 12, padding: 12, borderWidth: 1, borderColor: colors.border },
  nombre: { fontWeight: "700", color: colors.text },
  sub: { color: colors.muted },
});
