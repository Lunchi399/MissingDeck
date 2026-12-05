import { useRef } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, View, Text, StyleSheet } from "react-native";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDispatch } from "react-redux";
import { useNavigation } from "@react-navigation/native";
import { publicarCarta } from "../store/cartasSlice";
import { cartaSchema, cartaVacia, TCGS, TCG_LABELS } from "../schemas/cartaSchema";
import useReferencias from "../hooks/useReferencias";
import FormField from "../components/FormField";
import FotoField from "../components/FotoField";
import ChipSelectField from "../components/ChipSelectField";
import SwitchField from "../components/SwitchField";
import ImagenCarta from "../components/ImagenCarta";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function CrearCartaScreen() {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const refs = useReferencias();
  const descripcionRef = useRef(null);
  const precioRef = useRef(null);
  const buscoRef = useRef(null);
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
  const [tcg, foto] = useWatch({ control, name: ["tcg", "foto"] });

  const onSubmit = async (datos) => {
    try {
      await dispatch(
        publicarCarta({ ...datos, precio: datos.precio === "" ? null : Number(datos.precio) })
      ).unwrap();
      reset();
      navigation.goBack();
      Alert.alert("¡Carta publicada!", "Ya aparece en el Mercado para toda la comunidad.");
    } catch (e) {
      console.warn("Error al publicar:", e);
      Alert.alert(
        "No se pudo publicar",
        __DEV__ ? String(e?.message ?? e) : "Revisa tu conexión e inténtalo de nuevo."
      );
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 16 }} keyboardShouldPersistTaps="handled">
        <FotoField control={control} name="foto" label="Foto de tu carta (opcional)" />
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
        {refs[tcg] ? (
          <View style={styles.referencia}>
            <ImagenCarta uri={refs[tcg]} tcg={tcg} style={styles.refImg} accessibilityLabel={`Imagen referencial de ${TCG_LABELS[tcg]}`} />
            <Text style={styles.refTxt}>
              Imagen referencial de {TCG_LABELS[tcg]}. Se muestra en tu publicación si no subes una foto propia.
            </Text>
          </View>
        ) : null}
        <FormField
          ref={precioRef}
          control={control}
          name="precio"
          label="Precio en S/ (vacío = solo canje)"
          keyboardType="decimal-pad"
          returnKeyType="next"
          onSubmitEditing={() => buscoRef.current?.focus()}
        />
        <FormField
          ref={buscoRef}
          control={control}
          name="busco"
          label="Busco a cambio (opcional)"
          placeholder="Ej: Umbreon VMAX"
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
          title={isSubmitting ? (foto ? "Subiendo imagen y publicando..." : "Publicando...") : "Publicar carta"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          loading={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  referencia: { flexDirection: "row", gap: 12, alignItems: "center", backgroundColor: colors.surface, borderRadius: 12, padding: 10, borderWidth: 1, borderColor: colors.border },
  refImg: { width: 54, height: 76 },
  refTxt: { flex: 1, color: colors.muted, fontSize: 12 },
});