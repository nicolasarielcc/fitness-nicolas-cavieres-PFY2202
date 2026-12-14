import "@testing-library/cypress/add-commands";
import "./commands";

// Evidencia "paso a paso": con `--expose RUNNER_SHOTS=1` se toma, al terminar cada prueba,
// una captura del runner completo de Cypress (lista de pasos + aplicación).
// Solo se activa a propósito: `npm run e2e:evidencia`.
if (Cypress.expose("RUNNER_SHOTS")) {
  afterEach(function () {
    const nombre = `${Cypress.spec.name.replace(".cy.js", "")}--${this.currentTest.title}`
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .toLowerCase()
      .slice(0, 80);
    cy.screenshot(`runner/${nombre}`, { capture: "runner", overwrite: true });
  });
}
