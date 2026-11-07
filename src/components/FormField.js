import { forwardRef } from "react";
import { Controller } from "react-hook-form";
import { View, Text, StyleSheet } from "react-native";
import TextField from "./TextField";
import { colors, spacing, typography } from "../theme";

const FormField = forwardRef(function FormField({ control, name, label, ...inputProps }, ref) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
        <View style={styles.campo}>
          <TextField
            ref={ref}
            label={label}
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            style={error && styles.inputError}
            accessibilityLabel={label}
            {...inputProps}
          />
          {error && (
            <Text style={styles.mensaje} accessibilityRole="alert">
              {error.message}
            </Text>
          )}
        </View>
      )}
    />
  );
});

export default FormField;

const styles = StyleSheet.create({
  campo: { gap: spacing.xs },
  inputError: { borderColor: colors.danger },
  mensaje: { ...typography.caption, color: colors.danger },
});
