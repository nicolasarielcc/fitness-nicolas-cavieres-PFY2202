// Íconos SVG propios: se ven igual en cualquier sistema (los emojis dependen de la fuente instalada).
const TRAZOS = {
  Cardio: <path d="M12 20.5s-7.5-4.8-9.5-9.6A5.4 5.4 0 0 1 12 6.4a5.4 5.4 0 0 1 9.5 4.5c-2 4.8-9.5 9.6-9.5 9.6z" />,
  Fuerza: <path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12" />,
  Flexibilidad: <path d="M2 14c2.5-5 5-5 7.5 0s5 5 7.5 0c1.2-2.4 2.6-3.6 5-3.6" />,
  HIIT: <path d="M13 2 4.500 13.5H11L10 22l9-12h-6.5z" />,
};

export default function IconoCategoria({ categoria, tamano = 28 }) {
  return (
    <svg
      className="icono"
      width={tamano}
      height={tamano}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      data-testid="icono-categoria"
    >
      {TRAZOS[categoria] ?? <circle cx="12" cy="12" r="8" />}
    </svg>
  );
}
