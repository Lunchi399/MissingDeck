import { useRef } from "react";
import { View, Text, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSesion } from "../context/SesionContext";
import { loginSchema, loginVacio } from "../schemas/loginSchema";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function LoginScreen() {
  const { iniciarSesion } = useSesion();
  const claveRef = useRef(null);

  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: loginVacio,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // Login de prueba: la autenticación real llega en la S12
  const onSubmit = ({ correo }) => iniciarSesion({ nombre: correo.split("@")[0], correo });

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.container}>
        <Text style={styles.title}>TCG Trade</Text>
        <Text style={styles.sub}>Compra, vende e intercambia cartas con tu comunidad (login de prueba)</Text>
        <FormField
          control={control}
          name="correo"
          label="Correo"
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          onSubmitEditing={() => claveRef.current?.focus()}
        />
        <FormField
          ref={claveRef}
          control={control}
          name="clave"
          label="Contraseña"
          secureTextEntry
          autoCapitalize="none"
          returnKeyType="send"
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        <PrimaryButton title="Ingresar" onPress={handleSubmit(onSubmit)} disabled={isSubmitting} />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 14, backgroundColor: colors.bg },
  title: { fontSize: 30, fontWeight: "800", color: colors.primary },
  sub: { color: colors.muted, marginBottom: 8 },
});
