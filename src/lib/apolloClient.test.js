// Cliente Apollo: consulta el detalle contra el mock GraphQL y crea una caché por cliente.
import { crearClienteApollo } from "./apolloClient";
import { DETALLE_ENTRENAMIENTO } from "../graphql/queries";

describe("crearClienteApollo", () => {
  it("consulta el detalle contra el mock GraphQL", async () => {
    const client = crearClienteApollo();
    const { data } = await client.query({ query: DETALLE_ENTRENAMIENTO, variables: { id: "yoga-matinal" } });
    expect(data.entrenamiento).toMatchObject({ id: "yoga-matinal", caloriasQuemadas: 150 });
  });

  it("cada llamada entrega un cliente con caché propia", () => {
    expect(crearClienteApollo()).not.toBe(crearClienteApollo());
  });
});
