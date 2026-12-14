export default function FiltroCategorias({ categorias, seleccionada, onSeleccionar }) {
  return (
    <div className="filtro" role="group" aria-label="Filtrar por categoría">
      {["Todas", ...categorias].map((categoria) => (
        <button
          key={categoria}
          type="button"
          className={`chip ${seleccionada === categoria ? "chip--activo" : ""}`}
          aria-pressed={seleccionada === categoria}
          onClick={() => onSeleccionar(categoria)}
        >
          {categoria}
        </button>
      ))}
    </div>
  );
}
