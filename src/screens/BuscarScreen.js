import { useMemo } from "react";
import { View, FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { selectCartas } from "../store/cartasSlice";
import { TCGS, TCG_LABELS } from "../schemas/cartaSchema";
import CartaCard from "../components/CartaCard";
import FormField from "../components/FormField";
import ChipSelectField from "../components/ChipSelectField";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme";

const OPCIONES = ["todos", ...TCGS];
const ETIQUETAS = { todos: "Todos", ...TCG_LABELS };

export default function BuscarScreen() {
  const { control } = useForm({ defaultValues: { texto: "", tcg: "todos" } }); // filtros, sin validación
  const [texto, tcg] = useWatch({ control, name: ["texto", "tcg"] });
  const cartas = useSelector(selectCartas);
  const navigation = useNavigation();

  const resultados = useMemo(() => {
    const q = (texto ?? "").trim().toLowerCase();
    return cartas.filter((c) => {
      if (tcg && tcg !== "todos" && c.tcg !== tcg) return false;
      if (!q) return true;
      return [c.titulo, c.descripcion, c.ubicacion, c.vendedor?.nombre].some((t) => t?.toLowerCase().includes(q));
    });
  }, [texto, tcg, cartas]);

  // Detalle vive en el stack de InicioTab: se navega anidado con el id
  const abrir = (id) =>
    navigation.navigate("InicioTab", { screen: "Detalle", params: { id }, initial: false });

  return (
    <View style={styles.container}>
      <FormField control={control} name="texto" placeholder="Buscar carta, zona o vendedor" returnKeyType="search" />
      <ChipSelectField control={control} name="tcg" label="TCG" opciones={OPCIONES} etiquetas={ETIQUETAS} />
      <FlatList
        data={resultados}
        keyExtractor={(c) => c.id}
        contentContainerStyle={resultados.length ? { gap: 12, paddingTop: 4 } : { flex: 1 }}
        renderItem={({ item }) => <CartaCard carta={item} onPress={() => abrir(item.id)} />}
        ListEmptyComponent={<EmptyState title="Sin resultados" description="Prueba con otro nombre de carta o TCG" />}
      />
    </View>
  );
}

const styles = StyleSheet.create({ container: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.bg } });
