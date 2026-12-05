import { useEffect } from "react";
import { View, Text, Pressable, Alert, Linking, ScrollView, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import Ionicons from "@expo/vector-icons/Ionicons";
import { selectCartaPorId, cambiarEstadoCarta, eliminarCarta } from "../store/cartasSlice";
import { useSesion } from "../context/SesionContext";
import useReferencias from "../hooks/useReferencias";
import { formatearFecha, resumenCarta } from "../components/CartaCard";
import EstadoBadge from "../components/EstadoBadge";
import ImagenCarta from "../components/ImagenCarta";
import EmptyState from "../components/EmptyState";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts, tcgColors } from "../theme";

export default function DetalleScreen() {
  const { id } = useRoute().params;
  const carta = useSelector(selectCartaPorId(id));
  const { usuario } = useSesion();
  const refs = useReferencias();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  // Título dinámico + botón compartir en el header
  useEffect(() => {
    navigation.setOptions({
      title: carta ? carta.titulo.slice(0, 24) : "Carta",
      headerRight: () => (
        <Pressable onPress={() => console.log("compartir", id)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Compartir">
          <Ionicons name="share-outline" size={24} color={colors.primary} />
        </Pressable>
      ),
    });
  }, [navigation, id, carta?.titulo]);

  if (!carta) return <EmptyState title="Esta publicación ya no existe" icono="alert-circle-outline" />;

  const esMia = carta.vendedor.id === usuario?.id;
  const imagen = carta.fotoUrl ?? refs[carta.tcg] ?? null;

  const contactar = async () => {
    const { whatsapp } = carta.vendedor;
    if (!whatsapp) {
      Alert.alert("Sin WhatsApp", "Este jugador aún no agregó un número de contacto.");
      return;
    }
    const mensaje = `Hola ${carta.vendedor.nombre}, vi tu carta "${carta.titulo}" en TCG Trade. ¿Sigue disponible?`;
    try {
      await Linking.openURL(`https://wa.me/51${whatsapp}?text=${encodeURIComponent(mensaje)}`);
    } catch {
      Alert.alert("No se pudo abrir WhatsApp", "Verifica que la app esté instalada.");
    }
  };

  const cambiar = async (estado) => {
    try {
      await dispatch(cambiarEstadoCarta({ id, estado })).unwrap();
    } catch {
      Alert.alert("No se pudo actualizar", "Revisa tu conexión e inténtalo de nuevo.");
    }
  };

  const eliminar = () =>
    Alert.alert("¿Eliminar publicación?", "Esta acción no se puede deshacer.", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          try {
            await dispatch(eliminarCarta({ id, fotoRuta: carta.fotoRuta })).unwrap();
            navigation.goBack();
          } catch {
            Alert.alert("No se pudo eliminar", "Revisa tu conexión e inténtalo de nuevo.");
          }
        },
      },
    ]);

  return (
    <ScrollView contentContainerStyle={styles.container} style={{ backgroundColor: colors.bg }}>
      <View style={[styles.marco, { borderColor: tcgColors[carta.tcg] ?? colors.primary }]}>
        <ImagenCarta uri={imagen} tcg={carta.tcg} style={styles.imagen} accessibilityLabel={`Imagen de ${carta.titulo}`} />
      </View>
      <Text style={styles.pie}>
        {carta.fotoUrl ? "Foto del vendedor" : "Imagen referencial del TCG (no es la carta real)"}
      </Text>

      <EstadoBadge estado={carta.estado} />
      <Text style={styles.title}>{carta.titulo}</Text>
      <Text style={styles.precio}>{resumenCarta(carta)}</Text>
      {carta.descripcion ? <Text style={styles.desc}>{carta.descripcion}</Text> : null}
      {carta.aceptaIntercambio ? (
        <Text style={styles.desc}>Acepta intercambios{carta.busco ? `: busca ${carta.busco}` : ""}</Text>
      ) : null}
      <Text style={styles.meta}>
        Publicada por {carta.vendedor.nombre}
        {carta.vendedor.distrito ? ` (${carta.vendedor.distrito})` : ""} el {formatearFecha(carta.creadoEn)}
      </Text>

      {esMia ? (
        <>
          <Text style={styles.section}>Estado de tu publicación</Text>
          {carta.estado !== "disponible" && <PrimaryButton variant="outline" title="Marcar como disponible" onPress={() => cambiar("disponible")} />}
          {carta.estado !== "en_negociacion" && <PrimaryButton variant="outline" title="Marcar en negociación" onPress={() => cambiar("en_negociacion")} />}
          {carta.estado !== "cerrada" && <PrimaryButton title="Marcar como vendida / intercambiada" onPress={() => cambiar("cerrada")} />}
          <PrimaryButton title="Eliminar publicación" variant="danger" onPress={eliminar} />
        </>
      ) : (
        <PrimaryButton title="Contactar por WhatsApp" onPress={contactar} />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 12 },
  marco: { alignSelf: "center", width: "70%", maxWidth: 320, borderWidth: 3, borderRadius: 14, padding: 4, backgroundColor: colors.surface },
  imagen: { width: "100%", aspectRatio: 3 / 4, borderRadius: 10 },
  pie: { alignSelf: "center", color: colors.muted, fontSize: 12 },
  title: { fontSize: 24, fontFamily: fonts.titulo, color: colors.text },
  precio: { fontSize: 16, color: colors.primary, fontWeight: "700" },
  desc: { fontSize: 16, color: colors.text },
  meta: { color: colors.muted, fontSize: 12 },
  section: { fontFamily: fonts.titulo, marginTop: 12, color: colors.text, fontSize: 16 },
});