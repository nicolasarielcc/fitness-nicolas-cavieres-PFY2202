// Entorno jsdom + los globals de Node que MSW y Apollo necesitan (fetch, Response, etc.).
// jest-environment-jsdom no los expone por defecto.
const { default: JSDOMEnvironment } = require("jest-environment-jsdom");

class EntornoFitness extends JSDOMEnvironment {
  constructor(...args) {
    super(...args);
    const g = this.global;
    Object.assign(g, {
      fetch, Headers, Request, Response, FormData,
      TextEncoder, TextDecoder, ReadableStream, WritableStream, TransformStream,
      BroadcastChannel, structuredClone,
      // Mismo AbortController que usa el fetch de Node: evita el choque jsdom vs undici.
      AbortController, AbortSignal,
    });
  }
}

module.exports = EntornoFitness;
