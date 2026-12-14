// Levanta Vite (con MSW en el navegador), espera a que responda, corre Cypress
// y apaga el servidor devolviendo el código de salida real de Cypress.
import { spawn } from "node:child_process";

const URL_APP = "http://127.0.0.1:5174";
const abrirGui = process.argv.includes("--open");
const soloCapturas = process.argv.includes("--capturas");

const servidor = spawn("npx", ["vite", "--host", "127.0.0.1", "--port", "5174", "--strictPort"], {
  stdio: "ignore",
  detached: true,
});

function apagar() {
  try {
    process.kill(-servidor.pid, "SIGTERM");
  } catch {
    /* el servidor ya terminó */
  }
}
process.on("SIGINT", () => { apagar(); process.exit(130); });

async function esperarServidor(intentos = 60) {
  for (let i = 0; i < intentos; i++) {
    try {
      if ((await fetch(URL_APP)).ok) return;
    } catch {
      /* aún no responde */
    }
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`El servidor no respondió en ${URL_APP}`);
}

let codigo = 1;
try {
  await esperarServidor();
  codigo = await new Promise((resolve) => {
    const cypress = spawn("npx", ["cypress", abrirGui ? "open" : "run", "--e2e", ...(soloCapturas ? ["--config", "specPattern=cypress/capturas/**/*.cy.js"] : [])], { stdio: "inherit" });
    cypress.on("close", resolve);
  });
} catch (error) {
  process.stderr.write(`${error.message}\n`);
} finally {
  apagar();
}
process.exit(codigo ?? 1);
