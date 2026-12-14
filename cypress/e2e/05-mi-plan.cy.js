// Flujo 5: registrar entrenamientos en "Mi plan" y quitarlos.
describe("Mi plan", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it("agrega dos entrenamientos, ve el total y quita uno", () => {
    cy.visit("/#/entrenamiento/hiit-express");
    cy.findByRole("button", { name: "Agregar a mi plan" }).click();
    cy.findByRole("button", { name: "Quitar de mi plan" }).should("be.visible");

    cy.visit("/#/entrenamiento/yoga-matinal");
    cy.findByRole("button", { name: "Agregar a mi plan" }).click();
    cy.findByRole("link", { name: "Mi plan (2)" }).click();

    cy.findByText(/2 entrenamientos · 45 min en total/).should("be.visible");
    cy.findByRole("button", { name: "Quitar HIIT express de mi plan" }).click();
    cy.findByText(/1 entrenamientos · 30 min en total/).should("be.visible");
    cy.findByRole("link", { name: "HIIT express" }).should("not.exist");
  });
});
