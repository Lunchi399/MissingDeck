import { useCallback, useEffect, useMemo } from "react";
import { View, Text, Linking, Alert, ActivityIndicator, FlatList, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { getJugador } from "../services/perfil";
import { selectCartas } from "../store/cartasSlice";
import { TCG_LABELS } from "../schemas/cartaSchema";
import useFetch from "../hooks/useFetch";
import CartaCard from "../components/CartaCard";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts } from "../theme";

export default function JugadorScreen() {
  const { id } = useRoute().params;
  const navigation = useNavigation();
  const cargar = useCallback(() => getJugador(id), [id]);
  const { data: jugador, loading, error, recargar } = useFetch(cargar);
  const cartas = useSelector(selectCartas);
  const suyas = useMemo(() => cartas.filter((c) => c.vendedor?.id === id), [cartas, id]);

  useEffect(() => {
    navigation.setOptions({ title: jugador?.nombre ?? "Jugador" });
  }, [navigation, jugador?.nombre]);

  if (loading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !jugador) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>No pudimos cargar este perfil.</Text>
        <PrimaryButton title="Reintentar" onPress={recargar} />
      </View>
    );
  }

  const contactar = () => {
    if (!jugador.whatsapp) {
      Alert.alert("Sin WhatsApp", "Este jugador aún no agregó un número de contacto.");
      return;
    }
    const msg = `Hola ${jugador.nombre}, te encontré en TCG Trade. ¿Intercambiamos cartas?`;
    Linking.openURL(`https://wa.me/51${jugador.whatsapp}?text=${encodeURIComponent(msg)}`);
  };

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={styles.lista}
      data={suyas}
      keyExtractor={(c) => c.id}
      ListHeaderComponent={
        <View style={{ gap: 8, marginBottom: 8 }}>
          <Text style={styles.title}>{jugador.nombre}</Text>
          <Text style={styles.texto}>{jugador.distrito ?? "Sin distrito"}</Text>
          <Text style={styles.texto}>
            Juega: {(jugador.tcgs ?? []).length ? jugador.tcgs.map((t) => TCG_LABELS[t] ?? t).join(", ") : "aún no indicó"}
          </Text>
          <PrimaryButton title="Contactar por WhatsApp" onPress={contactar} />
          <Text style={styles.section}>Sus cartas ({suyas.length})</Text>
        </View>
      }
      renderItem={({ item }) => (
        <CartaCard
          carta={item}
          onPress={() => navigation.navigate("InicioTab", { screen: "Detalle", params: { id: item.id }, initial: false })}
        />
      )}
      ListEmptyComponent={<Text style={styles.texto}>Todavía no publicó cartas.</Text>}
    />
  );
}

const styles = StyleSheet.create({
  lista: { padding: 16, gap: 12 },
  centro: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.bg },
  title: { fontSize: 24, fontFamily: fonts.titulo, color: colors.text },
  texto: { fontSize: 15, color: colors.text },
  section: { fontWeight: "700", marginTop: 8, color: colors.text },
});
