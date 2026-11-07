import { useRef } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactoSchema, contactoVacio, TIPOS_MENSAJE } from "../schemas/contactoSchema";
import { useSesion } from "../context/SesionContext";
import FormField from "../components/FormField";
import ChipSelectField from "../components/ChipSelectField";
import StarRatingField from "../components/StarRatingField";
import SwitchField from "../components/SwitchField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function ContactoScreen() {
  const { usuario } = useSesion();
  const correoRef = useRef(null);
  const celularRef = useRef(null);
  const mensajeRef = useRef(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(contactoSchema),
    defaultValues: { ...contactoVacio, nombre: usuario?.nombre ?? "", correo: usuario?.correo ?? "" },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async (datos) => {
    // En la S11 esto será una llamada a la API con Axios. Por ahora simulamos el envío.
    await new Promise((resolver) => setTimeout(resolver, 800));
    console.log("Feedback enviado", datos);
    Alert.alert("¡Gracias!", "Recibimos tu mensaje. Te responderemos a " + datos.correo);
    reset();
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
          returnKeyType="next"
          onSubmitEditing={() => celularRef.current?.focus()}
        />
        <FormField
          ref={celularRef}
          control={control}
          name="celular"
          label="Celular"
          keyboardType="number-pad"
          maxLength={9}
          returnKeyType="next"
          onSubmitEditing={() => mensajeRef.current?.focus()}
        />
        <ChipSelectField control={control} name="tipo" label="Tipo de mensaje" opciones={TIPOS_MENSAJE} />
        <StarRatingField control={control} name="calificacion" label="¿Cómo calificas la app?" />
        <FormField
          ref={mensajeRef}
          control={control}
          name="mensaje"
          label="Mensaje"
          multiline
          numberOfLines={5}
          maxLength={500}
          returnKeyType="send"
          blurOnSubmit
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        <SwitchField control={control} name="aceptaTerminos" label="Acepto que usen mis datos para responderme" />
        <PrimaryButton
          title={isSubmitting ? "Enviando..." : "Enviar"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
