import { Link, useParams } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { DETALLE_ENTRENAMIENTO } from "../graphql/queries";
import { usePlan } from "../context/PlanContext";
import CategoriaBadge from "../components/CategoriaBadge";
import EjercicioItem from "../components/EjercicioItem";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function Detalle() {
  const { id } = useParams();
  const { loading, error, data, refetch } = useQuery(DETALLE_ENTRENAMIENTO, { variables: { id } });
  const { estaEnPlan, agregar, quitar } = usePlan();

  const volver = (
    <Link to="/" className="volver">
      ← Volver a entrenamientos
    </Link>
  );

  if (loading) {
    return (
      <section>
        {volver}
        <Loading mensaje="Cargando detalle..." />
      </section>
    );
  }

  const entrenamiento = data?.entrenamiento;
  if (error || !entrenamiento) {
    return (
      <section>
        {volver}
        <ErrorMessage mensaje={error?.message ?? "No hay información para este entrenamiento."} onReintentar={() => refetch()} />
      </section>
    );
  }

  const { titulo, categoria, duracionMinutos, caloriasQuemadas, ejercicios } = entrenamiento;
  const enPlan = estaEnPlan(id);

  return (
    <section>
      {volver}
      <div className="hero">
        <CategoriaBadge categoria={categoria} />
        <h1>{titulo}</h1>
      </div>

      <dl className="metricas">
        <div>
          <dt>Duración</dt>
          <dd>{duracionMinutos} min</dd>
        </div>
        <div>
          <dt>Calorías</dt>
          <dd>{caloriasQuemadas} kcal</dd>
        </div>
        <div>
          <dt>Ejercicios</dt>
          <dd>{ejercicios.length}</dd>
        </div>
      </dl>

      <h2 className="subtitulo">Ejercicios</h2>
      <ul className="ejercicios">
        {ejercicios.map((e) => (
          <EjercicioItem key={e.nombre} ejercicio={e} />
        ))}
      </ul>

      <button type="button" className={`btn ${enPlan ? "btn--secundario" : ""}`} onClick={() => (enPlan ? quitar(id) : agregar(id))}>
        {enPlan ? "Quitar de mi plan" : "Agregar a mi plan"}
      </button>
    </section>
  );
}
