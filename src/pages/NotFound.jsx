import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Página no encontrada</h1>
      <p>La ruta que buscas no existe.</p>
      <Link to="/" className="btn">
        Volver al inicio
      </Link>
    </section>
  );
}
