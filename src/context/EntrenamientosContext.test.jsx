// Contexto REST compartido: carga, error con ?fail=500, reintentar y uso fuera del provider.
import { screen, renderHook } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderConRouter } from "../test/utils";
import { EntrenamientosProvider, useCatalogo } from "./EntrenamientosContext";
import { entrenamientos } from "../mocks/catalogo";

function Probador() {
  const { entrenamientos: lista, loading, error, reintentar } = useCatalogo();
  if (loading) return <p>cargando</p>;
  if (error) return <button onClick={reintentar}>{error} - reintentar</button>;
  return <p>{lista.length} entrenamientos</p>;
}

describe("EntrenamientosContext", () => {
  it("carga la lista REST y la comparte", async () => {
    renderConRouter(<EntrenamientosProvider><Probador /></EntrenamientosProvider>);
    expect(screen.getByText("cargando")).toBeInTheDocument();
    expect(await screen.findByText(`${entrenamientos.length} entrenamientos`)).toBeInTheDocument();
  });

  it("con ?fail=500 muestra el error y reintentar limpia el parámetro y recupera la lista", async () => {
    renderConRouter(<EntrenamientosProvider><Probador /></EntrenamientosProvider>, { ruta: "/?fail=500" });
    const boton = await screen.findByRole("button", { name: /500/ });
    await userEvent.click(boton);
    expect(await screen.findByText(`${entrenamientos.length} entrenamientos`)).toBeInTheDocument();
  });

  it("useCatalogo lanza error fuera del provider", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useCatalogo())).toThrow(/EntrenamientosProvider/);
  });
});
