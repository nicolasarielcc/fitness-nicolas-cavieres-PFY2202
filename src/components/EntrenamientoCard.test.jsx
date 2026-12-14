// Unitaria: la tarjeta muestra título, duración y categoría, y enlaza a su detalle.
import { screen } from "@testing-library/react";
import { renderConRouter } from "../test/utils";
import EntrenamientoCard from "./EntrenamientoCard";
import { entrenamientos } from "../mocks/catalogo";

describe("EntrenamientoCard", () => {
  const hiit = entrenamientos.find((e) => e.id === "hiit-express");

  it("muestra título, duración y categoría", () => {
    renderConRouter(<EntrenamientoCard entrenamiento={hiit} />);
    expect(screen.getByRole("heading", { name: hiit.titulo })).toBeInTheDocument();
    expect(screen.getByText(String(hiit.duracionMinutos))).toBeInTheDocument();
    expect(screen.getByText(hiit.categoria)).toBeInTheDocument();
  });

  it("enlaza al detalle del entrenamiento", () => {
    renderConRouter(<EntrenamientoCard entrenamiento={hiit} />);
    expect(screen.getByRole("link", { name: `Ver detalle de ${hiit.titulo}` })).toHaveAttribute(
      "href",
      "/entrenamiento/hiit-express"
    );
  });
});
