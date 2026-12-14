import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client/react";
import { crearClienteApollo } from "../lib/apolloClient";
import { PlanProvider } from "../context/PlanContext";
import { EntrenamientosProvider } from "../context/EntrenamientosContext";

// Router en memoria + Apollo nuevo por test (sin caché heredada) + estado compartido.
export function renderConProviders(ui, { ruta = "/" } = {}) {
  const client = crearClienteApollo();
  return render(
    <ApolloProvider client={client}>
      <MemoryRouter initialEntries={[ruta]}>
        <PlanProvider>
          <EntrenamientosProvider>{ui}</EntrenamientosProvider>
        </PlanProvider>
      </MemoryRouter>
    </ApolloProvider>
  );
}

// Solo Router, para componentes que no consumen contextos.
export function renderConRouter(ui, { ruta = "/" } = {}) {
  return render(<MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>);
}
