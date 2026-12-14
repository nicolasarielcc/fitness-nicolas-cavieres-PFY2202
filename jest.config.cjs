module.exports = {
  // Reporter explícito: lista cada archivo (PASS/FAIL) y, con --verbose, cada prueba.
  reporters: ["default"],
  testEnvironment: "<rootDir>/jest.env.cjs",
  // MSW/Apollo deben resolverse con sus builds de Node, no con las de navegador.
  testEnvironmentOptions: { customExportConditions: [""] },
  setupFilesAfterEnv: ["<rootDir>/src/test/setup.js"],
  testMatch: ["<rootDir>/src/**/*.test.{js,jsx}"],
  // Dependencias de MSW publicadas solo como ESM: Babel las transforma a CommonJS.
  transform: { "\\.[cm]?[jt]sx?$": "babel-jest" },
  transformIgnorePatterns: ["/node_modules/(?!(rettime|until-async|@open-draft|@mswjs|strict-event-emitter|outvariant|headers-polyfill|is-node-process)/)"],
  moduleNameMapper: { "\\.css$": "<rootDir>/src/test/estiloMock.js" },
  // Constante que Vite inyecta con `define` (ver src/lib/entorno.js).
  globals: { __BASE_URL__: "/" },
  collectCoverageFrom: [
    "src/**/*.{js,jsx}",
    "!src/main.jsx",
    "!src/mocks/browser.js",
    "!src/test/**",
    "!src/**/*.test.{js,jsx}",
  ],
  coverageReporters: ["text", "html", "json-summary"],
  coverageThreshold: {
    global: { statements: 90, functions: 90, lines: 90, branches: 80 },
  },
};
