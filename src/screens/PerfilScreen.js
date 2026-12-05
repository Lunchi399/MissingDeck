import { useCallback } from "react";
import { Text, ScrollView, StyleSheet } from "react-native";
import { useSelector } from "react-redux";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { selectDisponibles, selectCartas } from "../store/cartasSlice";
import { getMiPerfil } from "../services/perfil";
import { TCG_LABELS } from "../schemas/cartaSchema";
import { useSesion } from "../context/SesionContext";
import useCerrarSesion from "../hooks/useCerrarSesion";
import useFetch from "../hooks/useFetch";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts } from "../theme";

export default function PerfilScreen() {
  const disponibles = useSelector(selectDisponibles);
  const total = useSelector(selectCartas).length;
  const { usuario } = useSesion();
  const cerrarSesion = useCerrarSesion();
  const navigation = useNavigation();
  const { data: perfil, recargar } = useFetch(getMiPerfil, { auto: false });

  useFocusEffect(useCallback(() => { recargar(); }, [recargar]));

  const tcgs = (perfil?.tcgs ?? []).map((t) => TCG_LABELS[t] ?? t).join(" · ");

  return (
    <ScrollView contentContainerStyle={styles.container} style={{ backgroundColor: colors.bg }}>
      <Text style={styles.title}>Hola, {perfil?.nombre ?? usuario.nombre}</Text>
      <Text style={styles.desc}>{usuario.correo}</Text>
      <Text style={styles.desc}>
        {perfil?.distrito ? `Zona: ${perfil.distrito}` : "Agrega tu distrito para que otros jugadores te ubiquen"}
        {perfil?.whatsapp ? ` · WhatsApp ${perfil.whatsapp}` : ""}
      </Text>
      <Text style={styles.desc}>{tcgs ? `Juegas: ${tcgs}` : "Elige los TCG que juegas en Editar perfil"}</Text>
      <Text style={styles.stats}>{disponibles} cartas disponibles de {total} en el mercado</Text>
      <PrimaryButton title="Publicar carta" onPress={() => navigation.navigate("CrearCarta")} />
      <PrimaryButton variant="outline" title="Mis publicaciones" onPress={() => navigation.navigate("MisCartas")} />
      <PrimaryButton variant="outline" title="Editar perfil" onPress={() => navigation.navigate("EditarPerfil")} />
      <PrimaryButton variant="outline" title="Agregar una tienda" onPress={() => navigation.navigate("SugerirTienda")} />
      <PrimaryButton variant="outline" title="Contacto y feedback" onPress={() => navigation.navigate("Contacto")} />
      <PrimaryButton variant="outline" title="Acerca de la app" onPress={() => navigation.navigate("AcercaDe")} />
      <PrimaryButton variant="danger" title="Cerrar sesión" onPress={cerrarSesion} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 12 },
  title: { fontSize: 26, fontFamily: fonts.titulo, color: colors.text },
  desc: { color: colors.muted },
  stats: { fontSize: 16, marginVertical: 12, color: colors.text },
});
