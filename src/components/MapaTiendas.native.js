import { ESTILO_MAPA_OSCURO } from "../lib/mapa";
import { useEffect, useRef } from "react";
import { StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { colors } from "../theme";

// regionInicial: la ubicación del usuario (o Lima si no dio permiso)
export default function MapaTiendas({ tiendas, regionInicial, ubicacion, centrarN, onSelect }) {
  const ref = useRef(null);

  useEffect(() => {
    if (centrarN > 0 && ubicacion) {
      ref.current?.animateToRegion({ ...ubicacion, latitudeDelta: 0.02, longitudeDelta: 0.02 }, 600);
    }
  }, [centrarN]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <MapView
      ref={ref}
      style={StyleSheet.absoluteFill}
      initialRegion={regionInicial}
      userInterfaceStyle="dark"
      customMapStyle={ESTILO_MAPA_OSCURO}
      showsUserLocation
      showsMyLocationButton={false}
    >
      {tiendas.map((t) => (
        <Marker
          key={t.id}
          coordinate={{ latitude: t.lat, longitude: t.lng }}
          title={t.nombre}
          description={`${t.distrito}${t.km != null ? ` · ${t.km.toFixed(1)} km` : ""} · toca para ver detalles`}
          pinColor={t.verificada ? colors.primary : colors.muted}
          
          onCalloutPress={() => onSelect(t.id)}
        />
      ))}
    </MapView>
  );
}
