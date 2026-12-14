# FitTrack — Seguimiento de entrenamientos (PFY2202 · Semana 8)

Aplicación de seguimiento de entrenamientos para la sumativa **"Desarrollando componentes frontend con calidad en el código"** de *Desarrollo Frontend II*. Lista entrenamientos con una **API REST mock** y muestra el detalle (ejercicios, series, repeticiones, calorías) con una **API GraphQL mock**. Ambas las simula **MSW**, así que no hay backend real.

Además, el proyecto incluye **pruebas unitarias** (Jest + React Testing Library + MSW), **pruebas E2E** (Cypress) y **linting** (ESLint).

- Repositorio: `fitness-nicolas-cavieres-PFY2202`
- Base reutilizada: proyecto de la S2 (`viajes`) — MSW REST + GraphQL, Apollo Client y React Router.

---

## Funcionalidades

1. **Lista de entrenamientos (REST)**: 6 rutinas con título, duración, categoría (Cardio, Fuerza, Flexibilidad, HIIT) — `GET /api/entrenamientos`.
2. **Detalle (GraphQL)**: título, categoría, duración, calorías y ejercicios con su dosis (series × repeticiones) — `query DetalleEntrenamiento`.
3. **Filtro por categoría** en la lista.
4. **Mi plan**: el usuario registra entrenamientos desde el detalle, ve el total de minutos y los quita; se guarda en `localStorage`.
5. **Estados de UI**: carga (`role="status"`), error (`role="alert"`) con botón **Reintentar**, y página **404** con enlace al inicio.
6. Diseño **responsive** (grilla fluida, navbar que se adapta, métricas en una columna en móvil).

### Rutas

| Ruta | Página | Datos |
|---|---|---|
| `/` | `Home` | REST (lista) + filtro local |
| `/entrenamiento/:id` | `Detalle` | GraphQL (`useQuery`) |
| `/mi-plan` | `MiPlan` | REST (lista) + `localStorage` |
| `*` | `NotFound` | — |

Se usa `HashRouter` (las rutas van tras `#`), igual que en S2.

---

## Stack

| Pieza | Uso |
|---|---|
| React 19 + Vite | UI con componentes funcionales y hooks |
| React Router 7 | Navegación (`react-router-dom`) |
| Apollo Client 4 | Consulta GraphQL (`useQuery`) |
| MSW 2 | Mocks REST + GraphQL (Service Worker en el navegador, `setupServer` en Jest) |
| Jest 30 + Babel | Pruebas unitarias |
| React Testing Library + user-event | Pruebas de comportamiento de usuario |
| Cypress 16 + @testing-library/cypress | Pruebas E2E |
| ESLint 9 | Linting (React, hooks, Jest) |

---

## Estructura

```text
src/
├─ mocks/
│  ├─ catalogo.js          # fuente única de datos (6 entrenamientos + detalles)
│  ├─ handlers.js          # crearHandlers({ delayMs }) → REST + GraphQL
│  └─ browser.js           # setupWorker para el navegador
├─ lib/
│  ├─ entorno.js           # BASE_URL + urlAbsoluta()
│  ├─ api.js               # pedirJson(), ApiError
│  └─ apolloClient.js      # crearClienteApollo()
├─ graphql/queries.js      # DETALLE_ENTRENAMIENTO
├─ hooks/useEntrenamientos.js   # fetch + loading/error/refetch
├─ context/
│  ├─ EntrenamientosContext.jsx # una sola consulta REST compartida
│  └─ PlanContext.jsx           # "Mi plan" + localStorage
├─ pages/                  # Home, Detalle, MiPlan, NotFound
├─ components/             # Layout, Navbar, EntrenamientoCard, EjercicioItem,
│                          # FiltroCategorias, CategoriaBadge, Loading, ErrorMessage
├─ test/                   # setup.js, server.js (MSW Node), utils.jsx, estiloMock.js
├─ App.jsx                 # ApolloProvider + HashRouter
├─ AppRoutes.jsx           # providers + rutas (se prueba con MemoryRouter)
└─ main.jsx                # arranca MSW antes de montar React
cypress/
├─ e2e/                    # 01-navegacion · 02-detalle-datos · 03-manejo-errores · 04-filtro-categoria · 05-mi-plan
└─ support/                # e2e.js (testing-library) · commands.js (visitarHome)
scripts/e2e.mjs            # levanta Vite, espera, corre Cypress y apaga el servidor
jest.config.cjs · jest.env.cjs · babel.config.cjs · cypress.config.js · eslint.config.js
```

### Una sola fuente por responsabilidad

| Responsabilidad | Único lugar |
|---|---|
| Datos de entrenamientos y detalles | `mocks/catalogo.js` |
| Latencia y contrato de los mocks | `mocks/handlers.js` (`crearHandlers`) |
| URLs absolutas / base | `lib/entorno.js` |
| Cómo falla una petición | `lib/api.js` (`ApiError`) |
| Lista REST compartida | `context/EntrenamientosContext.jsx` |
| Plan del usuario | `context/PlanContext.jsx` |

---

## Contrato de los mocks

**REST — lista** (`delay` 700 ms en navegador, 0 ms en Jest)

```http
GET /api/entrenamientos
200 → [{ "id": "hiit-express", "titulo": "HIIT express", "duracionMinutos": 15, "categoria": "HIIT", "emoji": "⚡" }, ...]
GET /api/entrenamientos?fail=500
500 → { "error": "Error del servidor" }
```

**GraphQL — detalle**

```graphql
query DetalleEntrenamiento($id: ID!) {
  entrenamiento(id: $id) {
    id titulo categoria duracionMinutos caloriasQuemadas
    ejercicios { nombre series repeticiones }
  }
}
```

Un id inexistente responde **HTTP 200 con `errors`** (convención GraphQL); la UI lo muestra en el `role="alert"`.

**Interruptor de error**: `/#/?fail=500` hace que el mock REST responda 500. **Reintentar** limpia el parámetro y vuelve a consultar. Es el mismo mecanismo en Jest y Cypress, por eso **ningún E2E usa `cy.intercept`**.

---

## Cómo ejecutarlo

```bash
npm install
npm run dev             # http://localhost:5173
npm run build           # build de producción
npm run lint            # ESLint
npm test                # Jest (una pasada)
npm run test:watch      # Jest en watch
npm run test:coverage   # Jest + cobertura (falla si baja de los umbrales)
npm run e2e             # levanta el servidor, corre los specs de Cypress y lo apaga
npm run e2e:open        # igual, con la interfaz de Cypress
```

`public/mockServiceWorker.js` está versionado a propósito (lo necesita MSW en el navegador).

---

## Pruebas unitarias (Jest + RTL + MSW)

**20 archivos de test · 60 pruebas · 60 passing.**

- **Jest** con entorno `jsdom` propio (`jest.env.cjs`), que expone `fetch`, `Response`, `AbortController`, etc. de Node, y Babel (`preset-env` + `preset-react`) para JSX/ESM.
- **MSW en Node** (`src/test/server.js`): los **mismos handlers** que usa el navegador, sin latencia. Toda integración con el backend (REST y GraphQL) está mockeada con MSW; no se mockea `fetch` a mano.
- **`renderConProviders`** (`src/test/utils.jsx`): Router en memoria + Apollo **nuevo por test** (sin caché heredada) + contextos.
- Consultas por **rol y texto accesible** (`findByRole`, `getByText`), interacciones con `userEvent` y transiciones *loading → datos* con `findBy*`.
- Casos de **éxito y de error**: 500 en REST, caída de red, `errors` de GraphQL, respuesta sin datos, `localStorage` corrupto, desmontaje antes de recibir respuesta.
- Pruebas independientes: `afterEach` limpia DOM, handlers y `localStorage`.

### Cobertura real (`npm run test:coverage`)

El enunciado exige **≥ 70 %** en Stmts, Funcs y Lines; la pauta da el puntaje completo desde **90 %**. Umbral configurado: 90 % (statements / functions / lines) y 80 % (branches); el comando falla si baja.

```text
----------------------------|---------|----------|---------|---------|-------------------
File                        | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------------------------|---------|----------|---------|---------|-------------------
All files                   |     100 |    97.36 |     100 |     100 |                   
 src                        |     100 |      100 |     100 |     100 |                   
  App.jsx                   |     100 |      100 |     100 |     100 |                   
  AppRoutes.jsx             |     100 |      100 |     100 |     100 |                   
 src/components             |     100 |      100 |     100 |     100 |                   
  CategoriaBadge.jsx        |     100 |      100 |     100 |     100 |                   
  EjercicioItem.jsx         |     100 |      100 |     100 |     100 |                   
  EntrenamientoCard.jsx     |     100 |      100 |     100 |     100 |                   
  ErrorMessage.jsx          |     100 |      100 |     100 |     100 |                   
  FiltroCategorias.jsx      |     100 |      100 |     100 |     100 |                   
  Layout.jsx                |     100 |      100 |     100 |     100 |                   
  Loading.jsx               |     100 |      100 |     100 |     100 |                   
  Navbar.jsx                |     100 |      100 |     100 |     100 |                   
 src/context                |     100 |      100 |     100 |     100 |                   
  EntrenamientosContext.jsx |     100 |      100 |     100 |     100 |                   
  PlanContext.jsx           |     100 |      100 |     100 |     100 |                   
 src/graphql                |     100 |      100 |     100 |     100 |                   
  queries.js                |     100 |      100 |     100 |     100 |                   
 src/hooks                  |     100 |      100 |     100 |     100 |                   
  useEntrenamientos.js      |     100 |      100 |     100 |     100 |                   
 src/lib                    |     100 |      100 |     100 |     100 |                   
  api.js                    |     100 |      100 |     100 |     100 |                   
  apolloClient.js           |     100 |      100 |     100 |     100 |                   
  entorno.js                |     100 |      100 |     100 |     100 |                   
 src/mocks                  |     100 |    85.71 |     100 |     100 |                   
  catalogo.js               |     100 |      100 |     100 |     100 |                   
  handlers.js               |     100 |       80 |     100 |     100 | 8                 
 src/pages                  |     100 |      100 |     100 |     100 |                   
  Detalle.jsx               |     100 |      100 |     100 |     100 |                   
  Home.jsx                  |     100 |      100 |     100 |     100 |                   
  MiPlan.jsx                |     100 |      100 |     100 |     100 |                   
  NotFound.jsx              |     100 |      100 |     100 |     100 |                   
----------------------------|---------|----------|---------|---------|-------------------
```

Excluidos de la cobertura: `main.jsx` (arranque), `mocks/browser.js` (Service Worker), `src/test/**` y los archivos de test. La única rama sin cubrir es el valor por defecto `= {}` del parámetro de `crearHandlers`.

---

## Pruebas E2E (Cypress)

`npm run e2e` → **5 specs · 8 tests · 8 passing**, contra el servidor de desarrollo con MSW activo.

| Spec | Tests | Qué valida |
|---|---|---|
| `01-navegacion.cy.js` | 1 | Lista (6 tarjetas) → detalle → volver → ruta inexistente (404) → «Volver al inicio»; verifica la ruta en cada salto |
| `02-detalle-datos.cy.js` | 2 | `/entrenamiento/hiit-express`: título, categoría, 15 min, 260 kcal y los 4 ejercicios con su dosis exacta; y llegada al detalle correcto desde la lista |
| `03-manejo-errores.cy.js` | 2 | `?fail=500` → alerta + Reintentar → lista recuperada; id inexistente → error GraphQL → volver a la lista |
| `04-filtro-categoria.cy.js` | 2 | Filtro Cardio (2 tarjetas, chip activo) y vuelta a «Todas»; detalle desde una tarjeta filtrada |
| `05-mi-plan.cy.js` | 1 | Agrega 2 entrenamientos, ve «2 entrenamientos · 45 min en total» y quita uno |

Configuración (`cypress.config.js`): `baseUrl` `http://127.0.0.1:5174`, `defaultCommandTimeout: 6000` (por la latencia simulada), selectores con `@testing-library/cypress`. **Sin `cy.wait(<número>)`**: todo espera con aserciones que reintentan solas.

`scripts/e2e.mjs` levanta Vite, espera a que responda, corre Cypress, apaga el servidor y devuelve el código de salida real de Cypress.

---

## Calidad de código (ESLint)

`npm run lint` → **sin errores ni advertencias**. Reglas: `eslint:recommended`, `react` (+ `jsx-runtime`), `react-hooks` (incluye `set-state-in-effect`), `jest/recommended`, `eqeqeq` y `no-console`.

---

## Lecciones de entorno (y cómo se resolvieron)

1. **`import.meta` no existe bajo Jest**: la base de la app se expone como constante global `__BASE_URL__` (Vite `define` y Jest `globals`) y se lee solo en `lib/entorno.js`.
2. **`fetch` con URL relativa falla en Node/jsdom**: `urlAbsoluta()` antepone `window.location.origin`.
3. **jsdom no trae `fetch` ni `Response`**: `jest.env.cjs` los toma de Node; también `AbortController`/`AbortSignal`, para evitar el choque jsdom vs undici.
4. **MSW 2 trae dependencias solo ESM** (`rettime`, `@open-draft/*`, `@mswjs/*`…): `transformIgnorePatterns` las deja pasar por Babel y `transform` incluye `.mjs`; `customExportConditions: [""]` hace que MSW resuelva su build de Node.
5. **GraphQL responde 200 con `errors`**: la rama de error se lee del objeto `error` de Apollo, no del status HTTP.
6. **Caché de Apollo entre tests**: cada `renderConProviders` crea un cliente nuevo.
7. **ESLint ↔ plugins**: `eslint-plugin-cypress` exige ESLint ≥ 10 y el resto del ecosistema usa 9; se fijó ESLint 9 y los globals de Cypress se declaran a mano en `eslint.config.js`.
8. **Regla `react-hooks/set-state-in-effect`**: `useEntrenamientos` deriva `loading` en lugar de llamar a `setState` de forma síncrona dentro del efecto.
