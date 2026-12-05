import { Pressable, Text, ActivityIndicator, View, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function PrimaryButton({ title, onPress, variant = "primary", disabled = false, loading = false }) {
  const bg = variant === "danger" ? colors.danger : variant === "outline" ? "transparent" : colors.primary;
  const fg = variant === "outline" ? colors.primary : variant === "danger" ? "#fff" : colors.onPrimary;
  const inactivo = disabled || loading;
  return (
    <Pressable
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: inactivo, busy: loading }}
      style={({ pressed }) => [
        styles.btn,
        { backgroundColor: bg, opacity: inactivo ? 0.5 : pressed ? 0.85 : 1 },
        variant === "outline" && styles.outline,
      ]}
    >
      <View style={styles.fila}>
        {loading ? <ActivityIndicator size="small" color={fg} /> : null}
        <Text style={[styles.label, { color: fg }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { minHeight: 48, paddingHorizontal: 16, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  outline: { borderWidth: 1.5, borderColor: colors.primary },
  fila: { flexDirection: "row", alignItems: "center", gap: 8 },
  label: { fontWeight: "700", fontSize: 15 },
});