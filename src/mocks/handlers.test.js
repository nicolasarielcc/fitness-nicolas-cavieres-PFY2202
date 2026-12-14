// Handlers de MSW con la latencia real del navegador (REST y GraphQL).
import { server } from "../test/server";
import { handlers } from "./handlers";
import { entrenamientos } from "./catalogo";
import { urlAbsoluta } from "../lib/entorno";

// Los handlers por defecto (los del navegador) simulan latencia de red.
describe("handlers con latencia (los del navegador)", () => {
  it("REST responde la lista después del delay", async () => {
    server.use(...handlers);
    const inicio = Date.now();
    const respuesta = await fetch(urlAbsoluta("api/entrenamientos"));
    expect(await respuesta.json()).toEqual(entrenamientos);
    expect(Date.now() - inicio).toBeGreaterThanOrEqual(500);
  });

  it("GraphQL responde el detalle después del delay", async () => {
    server.use(...handlers);
    const respuesta = await fetch(urlAbsoluta("graphql"), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: "query DetalleEntrenamiento($id: ID!) { entrenamiento(id: $id) { id titulo } }",
        variables: { id: "yoga-matinal" },
      }),
    });
    const { data } = await respuesta.json();
    expect(data.entrenamiento).toMatchObject({ id: "yoga-matinal", titulo: "Yoga matinal" });
  });
});
