export default function EjercicioItem({ ejercicio }) {
  const { nombre, series, repeticiones } = ejercicio;
  return (
    <li className="ejercicio">
      <span className="ejercicio__nombre">{nombre}</span>
      <span className="ejercicio__dosis" aria-label={`${series} series de ${repeticiones} repeticiones`}>
        {series} × {repeticiones}
      </span>
    </li>
  );
}
