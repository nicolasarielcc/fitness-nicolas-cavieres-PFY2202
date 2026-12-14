import { http, HttpResponse, delay, graphql } from "msw";
import { entrenamientos, buscarEntrenamiento } from "./catalogo";

const api = graphql.link("*/graphql");

// crearHandlers({ delayMs }) permite usar la misma definición con latencia
// en el navegador / Cypress y sin latencia en Jest.
export function crearHandlers({ delayMs = 0 } = {}) {
  return [
    // REST: lista de entrenamientos. `?fail=500` simula una caída del servidor.
    http.get("*/api/entrenamientos", async ({ request }) => {
      if (delayMs) await delay(delayMs);
      const url = new URL(request.url);
      if (url.searchParams.get("fail") === "500") {
        return HttpResponse.json({ error: "Error del servidor" }, { status: 500 });
      }
      return HttpResponse.json(entrenamientos);
    }),

    // GraphQL: detalle. Un id inexistente responde 200 con `errors` (convención GraphQL).
    api.query("DetalleEntrenamiento", async ({ variables }) => {
      if (delayMs) await delay(delayMs);
      const entrenamiento = buscarEntrenamiento(variables.id);
      if (!entrenamiento) {
        return HttpResponse.json({
          errors: [{ message: `No existe el entrenamiento "${variables.id}"` }],
        });
      }
      return HttpResponse.json({ data: { entrenamiento } });
    }),
  ];
}

export const handlers = crearHandlers({ delayMs: 700 });
