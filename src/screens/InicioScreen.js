import { FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { selectReportes } from "../store/reportesSlice";
import ReporteCard from "../components/ReporteCard";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme";

export default function InicioScreen() {
  const reportes = useSelector(selectReportes);
  const navigation = useNavigation();

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={reportes.length ? styles.list : { flex: 1 }}
      data={reportes}
      keyExtractor={(r) => r.id}
      renderItem={({ item }) => (
        <ReporteCard reporte={item} onPress={() => navigation.navigate("Detalle", { id: item.id })} />
      )}
      ListEmptyComponent={
        <EmptyState title="Aún no hay cartas publicadas" description="Toca + para publicar tu primera carta" />
      }
    />
  );
}

const styles = StyleSheet.create({ list: { padding: 16, gap: 12 } });
