import { useMemo } from "react";
import { View, Text, FlatList, Pressable, ActivityIndicator, StyleSheet } from "react-native";
import { useForm, useWatch } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import { getJugadores } from "../services/perfil";
import { useSesion } from "../context/SesionContext";
import { TCGS_PRINCIPALES, TCG_LABELS } from "../schemas/cartaSchema";
import useFetch from "../hooks/useFetch";
import FormField from "../components/FormField";
import ChipSelectField from "../components/ChipSelectField";
import EmptyState from "../components/EmptyState";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

const OPCIONES = ["todos", ...TCGS_PRINCIPALES];
const ETIQUETAS = { todos: "Todos", ...TCG_LABELS };

export default function JugadoresScreen() {
  const navigation = useNavigation();
  const { usuario } = useSesion();
  const { data, loading, error, recargar } = useFetch(getJugadores);
  const { control } = useForm({ defaultValues: { texto: "", tcg: "todos" } }); // filtros
  const [texto, tcg] = useWatch({ control, name: ["texto", "tcg"] });

  const jugadores = useMemo(() => {
    const q = (texto ?? "").trim().toLowerCase();
    return (data ?? []).filter((j) => {
      if (j.id === usuario?.id) return false;
      if (tcg !== "todos" && !(j.tcgs ?? []).includes(tcg)) return false;
      return !q || [j.nombre, j.distrito].some((t) => t?.toLowerCase().includes(q));
    });
  }, [data, texto, tcg, usuario?.id]);

  if (loading && !data) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>No pudimos cargar a los jugadores. Revisa tu conexión.</Text>
        <PrimaryButton title="Reintentar" onPress={recargar} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FormField control={control} name="texto" placeholder="Buscar por nombre o distrito" returnKeyType="search" />
      <ChipSelectField control={control} name="tcg" label="Juegan" opciones={OPCIONES} etiquetas={ETIQUETAS} />
      <FlatList
        data={jugadores}
        keyExtractor={(j) => j.id}
        contentContainerStyle={jugadores.length ? { gap: 10 } : { flex: 1 }}
        refreshing={loading}
        onRefresh={recargar}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate("Jugador", { id: item.id })}>
            <Text style={styles.nombre}>{item.nombre}</Text>
            <Text style={styles.sub}>{item.distrito ?? "Sin distrito"}</Text>
            <Text style={styles.sub}>
              {(item.tcgs ?? []).length ? (item.tcgs ?? []).map((t) => TCG_LABELS[t] ?? t).join(" · ") : "Aún no eligió TCG"}
            </Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <EmptyState title="No encontramos jugadores" description="Prueba con otro TCG o distrito" />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12, backgroundColor: colors.bg },
  centro: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.bg },
  texto: { color: colors.text, textAlign: "center" },
  card: { backgroundColor: colors.card, borderRadius: 14, padding: 14, gap: 4, borderWidth: 1, borderColor: colors.border },
  nombre: { fontSize: 16, fontWeight: "700", color: colors.text },
  sub: { color: colors.muted },
});
