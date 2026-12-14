# FitTrack — Seguimiento de entrenamientos

**Desarrollo Frontend II (PFY2202) · Semana 8 · Actividad sumativa «Desarrollando componentes frontend con calidad en el código»**

Aplicación de seguimiento de entrenamientos hecha con **React, HTML, CSS y JavaScript**. Lista los entrenamientos con una **API REST mock** y muestra el detalle de cada uno (ejercicios, series, repeticiones y calorías) con una **API GraphQL mock**. Ambas las simula **MSW**, por lo que no hay backend real. El usuario también puede registrar entrenamientos en **«Mi plan»** y seguir su total de minutos.

El proyecto se entrega con **pruebas unitarias** (Jest + React Testing Library + MSW), **pruebas E2E** (Cypress) y **linting** (ESLint).

- Repositorio: <https://github.com/nicolasarielcc/fitness-nicolas-cavieres-PFY2202> (formato exigido `fitness-nombre-apellido-siglaCurso`)
- Base reutilizada: proyecto de la S2 (`viajes`): MSW REST + GraphQL, Apollo Client y React Router.

## Resumen de resultados

| Verificación | Comando | Resultado real |
|---|---|---|
| Pruebas unitarias | `npm test` | **21 archivos · 65 pruebas · 65 passing** |
| Cobertura | `npm run test:coverage` | **Stmts 100 % · Funcs 100 % · Lines 100 % · Branch 97,46 %** (exigido: ≥ 70 %; pauta 100 %: 90 %) |
| Pruebas E2E | `npm run e2e` | **5 specs · 8 tests · 8 passing** (exigido: ≥ 4) |
| Linting | `npm run lint` | sin errores ni advertencias |
| Build | `npm run build` | build de producción OK |

## Cumplimiento de la pauta de evaluación (100 puntos)

| N° | Criterio (nivel «Completamente Logrado») | Pts | Cómo se cumple y dónde verificarlo |
|---|---|---|---|
| 1 | **Construcción y funcionamiento del frontend**: cubre todos los requerimientos y funciona sin problemas. | 20 | Lista REST con título, duración y categoría; detalle GraphQL con ejercicios, repeticiones y calorías; navegación lista ↔ detalle; «Mi plan». Cero errores en Jest y Cypress. Ver [Funcionalidades](#funcionalidades) y [Pantallazos](#pantallazos). |
| 2 | **Implementación y utilización de Jest**: configurado y usado eficazmente para el objetivo de cobertura. | 10 | `jest.config.cjs`, `jest.env.cjs`, `babel.config.cjs`; scripts `test` / `test:coverage` con `coverageThreshold` (el comando falla si baja). 65 pruebas. Ver [Pruebas unitarias](#pruebas-unitarias-jest--rtl--msw). |
| 3 | **Implementación y utilización de RTL**: interacciones y flujos de datos en componentes complejos. | 10 | `renderConProviders` (`src/test/utils.jsx`); pruebas de `Home`, `Detalle`, `MiPlan`, contextos y `App` con `userEvent` (filtro, clic, Reintentar, agregar/quitar) y `findBy*` para loading → datos. |
| 4 | **Pruebas unitarias para lograr cobertura**: 90 % y bien organizadas y documentadas. | 25 | **100 % Stmts/Funcs/Lines** (tabla [abajo](#cobertura-real-npm-run-testcoverage)). Un archivo `*.test.js(x)` por unidad, junto al código, **cada uno con un encabezado que documenta su propósito**, nombres descriptivos y pruebas independientes. |
| 5 | **Implementación y utilización de Cypress**: configurado correctamente, con pruebas de casos comunes. | 10 | `cypress.config.js`, `cypress/support/` (`@testing-library/cypress` + comando `visitarHome`), scripts `npm run e2e` y `npm run e2e:chrome` (levantan el servidor con MSW, corren Cypress y lo apagan). Ejecutado en Chrome: ver [Ejecución paso a paso](#ejecución-paso-a-paso-evidencia-real). |
| 6 | **Creación de pruebas E2E**: 4 pruebas que cubren los flujos principales. | 25 | **5 specs / 8 tests** en `cypress/e2e/`: navegación · detalle con datos exactos · manejo de errores · filtro por categoría · Mi plan. Ver [Pruebas E2E](#pruebas-e2e-cypress). |

### Requisitos del enunciado

| Requisito | Estado | Evidencia |
|---|---|---|
| App con HTML, JavaScript, CSS y React para seguir planes de ejercicio | Sí | `src/`, «Mi plan» |
| API REST mock que lista entrenamientos (título, duración, categoría) | Sí | `GET /api/entrenamientos` en `src/mocks/handlers.js` |
| API GraphQL mock con ejercicios, repeticiones y calorías | Sí | `query DetalleEntrenamiento` |
| La interfaz lista los entrenamientos y muestra el detalle individual | Sí | páginas `Home` y `Detalle` |
| Jest + React Testing Library | Sí | `jest.config.cjs`, 21 archivos de test |
| MSW para **todas** las integraciones con el backend | Sí | `src/test/server.js`; no se mockea `fetch` a mano |
| Cobertura ≥ 70 % en Stmts, Funcs y Lines | Sí | 100 % / 100 % / 100 % |
| Cypress con ≥ 4 pruebas E2E de acciones de usuario | Sí | 5 specs, 8 tests |
| Repositorio `fitness-nombre-apellido-siglaCurso` y url compartida | Sí | enlace arriba |

---

## Funcionalidades

1. **Lista de entrenamientos (REST)**: 6 rutinas con título, duración y categoría (Cardio, Fuerza, Flexibilidad, HIIT).
2. **Detalle (GraphQL)**: título, categoría, duración, calorías y ejercicios con su dosis (series × repeticiones).
3. **Filtro por categoría** en la lista.
4. **Mi plan**: el usuario registra entrenamientos desde el detalle, ve el total de minutos y los quita. Se guarda en `localStorage`.
5. **Estados de UI**: carga (`role="status"`), error (`role="alert"`) con botón **Reintentar** y página **404** con enlace al inicio.
6. **Diseño responsive** (escritorio, tablet y móvil) con íconos SVG propios por categoría.

| Ruta | Página | Datos |
|---|---|---|
| `/` | `Home` | REST (lista) + filtro local |
| `/entrenamiento/:id` | `Detalle` | GraphQL (`useQuery`) |
| `/mi-plan` | `MiPlan` | REST (lista) + `localStorage` |
| `*` | `NotFound` | — |

Se usa `HashRouter` (las rutas van tras `#`).

## Pantallazos

Generados automáticamente con Cypress (`npm run capturas`) en tres tamaños de pantalla.

### Lista de entrenamientos (REST)

| Escritorio (1280 px) | Tablet (768 px) | Móvil (390 px) |
|---|---|---|
| ![Lista en escritorio](docs/capturas/01-lista-desktop.png) | ![Lista en tablet](docs/capturas/01-lista-tablet.png) | ![Lista en móvil](docs/capturas/01-lista-movil.png) |

### Detalle de un entrenamiento (GraphQL)

| Escritorio (1280 px) | Tablet (768 px) | Móvil (390 px) |
|---|---|---|
| ![Detalle en escritorio](docs/capturas/02-detalle-desktop.png) | ![Detalle en tablet](docs/capturas/02-detalle-tablet.png) | ![Detalle en móvil](docs/capturas/02-detalle-movil.png) |

### Filtro, Mi plan y estados de error (escritorio)

| Filtro «Cardio» | Mi plan |
|---|---|
| ![Filtro por categoría](docs/capturas/03-filtro-cardio-desktop.png) | ![Mi plan](docs/capturas/08-mi-plan-desktop.png) |

| Error 500 en la lista (REST) | Error de GraphQL (id inexistente) | Página 404 |
|---|---|---|
| ![Error 500](docs/capturas/05-error-500-desktop.png) | ![Error GraphQL](docs/capturas/06-error-graphql-desktop.png) | ![404](docs/capturas/07-404-desktop.png) |

---

## Ejecución paso a paso (evidencia real)

Todas las imágenes de esta sección salen de ejecuciones reales de los comandos mostrados, en este mismo repositorio. La salida de terminal se fotografía con Chrome (`scripts/captura-terminal.mjs`) y las del runner de Cypress son capturas directas del runner. Se regeneran con `npm run evidencia`.

### Paso 1. Entorno y dependencias

`node -v` y las versiones instaladas de las herramientas de prueba.

![Paso 1: entorno](docs/ejecucion/01-entorno.png)

### Paso 2. Linting (`npm run lint`)

ESLint termina sin errores ni advertencias.

![Paso 2: lint](docs/ejecucion/02-lint.png)

### Paso 3. Pruebas unitarias (`npm test`)

Jest ejecuta los 21 archivos de prueba y las 65 pruebas.

![Paso 3: pruebas unitarias](docs/ejecucion/03-pruebas-unitarias.png)

### Paso 4. Organización y documentación de las pruebas (`npx jest --verbose`)

Cada archivo de prueba corresponde a una unidad del código, y cada prueba tiene un nombre que describe el comportamiento que verifica. Es la lista de especificaciones del proyecto.

![Paso 4: detalle de las pruebas](docs/ejecucion/04-pruebas-detalle.png)

### Paso 5. Cobertura (`npm run test:coverage`)

Tabla de cobertura por archivo (Stmts, Branch, Funcs y Lines) y el resumen de la corrida.

![Paso 5: cobertura en terminal](docs/ejecucion/05-cobertura.png)

Reporte HTML de cobertura que genera Jest (`coverage/index.html`):

![Paso 5: reporte HTML de cobertura](docs/ejecucion/05b-cobertura-reporte-html.png)

### Paso 6. Pruebas E2E en Chrome (`npm run e2e:evidencia`)

Cypress levanta la app con MSW, ejecuta los 5 specs en Chrome y entrega el resumen final (8 tests, 8 passing).

![Paso 6: pruebas E2E en Chrome](docs/ejecucion/06-pruebas-e2e-chrome.png)

#### El runner de Cypress, prueba por prueba

Cada captura muestra el runner completo: a la izquierda cada paso que ejecuta la prueba (`visit`, `findByRole`, `click`, `assert`) y a la derecha la aplicación en ese momento.

**01 · Navegación**: lista → detalle → volver → página 404

![Runner: navegación](docs/ejecucion/e2e-runner/01-navegacion-recorre-lista-detalle-vuelta-y-pagina-404.png)

**02 · Detalle**: datos exactos de «HIIT express»

![Runner: detalle con datos](docs/ejecucion/e2e-runner/02-detalle-datos-muestra-titulo-categoria-duracion-calorias-y-cada-ejercicio-con.png)

**02 · Detalle**: llegada desde la lista al detalle correcto

![Runner: detalle desde la lista](docs/ejecucion/e2e-runner/02-detalle-datos-desde-la-lista-llega-al-detalle-correcto-de-otra-categoria.png)

**03 · Errores**: error 500 de la lista y Reintentar

![Runner: error 500](docs/ejecucion/e2e-runner/03-manejo-errores-muestra-el-error-500-de-la-lista-y-reintentar-recupera-las-tar.png)

**03 · Errores**: id inexistente (error de GraphQL)

![Runner: error GraphQL](docs/ejecucion/e2e-runner/03-manejo-errores-un-id-inexistente-muestra-el-error-de-graphql-y-permite-volver.png)

**04 · Filtro**: filtrar por Cardio y volver a «Todas»

![Runner: filtro](docs/ejecucion/e2e-runner/04-filtro-categoria-filtra-cardio-marca-el-chip-activo-y-vuelve-a-todas.png)

**04 · Filtro**: detalle desde una tarjeta filtrada

![Runner: detalle filtrado](docs/ejecucion/e2e-runner/04-filtro-categoria-abre-el-detalle-desde-una-tarjeta-filtrada.png)

**05 · Mi plan**: agregar dos entrenamientos y quitar uno

![Runner: Mi plan](docs/ejecucion/e2e-runner/05-mi-plan-agrega-dos-entrenamientos-ve-el-total-y-quita-uno.png)

### Paso 7. Build de producción (`npm run build`)

![Paso 7: build](docs/ejecucion/07-build.png)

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
├─ components/             # Layout, Navbar, EntrenamientoCard, EjercicioItem, FiltroCategorias,
│                          # CategoriaBadge, IconoCategoria, Loading, ErrorMessage
├─ test/                   # setup.js, server.js (MSW Node), utils.jsx, estiloMock.js
├─ App.jsx                 # ApolloProvider + HashRouter
├─ AppRoutes.jsx           # providers + rutas (se prueba con MemoryRouter)
└─ main.jsx                # arranca MSW antes de montar React
cypress/
├─ e2e/                    # 01-navegacion · 02-detalle-datos · 03-manejo-errores · 04-filtro-categoria · 05-mi-plan
├─ capturas/               # spec que genera los pantallazos de docs/capturas
└─ support/                # e2e.js (testing-library) · commands.js (visitarHome)
docs/capturas/             # pantallazos de la app
docs/ejecucion/            # evidencia de ejecución: terminal, cobertura y runner de Cypress
scripts/e2e.mjs            # levanta Vite, espera, corre Cypress y apaga el servidor
scripts/evidencia.mjs      # orquesta la evidencia de ejecución (docs/ejecucion)
scripts/captura-terminal.mjs · scripts/chrome.mjs   # ejecuta un comando y fotografía su salida con Chrome
jest.config.cjs · jest.env.cjs · babel.config.cjs · cypress.config.js · eslint.config.js
```

**Una sola fuente por responsabilidad:** datos en `mocks/catalogo.js`; latencia y contrato de los mocks en `mocks/handlers.js`; URLs en `lib/entorno.js`; errores de red en `lib/api.js`; lista REST compartida en `EntrenamientosContext`; plan del usuario en `PlanContext`.

## Contrato de los mocks

**REST: lista** (`delay` 700 ms en el navegador, 0 ms en Jest)

```http
GET /api/entrenamientos
200 → [{ "id": "hiit-express", "titulo": "HIIT express", "duracionMinutos": 15, "categoria": "HIIT" }, ...]
GET /api/entrenamientos?fail=500
500 → { "error": "Error del servidor" }
```

**GraphQL: detalle**

```graphql
query DetalleEntrenamiento($id: ID!) {
  entrenamiento(id: $id) {
    id titulo categoria duracionMinutos caloriasQuemadas
    ejercicios { nombre series repeticiones }
  }
}
```

Un id inexistente responde **HTTP 200 con `errors`** (convención GraphQL) y la UI lo muestra en el `role="alert"`.

**Interruptor de error:** `/#/?fail=500` hace que el mock REST responda 500. **Reintentar** limpia el parámetro y vuelve a consultar. Es el mismo mecanismo en Jest y en Cypress, por eso **ningún E2E usa `cy.intercept`**.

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
npm run e2e:chrome      # igual, pero en Chrome (requiere Chrome instalado)
npm run e2e:open        # igual, con la interfaz de Cypress
npm run capturas        # regenera los pantallazos de la app (docs/capturas)
npm run evidencia       # regenera la evidencia de ejecución (docs/ejecucion); requiere Chrome
```

Si Cypress no encuentra Chrome en el sistema, define `CHROME_PATH` con la ruta del ejecutable (por ejemplo `CHROME_PATH=/ruta/a/chrome npm run e2e:chrome`).

`public/mockServiceWorker.js` está versionado a propósito (lo necesita MSW en el navegador).

---

## Pruebas unitarias (Jest + RTL + MSW)

- **Jest** con entorno `jsdom` propio (`jest.env.cjs`), que expone `fetch`, `Response`, `AbortController`, etc. de Node, y Babel (`preset-env` + `preset-react`) para JSX/ESM.
- **MSW en Node** (`src/test/server.js`): los **mismos handlers** que usa el navegador, sin latencia. Toda integración con el backend (REST y GraphQL) está mockeada con MSW.
- **`renderConProviders`** (`src/test/utils.jsx`): Router en memoria + Apollo **nuevo por test** (sin caché heredada) + contextos.
- Consultas por **rol y texto accesible** (`findByRole`, `getByText`), interacciones con `userEvent` y transiciones *loading → datos* con `findBy*`.
- Casos de **éxito y de error**: 500 en REST, caída de red, `errors` de GraphQL, respuesta sin datos, `localStorage` corrupto, desmontaje antes de recibir la respuesta.
- **Organización y documentación:** cada archivo `*.test.js(x)` vive junto a la unidad que prueba, empieza con un comentario que explica su propósito, y cada prueba tiene un nombre que describe el comportamiento. Son independientes: `afterEach` limpia DOM, handlers y `localStorage`.

### Cobertura real (`npm run test:coverage`)

El enunciado exige **≥ 70 %** en Stmts, Funcs y Lines; la pauta da el puntaje completo desde **90 %**. Umbral configurado: 90 % (statements / functions / lines) y 80 % (branches); el comando falla si baja.

```text
----------------------------|---------|----------|---------|---------|-------------------
File                        | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
----------------------------|---------|----------|---------|---------|-------------------
All files                   |     100 |    97.46 |     100 |     100 |                   
 src                        |     100 |      100 |     100 |     100 |                   
  App.jsx                   |     100 |      100 |     100 |     100 |                   
  AppRoutes.jsx             |     100 |      100 |     100 |     100 |                   
 src/components             |     100 |      100 |     100 |     100 |                   
  CategoriaBadge.jsx        |     100 |      100 |     100 |     100 |                   
  EjercicioItem.jsx         |     100 |      100 |     100 |     100 |                   
  EntrenamientoCard.jsx     |     100 |      100 |     100 |     100 |                   
  ErrorMessage.jsx          |     100 |      100 |     100 |     100 |                   
  FiltroCategorias.jsx      |     100 |      100 |     100 |     100 |                   
  IconoCategoria.jsx        |     100 |      100 |     100 |     100 |                   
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

Test Suites: 21 passed, 21 total
Tests:       65 passed, 65 total
```

Excluidos de la cobertura: `main.jsx` (arranque), `mocks/browser.js` (Service Worker), `src/test/**` y los archivos de test. La única rama sin cubrir es el valor por defecto `= {}` del parámetro de `crearHandlers`.

## Pruebas E2E (Cypress)

`npm run e2e:chrome` ejecuta los specs en **Chrome** (Custom Chrome for Testing 159 (headless)) contra el servidor de desarrollo con MSW activo. Salida real de la corrida:

```text
       Spec                                              Tests  Passing  Failing  Pending  Skipped  
  ┌────────────────────────────────────────────────────────────────────────────────────────────────┐
  │ ✔  01-navegacion.cy.js                      00:03        1        1        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ✔  02-detalle-datos.cy.js                   00:05        2        2        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ✔  03-manejo-errores.cy.js                  00:06        2        2        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ✔  04-filtro-categoria.cy.js                00:07        2        2        -        -        - │
  ├────────────────────────────────────────────────────────────────────────────────────────────────┤
  │ ✔  05-mi-plan.cy.js                         00:05        1        1        -        -        - │
  └────────────────────────────────────────────────────────────────────────────────────────────────┘
    ✔  All specs passed!                        00:28        8        8        -        -        -  
```

| Spec | Tests | Qué valida |
|---|---|---|
| `01-navegacion.cy.js` | 1 | Lista (6 tarjetas) → detalle → volver → ruta inexistente (404) → «Volver al inicio»; verifica la ruta en cada salto |
| `02-detalle-datos.cy.js` | 2 | `/entrenamiento/hiit-express`: título, categoría, 15 min, 260 kcal y los 4 ejercicios con su dosis exacta; y llegada al detalle correcto desde la lista |
| `03-manejo-errores.cy.js` | 2 | `?fail=500` → alerta + Reintentar → lista recuperada; id inexistente → error GraphQL → volver a la lista |
| `04-filtro-categoria.cy.js` | 2 | Filtro Cardio (2 tarjetas, chip activo) y vuelta a «Todas»; detalle desde una tarjeta filtrada |
| `05-mi-plan.cy.js` | 1 | Agrega 2 entrenamientos, ve «2 entrenamientos · 45 min en total» y quita uno |

Configuración (`cypress.config.js`): `baseUrl` `http://127.0.0.1:5174`, `defaultCommandTimeout: 6000` (por la latencia simulada) y selectores con `@testing-library/cypress`. **Sin `cy.wait(<número>)`**: todo espera con aserciones que reintentan solas. `scripts/e2e.mjs` levanta Vite, espera a que responda, corre Cypress, apaga el servidor y devuelve el código de salida real de Cypress.

## Calidad de código (ESLint)

`npm run lint` → **sin errores ni advertencias**. Reglas: `eslint:recommended`, `react` (+ `jsx-runtime`), `react-hooks` (incluye `set-state-in-effect`), `jest/recommended`, `eqeqeq` y `no-console`.

## Lecciones de entorno (y cómo se resolvieron)

1. **`import.meta` no existe bajo Jest:** la base de la app se expone como constante global `__BASE_URL__` (Vite `define` y Jest `globals`) y se lee solo en `lib/entorno.js`.
2. **`fetch` con URL relativa falla en Node/jsdom:** `urlAbsoluta()` antepone `window.location.origin`.
3. **jsdom no trae `fetch` ni `Response`:** `jest.env.cjs` los toma de Node, y también `AbortController`/`AbortSignal` para evitar el choque jsdom vs undici.
4. **MSW 2 trae dependencias solo ESM** (`rettime`, `@open-draft/*`, `@mswjs/*`…): `transformIgnorePatterns` las deja pasar por Babel, `transform` incluye `.mjs` y `customExportConditions: [""]` hace que MSW resuelva su build de Node.
5. **GraphQL responde 200 con `errors`:** la rama de error se lee del objeto `error` de Apollo, no del status HTTP.
6. **Caché de Apollo entre tests:** cada `renderConProviders` crea un cliente nuevo.
7. **ESLint ↔ plugins:** `eslint-plugin-cypress` exige ESLint ≥ 10 y el resto del ecosistema usa 9; se fijó ESLint 9 y los globals de Cypress se declaran a mano.
8. **Regla `react-hooks/set-state-in-effect`:** `useEntrenamientos` deriva `loading` en vez de llamar a `setState` de forma síncrona dentro del efecto.
9. **Emojis sin fuente:** los pantallazos mostraban cuadrados vacíos donde no hay fuente de emoji; se reemplazaron por íconos SVG propios que se ven igual en cualquier sistema.
10. **Reporter de Jest según el entorno:** en algunos entornos Jest elige por su cuenta un reporter que omite las líneas `PASS` y el árbol de pruebas; `jest.config.cjs` fija `reporters: ["default"]` para que la salida sea la misma en cualquier máquina.
11. **Cypress 16 eliminó `Cypress.env()`:** los valores no sensibles se leen con `Cypress.expose()` y se pasan con `--expose`.
12. **Cypress vacía la carpeta de capturas en cada `cypress run`:** `trashAssetsBeforeRuns: false` evita que borre `docs/capturas` y `docs/ejecucion`.
