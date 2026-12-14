// Datos mock: consistencia lista ↔ detalle y búsqueda por id.
import { entrenamientos, detalles, buscarEntrenamiento, CATEGORIAS } from "./catalogo";

describe("catálogo mock", () => {
  it("cada entrenamiento tiene su detalle y categoría válida", () => {
    entrenamientos.forEach((e) => {
      expect(detalles[e.id]).toBeDefined();
      expect(CATEGORIAS).toContain(e.categoria);
    });
  });

  it("buscarEntrenamiento une lista y detalle", () => {
    expect(buscarEntrenamiento("hiit-express")).toMatchObject({
      titulo: "HIIT express",
      caloriasQuemadas: 260,
    });
  });

  it("devuelve null para ids inexistentes", () => {
    expect(buscarEntrenamiento("no-existe")).toBeNull();
  });
});
