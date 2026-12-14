// Contexto «Mi plan»: agregar sin duplicar, quitar, persistir en localStorage y tolerar datos corruptos.
import { render, screen, renderHook, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PlanProvider, usePlan } from "./PlanContext";

function Probador() {
  const { ids, agregar, quitar, estaEnPlan } = usePlan();
  return (
    <div>
      <p>ids: {ids.join(",") || "ninguno"}</p>
      <p>{estaEnPlan("a") ? "a en plan" : "a fuera"}</p>
      <button onClick={() => agregar("a")}>agregar a</button>
      <button onClick={() => quitar("a")}>quitar a</button>
    </div>
  );
}

describe("PlanContext", () => {
  it("agrega sin duplicar, quita y persiste en localStorage", async () => {
    render(<PlanProvider><Probador /></PlanProvider>);
    expect(screen.getByText("ids: ninguno")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "agregar a" }));
    await userEvent.click(screen.getByRole("button", { name: "agregar a" }));
    expect(screen.getByText("ids: a")).toBeInTheDocument();
    expect(screen.getByText("a en plan")).toBeInTheDocument();
    expect(JSON.parse(localStorage.getItem("mi-plan-fitness"))).toEqual(["a"]);

    await userEvent.click(screen.getByRole("button", { name: "quitar a" }));
    expect(screen.getByText("a fuera")).toBeInTheDocument();
  });

  it("recupera el plan guardado al iniciar", () => {
    localStorage.setItem("mi-plan-fitness", JSON.stringify(["a"]));
    render(<PlanProvider><Probador /></PlanProvider>);
    expect(screen.getByText("ids: a")).toBeInTheDocument();
  });

  it("ignora datos corruptos o con formato inesperado", () => {
    localStorage.setItem("mi-plan-fitness", "{no es json");
    const { unmount } = render(<PlanProvider><Probador /></PlanProvider>);
    expect(screen.getByText("ids: ninguno")).toBeInTheDocument();
    unmount();

    localStorage.setItem("mi-plan-fitness", JSON.stringify({ a: 1 }));
    render(<PlanProvider><Probador /></PlanProvider>);
    expect(screen.getByText("ids: ninguno")).toBeInTheDocument();
  });

  it("usePlan lanza error fuera del provider", () => {
    jest.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => usePlan())).toThrow(/PlanProvider/);
  });

  it("agregar actualiza el estado visto desde un hook", () => {
    const { result } = renderHook(() => usePlan(), { wrapper: PlanProvider });
    act(() => result.current.agregar("x"));
    expect(result.current.ids).toEqual(["x"]);
  });
});
