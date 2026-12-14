// Levanta Vite (con MSW en el navegador), espera a que responda, corre Cypress
// y apaga el servidor devolviendo el código de salida real de Cypress.
import { spawn } from "node:child_process";

const URL_APP = "http://127.0.0.1:5174";
const abrirGui = process.argv.includes("--open");
const soloCapturas = process.argv.includes("--capturas");
// --runner-shots: captura el runner de Cypress al final de cada prueba (evidencia paso a paso)
const capturarRunner = process.argv.includes("--runner-shots");
// --browser chrome | firefox | electron | /ruta/al/ejecutable  (por defecto, el que Cypress elija)
const indiceNavegador = process.argv.indexOf("--browser");
const pedido = indiceNavegador > -1 ? process.argv[indiceNavegador + 1] : null;
// Si Cypress no encuentra Chrome en el sistema, CHROME_PATH apunta al ejecutable.
const navegador = pedido === "chrome" && process.env.CHROME_PATH ? process.env.CHROME_PATH : pedido;
// --spec cypress/e2e/01-navegacion.cy.js  (para ejecutar un solo spec)
const indiceSpec = process.argv.indexOf("--spec");
const spec = indiceSpec > -1 ? process.argv[indiceSpec + 1] : null;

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
    const cypress = spawn("npx", [
      "cypress",
      abrirGui ? "open" : "run",
      "--e2e",
      ...(navegador ? ["--browser", navegador] : []),
      ...(spec ? ["--spec", spec] : []),
      ...(capturarRunner ? ["--expose", "RUNNER_SHOTS=1"] : []),
      ...(soloCapturas ? ["--config", "specPattern=cypress/capturas/**/*.cy.js"] : []),
    ], { stdio: "inherit" });
    cypress.on("close", resolve);
  });
} catch (error) {
  process.stderr.write(`${error.message}\n`);
} finally {
  apagar();
}
process.exit(codigo ?? 1);
