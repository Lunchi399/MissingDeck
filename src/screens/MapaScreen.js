import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { View, Text, Platform, ActivityIndicator, StyleSheet } from "react-native";
import { useForm, useWatch } from "react-hook-form";
import { useNavigation } from "@react-navigation/native";
import * as Location from "expo-location";
import { getTiendas } from "../services/tiendas";
import { suscribirTabla } from "../services/realtime";
import { TCGS_PRINCIPALES, TCG_LABELS } from "../schemas/cartaSchema";
import { REGION_LIMA, SERVICIOS_LABELS, tieneServicio, distanciaKm } from "../lib/mapa";
import useFetch from "../hooks/useFetch";
import MapaTiendas from "../components/MapaTiendas";
import ChipSelectField from "../components/ChipSelectField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

const OPCIONES_TCG = ["todos", ...TCGS_PRINCIPALES];
const ETIQUETAS_TCG = { todos: "Todos", ...TCG_LABELS };
const OPCIONES_SERVICIO = ["todos", "juegan", "compran", "venden"];

export default function MapaScreen() {
  const navigation = useNavigation();
  const { data, loading, error, recargar } = useFetch(getTiendas);
  const { control } = useForm({ defaultValues: { tcg: "todos", servicio: "todos" } });
  const [tcg, servicio] = useWatch({ control, name: ["tcg", "servicio"] });

  const [ubicacion, setUbicacion] = useState(null); // { latitude, longitude } en tiempo real
  const [ubicEstado, setUbicEstado] = useState("buscando"); // buscando | ok | denegada
  const [centrarN, setCentrarN] = useState(0);
  const subRef = useRef(null);
  const montado = useRef(true);

  // Ubicación del usuario: primera lectura + seguimiento en tiempo real
  const iniciarUbicacion = useCallback(async () => {
    setUbicEstado("buscando");
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        if (montado.current) setUbicEstado("denegada");
        return;
      }
      let pos = null;
      try {
        pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      } catch {
        pos = await Location.getLastKnownPositionAsync();
      }
      if (!montado.current) return;
      if (pos) setUbicacion({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
      setUbicEstado("ok");
      const sub = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.Balanced, distanceInterval: 20 },
        (p) => setUbicacion({ latitude: p.coords.latitude, longitude: p.coords.longitude })
      );
      if (!montado.current) {
        sub.remove();
        return;
      }
      subRef.current?.remove();
      subRef.current = sub;
    } catch (e) {
      console.warn("Ubicación no disponible", e);
      if (montado.current) setUbicEstado("denegada");
    }
  }, []);

  useEffect(() => {
    montado.current = true;
    iniciarUbicacion();
    return () => {
      montado.current = false;
      subRef.current?.remove();
    };
  }, [iniciarUbicacion]);

  // Tiempo real: si alguien agrega o cambia una tienda, el mapa se actualiza
  useEffect(() => suscribirTabla("tiendas", recargar), [recargar]);

  const tiendas = useMemo(
    () =>
      (data ?? [])
        .filter((t) => (tcg === "todos" || t.tcgs.includes(tcg)) && tieneServicio(t, servicio))
        .map((t) => ({ ...t, km: ubicacion ? distanciaKm(ubicacion, t) : null })),
    [data, tcg, servicio, ubicacion]
  );

  const masCercana = useMemo(
    () => tiendas.filter((t) => t.km != null).sort((a, b) => a.km - b.km)[0],
    [tiendas]
  );

  if (ubicEstado === "buscando" || (loading && !data)) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.texto}>Buscando tu ubicación y las tiendas cercanas...</Text>
      </View>
    );
  }

  if (error && !data) {
    return (
      <View style={styles.centro}>
        <Text style={styles.texto}>No pudimos cargar las tiendas. Revisa tu conexión.</Text>
        <PrimaryButton title="Reintentar" onPress={recargar} />
      </View>
    );
  }

  const regionInicial = ubicacion ? { ...ubicacion, latitudeDelta: 0.04, longitudeDelta: 0.04 } : REGION_LIMA;

  return (
    <View style={styles.container}>
      <View style={styles.filtros}>
        <ChipSelectField control={control} name="tcg" label="TCG" opciones={OPCIONES_TCG} etiquetas={ETIQUETAS_TCG} />
        <ChipSelectField control={control} name="servicio" label="Qué ofrecen" opciones={OPCIONES_SERVICIO} etiquetas={SERVICIOS_LABELS} />
        {ubicEstado === "denegada" ? (
          <View style={styles.aviso}>
            <Text style={styles.conteo}>Sin tu ubicación te mostramos Lima, Perú.</Text>
            <PrimaryButton variant="outline" title="Activar ubicación" onPress={iniciarUbicacion} />
          </View>
        ) : (
          <Text style={styles.conteo}>
            {tiendas.length} tiendas
            {masCercana ? ` · la más cercana: ${masCercana.nombre} (${masCercana.km.toFixed(1)} km)` : ""}
          </Text>
        )}
        <Text style={styles.leyenda}>Dorado: verificada · Gris: sin verificar</Text>
      </View>
      <View style={{ flex: 1 }}>
        <MapaTiendas
          tiendas={tiendas}
          regionInicial={regionInicial}
          ubicacion={ubicacion}
          centrarN={centrarN}
          onSelect={(id) => navigation.navigate("Tienda", { id })}
        />
        {Platform.OS !== "web" && ubicacion && (
          <View style={styles.boton}>
            <PrimaryButton title="Centrar en mí" onPress={() => setCentrarN((n) => n + 1)} />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg },
  filtros: { padding: 12, gap: 8, backgroundColor: colors.bg },
  aviso: { gap: 6 },
  conteo: { color: colors.muted, fontSize: 12 },
  leyenda: { color: colors.muted, fontSize: 11 },
  boton: { position: "absolute", bottom: 16, right: 16 },
  centro: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.bg },
  texto: { color: colors.text, textAlign: "center" },
});
