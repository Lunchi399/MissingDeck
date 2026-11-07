import { View, Text, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { colors } from "../theme";

export default function EmptyState({ title, description }) {
  return (
    <View style={styles.container}>
      <Ionicons name="file-tray-outline" size={48} color={colors.muted} />
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.desc}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 8 },
  title: { fontSize: 18, fontWeight: "600", color: colors.text },
  desc: { color: colors.muted, textAlign: "center" },
});
