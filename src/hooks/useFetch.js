import { useCallback, useEffect, useState } from "react";

// Estados: loading, error, data (vacío = data con length 0). Usa tu useFetch de la S11 si ya tienen uno.
export default function useFetch(fn, { auto = true } = {}) {
  const [estado, setEstado] = useState({ data: null, loading: auto, error: null });

  const recargar = useCallback(async () => {
    setEstado((p) => ({ ...p, loading: true, error: null }));
    try {
      setEstado({ data: await fn(), loading: false, error: null });
    } catch (error) {
      setEstado({ data: null, loading: false, error });
    }
  }, [fn]);

  useEffect(() => {
    if (auto) recargar();
  }, [auto, recargar]);

  return { ...estado, recargar };
}
