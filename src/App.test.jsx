// Integración de la app: rutas (lista, detalle, Mi plan, 404), navegación lista → detalle → lista y montaje de App con Apollo + HashRouter. Backend: MSW.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client/react";
import App from "./App";
import AppRoutes from "./AppRoutes";
import { crearClienteApollo } from "./lib/apolloClient";
import { entrenamientos } from "./mocks/catalogo";

function renderRutas(ruta) {
  return render(
    <ApolloProvider client={crearClienteApollo()}>
      <MemoryRouter initialEntries={[ruta]}>
        <AppRoutes />
      </MemoryRouter>
    </ApolloProvider>
  );
}

describe("AppRoutes", () => {
  it("la ruta raíz muestra el listado", async () => {
    renderRutas("/");
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });

  it("navega de la lista al detalle y vuelve", async () => {
    renderRutas("/");
    await userEvent.click(await screen.findByRole("link", { name: "Ver detalle de Ciclismo virtual" }));
    expect(await screen.findByRole("heading", { level: 1, name: "Ciclismo virtual" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("link", { name: /volver a entrenamientos/i }));
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });

  it("la ruta /mi-plan muestra el plan", async () => {
    renderRutas("/mi-plan");
    expect(await screen.findByRole("heading", { name: "Mi plan" })).toBeInTheDocument();
  });

  it("una ruta desconocida muestra 404", () => {
    renderRutas("/no-existe");
    expect(screen.getByRole("heading", { name: /página no encontrada/i })).toBeInTheDocument();
  });
});

describe("App", () => {
  it("monta Apollo + HashRouter y muestra la lista", async () => {
    render(<App />);
    expect(await screen.findAllByTestId("entrenamiento-card")).toHaveLength(entrenamientos.length);
  });
});
