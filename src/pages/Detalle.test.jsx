// Página de detalle (GraphQL con Apollo): datos, Mi plan, error 200 con errors, volver y reintentar.
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { graphql, HttpResponse } from "msw";
import { Routes, Route } from "react-router-dom";
import { server } from "../test/server";
import { renderConProviders } from "../test/utils";
import Detalle from "./Detalle";
import { detalles } from "../mocks/catalogo";

function renderDetalle(id) {
  return renderConProviders(
    <Routes>
      <Route path="/entrenamiento/:id" element={<Detalle />} />
      <Route path="/" element={<p>Inicio</p>} />
    </Routes>,
    { ruta: `/entrenamiento/${id}` }
  );
}

describe("Detalle", () => {
  it("carga el detalle por GraphQL: título, categoría, métricas y ejercicios", async () => {
    renderDetalle("hiit-express");
    expect(screen.getByRole("status")).toHaveTextContent(/cargando detalle/i);

    expect(await screen.findByRole("heading", { level: 1, name: "HIIT express" })).toBeInTheDocument();
    expect(screen.getByText("HIIT")).toBeInTheDocument();
    expect(screen.getByText("15 min")).toBeInTheDocument();
    expect(screen.getByText(`${detalles["hiit-express"].caloriasQuemadas} kcal`)).toBeInTheDocument();

    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(detalles["hiit-express"].ejercicios.length);
    expect(within(items[0]).getByText("Tabata de sentadillas")).toBeInTheDocument();
    expect(within(items[0]).getByText("8 × 20")).toBeInTheDocument();
  });

  it("agrega el entrenamiento a mi plan y lo quita", async () => {
    renderDetalle("yoga-matinal");
    await userEvent.click(await screen.findByRole("button", { name: "Agregar a mi plan" }));
    expect(JSON.parse(localStorage.getItem("mi-plan-fitness"))).toEqual(["yoga-matinal"]);

    await userEvent.click(screen.getByRole("button", { name: "Quitar de mi plan" }));
    expect(screen.getByRole("button", { name: "Agregar a mi plan" })).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("mi-plan-fitness"))).toEqual([]);
  });

  it("muestra el error de GraphQL (200 con errors) para un id inexistente", async () => {
    renderDetalle("no-existe");
    expect(await screen.findByRole("alert")).toHaveTextContent(/no existe el entrenamiento "no-existe"/i);
  });

  it("permite volver al listado", async () => {
    renderDetalle("no-existe");
    await screen.findByRole("alert");
    await userEvent.click(screen.getByRole("link", { name: /volver a entrenamientos/i }));
    expect(screen.getByText("Inicio")).toBeInTheDocument();
  });

  it("Reintentar vuelve a consultar y se recupera", async () => {
    server.use(
      graphql.link("*/graphql").query("DetalleEntrenamiento", () => HttpResponse.json({ errors: [{ message: "Fallo temporal" }] }), { once: true })
    );
    renderDetalle("yoga-matinal");
    expect(await screen.findByRole("alert")).toHaveTextContent("Fallo temporal");

    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(await screen.findByRole("heading", { level: 1, name: "Yoga matinal" })).toBeInTheDocument();
  });

  it("muestra un mensaje si la API responde sin entrenamiento", async () => {
    server.use(
      graphql.link("*/graphql").query("DetalleEntrenamiento", () => HttpResponse.json({ data: { entrenamiento: null } }))
    );
    renderDetalle("yoga-matinal");
    expect(await screen.findByRole("alert")).toHaveTextContent(/no hay información/i);
  });
});
