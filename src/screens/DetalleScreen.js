import { useEffect } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import Ionicons from "@expo/vector-icons/Ionicons";
import { selectReportePorId, cambiarEstado, eliminarReporte } from "../store/reportesSlice";
import { formatearFecha, resumenCarta } from "../components/ReporteCard";
import EstadoBadge from "../components/EstadoBadge";
import EmptyState from "../components/EmptyState";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function DetalleScreen() {
  const { id } = useRoute().params;
  const reporte = useSelector(selectReportePorId(id));
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // Título dinámico + botón compartir en el header
  useEffect(() => {
    navigation.setOptions({
      title: reporte ? `Carta · ${reporte.titulo.slice(0, 22)}…` : "Carta",
      headerRight: () => (
        <Pressable onPress={() => console.log("compartir", id)} hitSlop={10}>
          <Ionicons name="share-outline" size={24} color={colors.text} />
        </Pressable>
      ),
    });
  }, [navigation, id, reporte?.titulo]);

  if (!reporte) return <EmptyState title="Esta publicación ya no existe" />;

  return (
    <View style={styles.container}>
      <EstadoBadge estado={reporte.estado} />
      <Text style={styles.title}>{reporte.titulo}</Text>
      <Text style={styles.desc}>{reporte.descripcion || "Sin detalles"}</Text>
      {resumenCarta(reporte) ? <Text style={styles.desc}>{resumenCarta(reporte)}</Text> : null}
      {reporte.aceptaIntercambio ? <Text style={styles.desc}>Acepta intercambios</Text> : null}
      <Text style={styles.meta}>ID: {id} · Publicada el {formatearFecha(reporte.creadoEn)}</Text>

      <Text style={styles.section}>Estado de la publicación</Text>
      {reporte.estado !== "pendiente" && (
        <PrimaryButton variant="outline" title="Marcar como disponible" onPress={() => dispatch(cambiarEstado({ id, estado: "pendiente" }))} />
      )}
      {reporte.estado !== "en_proceso" && (
        <PrimaryButton variant="outline" title="Marcar en negociación" onPress={() => dispatch(cambiarEstado({ id, estado: "en_proceso" }))} />
      )}
      {reporte.estado !== "resuelto" && (
        <PrimaryButton title="Marcar como vendida / intercambiada" onPress={() => dispatch(cambiarEstado({ id, estado: "resuelto" }))} />
      )}

      <PrimaryButton
        title="Eliminar publicación"
        variant="danger"
        onPress={() => {
          dispatch(eliminarReporte(id));
          navigation.goBack();
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.bg },
  title: { fontSize: 22, fontWeight: "800", color: colors.text },
  desc: { fontSize: 16, color: colors.text },
  meta: { color: colors.muted, fontSize: 12 },
  section: { fontWeight: "700", marginTop: 12, color: colors.text },
});
