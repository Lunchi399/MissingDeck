import { Pressable, Text, View, StyleSheet } from "react-native";
import EstadoBadge from "./EstadoBadge";
import ImagenCarta from "./ImagenCarta";
import useReferencias from "../hooks/useReferencias";
import { colors, tcgColors } from "../theme";
import { TCG_LABELS } from "../schemas/cartaSchema";

export const formatearFecha = (iso) =>
  new Date(iso).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" });

export const textoPrecio = (c) => (c.precio != null ? `S/ ${c.precio}` : "Solo canje");

export const resumenCarta = (c) =>
  [TCG_LABELS[c.tcg], c.ubicacion, textoPrecio(c)].filter(Boolean).join(" · ");

export default function CartaCard({ carta, onPress }) {
  const refs = useReferencias();
  const uri = carta.fotoUrl ?? refs[carta.tcg] ?? null;
  const color = tcgColors[carta.tcg] ?? colors.muted;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${carta.titulo}, ${resumenCarta(carta)}`}
      style={({ pressed }) => [styles.card, { borderLeftColor: color, opacity: pressed ? 0.9 : 1 }]}
    >
      <View>
        <ImagenCarta uri={uri} tcg={carta.tcg} style={styles.thumb} />
        {!carta.fotoUrl && <Text style={styles.ref}>REF.</Text>}
      </View>
      <View style={styles.info}>
        <EstadoBadge estado={carta.estado} />
        <Text style={styles.title} numberOfLines={2}>{carta.titulo}</Text>
        <Text style={styles.meta} numberOfLines={1}>
          {[TCG_LABELS[carta.tcg], carta.ubicacion].filter(Boolean).join(" · ")}
        </Text>
        <Text style={styles.precio}>{textoPrecio(carta)}{carta.aceptaIntercambio && carta.precio != null ? " · acepta canje" : ""}</Text>
        <Text style={styles.date}>Por {carta.vendedor?.nombre ?? "Jugador"} · {formatearFecha(carta.creadoEn)}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row", gap: 12, padding: 10, borderRadius: 14,
    backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderLeftWidth: 5,
  },
  thumb: { width: 72, height: 100 },
  ref: { position: "absolute", bottom: 4, left: 4, fontSize: 9, fontWeight: "800", color: colors.text, backgroundColor: "#000A", paddingHorizontal: 4, borderRadius: 4 },
  info: { flex: 1, gap: 4 },
  title: { fontSize: 16, fontWeight: "700", color: colors.text },
  meta: { color: colors.muted },
  precio: { color: colors.primary, fontWeight: "800" },
  date: { fontSize: 12, color: colors.muted },
});