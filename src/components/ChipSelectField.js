import { Controller } from "react-hook-form";
import { View, Text, StyleSheet } from "react-native";
import Chip from "./Chip";
import { colors, typography } from "../theme";

export default function ChipSelectField({ control, name, label, opciones, etiquetas = {} }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={{ gap: 8 }}>
          <Text style={styles.label}>{label}</Text>
          <View style={styles.fila}>
            {opciones.map((op) => (
              <Chip key={op} label={etiquetas[op] ?? op} selected={value === op} onPress={() => onChange(op)} />
            ))}
          </View>
          {error && <Text style={styles.error} accessibilityRole="alert">{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: "600", color: colors.text },
  fila: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  error: { ...typography.caption, color: colors.danger },
});
