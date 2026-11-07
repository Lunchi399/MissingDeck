import { View, Text, StyleSheet } from "react-native";
import { estados } from "../theme";

export default function EstadoBadge({ estado }) {
  const e = estados[estado] ?? { label: estado, color: "#888" };
  return (
    <View style={[styles.badge, { backgroundColor: e.color + "22" }]}>
      <Text style={[styles.text, { color: e.color }]}>{e.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  text: { fontSize: 12, fontWeight: "700" },
});
