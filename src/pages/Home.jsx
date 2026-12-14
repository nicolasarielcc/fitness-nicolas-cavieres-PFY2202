import { useState } from "react";
import { useCatalogo } from "../context/EntrenamientosContext";
import EntrenamientoCard from "../components/EntrenamientoCard";
import FiltroCategorias from "../components/FiltroCategorias";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Home() {
  const { entrenamientos, loading, error, reintentar } = useCatalogo();
  const [categoria, setCategoria] = useState("Todas");

  const categorias = [...new Set(entrenamientos.map((e) => e.categoria))];
  const visibles =
    categoria === "Todas" ? entrenamientos : entrenamientos.filter((e) => e.categoria === categoria);

  return (
    <section>
      <div className="hero">
        <h1>Entrena con un plan</h1>
        <p>Elige una rutina, revisa sus ejercicios y suma las que quieras a tu plan personal.</p>
      </div>

      {loading && <Loading mensaje="Cargando entrenamientos..." />}
      {error && <ErrorMessage mensaje={error} onReintentar={reintentar} />}

      {!loading && !error && (
        <>
          <FiltroCategorias categorias={categorias} seleccionada={categoria} onSeleccionar={setCategoria} />
          <h2 className="subtitulo">
            {categoria === "Todas" ? "Todos los entrenamientos" : `Entrenamientos de ${categoria}`}
            <span className="contador"> ({visibles.length})</span>
          </h2>
          <div className="grid">
            {visibles.map((e) => (
              <EntrenamientoCard key={e.id} entrenamiento={e} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
