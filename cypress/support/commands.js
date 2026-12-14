// Abre la app en la lista y espera a que el mock REST responda.
// El router es HashRouter, por eso las rutas van después de `#`.
Cypress.Commands.add("visitarHome", (query = "") => {
  cy.visit(`/#/${query}`);
});
