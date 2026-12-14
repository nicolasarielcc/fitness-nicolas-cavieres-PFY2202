import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const base = process.env.VITE_BASE ?? "/";

export default defineConfig({
  plugins: [react()],
  base,
  // Misma constante que define jest.config.js (ver src/lib/entorno.js).
  define: { __BASE_URL__: JSON.stringify(base) },
  server: { port: 5173 },
});
