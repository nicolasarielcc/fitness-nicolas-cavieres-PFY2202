import { useMemo } from "react";
import { HashRouter } from "react-router-dom";
import { ApolloProvider } from "@apollo/client/react";
import { crearClienteApollo } from "./lib/apolloClient";
import AppRoutes from "./AppRoutes";

export default function App() {
  const client = useMemo(() => crearClienteApollo(), []);
  return (
    <ApolloProvider client={client}>
      <HashRouter>
        <AppRoutes />
      </HashRouter>
    </ApolloProvider>
  );
}
