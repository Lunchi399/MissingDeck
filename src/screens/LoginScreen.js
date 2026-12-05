import { useRef } from "react";
import { View, Text, Pressable, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { iniciarSesion, mensajeDeAuth } from "../services/auth";
import { loginSchema, loginVacio } from "../schemas/authSchema";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import { colors, fonts ,typography } from "../theme";

export default function LoginScreen() {
  const navigation = useNavigation();
  const claveRef = useRef(null);

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: loginVacio,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  // Sin navigate(): al iniciar sesión el Context pasa a "conSesion" y cambia el grupo de pantallas
  const onSubmit = async (datos) => {
    try {
      await iniciarSesion(datos);
    } catch (error) {
      setError("root.servidor", { type: "server", message: mensajeDeAuth(error) });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <View style={styles.container}>
        <Text style={styles.title}>TCG Trade</Text>
        <Text style={styles.sub}>Compra, vende e intercambia cartas con tu comunidad</Text>
        <FormField
          control={control}
          name="correo"
          label="Correo"
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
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
          autoComplete="current-password"
          returnKeyType="send"
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        {errors.root?.servidor && (
          <Text style={styles.error} accessibilityRole="alert">{errors.root.servidor.message}</Text>
        )}
        <PrimaryButton
          title={isSubmitting ? "Ingresando..." : "Ingresar"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
        <Pressable onPress={() => navigation.navigate("Registro")} hitSlop={8}>
          <Text style={styles.link}>¿No tienes cuenta? Regístrate</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 24, gap: 14, backgroundColor: colors.bg },
  title: { fontSize: 30, fontFamily: fonts.titulo , color: colors.primary },
  sub: { color: colors.muted, marginBottom: 8 },
  error: { ...typography.caption, fontSize: 14, color: colors.danger },
  link: { color: colors.primary, fontWeight: "600", textAlign: "center", marginTop: 8 },
});
