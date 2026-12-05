import { FlatList, View, Text, ActivityIndicator, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { cargarCartas, selectCartas, selectEstadoCartas } from "../store/cartasSlice";
import CartaCard from "../components/CartaCard";
import EmptyState from "../components/EmptyState";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function InicioScreen() {
  const cartas = useSelector(selectCartas);
  const estado = useSelector(selectEstadoCartas);
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const recargar = () => dispatch(cargarCartas());

  if (estado === "cargando" && cartas.length === 0) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (estado === "error" && cartas.length === 0) {
    return (
      <View style={styles.centro}>
        <Text style={styles.error}>No pudimos cargar el mercado. Revisa tu conexión.</Text>
        <PrimaryButton title="Reintentar" onPress={recargar} />
      </View>
    );
  }

  return (
    <FlatList
    
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={cartas.length ? styles.list : { flex: 1 }}
      data={cartas}
      keyExtractor={(c) => c.id}
      refreshing={estado === "cargando"}
      onRefresh={recargar}
      renderItem={({ item }) => (
        <CartaCard carta={item} onPress={() => navigation.navigate("Detalle", { id: item.id })} />
      )}
      ListEmptyComponent={
        <EmptyState
          title="Aún no hay cartas publicadas"
          description="Sé el primero en vender o intercambiar una carta."
          accion={{ titulo: "Publicar carta", onPress: () => navigation.navigate("CrearCarta") }}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, gap: 12 },
  centro: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.bg },
  error: { color: colors.text, textAlign: "center" },
});
