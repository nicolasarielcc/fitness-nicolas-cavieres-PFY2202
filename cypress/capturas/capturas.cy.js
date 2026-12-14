// Genera las capturas de evidencia del README (no forma parte de los 5 specs E2E).
// Ejecutar con: npm run capturas  → docs/capturas/*.png
const tamanos = {
  desktop: [1280, 800],
  tablet: [768, 1024],
  movil: [390, 844],
};

const foto = (nombre) => cy.screenshot(nombre, { capture: "fullPage", overwrite: true });

describe("Capturas de evidencia", () => {
  beforeEach(() => cy.clearLocalStorage());

  Object.entries(tamanos).forEach(([nombre, [ancho, alto]]) => {
    it(`lista y detalle en ${nombre}`, () => {
      cy.viewport(ancho, alto);

      cy.visit("/#/");
      cy.findAllByTestId("entrenamiento-card").should("have.length", 6);
      foto(`01-lista-${nombre}`);

      cy.visit("/#/entrenamiento/hiit-express");
      cy.findByRole("heading", { level: 1, name: "HIIT express" }).should("be.visible");
      foto(`02-detalle-${nombre}`);
    });
  });

  it("filtro, mi plan, error y 404 en desktop", () => {
    cy.viewport(...tamanos.desktop);

    cy.visit("/#/");
    cy.findByRole("button", { name: "Cardio" }).click();
    cy.findAllByTestId("entrenamiento-card").should("have.length", 2);
    foto("03-filtro-cardio-desktop");

    cy.visit("/#/?fail=500");
    cy.findByRole("alert").should("contain", "500");
    foto("05-error-500-desktop");

    cy.visit("/#/entrenamiento/no-existe");
    cy.findByRole("alert").should("contain", "No existe el entrenamiento");
    foto("06-error-graphql-desktop");

    cy.visit("/#/ruta-inexistente");
    cy.findByRole("heading", { name: /página no encontrada/i }).should("be.visible");
    foto("07-404-desktop");

    // Al final: usa clics y deja foco, por eso va después de las capturas de error.
    cy.visit("/#/entrenamiento/hiit-express");
    cy.findByRole("button", { name: "Agregar a mi plan" }).click();
    cy.visit("/#/entrenamiento/yoga-matinal");
    cy.findByRole("button", { name: "Agregar a mi plan" }).click();
    cy.findByRole("link", { name: "Mi plan (2)" }).click();
    cy.findByText(/2 entrenamientos · 45 min en total/).should("be.visible");
    cy.document().then((doc) => doc.activeElement.blur()); // sin anillo de foco en la captura
    foto("08-mi-plan-desktop");
  });
});
