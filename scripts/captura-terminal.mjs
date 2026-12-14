/* eslint-disable no-control-regex -- los códigos ANSI empiezan con el carácter de control ESC (\x1b) */
// Ejecuta un comando REAL, toma su salida (con colores ANSI) y la fotografía con Chrome.
// Uso: node scripts/captura-terminal.mjs <salida.png> "<comando mostrado>" ["<comando real>"]
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { chromeEjecutable } from "./chrome.mjs";

const [salida, mostrado, real = mostrado] = process.argv.slice(2);

const PALETA = {
  30: "#6e7681", 31: "#ff7b72", 32: "#3fb950", 33: "#d29922", 34: "#79c0ff", 35: "#d2a8ff", 36: "#56d4dd", 37: "#e6edf3",
  90: "#8b949e", 91: "#ffa198", 92: "#56d364", 93: "#e3b341", 94: "#a5d6ff", 95: "#e2c5ff", 96: "#76e3ea", 97: "#ffffff",
};
const FONDO = { 40: "#6e7681", 41: "#da3633", 42: "#238636", 43: "#9e6a03", 44: "#1f6feb", 45: "#8957e5", 46: "#1b7c83", 47: "#e6edf3" };
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// ANSI (solo colores y estilos) -> HTML. Los demás códigos de control se descartan.
function ansiAHtml(texto) {
  const lineas = texto
    .replace(/\x1b\[[0-9;]*[ABCDEFGHJKSTf]/g, "")
    .replace(/\x1b\][^\x07]*\x07/g, "")
    .split("\n")
    .map((l) => l.split("\r").pop());
  let estado = { fg: null, bg: null, b: false, d: false, i: false, inv: false };
  const salida = lineas.map((linea) => {
    let html = "";
    let ultimo = 0;
    const re = /\x1b\[([0-9;]*)m/g;
    const pintar = (t) => {
      if (!t) return;
      let fg = estado.fg, bg = estado.bg;
      if (estado.inv) [fg, bg] = [bg ?? "#0d1117", fg ?? "#e6edf3"];
      const css = [fg && `color:${fg}`, bg && `background:${bg}`, estado.b && "font-weight:700", estado.d && "opacity:.65", estado.i && "font-style:italic"].filter(Boolean).join(";");
      html += css ? `<span style="${css}">${esc(t)}</span>` : esc(t);
    };
    for (let m; (m = re.exec(linea)); ) {
      pintar(linea.slice(ultimo, m.index));
      ultimo = re.lastIndex;
      for (const c of (m[1] || "0").split(";").map(Number)) {
        if (c === 0) estado = { fg: null, bg: null, b: false, d: false, i: false, inv: false };
        else if (c === 1) estado.b = true;
        else if (c === 2) estado.d = true;
        else if (c === 3) estado.i = true;
        else if (c === 7) estado.inv = true;
        else if (c === 22) { estado.b = false; estado.d = false; }
        else if (c === 23) estado.i = false;
        else if (c === 27) estado.inv = false;
        else if (c === 39) estado.fg = null;
        else if (c === 49) estado.bg = null;
        else if (PALETA[c]) estado.fg = PALETA[c];
        else if (FONDO[c]) estado.bg = FONDO[c];
      }
    }
    pintar(linea.slice(ultimo));
    return html;
  });
  return salida;
}

const proyecto = process.cwd();
const resultado = spawnSync(real, {
  cwd: proyecto,
  shell: true,
  encoding: "utf8",
  maxBuffer: 64 * 1024 * 1024,
  env: { ...process.env, FORCE_COLOR: "1", NO_COLOR: undefined, CI: "" },
});
const bruto = `${resultado.stdout ?? ""}${resultado.stderr ?? ""}`.replace(/\n+$/, "");
const lineas = ansiAHtml(bruto);

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;background:#0d1117}
  .ventana{width:1180px;background:#0d1117;border:1px solid #30363d;box-sizing:border-box}
  .barra{background:#161b22;color:#8b949e;font:13px system-ui,sans-serif;padding:8px 14px;border-bottom:1px solid #30363d}
  .barra b{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;background:#ff5f56}
  .barra b+b{background:#ffbd2e}.barra b+b+b{background:#27c93f}.barra span{margin-left:10px}
  pre{margin:0;padding:14px 16px;color:#e6edf3;font:13px/1.45 "DejaVu Sans Mono",Menlo,Consolas,monospace;white-space:pre}
  .prompt{color:#3fb950}.cmd{color:#fff;font-weight:700}
</style></head><body><div class="ventana">
<div class="barra"><b></b><b></b><b></b><span>${esc(path.basename(proyecto))} — bash</span></div>
<pre><span class="prompt">${esc(path.basename(proyecto))}</span>$ <span class="cmd">${esc(mostrado)}</span>
${lineas.join("\n")}
<span class="prompt">${esc(path.basename(proyecto))}</span>$ </pre></div></body></html>`;

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "captura-"));
const archivoHtml = path.join(tmp, "terminal.html");
fs.writeFileSync(archivoHtml, html);
const alto = Math.min(lineas.length * 19 + 110, 16000);
fs.mkdirSync(path.dirname(salida), { recursive: true });

const chrome = spawnSync(
  chromeEjecutable(),
  ["--headless=new", "--no-sandbox", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1", `--window-size=1180,${alto}`, `--screenshot=${path.resolve(salida)}`, `file://${archivoHtml}`],
  { encoding: "utf8" }
);
fs.rmSync(tmp, { recursive: true, force: true });
if (!fs.existsSync(salida)) {
  process.stderr.write(`No se pudo generar ${salida}\n${chrome.stderr}\n`);
  process.exit(1);
}
process.stdout.write(`${salida}  (${lineas.length} líneas, código de salida del comando: ${resultado.status})\n`);
