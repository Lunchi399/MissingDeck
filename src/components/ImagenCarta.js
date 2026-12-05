import { useEffect, useState } from "react";
import { Image, View, Text, StyleSheet } from "react-native";
import { TCG_LABELS } from "../schemas/cartaSchema";
import { colors, tcgColors } from "../theme";

// Muestra una imagen; si no hay o falla la carga, un marco con el color del TCG
export default function ImagenCarta({ uri, tcg, style, accessibilityLabel }) {
  const [fallo, setFallo] = useState(false);
  useEffect(() => setFallo(false), [uri]);
  const color = tcgColors[tcg] ?? colors.muted;

  if (!uri || fallo) {
    return (
      <View style={[styles.placeholder, { borderColor: color }, style]} accessibilityLabel={accessibilityLabel}>
        <Text style={[styles.texto, { color }]}>{(TCG_LABELS[tcg] ?? "TCG").slice(0, 3).toUpperCase()}</Text>
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      style={[{ borderRadius: 8, backgroundColor: colors.surfaceAlt }, style]}
      resizeMode="cover"
      onError={() => setFallo(true)}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

const styles = StyleSheet.create({
  placeholder: { borderWidth: 2, borderRadius: 8, backgroundColor: colors.surfaceAlt, alignItems: "center", justifyContent: "center" },
  texto: { fontWeight: "800", fontSize: 16 },
});