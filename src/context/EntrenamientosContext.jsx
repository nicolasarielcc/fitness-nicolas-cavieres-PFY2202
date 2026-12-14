import { createContext, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import { useEntrenamientos } from "../hooks/useEntrenamientos";

const EntrenamientosContext = createContext(null);

// Una sola consulta REST compartida por Home y Mi plan.
// `?fail=500` en la URL fuerza el error del mock (lo usan los tests y Cypress).
export function EntrenamientosProvider({ children }) {
  const [params, setParams] = useSearchParams();
  const fail = params.get("fail");
  const datos = useEntrenamientos(fail);

  const reintentar = () => {
    if (fail) setParams({});
    else datos.refetch();
  };

  return (
    <EntrenamientosContext.Provider value={{ ...datos, reintentar }}>
      {children}
    </EntrenamientosContext.Provider>
  );
}

export function useCatalogo() {
  const ctx = useContext(EntrenamientosContext);
  if (!ctx) throw new Error("useCatalogo debe usarse dentro de EntrenamientosProvider");
  return ctx;
}
