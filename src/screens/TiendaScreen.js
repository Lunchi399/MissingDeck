import { useCallback, useEffect } from "react";
import { View, Text, Linking, ActivityIndicator, ScrollView, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { getTienda } from "../services/tiendas";
import { linkComoLlegar } from "../lib/mapa";
import { TCG_LABELS } from "../schemas/cartaSchema";
import useFetch from "../hooks/useFetch";
import Chip from "../components/Chip";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts } from "../theme";

export default function TiendaScreen() {
  const { id } = useRoute().params;
  const navigation = useNavigation();
  const cargar = useCallback(() => getTienda(id), [id]);
  const { data: tienda, loading, error, recargar } = useFetch(cargar);

  useEffect(() => {
    navigation.setOptions({ title: tienda?.nombre ?? "Tienda" });
  }, [navigation, tienda?.nombre]);

  if (loading) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error || !tienda) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>No pudimos cargar esta tienda.</Text>
        <PrimaryButton title="Reintentar" onPress={recargar} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container} style={{ backgroundColor: colors.bg }}>
      <Text style={styles.title}>{tienda.nombre}</Text>
      <Text style={styles.texto}>{tienda.direccion}</Text>
      <Text style={styles.meta}>
        {tienda.distrito} · {tienda.verificada ? "Verificada" : "Sin verificar (sugerida por la comunidad)"}
      </Text>
      {tienda.horario ? <Text style={styles.texto}>Horario: {tienda.horario}</Text> : null}
      {tienda.telefono ? <Text style={styles.texto}>Teléfono: {tienda.telefono}</Text> : null}

      <Text style={styles.section}>Qué ofrecen</Text>
      <View style={styles.fila}>
        {tienda.seJuega && <Chip label="Se juega" selected />}
        {tienda.compraCartas && <Chip label="Compran cartas" selected />}
        {tienda.vendeCartas && <Chip label="Venden cartas" selected />}
      </View>

      <Text style={styles.section}>TCG</Text>
      <View style={styles.fila}>
        {tienda.tcgs.map((t) => (
          <Chip key={t} label={TCG_LABELS[t] ?? t} selected />
        ))}
      </View>
      <PrimaryButton title="Cómo llegar" onPress={() => Linking.openURL(linkComoLlegar(tienda))} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  centro: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.bg },
  title: { fontSize: 22, fontFamily: fonts.titulo, color: colors.text },
  texto: { fontSize: 16, color: colors.text },
  meta: { color: colors.muted },
  section: { fontWeight: "700", marginTop: 8, color: colors.text },
  fila: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
});
