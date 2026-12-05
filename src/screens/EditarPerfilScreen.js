import { useEffect, useRef } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { getMiPerfil, actualizarMiPerfil } from "../services/perfil";
import { perfilSchema, perfilVacio } from "../schemas/perfilSchema";
import { TCGS_PRINCIPALES, TCG_LABELS } from "../schemas/cartaSchema";
import FormField from "../components/FormField";
import ChipMultiSelectField from "../components/ChipMultiSelectField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function EditarPerfilScreen() {
  const navigation = useNavigation();
  const distritoRef = useRef(null);
  const whatsappRef = useRef(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(perfilSchema),
    defaultValues: perfilVacio,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    getMiPerfil()
      .then((p) => reset({ nombre: p.nombre ?? "", distrito: p.distrito ?? "", tcgs: p.tcgs ?? [], whatsapp: p.whatsapp ?? "" }))
      .catch((e) => console.warn("No se pudo cargar el perfil", e));
  }, [reset]);

  const onSubmit = async (datos) => {
    try {
      await actualizarMiPerfil(datos);
      Alert.alert("Listo", "Tu perfil se actualizó.");
      navigation.goBack();
    } catch {
      Alert.alert("No se pudo guardar", "Revisa tu conexión e inténtalo de nuevo.");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
        <FormField
          control={control}
          name="nombre"
          label="Nombre"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => distritoRef.current?.focus()}
        />
        <FormField
          ref={distritoRef}
          control={control}
          name="distrito"
          label="Distrito"
          placeholder="Ej: Miraflores"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => whatsappRef.current?.focus()}
        />
        <ChipMultiSelectField control={control} name="tcgs" label="TCG que juegas" opciones={TCGS_PRINCIPALES} etiquetas={TCG_LABELS} />
        <FormField
          ref={whatsappRef}
          control={control}
          name="whatsapp"
          label="WhatsApp (opcional, 9 dígitos)"
          keyboardType="number-pad"
          maxLength={9}
          returnKeyType="send"
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        <PrimaryButton
          title={isSubmitting ? "Guardando..." : "Guardar perfil"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
