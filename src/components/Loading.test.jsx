// Unitaria: estado de carga con role=status y mensaje por defecto.
import { render, screen } from "@testing-library/react";
import Loading from "./Loading";

describe("Loading", () => {
  it("anuncia el mensaje con role=status", () => {
    render(<Loading mensaje="Cargando datos..." />);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando datos...");
  });

  it("usa un mensaje por defecto", () => {
    render(<Loading />);
    expect(screen.getByRole("status")).toHaveTextContent("Cargando...");
  });
});
