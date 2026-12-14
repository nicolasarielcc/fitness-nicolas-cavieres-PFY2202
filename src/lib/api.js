import { urlAbsoluta } from "./entorno";

export class ApiError extends Error {
  constructor(mensaje, status) {
    super(mensaje);
    this.name = "ApiError";
    this.status = status;
  }
}

// GET que devuelve JSON o lanza ApiError con un mensaje legible.
export async function pedirJson(ruta) {
  let respuesta;
  try {
    respuesta = await fetch(urlAbsoluta(ruta));
  } catch {
    throw new ApiError("No se pudo conectar con el servidor");
  }
  if (!respuesta.ok) {
    throw new ApiError(`Error ${respuesta.status} al cargar los entrenamientos`, respuesta.status);
  }
  return respuesta.json();
}
