//Hook provisicional hasta tener las imagenes completas, no usar aun las cartas de diseño oficial nos demandan :´u.

import { useEffect, useState } from "react";
import { getReferencias } from "../services/imagenes";

// Imágenes referenciales (1 por TCG) cargadas una sola vez y compartidas en memoria
let cache = null;
let promesa = null;

export default function useReferencias() {
  const [mapa, setMapa] = useState(cache ?? {});

  useEffect(() => {
    if (cache) return;
    let activo = true;
    promesa ??= getReferencias()
      .then((m) => {
        cache = m;
        return m;
      })
      .catch(() => {
        promesa = null; 
        return {};
      });
    promesa.then((m) => activo && setMapa(m));
    return () => {
      activo = false;
    };
  }, []);

  return mapa;
}