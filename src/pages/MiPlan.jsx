import { Link } from "react-router-dom";
import { useCatalogo } from "../context/EntrenamientosContext";
import { usePlan } from "../context/PlanContext";
import CategoriaBadge from "../components/CategoriaBadge";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";

export default function MiPlan() {
  const { entrenamientos, loading, error, reintentar } = useCatalogo();
  const { ids, quitar } = usePlan();

  if (loading) return <Loading mensaje="Cargando tu plan..." />;
  if (error) return <ErrorMessage mensaje={error} onReintentar={reintentar} />;

  const plan = entrenamientos.filter((e) => ids.includes(e.id));
  const totalMinutos = plan.reduce((suma, e) => suma + e.duracionMinutos, 0);

  return (
    <section>
      <div className="hero">
        <h1>Mi plan</h1>
        <p>{plan.length === 0 ? "Aún no agregas entrenamientos." : `${plan.length} entrenamientos · ${totalMinutos} min en total`}</p>
      </div>

      {plan.length === 0 ? (
        <Link to="/" className="btn">
          Explorar entrenamientos
        </Link>
      ) : (
        <ul className="plan">
          {plan.map((e) => (
            <li key={e.id} className="plan__item">
              <div>
                <CategoriaBadge categoria={e.categoria} />
                <Link to={`/entrenamiento/${e.id}`} className="plan__titulo">
                  {e.titulo}
                </Link>
                <span className="plan__min"> · {e.duracionMinutos} min</span>
              </div>
              <button type="button" className="btn btn--secundario" onClick={() => quitar(e.id)} aria-label={`Quitar ${e.titulo} de mi plan`}>
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
