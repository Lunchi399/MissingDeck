import { Controller } from "react-hook-form";
import { View, Text, Switch, StyleSheet } from "react-native";
import { colors, typography } from "../theme";

export default function SwitchField({ control, name, label }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={{ gap: 4 }}>
          <View style={styles.fila}>
            <Switch value={value} onValueChange={onChange} trackColor={{ true: colors.primary }} />
            <Text style={styles.label}>{label}</Text>
          </View>
          {error && <Text style={styles.error} accessibilityRole="alert">{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  fila: { flexDirection: "row", alignItems: "center", gap: 8 },
  label: { flex: 1, color: colors.text },
  error: { ...typography.caption, color: colors.danger },
});
