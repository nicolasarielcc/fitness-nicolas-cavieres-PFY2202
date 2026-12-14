import { defineConfig } from "cypress";
import fs from "node:fs";
import path from "node:path";

export default defineConfig({
  // Carpeta de las capturas de evidencia (npm run capturas).
  screenshotsFolder: "docs/capturas",
  // Sin esto, cada `cypress run` borra docs/capturas antes de empezar.
  trashAssetsBeforeRuns: false,
  e2e: {
    // Host IPv4 explícito: coincide con `npm run dev:e2e` (vite --host 127.0.0.1).
    baseUrl: "http://127.0.0.1:5174",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: false,
    // Los handlers de MSW simulan ~700 ms de latencia: se da margen real.
    defaultCommandTimeout: 6000,
    retries: { runMode: 0, openMode: 0 },
    setupNodeEvents(on) {
      // Cypress guarda las capturas en una subcarpeta por spec: se aplanan en docs/capturas/.
      on("after:screenshot", (detalles) => {
        const destino = path.join("docs", "capturas", path.basename(detalles.path));
        fs.mkdirSync(path.dirname(destino), { recursive: true });
        fs.renameSync(detalles.path, destino);
        fs.rmSync(path.dirname(detalles.path), { recursive: true, force: true });
        return { path: destino };
      });
    },
  },
});
