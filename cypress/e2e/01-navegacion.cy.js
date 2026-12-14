// Flujo 1: navegar lista → detalle → lista → ruta inexistente → inicio.
describe("Navegación", () => {
  it("recorre lista, detalle, vuelta y página 404", () => {
    cy.visitarHome();
    cy.findByRole("heading", { name: "Entrena con un plan" }).should("be.visible");
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);

    cy.findByRole("link", { name: "Ver detalle de Yoga matinal" }).click();
    cy.location("hash").should("eq", "#/entrenamiento/yoga-matinal");
    cy.findByRole("heading", { level: 1, name: "Yoga matinal" }).should("be.visible");

    cy.findByRole("link", { name: /volver a entrenamientos/i }).click();
    cy.location("hash").should("eq", "#/");
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);

    cy.visit("/#/ruta-que-no-existe");
    cy.findByRole("heading", { name: /página no encontrada/i }).should("be.visible");
    cy.findByRole("link", { name: /volver al inicio/i }).click();
    cy.location("hash").should("eq", "#/");
  });
});
