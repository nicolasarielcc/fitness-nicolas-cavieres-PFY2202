// Flujo 2: el detalle (GraphQL mock) muestra los datos exactos del entrenamiento.
describe("Detalle de un entrenamiento", () => {
  it("muestra título, categoría, duración, calorías y cada ejercicio con su dosis", () => {
    cy.visit("/#/entrenamiento/hiit-express");

    cy.findByRole("heading", { level: 1, name: "HIIT express" }).should("be.visible");
    cy.findByText("HIIT").should("be.visible");
    cy.findByText("15 min").should("be.visible");
    cy.findByText("260 kcal").should("be.visible");

    cy.findAllByRole("listitem").should("have.length", 4);
    cy.contains("li", "Tabata de sentadillas").should("contain", "8 × 20");
    cy.contains("li", "Plancha").should("contain", "8 × 30");
    cy.contains("li", "Escaladores").should("contain", "6 × 24");
    cy.contains("li", "Burpees explosivos").should("contain", "4 × 10");
  });

  it("desde la lista llega al detalle correcto de otra categoría", () => {
    cy.visitarHome();
    cy.findByRole("link", { name: "Ver detalle de Pierna y glúteo" }).click();
    cy.findByRole("heading", { level: 1, name: "Pierna y glúteo" }).should("be.visible");
    cy.findByText("310 kcal").should("be.visible");
    cy.contains("li", "Sentadilla goblet").should("contain", "4 × 15");
  });
});
