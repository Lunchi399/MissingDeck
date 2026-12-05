import { Controller } from "react-hook-form";
import { View, Text, Image, Alert, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import PrimaryButton from "./PrimaryButton";
import { colors, typography } from "../theme";

const MAX_BYTES = 3 * 1024 * 1024; // mismo límite que el bucket de Supabase

// Foto de la carta (cámara o galería). Guarda { uri, base64, mimeType } en el formulario.
export default function FotoField({ control, name, label }) {
  const elegir = async (onChange, origen) => {
    try {
      const opciones = { quality: 0.5, base64: true, allowsEditing: true, aspect: [3, 4] };
      let res;
      if (origen === "camara") {
        const { status } = await ImagePicker.requestCameraPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permiso denegado", "Activa el permiso de cámara en Ajustes para tomar la foto.");
          return;
        }
        res = await ImagePicker.launchCameraAsync(opciones);
      } else {
        res = await ImagePicker.launchImageLibraryAsync({ ...opciones, mediaTypes: ["images"] });
      }
      if (res.canceled) return;
      const a = res.assets[0];
      if (!a.base64) throw new Error("sin datos");
      if ((a.base64.length * 3) / 4 > MAX_BYTES) {
        Alert.alert("Imagen muy pesada", "Elige una foto de menos de 3 MB.");
        return;
      }
      onChange({ uri: a.uri, base64: a.base64, mimeType: a.mimeType ?? "image/jpeg" });
    } catch {
      Alert.alert("No se pudo cargar la imagen", "Inténtalo de nuevo con otra foto.");
    }
  };

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={{ gap: 10 }}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.fila}>
            {value ? (
              <Image source={{ uri: value.uri }} style={styles.preview} accessibilityLabel="Foto de tu carta" />
            ) : (
              <View style={[styles.preview, styles.vacio]}>
                <Text style={styles.vacioTxt}>Sin foto</Text>
              </View>
            )}
            <View style={styles.botones}>
              <PrimaryButton variant="outline" title="Tomar foto" onPress={() => elegir(onChange, "camara")} />
              <PrimaryButton variant="outline" title="Elegir de galería" onPress={() => elegir(onChange, "galeria")} />
              {value ? <PrimaryButton variant="danger" title="Quitar foto" onPress={() => onChange(null)} /> : null}
            </View>
          </View>
          {error && <Text style={styles.error} accessibilityRole="alert">{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: "600", color: colors.text },
  fila: { flexDirection: "row", gap: 12 },
  preview: { width: 120, height: 160, borderRadius: 10, backgroundColor: colors.surfaceAlt },
  vacio: { alignItems: "center", justifyContent: "center", borderWidth: 1, borderStyle: "dashed", borderColor: colors.border },
  vacioTxt: { color: colors.muted },
  botones: { flex: 1, gap: 8, justifyContent: "center" },
  error: { ...typography.caption, color: colors.danger },
});