// Genera TODA la evidencia de ejecución del README (docs/ejecucion/*.png) con comandos reales.
// Uso: npm run evidencia      (requiere Chrome; ver scripts/chrome.mjs)
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { chromeEjecutable } from "./chrome.mjs";

const salida = "docs/ejecucion";
fs.rmSync(salida, { recursive: true, force: true });
fs.mkdirSync(salida, { recursive: true });

const pasos = [
  ["01-entorno", "node -v && npm ls --depth=0 jest @testing-library/react msw @apollo/client cypress eslint"],
  ["02-lint", "npm run lint"],
  ["03-pruebas-unitarias", "npm test"],
  ["04-pruebas-detalle", "npx jest --verbose", "npx jest --verbose"],
  ["05-cobertura", "npm run test:coverage"],
  ["06-pruebas-e2e-chrome", "npm run e2e:evidencia"],
  ["07-build", "npm run build"],
];

for (const [nombre, mostrado, real] of pasos) {
  const r = spawnSync("node", ["scripts/captura-terminal.mjs", `${salida}/${nombre}.png`, mostrado, real ?? mostrado], { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

// Reporte HTML de cobertura que genera Jest (coverage/index.html).
const reporte = path.resolve("coverage/index.html");
if (fs.existsSync(reporte)) {
  spawnSync(
    chromeEjecutable(),
    ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--window-size=1280,1250", `--screenshot=${path.resolve(salida, "05b-cobertura-reporte-html.png")}`, `file://${reporte}`],
    { stdio: "ignore" }
  );
  process.stdout.write(`${salida}/05b-cobertura-reporte-html.png\n`);
}
