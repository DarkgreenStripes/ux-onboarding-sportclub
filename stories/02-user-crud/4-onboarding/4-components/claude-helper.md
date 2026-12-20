# Este documento temporal servirá para pasar correciones y auditorias sugeridas por Claude, a medida que se vayan corrigiendo, se tendrá que dejar explícito en el apartado de abajo "Correcciones" y actualizar opencode-handoff para que OpenCode actualice el proyecto.

# Auditoría final de `pages/02` con el código de `AttachStep` y las mediciones del emulador

**No he recibido el contenido de `opencode-handoff.md`.** Aparece en la lista de adjuntos, pero no llegó ningún texto. El resto de lo que pedías sí está leído. No he modificado nada ni declaro nada arreglado.

## 0. Correcciones a mis análisis anteriores

1. **`fill` no es `flex: 1`.** En el código de `AttachStep` v4, el wrapper lleva `alignSelf: fill ? 'stretch' : 'flex-start'` y acepta `style` (que se mezcla después, así que gana). Los tres `AttachStep` de S2 usan `fill`, o sea que **estáticamente deberían estirarse**.
2. **Las medidas contradicen eso.** Esa contradicción es el hallazgo central.
3. **Los callbacks `Profile→S4` y `Dashboard→S1` están muertos.** El transcript dice que esos tabs salen `enabled="false"`. Siguen siendo una contradicción latente, pero no causan nada hoy.
4. **El colapso no es "estado persistente de layout".** Cada ruta se remonta (`key={story-route}`). Lo único que persiste es el estado de datos o de flags, que es lo que hay que registrar.

## 1. Resumen ejecutivo

- Después de Create, `grid-host` mide 115 × 153.5. Con 3 filas de tiles habría ~477. **Hay una sola fila**, así que había **como máximo 3 usuarios** (probablemente 1 o 2). El colapso va unido a "pocos tiles", no al hecho de crear.
- En el mismo instante, `filter-row` mide 220.2 y el grid 115. El contenedor del contenido tiene que ser ≥ 220.2. Por tanto **no se encoge todo el contenido de S2**: se encoge **cada host de `AttachStep` por separado**.
- Eso explica por qué los intentos con porcentajes, flex, alturas fijas y ellipsis fallaron. Todos actuaban **dentro** de un host que ya tenía mal el ancho. Un `width: '100%'` o un `flexBasis: 0` solo reparten el ancho del padre. Si el padre mide 220.2, lo reparten.
- **No he podido demostrar por qué el wrapper no se estira.** Falta instrumentación entre el root (411.4) y el grid (115).

## 2. Causa raíz más probable

**Confianza: ~65 % de que el defecto está en el ancho de los hosts `AttachStep` de S2** (no en `SearchFilters` ni dentro de `SelectionGrid`). **~35 % de que el mecanismo exacto sea una resolución de porcentajes en un subárbol cuyo ancho se mide como "ajustado al contenido".**

### Qué lo apoya

- **Aritmética del grid.** 371.4 × 0.31 = 115.1 es el ancho de un tile limpio. El colapso mide exactamente eso. Después el tile (`31%` otra vez) mide 35.4 (31 % de 115, con redondeo a píxel a 2.625 px/dp).
- **Ancho del filtro.** 220.2 dp (578 px) es compatible con el ancho intrínseco del placeholder `Search by name/lastname` del `TextField`, más padding. Es plausible, pero no está confirmado.
- **Alturas.** 3 × 153.5 + 2 × 8 = 476.5 (≈ 477) y 3 × 177.9 + 16 = 549.7 (≈ 549) cuadran con 8 o 9 usuarios en 3 filas. 153.5 sola cuadra con una fila.
- **Load examples** (8 usuarios) restaura el grid a 371.4 pero deja los filtros en 220.2. El grid "se recupera" cuando hay suficientes tiles; el filter-row no depende de eso.
- **Qué no explica el modelo.** Un modelo de "ancho = contenido" daría 115 con un usuario, ~230 con dos y ~345 con tres. Si en el segundo Create había 2 usuarios, el 115 constante apuntaría a un valor de porcentaje **cacheado de una pasada anterior** en vez de al ancho de contenido. Los dos modelos hacen predicciones distintas (ver test A).

### Qué lo contradice o lo deja abierto

- El código dice `stretch`. Si ese estiramiento fallara por completo, no habría clean mount con grid de 371.4.
- Los dos clean mount no usan los mismos datos: la altura de tile cambia entre 153.5 y 177.9. Así que **el filter-row bimodal (220.2 / 371.4) no se puede atribuir todavía a no-determinismo**. Puede ser un cambio de datos.
- `CAPTURES.md` dice que tocar un perfil **no** repara el layout. Tu observación de que "a veces lo repara" no está reproducida en el transcript. Probablemente coincidió con un cambio en el número de usuarios.

## 3. Evidencia por archivo

**`AttachStep` (v4)**

- Wrapper `View` con `alignSelf` según `fill`, `collapsable={false}` y `onLayout` que llama a `updateSpot` y al `onLayout` del hijo.
- `updateSpot` solo mide con `measureInWindow` cuando el paso está activo (`current`).
- No toca el layout. Sin embargo, el comentario de `fill` ("no tiene efecto en componentes nativos") **no coincide con el código**, que siempre envuelve en `View`.

**`S2_UserList.jsx`**

- Tres hosts `fill`: footer (`View width:'100%'`), grid (`View width:'100%'`) y filtros (`<View>` **sin ancho**).
- El grid vive dentro de un `ScrollView` anidado (`height` 380 + `nestedScrollEnabled`) dentro del `ScrollView` de `PhoneShell`.
- Orden de índices (footer 0, grid 1, filtros 2) **coincide** con los textos de `O1Tour.jsx`. No hay que tocarlo.
- Tiene tres `Modal`s siempre montados (ayuda, rol y calendario); en `visible=false` no pintan nada.

**`SelectionGrid.jsx` y `theme.js`**

- Dependen de porcentajes: `s.grid { width:'100%' }` y hosts `width:'31%', flexShrink:0`.
- `justifyContent:'space-between'` deja un hueco en la última fila.
- `SelectableTile` usa `width:'100%'` sobre el host.
- Todo el grid solo es correcto si el `ScrollView` recibe un ancho definido. Con 371.4 de entrada, funciona.

**`SearchFilters.jsx`**

- Es robusto: la fila lleva `width:'100%'` y dos hijos `flexBasis:0, flexGrow:1, minWidth:0`. Cada `Button` es `width:'100%'` con `numberOfLines={1}`.
- Con un padre bien dimensionado no tendría por qué fallar. No cambiaría nada aquí todavía.

**`PhoneShell.jsx`**

- `s.content` pone `paddingHorizontal:20` sobre el `ScrollView`. De ahí salen los 371.4 (411.4 − 40).
- El `gap: 18` de `s.content` cae en el `style` del `ScrollView`, no en `contentContainerStyle`. **No separa los hijos de la pantalla**. No explica el bug.
- Solo se registra `root`. **No hay ninguna medición entre el root y los hosts**, y ahí está el punto ciego.

**`App.jsx`**

- `Page key` remonta en cada navegación. Las diferencias entre estados salen solo de datos y flags.
- `saveUser` pasa de S3 a S2 con `users` recién actualizado.
- `onAdd` reinicia `form` y `editingId`; S6/S7/S9/S10 llaman a `navigate('S3')` sin pasar por él.

**Menús `?` (S2/S7)**

- Bounds del transcript: `[475,502][1005,462]` y `[475,452][1005,412]`. Altura negativa de 40 px (~15 dp).
- Además **el `y` (≈ 176–191 dp) no corresponde a una hoja inferior**: `s.modalOverlay` usa `justifyContent:'flex-end'`, así que la card debería estar casi en el borde inferior (y ≈ 2100 px).
- Eso apunta a una lectura del árbol de accesibilidad tomada con el `Modal` sin asentar (o de otro nodo), no a un defecto visible.
- `onOpenO1` pone `o1Done=false` y el efecto de `App` arranca el tour a los 250 ms. El `Modal` del menú se cierra con fundido y el tour es otro overlay. Ese solapamiento sí es plausible en Android.

## 4. Hipótesis priorizadas

| # | Hipótesis | Confianza | Cómo se confirma o descarta |
|---|---|---|---|
| 1 | Los hosts `AttachStep` de S2 no reciben un ancho definido de forma fiable (medida "ajustada al contenido" o porcentaje cacheado) y arrastran grid y filtros. | media-alta (~55 %) | Test A y medición del host (§8). |
| 2 | El mismo problema pero con la causa en un `ScrollView` anidado (grid) más porcentajes en Fabric. | baja-media (~15 %) | Test C (grid sin `AttachStep`). |
| 3 | Dependencia del número de usuarios (1–3 tiles) independiente del tour. | media | Test A: 1, 2, 3, 4, 8 usuarios. |
| 4 | Los bounds de los `?` son un artefacto de medición o un cierre de `Modal` en curso. | media | Esperar 1,5 s antes del dump y tocar por coordenadas. |
| 5 | Etiquetado erróneo de pantalla en los logs (`setLayoutScreen` en un `useEffect`). | baja-media | Registrar `users.length` y la ruta dentro del propio log. |
| 6 | La instrumentación provoca el colapso. | muy baja | `logLayout` solo escucha `onLayout`. |

## 5. Evidencia que falta

- Ancho de cada host de `AttachStep` y del contenedor de contenido (`onContentSizeChange` de `PhoneShell`).
- `users.length`, `o1Done` y tour activo en cada medición.
- La versión exacta de React Native instalada (`package.json` dice `0.88.2`; con toda probabilidad es solo Fabric, a verificar).
- Un registro de cuándo llega cada `onLayout` respecto a cada `[NAV]`.
- Si el filter-row 220.2 / 371.4 de los dos clean mount tenía datos distintos.

## 6. Otros hallazgos en `pages/02` (independientes del layout)

- **Arrastrar para marcar no funciona.** S9 pasa `onLongPress={() => null}` y `SelectableTile` recibe `onDragEnter` pero nunca lo llama. El texto de O2 promete "drag to mark more". Es un fallo funcional.
- **S10:** `allSelected` está fijo a `true`. Si se desmarca un tile en S10, el botón sigue diciendo "todo seleccionado" y la ruta no cambia. Tampoco tiene Cancel ni `nestedScrollEnabled`.
- **S9** oculta Cancel y Select all cuando no hay selección.
- **`editingId`/`form` obsoletos.** S6, S7, S9 y S10 abren S3 sin pasar por `onAdd`. Con `editingId` activo, "Create" podría sobrescribir un usuario. No está verificado en el emulador.
- **O2: contradicción entre fuentes.** El transcript dice que el tip nunca se mostró y que es inalcanzable porque la selección ya tiene ≥1. El efecto actual de `App` lo muestra en la **primera entrada a S9**, con o sin selección. O el transcript es anterior a ese cambio o había `o2-tip-done` persistido. Repetirlo con AsyncStorage limpio.
- **`DESIGN.md` y `AGENTS.md` tienen texto obsoleto:** `DESIGN.md` habla de demo/reset en Help (no existe según `1-onboarding.md`, que manda), y `AGENTS.md` aún menciona el frame 360×800 y "Tactical Green". No se editan, pero conviene tenerlo en cuenta al leer.
- Los componentes presentacionales importan `logLayout`. Aceptable mientras sea instrumentación temporal; hay que retirarla o limitarla a `__DEV__` al terminar.
- Los menús `?` están duplicados entre S2 y S7 (260 dp frente a 280 dp) y son una card flotante pegada al borde derecho dentro de un estilo de hoja inferior.

## 7. Solución propuesta (por fases)

**Fase 0: diagnóstico, sin cambiar comportamiento.**

1. En `PhoneShell`, registrar `onContentSizeChange` del `ScrollView` (ancho real del contenedor de contenido).
2. En S2, envolver temporalmente cada `AttachStep` en un `View` con `onLayout` y registrar `users.length`, `o1Done` y ruta.
3. Reproducir los tests A, B y C (§8). Si `AttachStep` colapsa y no hay anchos coherentes, la hipótesis 1 queda confirmada.

**Fase 1: ancho determinista del host en S2.** Dar a cada host de `AttachStep` un ancho numérico explícito vía la prop `style` (que `AttachStep` ya admite):

```jsx
const { width } = useWindowDimensions()
const hostWidth = width - 2 * layout.pageGutter   // 411.4 − 40 = 371.4
<AttachStep index={2} fill style={{ width: hostWidth }}>
```

`layout.pageGutter` sería un token nuevo en `theme.js` (hoy el 20 está literal en `s.content`). Un ancho numérico no depende de ninguna resolución de porcentajes, sea cual sea el mecanismo.

**Fase 2 (solo si la 1 no basta o se confirma el test C): quitar los porcentajes del grid.** Construir filas de 3 en `SelectionGrid` (columnas `flex: 1`, huecos rellenados con `View` vacíos) en lugar de `flexWrap` + `31%`. Mantiene las referencias para el arrastre y quita el hueco de la última fila.

**Fase 3: menús `?` y O1.**

- Verificar primero que el defecto no es de medición (§8, test E).
- Si es real, esperar a que el `Modal` termine de cerrarse antes de arrancar el tour **solo en la ruta de reinicio** (el tiempo de 250 ms de la primera vez no se toca).

**Fase 4: lógica, en cambios pequeños e independientes.**

- Cancel y reinicio de `editingId`/`form` al entrar a S3 desde cualquier pantalla.
- `allSelected` derivado en S10.
- Drag funcional.
- Limpiar `dragActive` y la selección al salir de S9/S10/S11.
- Corregir el fallback `'zzz'` de S6.
- Resolver la contradicción de O2 tras el test con AsyncStorage limpio.

## 8. Tests en emulador y mediciones

**Tests**

- **A. Recuento (decisivo):** abrir S2 con 1, 2, 3, 4 y 8 usuarios, con O1 hecho. Predicciones: si es "ancho = contenido", el grid mide ~115 / ~230 / ~345 / 371.4; si es un porcentaje cacheado, mide 115 en todos los casos pequeños.
- **B. Tour:** el mismo caso con el tour activo (flags limpios) y con el tour hecho.
- **C. Sin `AttachStep`:** repetir Create con el grid sin envolver (rama de prueba).
- **D. Secuencia completa:** primer Create, segundo Create, Load examples, borrar todo, S7, S2, filtros y limpieza.
- **E. Menús `?`:** esperar 1,5 s antes del dump, tocar por coordenadas y comprobar que el tour arranca.
- **F. Regresión:** O1/O2/O3 con flags limpios, S9/S10/S11, Add sin selección, Cancel.

**Mediciones en cada caso**

- root, contenedor de contenido, host de cada `AttachStep`, `filter-row`, `grid-scroll`, `grid-host` y `first-tile-host` (dp).
- `users.length`, número de columnas visibles, `o1Done`, tour activo y ruta.
- Bounds (`top`/`bottom`) de los ítems de los `?`, con y sin espera.

## 9. Archivos a tocar

| Fase | Archivos |
|---|---|
| 0 | `PhoneShell.jsx` y `layout-log.js` (diagnóstico); en `pages/02`, solo `S2_UserList.jsx` (temporal) |
| 1 | `pages/02/S2_UserList.jsx`, `theme.js` |
| 2 | `SelectionGrid.jsx` (afecta también a S9/S10/S11) |
| 3 | `pages/02/S2_UserList.jsx`, `S7_NoUsers.jsx`, `App.jsx` (solo la ruta de reinicio) |
| 4 | `pages/02/S3`, `S6`, `S7`, `S9`, `S10`, `E1`, y `App.jsx` |

## 10. Riesgos

- El ancho numérico depende de `useWindowDimensions`. En apaisado con recortes (notch) el ancho útil podría diferir del de la ventana.
- Cambiar el grid altera ligeramente el espaciado y el ancho de los tiles, y afecta a S9, S10 y S11.
- Modificar el arranque del tour puede mover el spotlight de O1 y su timing.
- Reiniciar el formulario al entrar a S3 puede perder datos que hoy se conservan al volver de E1.

## 11. Criterio de aceptación

- S2 muestra 3 columnas estables con 1, 2, 3, 4 y 8 usuarios, en clean mount y tras Create, Delete y Load examples, con el tour hecho y sin hacer.
- El `filter-row` queda dentro de pantalla con proporción estable (dos mitades iguales de ~ (371.4 − 8)/2) en todos esos estados.
- Los hosts de `AttachStep` miden 371.4 dp en todos los casos.
- Add New User respeta el estado sin Delete (S9 sin selección con ancho completo).
- S9, S10 y S11 conservan geometría y rutas; Cancel limpia la selección y vuelve a S2.
- S7/O3 conserva ruta y estado.
- O1, O2 y O3 funcionan con flags limpios y mantienen su persistencia.
- Los ítems de los `?` tienen bounds válidos y se pueden tocar.

## 12. Qué NO cambiar

- Porcentajes, `gap` o `flex` dentro de `SearchFilters` como primer intento.
- Los índices y el orden de los `AttachStep` (coinciden con O1).
- El `key` de ruta en `App.jsx`.
- Los textos exactos de O1/O2/O3 ni las claves de AsyncStorage.
- Los 250 ms del arranque inicial de O1.
- El diseño de dos scrolls anidados, salvo que la Fase 2 y el test C lo exijan; quitar el `ScrollView` interno es una alternativa, pero cambia el comportamiento de S2.
- Dependencias, router, TypeScript y hex en componentes.

Con la medición de la Fase 0 (ancho del contenedor y de cada host) puedo cerrar la hipótesis 1.

# Segunda Auditoría

# Cierre de la auditoría: Fase 4 y tokens de tema

Sigue siendo solo análisis: no he editado nada ni declaro nada arreglado.

## 1. Fase 4: teclado y autocorrección (`LabeledField` y `TextField`)

**Evidencia:** `LabeledField` solo pasa `label`, `value`, `onChange`, `error`, `placeholder` y `secure` al `TextField`. `TextField` solo reenvía esas mismas props al `TextInput`. No hay forma de pedir un teclado de email ni de desactivar la autocapitalización o la autocorrección.

En Android, `TextInput` aplica por defecto `autoCapitalize="sentences"` con autocorrección. Eso explica la primera mayúscula y las sugerencias del teclado, y encaja con el espacio final que causa el fallo del `trim` que señalé antes. Que el email salga como `AUJHIDA@GMAIl.com` no se explica solo con esto: pudo ser bloqueo de mayúsculas o el propio teclado.

**Propuesta (confianza alta, riesgo bajo):** props opcionales que se reenvían al `TextInput`, de modo que sin pasarlas el comportamiento actual no cambia.

- Ambos componentes aceptan `keyboardType`, `autoCapitalize`, `autoCorrect`, `autoComplete` y `maxLength`.
- `LabeledField` las reenvía a `TextField` sin tocar `label`, `error` ni `secure`.
- `UserForm` las usa así:
  - email: `keyboardType="email-address"`, `autoCapitalize="none"`, `autoCorrect={false}`, `autoComplete="email"`;
  - nombre y apellido: `autoCapitalize="words"`.
- El alta de US1 sigue sin pasar ninguna, así que no cambia.

## 2. Tokens y estilos (`theme_1.js`)

- **`layout.pageGutter` existe** y lo usan `s.content` y el `hostWidth` de S2. Confirmado.
- **Inconsistencia menor:** `s.footer` sigue con `paddingHorizontal: 20` escrito a mano. Hoy coincide con el gutter (el log muestra el footer en x = 20.2), pero si cambias el token, el footer y el `hostWidth` del `AttachStep` dejarían de coincidir. Conviene que use `layout.pageGutter`. Es un cambio de una línea.
- **Contraste de los placeholders:** `TextField` usa `colors.line` (`#D9D6CE`) sobre `surface` (`#FFFDFC`). Mi estimación es de ~1.5:1, muy por debajo del mínimo de 4.5:1 de `DESIGN.md`. `colors.muted` (`#68736F`) queda en torno a 4.9:1 y ya existe como token. El cambio afecta también a US1.
- **Campos nuevos:** `s.input` y `s.inputError` se pueden reutilizar tal cual para `SelectField` y `DateField`. Como serán `Pressable`, necesitan `justifyContent: 'center'` y una fila para la flecha "▾". Los input nativos centran el texto solos y un `Pressable` no.
- **Etiqueta:** los formularios usan el atom `Label` (probablemente `s.label`: 13 px, peso 700) y `SearchFilters` usa su propia etiqueta de 12 px y peso 600. Los campos nuevos deben usar `Label` para quedar iguales al resto del formulario. No he visto `Label.jsx`, así que esto es una suposición.
- **Modales:** `s.modalOverlay` y `s.modalCard` sirven tal cual (hoja inferior de ancho completo). El overlay de `SearchFilters` no es pulsable, así que solo se cierra con Cancel o el botón atrás. Para que los desplegables se parezcan a S2, pueden hacer lo mismo; que cierren al tocar fuera es una mejora opcional.

## 3. Plan final por fases

| Fase | Contenido | Archivos |
|---|---|---|
| 1 | `ActionRow` y filas de S4, S9, S10 | `molecules/ActionRow.jsx` (nuevo); `pages/02/S4_UserProfile.jsx`, `S9_MarkedUsers.jsx`, `S10_AllSelected.jsx` |
| 2 | Validación y normalización | `lib/validation.js`; `App.jsx` (`saveUser`); `pages/02/S3_AddUser.jsx`, `S5_EditUser.jsx`, `E1_ValidationErrors.jsx` |
| 3 | Desplegables de fecha y rol | `molecules/SelectField.jsx` y `DateField.jsx` (nuevos); `organisms/UserForm.jsx` |
| 4 | Props de teclado | `atoms/TextField.jsx`, `molecules/LabeledField.jsx`, `organisms/UserForm.jsx` |
| Aparte | Gutter del footer, contraste de placeholders, `note`, título duplicado, ruta tras borrar todo | `theme.js`, `TextField.jsx`, `S2`, `S9`, `S10`, `S11`, `App.jsx` |

Cada fase se puede revisar y probar por separado. La 3 depende de la 2 para que la validación y los desplegables coincidan, y la 4 solo toca `UserForm` por las props del email y los nombres.

## 4. Tests y criterio de aceptación de la Fase 4

- En el campo de email: aparece el teclado con `@`, no hay mayúscula automática ni subrayado de corrección, y un espacio final no rompe la validación (ya cubierto en Fase 2).
- En nombre y apellido: cada palabra empieza en mayúscula.
- Regresión en US1: el campo de email de S1 y los de contraseña de S2/E2 se comportan igual que hoy.
- Si cambias el color del placeholder, revisar que el texto de ayuda sigue legible en S3, E1 y US1.

## 5. Pendiente de ti

Siguen abiertas las cuatro decisiones de antes:

1. fecha futura: deshabilitar los días futuros en el selector y rechazarlos en validación;
2. semana empezando en lunes con fila de días;
3. quitar los textos `note` y el título "My Users" duplicado;
4. lista de roles de los filtros: dejarla como está o unificarla con `roles.json`.

Y una nueva:

5. ¿Cambio el color de los placeholders de `colors.line` a `colors.muted`? Afecta a US1 y a US2.

## 6. Estado de la auditoría

Con estos dos archivos ya no queda ninguna hipótesis abierta que dependa de código que no haya visto, salvo `Label.jsx` (menor) y los tests con 2, 3 y 4 usuarios en S2, que siguen pendientes de ejecutar en el emulador. Cuando confirmes las decisiones, puedo ordenar los cambios fase por fase, listos para que los revises.


# Correciones

- 2026-12-19: added deterministic numeric widths to the three S2 `AttachStep` hosts using
  `useWindowDimensions()` and `layout.pageGutter * 2`; preserves the 250 ms O1 start timing.
- 2026-12-19: added temporary `onLayout` logging on the S2 footer/filter/grid AttachStep child
  hosts and registered `layout.pageGutter = 20` in `theme.js`.
- 2026-12-19: S10 now passes/uses derived `allSelected` instead of a hard-coded `true`.
- 2026-12-19: S9 passes its real `onLongPress` callback instead of `() => null`.
- 2026-12-19: `navigate('S3')` now resets `form` and `editingId` so entering Add user from S6/S7/S9/S10
  cannot inherit stale edit state.
- Not implemented as Claude's proposed Fase 2: grid no-percentages refactor is deferred pending
  Fase 0 measurements.
- Not implemented: changing the 250 ms O1 timing, 2-scroll structure, O1 indexes/order, route key,
  exact onboarding copy/keys, dependencies/router/TypeScript/hex.
- Emulator acceptance remains pending; no layout fix is declared solved without fresh measurements.

- 2026-12-20 (Fase 1): added `components/molecules/ActionRow.jsx` and replaced the action pairs in
  S4, S9 and S10. Emulator bounds: S4 Edit `[100,817][481,874]` / Delete `[601,817][982,874]`;
  S9 and S10 Delete/Add rows also equal-height. Certified in `*_actionrow_audit_emulator.png`.
- 2026-12-20 (Fase 2): `lib/validation.js` now exports `normalizeEmail` and `isFutureDate`, trims
  email/name, rejects future join dates, and `App.jsx saveUser` normalizes before storing. Direct
  check: future 21/12/2026 -> "Join date cannot be in the future."; `' Test.User@GMAIL.COM '` ->
  `test.user@gmail.com`; duplicate -> "Invalid email; already used." On emulator, a Create with
  spaces/mixed case showed `test.user@gmail.com` in S4 (`S4_normalized_profile_audit_emulator.png`).
- 2026-12-20 (Fase 3): added `SelectField.jsx` and `DateField.jsx`; `UserForm` and `SearchFilters`
  use them. Filter roles now come from `roles.json` (verified list Regular user/Athlete/Staff/
  Coach/Owner/Admin). Calendar is Monday-first with Mo–Su row; UI hierarchy shows 19–20 Dec 2026
  `enabled=true` and 21/22/31 Dec `enabled=false`. S5 keeps "Enter join date".
- 2026-12-20 (Fase 4): `TextField` and `LabeledField` accept and forward `keyboardType`,
  `autoCapitalize`, `autoCorrect`, `autoComplete`, `maxLength`; `UserForm` sets the email and name
  props. Emulator screenshot `S5_email_keyboard_audit_emulator.png` shows `@`, lowercase letters
  and no autocorrect underline.
- 2026-12-20 (aparte): footer uses `layout.pageGutter`; placeholders use `colors.muted`; removed
  all `note` props from S2/S9/S10/S11 and the duplicate "My Users" title from S9/S10; deleting the
  last user in S10/S11 now routes to S7. S6 copy is English. `prompt.md` unchanged.
- 2026-12-20 (emulator certification): fresh `pm clear host.exp.exponent`, Expo Go 8090, 1080×2400.
  O1 three steps exact and unchanged; O2 tip on S9 with valid bounds; O3 banner exact, `Start empty`,
  S7 `?` reopen and `Load examples`; E1 five errors and Cancel->S3; grid metrics stable
  `371.4/371.4/371.4` with `first-tile-host 115` after create, delete-all and load-examples.
  Full commands/results in `transcripts/second-audit-four-phases-emulator.txt`; captures listed in
  `screenshots/CAPTURES.md`. No dependency, router, TypeScript or hex-in-component change.