// Flujo 4: filtrar la lista por categoría.
describe("Filtro por categoría", () => {
  it("filtra Cardio, marca el chip activo y vuelve a Todas", () => {
    cy.visitarHome();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);

    cy.findByRole("button", { name: "Cardio" }).click().should("have.attr", "aria-pressed", "true");
    cy.findAllByTestId("entrenamiento-card").should("have.length", 2);
    cy.findByRole("heading", { name: "Cardio intenso en casa" }).should("be.visible");
    cy.findByRole("heading", { name: "Ciclismo virtual" }).should("be.visible");
    cy.findByRole("heading", { name: "Yoga matinal" }).should("not.exist");

    cy.findByRole("button", { name: "Todas" }).click();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 6);
  });

  it("abre el detalle desde una tarjeta filtrada", () => {
    cy.visitarHome();
    cy.findByRole("button", { name: "Fuerza" }).click();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 2);

    cy.findByRole("link", { name: "Ver detalle de Pecho y espalda con mancuernas" }).click();
    cy.findByRole("heading", { level: 1, name: "Pecho y espalda con mancuernas" }).should("be.visible");
    cy.findByText("280 kcal").should("be.visible");
  });
});
