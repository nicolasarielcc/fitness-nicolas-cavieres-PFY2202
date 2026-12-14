import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import jest from "eslint-plugin-jest";

export default [
  { ignores: ["dist", "coverage", "public/mockServiceWorker.js", "cypress/screenshots", "cypress/videos"] },
  js.configs.recommended,
  {
    files: ["**/*.{js,jsx,mjs}"],
    plugins: { react, "react-hooks": reactHooks },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node, __BASE_URL__: "readonly" },
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: "detect" } },
    rules: {
      ...react.configs.recommended.rules,
      ...react.configs["jsx-runtime"].rules,
      ...reactHooks.configs.recommended.rules,
      "react/prop-types": "off",
      "no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
      "no-console": "warn",
      eqeqeq: "error",
    },
  },
  {
    // Pruebas unitarias (Jest)
    files: ["src/**/*.test.{js,jsx}", "src/test/**"],
    ...jest.configs["flat/recommended"],
    languageOptions: { globals: { ...globals.jest, ...globals.browser, ...globals.node } },
    rules: { ...jest.configs["flat/recommended"].rules, "jest/expect-expect": "error" },
  },
  {
    // Pruebas E2E (Cypress): sus globals se declaran a mano
    files: ["cypress/**/*.js", "cypress.config.js"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node, cy: "readonly", Cypress: "readonly", describe: "readonly", it: "readonly", beforeEach: "readonly", afterEach: "readonly", expect: "readonly" },
    },
  },
  {
    files: ["*.cjs"],
    languageOptions: { sourceType: "commonjs", globals: globals.node },
  },
];
