export default function CategoriaBadge({ categoria }) {
  const clase = categoria.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  return <span className={`badge badge--${clase}`}>{categoria}</span>;
}
