import { Pressable, Text, StyleSheet } from "react-native";
import { colors } from "../theme";

export default function PrimaryButton({ title, onPress, variant = "primary", disabled = false }) {
  const bg = variant === "danger" ? colors.danger : variant === "outline" ? "transparent" : colors.primary;
  const fg = variant === "outline" ? colors.primary : "#fff";
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={[styles.btn, { backgroundColor: bg, opacity: disabled ? 0.45 : 1 }, variant === "outline" && styles.outline]}
    >
      <Text style={[styles.label, { color: fg }]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { padding: 14, borderRadius: 12, alignItems: "center" },
  outline: { borderWidth: 1.5, borderColor: colors.primary },
  label: { fontWeight: "600", fontSize: 15 },
});
