import { Pressable, Text, StyleSheet } from "react-native";
import EstadoBadge from "./EstadoBadge";
import { colors } from "../theme";
import { TCG_LABELS } from "../schemas/cartaSchema";

export const resumenCarta = (r) =>
  [TCG_LABELS[r.tcg], r.ubicacion, r.precio != null ? `S/ ${r.precio}` : r.tcg ? "Solo canje" : null]
    .filter(Boolean)
    .join(" · ");

export const formatearFecha = (iso) =>
  new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });

export default function ReporteCard({ reporte, onPress }) {
  return (
    <Pressable onPress={onPress} style={styles.card}>
      <EstadoBadge estado={reporte.estado} />
      <Text style={styles.title}>{reporte.titulo}</Text>
      <Text style={styles.desc} numberOfLines={1}>{resumenCarta(reporte) || reporte.descripcion}</Text>
      <Text style={styles.date}>{formatearFecha(reporte.creadoEn)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card, borderRadius: 14, padding: 14, gap: 6,
    borderWidth: 1, borderColor: colors.border,
  },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  desc: { color: colors.muted },
  date: { fontSize: 12, color: colors.muted },
});
