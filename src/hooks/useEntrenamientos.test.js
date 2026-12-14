// Hook de datos REST: loading → datos, error, refetch y descarte al desmontar. Backend: MSW.
import { renderHook, waitFor, act } from "@testing-library/react";
import { http, HttpResponse } from "msw";
import { server } from "../test/server";
import { useEntrenamientos } from "./useEntrenamientos";
import { entrenamientos } from "../mocks/catalogo";

describe("useEntrenamientos", () => {
  it("parte en loading y termina con los datos", async () => {
    const { result } = renderHook(() => useEntrenamientos());
    expect(result.current.loading).toBe(true);
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.entrenamientos).toEqual(entrenamientos);
    expect(result.current.error).toBeNull();
  });

  it("informa el error cuando el servidor falla", async () => {
    const { result } = renderHook(() => useEntrenamientos("500"));
    await waitFor(() => expect(result.current.error).toMatch(/500/));
    expect(result.current.entrenamientos).toEqual([]);
  });

  it("refetch vuelve a consultar y se recupera de un error", async () => {
    server.use(http.get("*/api/entrenamientos", () => HttpResponse.json({}, { status: 500 }), { once: true }));
    const { result } = renderHook(() => useEntrenamientos());
    await waitFor(() => expect(result.current.error).not.toBeNull());

    act(() => result.current.refetch());
    await waitFor(() => expect(result.current.entrenamientos).toHaveLength(entrenamientos.length));
    expect(result.current.error).toBeNull();
  });

  it("descarta la respuesta si el componente se desmonta antes de recibirla", async () => {
    const { result, unmount } = renderHook(() => useEntrenamientos());
    unmount();
    await new Promise((r) => setTimeout(r, 50));
    expect(result.current.entrenamientos).toEqual([]);
  });
});
