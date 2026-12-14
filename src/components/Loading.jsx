export default function Loading({ mensaje = "Cargando..." }) {
  return (
    <div className="estado" role="status">
      <span className="spinner" aria-hidden="true" />
      <span>{mensaje}</span>
    </div>
  );
}
