import { setupServer } from "msw/node";
import { crearHandlers } from "../mocks/handlers";

// Mismos handlers que el navegador, pero sin latencia para que Jest no espere.
export const server = setupServer(...crearHandlers({ delayMs: 0 }));
