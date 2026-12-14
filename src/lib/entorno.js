// `__BASE_URL__` lo inyecta Vite (vite.config.js -> define) y Jest (jest.config.js -> globals).
// Se aísla acá para que ningún otro módulo use `import.meta`, que Jest no puede parsear.
export const BASE_URL = __BASE_URL__;

// fetch en Node/jsdom no resuelve URLs relativas: se construye una absoluta.
export function urlAbsoluta(ruta) {
  const limpia = ruta.replace(/^\//, "");
  return `${window.location.origin}${BASE_URL}${limpia}`;
}
