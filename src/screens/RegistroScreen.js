import { useRef } from "react";
import { Text, Pressable, Alert, StyleSheet, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { registrar, mensajeDeAuth } from "../services/auth";
import { registroSchema, registroVacio } from "../schemas/authSchema";
import FormField from "../components/FormField";
import PrimaryButton from "../components/PrimaryButton";
import { colors, typography } from "../theme";

export default function RegistroScreen() {
  const navigation = useNavigation();
  const correoRef = useRef(null);
  const claveRef = useRef(null);
  const confirmarRef = useRef(null);

  const {
    control,
    handleSubmit,
    setError,
    formState: { isSubmitting, errors },
  } = useForm({
    resolver: zodResolver(registroSchema),
    defaultValues: registroVacio,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async ({ nombre, correo, clave }) => {
    try {
      const { requiereConfirmacion } = await registrar({ nombre, correo, clave });
      // Con sesión inmediata el Context cambia solo; si hay que confirmar el correo, se avisa
      if (requiereConfirmacion) {
        Alert.alert("Revisa tu correo", "Te enviamos un enlace para confirmar tu cuenta. Luego inicia sesión.");
        navigation.navigate("Login");
      }
    } catch (error) {
      setError("root.servidor", { type: "server", message: mensajeDeAuth(error) });
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <FormField
          control={control}
          name="nombre"
          label="Nombre"
          autoCapitalize="words"
          autoComplete="name"
          returnKeyType="next"
          onSubmitEditing={() => correoRef.current?.focus()}
        />
        <FormField
          ref={correoRef}
          control={control}
          name="correo"
          label="Correo"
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
          autoComplete="new-password"
          returnKeyType="next"
          onSubmitEditing={() => confirmarRef.current?.focus()}
        />
        <FormField
          ref={confirmarRef}
          control={control}
          name="confirmarClave"
          label="Confirmar contraseña"
          secureTextEntry
          autoCapitalize="none"
          autoComplete="new-password"
          returnKeyType="send"
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        {errors.root?.servidor && (
          <Text style={styles.error} accessibilityRole="alert">{errors.root.servidor.message}</Text>
        )}
        <PrimaryButton
          title={isSubmitting ? "Creando cuenta..." : "Crear cuenta"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
        <Pressable onPress={() => navigation.navigate("Login")} hitSlop={8}>
          <Text style={styles.link}>¿Ya tienes cuenta? Inicia sesión</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, gap: 14 },
  error: { ...typography.caption, fontSize: 14, color: colors.danger },
  link: { color: colors.primary, fontWeight: "600", textAlign: "center", marginTop: 8 },
});
