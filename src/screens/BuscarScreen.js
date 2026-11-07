import { useMemo } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { selectReportes } from "../store/reportesSlice";
import { TCG_LABELS } from "../schemas/cartaSchema";
import ReporteCard from "../components/ReporteCard";
import FormField from "../components/FormField";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme";

export default function BuscarScreen() {
  const { control } = useForm({ defaultValues: { texto: "" } }); // filtro, sin validación
  const texto = useWatch({ control, name: "texto" });
  const reportes = useSelector(selectReportes);
  const navigation = useNavigation();

  const resultados = useMemo(() => {
    const q = (texto ?? "").trim().toLowerCase();
    if (!q) return reportes;
    return reportes.filter((r) =>
      [r.titulo, r.descripcion, TCG_LABELS[r.tcg], r.ubicacion].some((t) => t?.toLowerCase().includes(q))
    );
  }, [texto, reportes]);

  // Detalle vive en el stack de InicioTab: se navega anidado con el id
  const abrir = (id) =>
    navigation.navigate("InicioTab", { screen: "Detalle", params: { id }, initial: false });

  return (
    <View style={styles.container}>
      <FormField control={control} name="texto" placeholder="Buscar carta, TCG o ubicación" returnKeyType="search" />
      <FlatList
        data={resultados}
        keyExtractor={(r) => r.id}
        contentContainerStyle={resultados.length ? { gap: 12, paddingTop: 12 } : { flex: 1 }}
        renderItem={({ item }) => <ReporteCard reporte={item} onPress={() => abrir(item.id)} />}
        ListEmptyComponent={<EmptyState title="Sin resultados" description="Prueba con otro nombre de carta o TCG" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16, backgroundColor: colors.bg } });
