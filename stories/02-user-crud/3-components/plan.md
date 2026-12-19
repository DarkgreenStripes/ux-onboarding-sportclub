# plan.md · Story 02 — Club owner manages users (CRUD)

## 1. Plan pedido al agente (solo plan, sin código)

> Prompt enviado: *"Dame únicamente un plan para implementar stories/02-user-crud/1-story.md en React
> + Vite + JSX con Tailwind: páginas, componentes, datos y estilos. No escribas código."*

**Páginas propuestas por el agente**

| Página | Contenido |
|---|---|
| `UsersPage` | S2, E2 y E3 con un flag `view` |
| `UserFormPage` | S3, S5 y E1 con un flag `mode` |
| `UserPage` | S4 y E4 con un flag `confirming` |

**Componentes propuestos por el agente**

- `UserCard` que importa `users.json`, filtra por rol y muestra el nombre del club.
- `EditLink` que llama directamente a `navigate('S5')`.
- `DeleteButton` que borra del JSON y decide si vuelve a S2 o a S4.

**Datos propuestos:** `users.json` con 3 registros de ejemplo.

**Estilos propuestos:** reutilizar las clases globales de la historia 01 y añadir `.user-list`.

## 2. Revisión y correcciones (mías, antes de programar)

| # | Lo que decía el plan | Corrección aplicada | Por qué |
|---|---|---|---|
| 1 | Tres páginas con flags (`view`, `mode`, `confirming`) | **9 páginas**, una por ID: `S1…S5` y `E1…E4`. E4 es una página de confirmación real, no un flag dentro de S4. | El contrato de IDs del `1-story.md` es explícito; además facilita reproducir cada error a mano. |
| 2 | `UserCard` importa `users.json` y filtra | `UserRow({user, onSelect})` y `RoleBadge({role})` solo pintan. El filtrado lo hace `S2` con los datos que recibe por props. | Los componentes no pueden leer datos ni decidir navegación (criterio 4). |
| 3 | `EditLink` llama a `navigate` | Los componentes reciben callbacks (`onEdit`, `onDelete`). Solo las páginas conocen `navigate`. | Misma regla: la ruta pertenece a la página, no al componente. |
| 4 | `DeleteButton` borra y decide la vuelta | `ConfirmDialog({message, onConfirm, onCancel})` es presentacional; `E4` ejecuta el borrado sobre el estado que le pasa `App.jsx` y vuelve a S2. | Separar efecto (página) de presentación (componente). |
| 5 | 3 registros JSON | `users.json` con **8 registros** (≥5), con email, rol y fecha de alta. | Requisito de la Parte 2: lista con JSON de 5 o más registros. |
| 6 | Validación dentro de `UserFormPage` | `UserForm({values, errors, onChange})` presentacional + `validateUser` en `src/lib/validation.js`, compartido por S3, S5 y E1. | Evita duplicar UI y deja la validación comprobable en un sitio. |
| 7 | Sin forma de llegar a E3 | Control **"Simular club sin usuarios"** en la barra de la app que vacía la lista; al abrir S2 se ve E3. | Criterio 5: el estado vacío tiene que poder reproducirse pulsando algo, no solo existir en el mockup. |
| 8 | Clases globales nuevas con colores | Solo tokens de `DESIGN.md` exportados a `theme.css`; S2/S4/E2/E3 comparten `EmptyState`, `UserRow` y `SearchBar`. | No duplicar UI ni hardcodear colores. |

## 3. Estructura final acordada

```
app/src/stories/02/pages/  S1…S5, E1…E4 (9 páginas)
app/src/components/        UserRow, RoleBadge, UserForm, ConfirmDialog, EmptyState,
                           SearchBar, PageHeader + componentes de la historia 01
app/src/data/              users.json (8 registros), club.json, roles.json
app/src/lib/               validation.js
```

Flujo original: `S1 → S2 → (search vacío) E2 → (borrar filtros) S2`; `S2 → S3 → (inválido) E1 → (válido) S2`;
`S2 → S4 → (Edit) S5 → (Save) S4`; `S4/S2 → (Delete / Mass delete) E4 → (Confirm) S2`;
`S2 con lista vacía → E3 → (Add) S3`.

## 4. Revisión contra el código final (IDs del storyboard aceptado)

| # | Lo que había planeado | Corrección aplicada | Por qué |
|---|---|---|---|
| 1 | IDs `E2 No results`, `E3 No users`, `E4 Delete confirmation`. | Renombrados a **S6, S7 y S8**; el único error es **E1**. | El feedback integrado en `WORKFLOW.md` y `2-wireframes/final/` los reclasifican como estados, no errores. |
| 2 | `Mass delete current page` y `Edit current page` en S2. | **Eliminados**; S2 lleva solo filtros, cinco filas y paginación `1 2 3 >`. | FEEDBACK y PNG final. |
| 3 | Paginación con dos páginas de 4. | **5 filas por página** sobre 8 registros; chips `1 2 3 >`, los que pasan de página están deshabilitados y `>` avisa de que no hay más. | Storyboard final: cinco filas y paginación 1 2 3 >. |
| 4 | Mensaje de email duplicado «Another user has this email.». | Mensaje literal **`Invalid email; already used.`** en `validation.js`. | Texto del PNG de E1. |
| 5 | Componentes planos. | Atomic Design: átomos, moléculas, organismos y plantillas; páginas en `pages/02/`. | Criterio actualizado de separación por niveles. |
| 6 | Etiquetas de campo en inglés. | Etiquetas literales del storyboard en español; botones y errores en inglés. | FEEDBACK y PNG finales. |
| 7 | Cabecera pequeña en todas. | S1 lleva el bloque grande centrado; el resto cabecera pequeña con tabs MyUsers activo (también en S8). | FEEDBACK y storyboard final. |
| 8 | S8 con Confirm encima de Cancel. | **Cancel encima de Confirm**, ambos del mismo tamaño. | FEEDBACK explícito, corregido. |

Estructura final: `src/components/{atoms,molecules,organisms,templates}/`, `src/pages/02/` (9 páginas),
`src/data/` (8 usuarios), `src/lib/validation.js`. Sin Storybook.
