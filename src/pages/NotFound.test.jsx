// Página 404: mensaje y enlace de regreso al inicio.
import { screen } from "@testing-library/react";
import { renderConRouter } from "../test/utils";
import NotFound from "./NotFound";

describe("NotFound", () => {
  it("informa que la ruta no existe y permite volver al inicio", () => {
    renderConRouter(<NotFound />);
    expect(screen.getByRole("heading", { name: /página no encontrada/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /volver al inicio/i })).toHaveAttribute("href", "/");
  });
});
