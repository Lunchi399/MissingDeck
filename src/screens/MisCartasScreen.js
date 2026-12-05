import { useMemo } from "react";
import { FlatList, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { selectCartas } from "../store/cartasSlice";
import { useSesion } from "../context/SesionContext";
import CartaCard from "../components/CartaCard";
import EmptyState from "../components/EmptyState";
import { colors } from "../theme";

export default function MisCartasScreen() {
  const cartas = useSelector(selectCartas);
  const { usuario } = useSesion();
  const navigation = useNavigation();
  const mias = useMemo(() => cartas.filter((c) => c.vendedor?.id === usuario?.id), [cartas, usuario?.id]);

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={mias.length ? styles.lista : { flex: 1 }}
      data={mias}
      keyExtractor={(c) => c.id}
      renderItem={({ item }) => (
        <CartaCard
          carta={item}
          onPress={() => navigation.navigate("Main", { screen: "InicioTab", params: { screen: "Detalle", params: { id: item.id }, initial: false } })}
        />
      )}
      ListEmptyComponent={
        <EmptyState
          title="Aún no tienes publicaciones"
          description="Publica tu primera carta para venderla o intercambiarla."
          accion={{ titulo: "Publicar carta", onPress: () => navigation.navigate("CrearCarta") }}
        />
      }
    />
  );
}

const styles = StyleSheet.create({ lista: { padding: 16, gap: 12 } });
