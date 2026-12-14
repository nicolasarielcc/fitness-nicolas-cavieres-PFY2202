// "Resistencia aeróbica" -> "resistencia aerobica" (clase CSS sin tildes).
export function claseCategoria(categoria) {
  return categoria.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function CategoriaBadge({ categoria }) {
  return <span className={`badge badge--${claseCategoria(categoria)}`}>{categoria}</span>;
}
