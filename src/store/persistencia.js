import AsyncStorage from "@react-native-async-storage/async-storage";

const CLAVE = "reportes/v1";

export async function cargarReportes() {
  try {
    const json = await AsyncStorage.getItem(CLAVE);
    return json ? JSON.parse(json) : null;
  } catch (error) {
    console.warn("No se pudo leer el almacenamiento", error);
    return null;
  }
}

export function suscribirPersistencia(store) {
  let ultimo = store.getState().reportes.items;
  store.subscribe(() => {
    const actual = store.getState().reportes.items;
    if (actual !== ultimo) {
      ultimo = actual;
      AsyncStorage.setItem(CLAVE, JSON.stringify(actual)).catch((e) =>
        console.warn("No se pudo guardar", e)
      );
    }
  });
}
