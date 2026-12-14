// Unitaria: la etiqueta de categoría muestra el texto y su clase CSS (sin tildes).
import { render, screen } from "@testing-library/react";
import CategoriaBadge from "./CategoriaBadge";

describe("CategoriaBadge", () => {
  it.each([
    ["Cardio", "badge--cardio"],
    ["Flexibilidad", "badge--flexibilidad"],
    ["HIIT", "badge--hiit"],
  ])("muestra %s con la clase %s", (categoria, clase) => {
    render(<CategoriaBadge categoria={categoria} />);
    expect(screen.getByText(categoria)).toHaveClass("badge", clase);
  });

  it("normaliza tildes en la clase", () => {
    render(<CategoriaBadge categoria="Resistencia aeróbica" />);
    expect(screen.getByText("Resistencia aeróbica").className).toContain("aerobica");
  });
});
