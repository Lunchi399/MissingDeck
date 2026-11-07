import { forwardRef } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { colors } from "../theme";

const TextField = forwardRef(function TextField({ label, multiline, style, ...props }, ref) {
  return (
    <View style={styles.wrap}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        ref={ref}
        {...props}
        multiline={multiline}
        placeholderTextColor={colors.muted}
        style={[styles.input, multiline && styles.multiline, style]}
      />
    </View>
  );
});

export default TextField;

const styles = StyleSheet.create({
  wrap: { gap: 6 },
  label: { fontWeight: "600", color: colors.text },
  input: {
    borderWidth: 1, borderColor: colors.border, borderRadius: 12,
    padding: 12, fontSize: 16, backgroundColor: colors.card, color: colors.text,
  },
  multiline: { minHeight: 100, textAlignVertical: "top" },
});
