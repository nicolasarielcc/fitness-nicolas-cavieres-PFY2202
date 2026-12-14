// Unitaria: enlaces principales y contador de «Mi plan» leído desde localStorage.
import { screen } from "@testing-library/react";
import { renderConProviders } from "../test/utils";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("muestra la marca y los enlaces principales", () => {
    renderConProviders(<Navbar />);
    expect(screen.getByRole("link", { name: /fittrack/i })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Entrenamientos" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: /mi plan/i })).toHaveAttribute("href", "/mi-plan");
  });

  it("refleja la cantidad de entrenamientos del plan guardado", () => {
    localStorage.setItem("mi-plan-fitness", JSON.stringify(["hiit-express", "yoga-matinal"]));
    renderConProviders(<Navbar />);
    expect(screen.getByRole("link", { name: "Mi plan (2)" })).toBeInTheDocument();
  });
});
