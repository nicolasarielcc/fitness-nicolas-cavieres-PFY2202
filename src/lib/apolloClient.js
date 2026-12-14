import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client";
import { urlAbsoluta } from "./entorno";

// Fábrica: los tests crean un cliente nuevo por prueba para no heredar caché.
export function crearClienteApollo() {
  return new ApolloClient({
    link: new HttpLink({ uri: urlAbsoluta("graphql") }),
    cache: new InMemoryCache(),
  });
}
