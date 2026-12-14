// Unitaria: chips de filtro (aria-pressed) e interacción con userEvent.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FiltroCategorias from "./FiltroCategorias";

describe("FiltroCategorias", () => {
  const categorias = ["Cardio", "Fuerza"];

  it("muestra 'Todas' más cada categoría y marca la seleccionada", () => {
    render(<FiltroCategorias categorias={categorias} seleccionada="Fuerza" onSeleccionar={() => {}} />);
    expect(screen.getAllByRole("button")).toHaveLength(3);
    expect(screen.getByRole("button", { name: "Fuerza" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Todas" })).toHaveAttribute("aria-pressed", "false");
  });

  it("informa la categoría elegida", async () => {
    const onSeleccionar = jest.fn();
    render(<FiltroCategorias categorias={categorias} seleccionada="Todas" onSeleccionar={onSeleccionar} />);
    await userEvent.click(screen.getByRole("button", { name: "Cardio" }));
    expect(onSeleccionar).toHaveBeenCalledWith("Cardio");
  });
});
