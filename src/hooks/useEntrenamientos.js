import { useState, useEffect, useCallback } from "react";
import { pedirJson } from "../lib/api";

// Consulta REST con estados loading / error / data y refetch.
// `loading` se deriva: hay carga mientras el resultado guardado no corresponde
// a la petición actual (así no se llama a setState de forma síncrona en el efecto).
export function useEntrenamientos(fail) {
  const [intento, setIntento] = useState(0);
  const [resultado, setResultado] = useState({ clave: null, datos: [], error: null });

  const clave = `${fail ?? ""}|${intento}`;

  useEffect(() => {
    let activo = true;
    const ruta = fail ? `api/entrenamientos?fail=${fail}` : "api/entrenamientos";

    pedirJson(ruta)
      .then((datos) => activo && setResultado({ clave, datos, error: null }))
      .catch((err) => activo && setResultado({ clave, datos: [], error: err.message }));

    return () => {
      activo = false;
    };
  }, [fail, clave]);

  const refetch = useCallback(() => setIntento((n) => n + 1), []);
  const loading = resultado.clave !== clave;

  return {
    entrenamientos: loading ? [] : resultado.datos,
    loading,
    error: loading ? null : resultado.error,
    refetch,
  };
}
