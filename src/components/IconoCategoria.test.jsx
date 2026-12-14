// Unitaria: cada categoría tiene su ícono SVG; las desconocidas usan un círculo.
import { render, screen } from "@testing-library/react";
import IconoCategoria from "./IconoCategoria";

describe("IconoCategoria", () => {
  it.each(["Cardio", "Fuerza", "Flexibilidad", "HIIT"])("dibuja un trazo propio para %s", (categoria) => {
    render(<IconoCategoria categoria={categoria} />);
    const icono = screen.getByTestId("icono-categoria");
    expect(icono.querySelector("path")).toBeInTheDocument();
    expect(icono).toHaveAttribute("aria-hidden", "true");
  });

  it("usa un círculo para categorías desconocidas y respeta el tamaño", () => {
    render(<IconoCategoria categoria="Otra" tamano={40} />);
    const icono = screen.getByTestId("icono-categoria");
    expect(icono.querySelector("circle")).toBeInTheDocument();
    expect(icono).toHaveAttribute("width", "40");
  });
});
