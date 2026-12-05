import { View, Text, StyleSheet } from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import PrimaryButton from "./PrimaryButton";
import { colors, fonts } from "../theme";

// accion: { titulo, onPress } opcional (siempre ofrece un siguiente paso)
export default function EmptyState({ title, description, icono = "albums-outline", accion }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icono} size={56} color={colors.primary} />
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.desc}>{description}</Text> : null}
      {accion ? <PrimaryButton title={accion.titulo} onPress={accion.onPress} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 10 },
  title: { fontSize: 18, color: colors.text, fontFamily: fonts.titulo, textAlign: "center" },
  desc: { color: colors.muted, textAlign: "center", marginBottom: 6 },
});