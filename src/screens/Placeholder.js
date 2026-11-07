import { View, Text, Pressable, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../theme";

export default function Placeholder({ title, description, links = [] }) {
  const navigation = useNavigation();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {links.map(({ label, to, params }) => (
        <Pressable key={label} style={styles.btn} onPress={() => navigation.navigate(to, params)}>
          <Text style={styles.btnLabel}>{label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, justifyContent: "center", backgroundColor: colors.bg },
  title: { fontSize: 24, fontWeight: "bold" },
  description: { fontSize: 16, opacity: 0.7, marginBottom: 12 },
  btn: { padding: 14, borderRadius: 12, backgroundColor: colors.primary, alignItems: "center" },
  btnLabel: { color: "#fff", fontWeight: "600" },
});
