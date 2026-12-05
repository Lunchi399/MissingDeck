import AsyncStorage from "@react-native-async-storage/async-storage";

const CLAVE = "cartas/v1"; // caché local del mercado (la fuente de verdad es Supabase)

export async function cargarCartasGuardadas() {
  try {
    const json = await AsyncStorage.getItem(CLAVE);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.warn("No se pudo leer el almacenamiento", error);
    return null;
  }
}

export async function limpiarPersistencia() {
  try {
    await AsyncStorage.removeItem(CLAVE);
  } catch (error) {
    console.warn("No se pudo limpiar el almacenamiento", error);
  }
}

export function suscribirPersistencia(store) {
  let ultimo = store.getState().cartas.items;
  store.subscribe(() => {
    const actual = store.getState().cartas.items;
    if (actual !== ultimo) {
      ultimo = actual;
      AsyncStorage.setItem(CLAVE, JSON.stringify(actual)).catch((e) => console.warn("No se pudo guardar", e));
    }
  });
}
