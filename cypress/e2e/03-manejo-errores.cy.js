// Flujo 3: errores del mock REST (500) y del mock GraphQL (id inexistente).
describe("Manejo de errores", () => {
  it("muestra el error 500 de la lista y Reintentar recupera las tarjetas", () => {
    cy.visitarHome("?fail=500");
    cy.findByRole("alert").should("contain", "500");
    cy.findAllByTestId("entrenamiento-card").should("not.exist");

    cy.findByRole("button", { name: /reintentar/i }).click();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);
    cy.findByRole("alert").should("not.exist");
  });

  it("un id inexistente muestra el error de GraphQL y permite volver a la lista", () => {
    cy.visit("/#/entrenamiento/no-existe");
    cy.findByRole("alert").should("contain", 'No existe el entrenamiento "no-existe"');

    cy.findByRole("link", { name: /volver a entrenamientos/i }).click();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);
  });
});
