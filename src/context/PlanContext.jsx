import { createContext, useContext, useState, useEffect, useCallback } from "react";

const CLAVE = "mi-plan-fitness";
const PlanContext = createContext(null);

function leerPlan() {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE));
    return Array.isArray(guardado) ? guardado : [];
  } catch {
    return [];
  }
}

// "Mi plan": ids de entrenamientos que el usuario registró, persistidos en localStorage.
export function PlanProvider({ children }) {
  const [ids, setIds] = useState(leerPlan);

  useEffect(() => {
    localStorage.setItem(CLAVE, JSON.stringify(ids));
  }, [ids]);

  const agregar = useCallback((id) => setIds((prev) => (prev.includes(id) ? prev : [...prev, id])), []);
  const quitar = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), []);
  const estaEnPlan = useCallback((id) => ids.includes(id), [ids]);

  return (
    <PlanContext.Provider value={{ ids, agregar, quitar, estaEnPlan }}>
      {children}
    </PlanContext.Provider>
  );
}

export function usePlan() {
  const ctx = useContext(PlanContext);
  if (!ctx) throw new Error("usePlan debe usarse dentro de PlanProvider");
  return ctx;
}
