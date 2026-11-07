import { View, Pressable, Text } from "react-native";

export default function StarRating({ value, onChange }) {
  return (
    <View style={{ flexDirection: "row", gap: 6 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Pressable key={n} onPress={() => onChange(n)} hitSlop={6} accessibilityLabel={`${n} estrellas`}>
          <Text style={{ fontSize: 32, color: n <= value ? "#F2A900" : "#C8CCC9" }}>★</Text>
        </Pressable>
      ))}
    </View>
  );
}
