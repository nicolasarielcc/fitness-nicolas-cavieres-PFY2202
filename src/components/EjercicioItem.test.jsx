// Unitaria: un ejercicio muestra su nombre y la dosis series × repeticiones (con texto accesible).
import { render, screen } from "@testing-library/react";
import EjercicioItem from "./EjercicioItem";

describe("EjercicioItem", () => {
  it("muestra el nombre y la dosis series × repeticiones", () => {
    render(
      <ul>
        <EjercicioItem ejercicio={{ nombre: "Plancha", series: 8, repeticiones: 30 }} />
      </ul>
    );
    expect(screen.getByText("Plancha")).toBeInTheDocument();
    expect(screen.getByLabelText("8 series de 30 repeticiones")).toHaveTextContent("8 × 30");
  });
});
