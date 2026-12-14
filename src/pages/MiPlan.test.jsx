// Página Mi plan: plan vacío, listado con total de minutos, quitar y error con reintento.
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderConProviders } from "../test/utils";
import MiPlan from "./MiPlan";

describe("MiPlan", () => {
  it("sin entrenamientos invita a explorar", async () => {
    renderConProviders(<MiPlan />);
    expect(await screen.findByText(/aún no agregas/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /explorar entrenamientos/i })).toHaveAttribute("href", "/");
  });

  it("lista los entrenamientos del plan con el total de minutos y permite quitarlos", async () => {
    localStorage.setItem("mi-plan-fitness", JSON.stringify(["hiit-express", "yoga-matinal"]));
    renderConProviders(<MiPlan />);

    expect(await screen.findByText(/2 entrenamientos · 45 min en total/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "HIIT express" })).toHaveAttribute("href", "/entrenamiento/hiit-express");

    await userEvent.click(screen.getByRole("button", { name: "Quitar HIIT express de mi plan" }));
    expect(screen.queryByRole("link", { name: "HIIT express" })).not.toBeInTheDocument();
    expect(screen.getByText(/1 entrenamientos · 30 min en total/)).toBeInTheDocument();
  });

  it("muestra el error de la lista y permite reintentar", async () => {
    renderConProviders(<MiPlan />, { ruta: "/?fail=500" });
    expect(await screen.findByRole("alert")).toHaveTextContent(/500/);
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(await screen.findByText(/aún no agregas/i)).toBeInTheDocument();
  });
});
