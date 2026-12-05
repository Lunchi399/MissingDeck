import { View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { colors,fonts } from "../theme";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>TCG Trade</Text>
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16, backgroundColor: colors.bg },
  title: { fontSize: 30, fontFamily: fonts.titulo, color: colors.primary },
});
