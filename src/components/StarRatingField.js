import { Controller } from "react-hook-form";
import { View, Text, StyleSheet } from "react-native";
import StarRating from "./StarRating";
import { colors, typography } from "../theme";

export default function StarRatingField({ control, name, label }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <View style={{ gap: 4 }}>
          <Text style={styles.label}>{label}</Text>
          <StarRating value={value} onChange={onChange} />
          {error && <Text style={styles.error} accessibilityRole="alert">{error.message}</Text>}
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  label: { fontWeight: "600", color: colors.text },
  error: { ...typography.caption, color: colors.danger },
});
