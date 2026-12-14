// Capa de acceso REST: JSON correcto, ApiError por status 500 y por caída de red, y urlAbsoluta.
import { http, HttpResponse } from "msw";
import { server } from "../test/server";
import { pedirJson, ApiError } from "./api";
import { urlAbsoluta } from "./entorno";
import { entrenamientos } from "../mocks/catalogo";

describe("lib/api", () => {
  it("devuelve el JSON de la lista de entrenamientos", async () => {
    await expect(pedirJson("api/entrenamientos")).resolves.toEqual(entrenamientos);
  });

  it("lanza ApiError con el status cuando el servidor responde 500", async () => {
    const error = await pedirJson("api/entrenamientos?fail=500").catch((e) => e);
    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(500);
    expect(error.message).toMatch(/500/);
  });

  it("lanza ApiError cuando falla la red", async () => {
    server.use(http.get("*/api/entrenamientos", () => HttpResponse.error()));
    await expect(pedirJson("api/entrenamientos")).rejects.toThrow("No se pudo conectar con el servidor");
  });

  it("urlAbsoluta antepone el origen y quita la barra inicial", () => {
    expect(urlAbsoluta("/graphql")).toBe(`${window.location.origin}/graphql`);
  });
});
