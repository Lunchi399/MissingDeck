import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { cerrarSesion } from "../services/auth";
import { reiniciarCartas } from "../store/cartasSlice";
import { limpiarPersistencia } from "../store/persistencia";

export default function useCerrarSesion() {
  const dispatch = useDispatch();

  return useCallback(async () => {
    try {
      await cerrarSesion(); // cierra en el servicio; el Context pasa a "sinSesion" por el listener
    } catch (error) {
      console.warn("No se pudo cerrar la sesión en el servidor", error);
    }
    dispatch(reiniciarCartas()); // store de Redux
    await limpiarPersistencia(); // AsyncStorage (cartas/v1)
  }, [dispatch]);
}
