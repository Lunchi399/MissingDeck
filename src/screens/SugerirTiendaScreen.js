import { useRef } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, StyleSheet } from "react-native";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigation } from "@react-navigation/native";
import { crearTienda } from "../services/tiendas";
import { tiendaSchema, tiendaVacia } from "../schemas/tiendaSchema";
import { TCGS_PRINCIPALES, TCG_LABELS } from "../schemas/cartaSchema";
import FormField from "../components/FormField";
import ChipMultiSelectField from "../components/ChipMultiSelectField";
import SwitchField from "../components/SwitchField";
import UbicacionField from "../components/UbicacionField";
import PrimaryButton from "../components/PrimaryButton";
import { colors } from "../theme";

export default function SugerirTiendaScreen() {
  const navigation = useNavigation();
  const direccionRef = useRef(null);
  const distritoRef = useRef(null);
  const horarioRef = useRef(null);

  const {
    control,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    resolver: zodResolver(tiendaSchema),
    defaultValues: tiendaVacia,
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = async (datos) => {
    try {
      await crearTienda(datos);
      reset();
      Alert.alert("¡Gracias!", "La tienda ya aparece en el mapa como «sin verificar».");
      navigation.goBack();
    } catch {
      Alert.alert("No se pudo guardar", "Revisa tu conexión e inténtalo de nuevo.");
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.bg }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 14 }} keyboardShouldPersistTaps="handled">
        <Text style={styles.nota}>Ayuda a la comunidad: agrega una tienda donde se juega, se compran o se venden cartas.</Text>
        <FormField
          control={control}
          name="nombre"
          label="Nombre de la tienda"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => direccionRef.current?.focus()}
        />
        <FormField
          ref={direccionRef}
          control={control}
          name="direccion"
          label="Dirección"
          returnKeyType="next"
          onSubmitEditing={() => distritoRef.current?.focus()}
        />
        <FormField
          ref={distritoRef}
          control={control}
          name="distrito"
          label="Distrito"
          autoCapitalize="words"
          returnKeyType="next"
          onSubmitEditing={() => horarioRef.current?.focus()}
        />
        <FormField
          ref={horarioRef}
          control={control}
          name="horario"
          label="Horario (opcional)"
          placeholder="Ej: Lun-Sáb 11:00-20:00"
          returnKeyType="done"
        />
        <ChipMultiSelectField control={control} name="tcgs" label="TCG que manejan" opciones={TCGS_PRINCIPALES} etiquetas={TCG_LABELS} />
        <SwitchField control={control} name="seJuega" label="Hay espacio para jugar" />
        <SwitchField control={control} name="compraCartas" label="Compran cartas" />
        <SwitchField control={control} name="vendeCartas" label="Venden cartas" />
        <UbicacionField control={control} name="coordenadas" label="Ubicación en el mapa" />
        <PrimaryButton
          title={isSubmitting ? "Guardando..." : "Agregar tienda"}
          onPress={handleSubmit(onSubmit)}
          disabled={isSubmitting}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({ nota: { color: colors.muted } });
