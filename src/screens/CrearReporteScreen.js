import { useRef } from "react";
import { KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { agregarReporte } from "../store/reportesSlice";
import { cartaSchema, cartaVacia, TCGS, TCG_LABELS } from "../schemas/cartaSchema";
import FormField from "../components/FormField";
import ChipSelectField from "../components/ChipSelectField";
import SwitchField from "../components/SwitchField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function CrearReporteScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const descripcionRef = useRef(null);
  const precioRef = useRef(null);
  const ubicacionRef = useRef(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(cartaSchema),
    defaultValues: cartaVacia,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = (datos) => {
    // datos ya viene validado y con trim()
    dispatch(
      agregarReporte({ ...datos, precio: datos.precio === "" ? null : Number(datos.precio) })
    );
    reset();
    navigation.goBack();
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
        <FormField
          control={control}
          name="titulo"
          label="Nombre de la carta"
          placeholder="Ej: Charizard VMAX"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => descripcionRef.current?.focus()}
        />
        <FormField
          ref={descripcionRef}
          control={control}
          name="descripcion"
          label="Detalles (edición, condición)"
          placeholder="Ej: Near Mint, 1ª edición"
          multiline
          numberOfLines={4}
          maxLength={300}
          returnKeyType="next"
          blurOnSubmit
          onSubmitEditing={() => precioRef.current?.focus()}
        />
        <ChipSelectField control={control} name="tcg" label="TCG" opciones={TCGS} etiquetas={TCG_LABELS} />
        <FormField
          ref={precioRef}
          control={control}
          name="precio"
          label="Precio en S/ (vacío = solo canje)"
          keyboardType="decimal-pad"
          returnKeyType="next"
          onSubmitEditing={() => ubicacionRef.current?.focus()}
        />
        <FormField
          ref={ubicacionRef}
          control={control}
          name="ubicacion"
          label="Distrito o zona"
          autoCapitalize="words"
          returnKeyType="send"
          onSubmitEditing={handleSubmit(onSubmit)}
        />
        <SwitchField control={control} name="aceptaIntercambio" label="Acepto intercambios por otras cartas" />
        <PrimaryButton
          title={isSubmitting ? "Publicando..." : "Publicar carta"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
