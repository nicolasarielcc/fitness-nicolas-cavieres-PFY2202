// Localiza el ejecutable de Chrome: CHROME_PATH, rutas habituales o Chrome for Testing en ~/.cache.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";

export function chromeEjecutable() {
  if (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH)) return process.env.CHROME_PATH;
  for (const nombre of ["google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "chrome"]) {
    const r = spawnSync("which", [nombre], { encoding: "utf8" });
    if (r.status === 0) return r.stdout.trim();
  }
  const cache = path.join(os.homedir(), ".cache", "chrome-for-testing", "chrome");
  if (fs.existsSync(cache)) {
    for (const version of fs.readdirSync(cache)) {
      const candidato = path.join(cache, version, "chrome-linux64", "chrome");
      if (fs.existsSync(candidato)) return candidato;
    }
  }
  throw new Error("No se encontró Chrome. Instálalo o define CHROME_PATH con la ruta del ejecutable.");
}
