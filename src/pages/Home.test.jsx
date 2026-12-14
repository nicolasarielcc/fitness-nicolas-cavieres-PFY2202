// Página de lista (REST): carga, filtro por categoría, enlaces, error 500, reintento y caída de red.
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { http, HttpResponse } from "msw";
import { server } from "../test/server";
import { renderConProviders } from "../test/utils";
import Home from "./Home";
import { entrenamientos } from "../mocks/catalogo";

describe("Home", () => {
  it("muestra el estado de carga y luego todos los entrenamientos (REST)", async () => {
    renderConProviders(<Home />);
    expect(screen.getByRole("status")).toHaveTextContent(/cargando entrenamientos/i);
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    entrenamientos.forEach((e) => expect(screen.getByRole("heading", { name: e.titulo })).toBeInTheDocument());
  });

  it("filtra por categoría y vuelve a 'Todas'", async () => {
    renderConProviders(<Home />);
    await screen.findAllByTestId("entrenamiento-card");

    await userEvent.click(screen.getByRole("button", { name: "Cardio" }));
    const cardio = entrenamientos.filter((e) => e.categoria === "Cardio");
    expect(screen.getAllByTestId("entrenamiento-card")).toHaveLength(cardio.length);
    expect(screen.getByRole("heading", { name: /entrenamientos de cardio/i })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Yoga matinal" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Todas" }));
    expect(screen.getAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });

  it("cada tarjeta enlaza a su detalle", async () => {
    renderConProviders(<Home />);
    const tarjetas = await screen.findAllByTestId("entrenamiento-card");
    expect(within(tarjetas[0]).getByRole("link")).toHaveAttribute("href", `/entrenamiento/${entrenamientos[0].id}`);
  });

  it("muestra el error 500 y Reintentar recupera la lista", async () => {
    renderConProviders(<Home />, { ruta: "/?fail=500" });
    expect(await screen.findByRole("alert")).toHaveTextContent(/500/);

    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });

  it("Reintentar sin ?fail vuelve a consultar el servidor", async () => {
    server.use(http.get("*/api/entrenamientos", () => HttpResponse.json({}, { status: 503 }), { once: true }));
    renderConProviders(<Home />);
    expect(await screen.findByRole("alert")).toHaveTextContent(/503/);
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });

  it("muestra error si no hay conexión", async () => {
    server.use(http.get("*/api/entrenamientos", () => HttpResponse.error()));
    renderConProviders(<Home />);
    expect(await screen.findByRole("alert")).toHaveTextContent(/no se pudo conectar/i);
  });
});
