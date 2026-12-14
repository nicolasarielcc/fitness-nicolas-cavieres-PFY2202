// Unitaria: mensaje de error con role=alert y botón Reintentar opcional.
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ErrorMessage from "./ErrorMessage";

describe("ErrorMessage", () => {
  it("muestra el mensaje con role=alert y sin botón si no hay reintento", () => {
    render(<ErrorMessage mensaje="Algo falló" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Algo falló");
    expect(screen.queryByRole("button", { name: /reintentar/i })).not.toBeInTheDocument();
  });

  it("llama a onReintentar al presionar Reintentar", async () => {
    const onReintentar = jest.fn();
    render(<ErrorMessage mensaje="Error" onReintentar={onReintentar} />);
    await userEvent.click(screen.getByRole("button", { name: /reintentar/i }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });
});
