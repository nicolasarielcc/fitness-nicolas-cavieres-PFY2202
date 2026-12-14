import { Link } from "react-router-dom";
import CategoriaBadge from "./CategoriaBadge";
import IconoCategoria from "./IconoCategoria";
import { claseCategoria } from "./CategoriaBadge";

export default function EntrenamientoCard({ entrenamiento }) {
  const { id, titulo, duracionMinutos, categoria } = entrenamiento;
  return (
    <article className="card" data-testid="entrenamiento-card">
      <span className={`card__icono icono--${claseCategoria(categoria)}`}>
        <IconoCategoria categoria={categoria} />
      </span>
      <CategoriaBadge categoria={categoria} />
      <h3 className="card__titulo">{titulo}</h3>
      <p className="card__duracion">
        <strong>{duracionMinutos}</strong> min
      </p>
      <Link to={`/entrenamiento/${id}`} className="btn btn--block" aria-label={`Ver detalle de ${titulo}`}>
        Ver detalle
      </Link>
    </article>
  );
}
