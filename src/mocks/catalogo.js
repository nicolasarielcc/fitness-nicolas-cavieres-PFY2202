// Fuente única de datos del "backend" mock.
// La usan los handlers de MSW (navegador y Jest) y los tests importan
// estos mismos valores, así un cambio de dato se propaga a todas las suites.

export const CATEGORIAS = ["Cardio", "Fuerza", "Flexibilidad", "HIIT"];

export const entrenamientos = [
  { id: "cardio-intenso", titulo: "Cardio intenso en casa", duracionMinutos: 25, categoria: "Cardio", emoji: "🏃" },
  { id: "ciclismo-virtual", titulo: "Ciclismo virtual", duracionMinutos: 45, categoria: "Cardio", emoji: "🚴" },
  { id: "pecho-espalda", titulo: "Pecho y espalda con mancuernas", duracionMinutos: 40, categoria: "Fuerza", emoji: "🏋️" },
  { id: "pierna-gluteo", titulo: "Pierna y glúteo", duracionMinutos: 35, categoria: "Fuerza", emoji: "🦵" },
  { id: "yoga-matinal", titulo: "Yoga matinal", duracionMinutos: 30, categoria: "Flexibilidad", emoji: "🧘" },
  { id: "hiit-express", titulo: "HIIT express", duracionMinutos: 15, categoria: "HIIT", emoji: "⚡" },
];

// Detalle que entrega la API GraphQL: ejercicios, series, repeticiones y calorías.
export const detalles = {
  "cardio-intenso": {
    caloriasQuemadas: 320,
    ejercicios: [
      { nombre: "Saltos de tijera", series: 4, repeticiones: 30 },
      { nombre: "Rodillas altas", series: 4, repeticiones: 40 },
      { nombre: "Trote en el lugar", series: 3, repeticiones: 60 },
      { nombre: "Sombra de boxeo", series: 3, repeticiones: 50 },
    ],
  },
  "ciclismo-virtual": {
    caloriasQuemadas: 430,
    ejercicios: [
      { nombre: "Calentamiento a ritmo suave", series: 1, repeticiones: 10 },
      { nombre: "Intervalos de cadencia alta", series: 6, repeticiones: 2 },
      { nombre: "Subida de resistencia", series: 4, repeticiones: 3 },
    ],
  },
  "pecho-espalda": {
    caloriasQuemadas: 280,
    ejercicios: [
      { nombre: "Press de pecho con mancuernas", series: 4, repeticiones: 10 },
      { nombre: "Remo con mancuerna", series: 4, repeticiones: 12 },
      { nombre: "Aperturas", series: 3, repeticiones: 12 },
      { nombre: "Pullover", series: 3, repeticiones: 10 },
    ],
  },
  "pierna-gluteo": {
    caloriasQuemadas: 310,
    ejercicios: [
      { nombre: "Sentadilla goblet", series: 4, repeticiones: 15 },
      { nombre: "Zancadas alternadas", series: 3, repeticiones: 12 },
      { nombre: "Puente de glúteo", series: 4, repeticiones: 20 },
    ],
  },
  "yoga-matinal": {
    caloriasQuemadas: 150,
    ejercicios: [
      { nombre: "Saludo al sol", series: 5, repeticiones: 4 },
      { nombre: "Guerrero II", series: 2, repeticiones: 6 },
      { nombre: "Perro boca abajo", series: 3, repeticiones: 8 },
    ],
  },
  "hiit-express": {
    caloriasQuemadas: 260,
    ejercicios: [
      { nombre: "Tabata de sentadillas", series: 8, repeticiones: 20 },
      { nombre: "Plancha", series: 8, repeticiones: 30 },
      { nombre: "Escaladores", series: 6, repeticiones: 24 },
      { nombre: "Burpees explosivos", series: 4, repeticiones: 10 },
    ],
  },
};

// Une lista (REST) y detalle (GraphQL) para armar la respuesta de la consulta.
export function buscarEntrenamiento(id) {
  const base = entrenamientos.find((e) => e.id === id);
  const detalle = detalles[id];
  if (!base || !detalle) return null;
  return { ...base, ...detalle };
}
