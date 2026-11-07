import { View, Text, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { selectPendientes, selectTotal } from "../store/reportesSlice";
import { useSesion } from "../context/SesionContext";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function PerfilScreen() {
  const pendientes = useSelector(selectPendientes);
  const total = useSelector(selectTotal);
  const { usuario, cerrarSesion } = useSesion();
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hola, {usuario.nombre}</Text>
      <Text style={styles.desc}>{usuario.correo}</Text>
      <Text style={styles.stats}>
        Tienes {pendientes} cartas disponibles de {total} publicadas
      </Text>
      <PrimaryButton title="Publicar carta" onPress={() => navigation.navigate("CrearReporte")} />
      <PrimaryButton variant="outline" title="Contacto y feedback" onPress={() => navigation.navigate("Contacto")} />
      <PrimaryButton variant="outline" title="Acerca de la app" onPress={() => navigation.navigate("AcercaDe")} />
      <PrimaryButton variant="danger" title="Cerrar sesión" onPress={cerrarSesion} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, gap: 12, justifyContent: "center", backgroundColor: colors.bg },
  title: { fontSize: 26, fontWeight: "800", color: colors.text },
  desc: { color: colors.muted },
  stats: { fontSize: 16, marginVertical: 12, color: colors.text },
});
