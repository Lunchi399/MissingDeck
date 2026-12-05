import { View, Text, StyleSheet } from "react-native";
import { estados } from "../theme";

export default function EstadoBadge({ estado }) {
  const e = estados[estado] ?? { label: estado, color: "#888" };
  return (
    <View style={[styles.badge, { backgroundColor: e.color + "26", borderColor: e.color }]}>
      <Text style={[styles.text, { color: e.color }]}>{e.label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, borderWidth: 1 },
  text: { fontSize: 11, fontWeight: "700" },
});
