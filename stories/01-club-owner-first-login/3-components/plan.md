# plan.md · Story 01 — Club owner's first login

## 1. Plan pedido al agente (solo plan, sin código)

> Prompt enviado: *"Dame únicamente un plan para implementar stories/01-club-owner-first-login/1-story.md
> en React + Vite + JSX con Tailwind: páginas, componentes, datos y estilos. No escribas código."*

**Páginas propuestas por el agente**

| Página | Contenido |
|---|---|
| `LoginFlow` | S1, S2 y sus errores E1, E2 en un mismo archivo con un `step` |
| `ClubFlow` | S3, E3 y S4 en otro archivo con otro `step` |
| `DashboardPage` | S5 |

**Componentes propuestos por el agente**

- `Form` con los campos de correo, contraseña y club, y su propia validación.
- `RoleSelector` que lee `roles.json` y decide si el usuario es propietario.
- `Dashboard` que incluye las noticias, las pestañas y el menú.

**Datos propuestos:** un único `state.js` con objetos dentro del código.

**Estilos propuestos:** `index.css` con clases globales por pantalla (`.login-page`, `.club-page`,
`.error-text`) y colores directos.

## 2. Revisión y correcciones (mías, antes de programar)

| # | Lo que decía el plan | Corrección aplicada | Por qué |
|---|---|---|---|
| 1 | Agrupar S1/S2/E1/E2 en `LoginFlow` con un `step` | **8 páginas**, una por ID: `S1_RequestLink`, `S2_EnterPassword`, `S3_CreateClub`, `S4_ChooseRole`, `S5_Dashboard`, `E1_InvalidRequest`, `E2_PasswordError`, `E3_MissingClubName`. | El enunciado exige los mismos IDs en wireframes, prompts y código. Un `step` oculto rompe la trazabilidad y el criterio de "page files carry their screen IDs". |
| 2 | `Form` con validación propia | `TextField`, `CheckboxField` y `Button` son presentacionales. La validación va en `src/lib/validation.js` y la llama cada página. | Un componente que valida decide comportamiento de negocio; aquí la página es la dueña del estado. |
| 3 | `RoleSelector` lee `roles.json` y decide el rol | `RoleOption({role, selected, onSelect})` solo pinta y devuelve el rol elegido mediante `onSelect`. `S4` importa `roles.json`. | El profesor penaliza componentes que leen datos o toman decisiones de ruta. |
| 4 | `Dashboard` incluye noticias, pestañas y menú | `DashboardPage` usa `NewsCard`, `TabBar` y `InfoBanner`; las noticias vienen de `news.json` importado por la página. | Evita un componente monolítico y permite reutilizar `TabBar` en la historia 02. |
| 5 | Datos en un `state.js` dentro del código | `club.json`, `roles.json` y `news.json` en `app/src/data/`. | El enunciado pide datos desde JSON; además son los mismos para las dos historias. |
| 6 | Colores directos y clases globales por pantalla | `design-lint.log` con 0 errores/0 warnings; `src/theme.css` exportado de `DESIGN.md`; clasesTailwind por token. | Criterio 4: los estilos globales vienen de los tokens del DESIGN.md y no se hardcodea ningún color. |
| 7 | Los errores se mostraban como pantallas estáticas | E1, E2 y E3 son páginas alcanzables pulsando `Send link`, `Continue` y `Create club` con datos inválidos. | Criterio 5: cada error tiene que poder reproducirse a mano. |

## 3. Estructura final acordada

```
app/src/stories/01/pages/  S1…S5, E1…E3 (8 páginas)
app/src/components/        Button, TextField, CheckboxField, ScreenHeader, Card, Chip,
                           TabBar, RoleOption, InfoBanner
app/src/data/              club.json, roles.json, news.json
app/src/lib/               validation.js
app/src/theme.css          tokens exportados de DESIGN.md
```

Flujo original: `S1 → (inválido) E1 → (corregido) S2 → (corto) E2 → (correcto) S3 → (sin nombre) E3 → S4 → S5`.

## 4. Revisión contra el código final (IDs del storyboard aceptado)

| # | Lo que había planeado | Corrección aplicada | Por qué |
|---|---|---|---|
| 1 | IDs `S3 Create club`, `S4 Choose role`, `E3 Missing club name`. | **Nuevos IDs**: `S3 Choose role`, `S4 Create club`, `E4 Missing club name`. Se renombraron los archivos y se actualizó `App.jsx`. | El feedback integrado en `WORKFLOW.md` y `2-wireframes/final/` cambiaron el orden de pantallas; los IDs nuevos prevalecen sobre el viejo `1-story.md`. |
| 2 | Componentes planos en `src/components/`. | Reorganización **Atomic Design**: `atoms/`, `molecules/`, `organisms/`, `templates/`; páginas en `pages/01/`. | Criterio actualizado: separación por niveles y responsabilidades. |
| 3 | Textos de interfaz todos en inglés. | Controles y errores en inglés; etiquetas de campo literales en español (`Introduce el correo:`…). | El feedback integrado en `WORKFLOW.md` y los PNG finales. |
| 4 | Panel con tres noticias y barra de pestañas. | `NewsCarousel` con 3 tarjetas y **5 puntos**, `BottomTabs` **solo en S5**. | FEEDBACK: tabs solo en el panel. |
| 5 | Cabecera pequeña en todas. | Bloque de marca centrado (LOGO + SportClub + eslogan) en S1/E1/S2/E2; cabecera compacta en el resto. | FEEDBACK y storyboard final. |
| 6 | Marco de 390×844. | Marco de **360×800**, botón de acción centrado abajo con 24 px de margen. | Tamaño y composición del storyboard final. |

Estructura final: `src/components/{atoms,molecules,organisms,templates}/`, `src/pages/01/` (8 páginas),
`src/data/`, `src/lib/validation.js`. Sin Storybook: la rúbrica no lo pide y añadiría dependencias.
