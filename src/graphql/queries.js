import { gql } from "@apollo/client";

export const DETALLE_ENTRENAMIENTO = gql`
  query DetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      titulo
      categoria
      duracionMinutos
      caloriasQuemadas
      ejercicios {
        nombre
        series
        repeticiones
      }
    }
  }
`;
