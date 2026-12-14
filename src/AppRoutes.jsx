import { Routes, Route } from "react-router-dom";
import { EntrenamientosProvider } from "./context/EntrenamientosContext";
import { PlanProvider } from "./context/PlanContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Detalle from "./pages/Detalle";
import MiPlan from "./pages/MiPlan";
import NotFound from "./pages/NotFound";

// Rutas + estado compartido. Sin Router propio para poder probarlo con MemoryRouter.
export default function AppRoutes() {
  return (
    <PlanProvider>
      <EntrenamientosProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="entrenamiento/:id" element={<Detalle />} />
            <Route path="mi-plan" element={<MiPlan />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </EntrenamientosProvider>
    </PlanProvider>
  );
}
