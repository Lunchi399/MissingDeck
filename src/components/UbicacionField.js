import { useState } from "react";
import { Controller } from "react-hook-form";
import { View, Text, Alert, StyleSheet } from "react-native";
import * as Location from "expo-location";
import PrimaryButton from "./PrimaryButton";
import { colors, typography } from "../theme";

export default function UbicacionField({ control, name, label }) {
  const [cargando, setCargando] = useState(false);

  const obtener = async (onChange) => {
    setCargando(true);
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permiso denegado", "Activa la ubicación para guardar dónde está la tienda.");
        return;
      }
      const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
      onChange({ lat: pos.coords.latitude, lng: pos.coords.longitude });
    } catch {
      Alert.alert("No se pudo obtener la ubicación", "Revisa que el GPS esté activo e inténtalo de nuevo.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={{ gap: 8 }}>
          <Text style={styles.label}>{label}</Text>
          <PrimaryButton
            variant="outline"
            title={cargando ? "Obteniendo ubicación..." : "Usar mi ubicación actual"}
            onPress={() => obtener(onChange)}
            disabled={cargando}
          />
          {value ? (
            <Text style={styles.ok}>Ubicación guardada: {value.lat.toFixed(5)}, {value.lng.toFixed(5)}</Text>
          ) : null}
          {error && <Text style={styles.error} accessibilityRole="alert">{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: "600", color: colors.text },
  ok: { color: colors.primary, fontSize: 13 },
  error: { ...typography.caption, color: colors.danger },
});
