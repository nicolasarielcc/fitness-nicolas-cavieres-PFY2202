// Unitaria: el layout envuelve la página con navbar, contenido (main) y pie.
import { screen } from "@testing-library/react";
import { Routes, Route } from "react-router-dom";
import { renderConProviders } from "../test/utils";
import Layout from "./Layout";

describe("Layout", () => {
  it("envuelve la página con navbar, contenido y pie", () => {
    renderConProviders(
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<p>Contenido de prueba</p>} />
        </Route>
      </Routes>
    );
    expect(screen.getByRole("navigation", { name: "Principal" })).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveTextContent("Contenido de prueba");
    expect(screen.getByRole("contentinfo")).toHaveTextContent("PFY2202");
  });
});
