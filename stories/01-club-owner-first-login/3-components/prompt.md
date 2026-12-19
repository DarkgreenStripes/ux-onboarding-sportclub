# Prompt único autosuficiente · Story 01 — componentes

Copia el bloque siguiente en una sesión nueva y sustituye `<CARPETA_DE_ENTREGA>` por la carpeta
donde quieras crear la app. No necesitas leer storyboards, DESIGN.md, plan.md ni el feedback del compañero:
todas las decisiones están aquí.

```text
Eres un agente de programación. Antes de empezar, pregunta al usuario: «¿Quieres usar el DESIGN.md
por defecto (Tactical Green: primary #0B5D57, on-primary #FFFFFF, primary-container #B8F2E6,
on-primary-container #003B36, heredado de Material Design 3) o introducir un DESIGN.md propio?».
Espera la respuesta. Si elige el propio, sustituye los tokens de la sección de estilos por los suyos
en todo el código y respeta sus colores, tipografías, radios y espaciados. Si elige el por defecto
—o no responde—, usa los tokens incluidos más abajo. En cualquier caso, crea desde cero, en
<CARPETA_DE_ENTREGA>, la app de componentes de la UserStory 1 (acceso de club owner). No consultes
archivos externos: este prompt es autosuficiente.
Los tokens de la sección de estilos son exactamente los de `DESIGN.md` del kit, heredados de
Material Design 3; se copian aquí para que el prompt funcione sin leer ese fichero.
STACK: React 19 + Vite 7 + Tailwind 4, solo JavaScript/JSX. Sin TypeScript, sin Storybook, sin
backend, sin librería de rutas y sin React Native. `npm run build` debe terminar sin errores.

== 1. ESTRUCTURA ==
src/components/atoms/      Button, TextField, Label, Chip, Avatar, Icon
src/components/molecules/  LabeledField, CheckboxRow, SearchFilters, UserRow, RoleOption, Pagination
src/components/organisms/  BrandHeader, BottomTabs, UserList, UserForm, NewsCarousel, ConfirmDialog
src/components/templates/  PhoneShell, ScreenTemplate
src/pages/01/              una página por ID (S1, E1, S2, E2, S3, S4, E4, S5)
src/data/                  club.json, news.json, roles.json, users.json (8 registros)
src/lib/validation.js      validación pura
src/theme.css, src/index.css, src/App.jsx
REGLAS DE CAPAS: los átomos y moléculas reciben TODO por props y no importan datos ni navegación.
Los organismos combinan moléculas y tampoco importan datos ni rutas. Las plantillas solo distribuyen.
Las páginas SON contenedores: tienen estado, importan el JSON que necesitan, validan con
lib/validation.js y llaman a `navigate`. App.jsx es el único dueño del estado global y de la ruta.
Cada archivo de página lleva su ID (S1, E1…) en el nombre y en el primer comentario.

== 2. COMPONENTES EXACTOS (props y comportamiento) ==
ÁTOMOS
- Button({ label, onClick, variant='primary', type='button', disabled=false }): variantes primary
  (bg-primary text-on-primary), secondary (bg-surface text-primary border border-outline),
  destructive (bg-error text-on-error) y link (bg-transparent text-primary underline
  underline-offset-4). Forma: min-h-10 px-4 py-2 rounded-md; link: px-2 py-2; disabled:opacity-50.
- TextField({ id, value, onChange, error, placeholder, type='text' }): input controlado,
  aria-invalid={Boolean(error)}, borde border-error si hay error y border-outline si no,
  min-h-9 w-full rounded-sm bg-surface px-3 text-body-md text-on-surface.
- Label({ htmlFor, children, required=false }): etiqueta SIEMPRE visible encima del campo,
  text-label-md font-semibold text-on-surface; si required, añade « *» en text-error.
- Chip({ label, active=false, onClick, disabled=false }): min-h-9 rounded-full border px-3
  text-label-sm font-semibold, aria-pressed; activo = border-primary bg-primary text-on-primary.
- Avatar({ initials, large=false }): círculo con iniciales; small h-8 w-8 text-label-sm,
  large h-20 w-20 text-headline-md; bg-primary-container text-on-primary-container.
- Icon({ name, className='h-4 w-4' }): SVG viewBox 0 0 20 20, fill none, stroke currentColor,
  strokeWidth 1.5. Nombres: logo (X + rect), search, user, bell, grid, menu, check; por defecto check.
MOLÉCULAS
- LabeledField({ id, label, value, onChange, error, type='text', placeholder }): Label + TextField +
  párrafo role="alert" con «!» en negrita y el error, text-label-sm text-error.
- CheckboxRow({ label, checked, onChange, error }): casilla + texto + error con «!», sin validar.
- SearchFilters({ query, onQuery, onDate, onRole, onSearch }): TextField con placeholder
  «Search by name/lastname», botones «Select Date» y «Select Role» variant secondary y «Search».
- UserRow({ user, onSelect }): Avatar con iniciales, nombre completo, «email · joinDate» y Chip con
  el rol; si recibe onSelect es un button, si no un div.
- RoleOption({ role, selected, onSelect }): botón ancho, aria-pressed, añade « (selected)» al texto
  cuando está seleccionado.
- Pagination({ page, pageCount, onPage }): chips 1 2 3 >, active en la página actual, deshabilitados
  los números mayores que pageCount y «>» cuando page >= pageCount.
ORGANISMOS
- BrandHeader({ brand='SportClub', tagline, compact=false, name, dark=false }): compacto = cuadro
  40×40 con Icon logo + brand 16 px en negrita + nombre opcional; grande = cuadro 80×80 con logo,
  nombre (name ?? brand) en 20 px negrita, tagline y, si hay name, pie «LOGO · brand».
- BottomTabs({ items, active, onSelect }): nav con Dashboard, Notifications, Profile y MyUsers,
  Icon por pestaña, aria-current en la activa, activa font-bold text-primary, resto text-surface/80.
- UserList({ users, page, onPage, onSelect, emptyMessage }): PAGE_SIZE 5, UserRow por fila,
  Pagination y texto «Page {page} of {pageCount} · {users.length} users».
- UserForm({ values, errors, roleOptions, onChange, showJoinDate=true }): campos con etiquetas
  literales «Introduce el nombre:», «Introduce el apellido:», «Introduce el correo:»,
  «Introduce la fecha de alta:» y «Selecciona el rol:»; select de rol y errores con «!».
- NewsCarousel({ news, onSelect, activeDot=1 }): tres noticias con «Noticia del club» y cinco
  puntos, el activo bg-primary y los demás bg-primary-container.
- ConfirmDialog({ message, onConfirm, onCancel }): «Delete this user?», Cancel (variant secondary)
  ENCIMA de Confirm (variant destructive), mismo tamaño.
PLANTILLAS
- PhoneShell({ children, footer, tabs, dark=false }): marco 360×800 con borde, barra de estado
  «9:41», contenido con scroll, pie centrado y slots de tabs; sin datos.
- ScreenTemplate({ id, title, subtitle, brand, tagline, compactBrand=false, name, children,
  footer, tabs, dark=false }): PhoneShell + BrandHeader + cabecera con id, título y subtitle.

== 3. PÁGINAS, TEXTOS Y FLUJO ==
IDs: S1 Request link, E1 Invalid request, S2 Enter password, E2 Password error, S3 Choose role,
S4 Create club, E4 Missing club name, S5 Dashboard.
S1: bloque de marca centrado (SportClub + «Your reliable club managing app»), campo «Introduce el
correo:», casilla «accept Terms» y botón «Send link». Envío válido → S2; inválido → E1.
E1: mismos campos con mensajes «Enter a valid email address.» y «You must accept the Terms &
Conditions.», botón «Send link» → S2.
S2: título «Introduce la contraseña:», campo password y botón «Continue». 20 caracteres o más →
S3; más corto → E2. S2 no muestra error hasta pulsar Continue.
E2: mensaje «Password must be at least 20 characters.», botón «Continue» → S3.
S3: cinco RoleOption: Regular user, Athlete, Staff, Coach, Owner (Owner seleccionado); «Continue» → S4.
S4: «Introduce el nombre del club:», «Introduce la descripción:», caja «[pick logo]» y «Create club».
Nombre vacío → E4; correcto → S5. S4 no muestra error hasta pulsar Create club.
E4: «Club name is required.» y «Create club» → S5.
S5: título «Dashboard», epígrafe «What's new?», NewsCarousel con tres noticias y cinco puntos
(primero activo), BottomTabs con Dashboard activo y licencia «SportClub» sobre la barra.
Los títulos de campo van siempre en español; los botones de acción («Send link», «Continue»,
«Create club») van centrados abajo. S1/E1/S2/E2 usan la cabecera grande; S3/S4/E4/S5 la compacta.
Solo S5 lleva BottomTabs.

== 4. VALIDACIÓN Y DATOS ==
src/lib/validation.js exporta validateLinkRequest({email,terms}) → {email,terms},
validatePassword(password) → string|null (mínimo 20), validateClubName(name) → string|null y
hasErrors(errors) → boolean. Mensajes literales:
«Enter a valid email address.», «You must accept the Terms & Conditions.»,
«Password must be at least 20 characters.», «Club name is required.».
src/data/club.json: {"name":"Club name","tagline":"Tu app de gestión de clubes",
"owner":"Antonio Lobato","memberCount":12}.
src/data/news.json: tres objetos con id, title y body (Club news, Training sessions, Your profile).
src/data/roles.json: ["Regular user","Athlete","Staff","Coach","Owner","Admin"].
src/data/users.json: 8 registros con {id,name,lastName,email,joinDate,role}, empezando por
Antonio Lobato / antonio@club.com / 20/06/2026 / Staff.

== 5. TOKENS Y VERIFICACIÓN ==
src/theme.css define @theme con estos tokens y NO se cambian: --color-primary #0b5d57,
--color-on-primary #ffffff, --color-primary-container #b8f2e6, --color-on-primary-container
#003b36, --color-neutral #f2f7f5, --color-surface #ffffff, --color-on-surface #14201e,
--color-outline #6b7f7a, --color-error #b3261e, --color-error-container #fde9e7. Fuentes Inter
y escalas de texto/radio/espaciado (--text-headline-md 20px, --text-body-md 14px, --text-label-md
13px, --text-label-sm 11px, --radius-none 0px, --radius-sm 4px, --radius-md 8px, --spacing-md 16px,
--spacing-lg 24px). index.css importa tailwindcss y theme.css. CERO valores hex escritos a mano en
src/components; todos los colores vienen de estos tokens.
Comprueba a mano: los ocho IDs existen y navegan según el flujo; los errores de E1/E2/E4 se
reproducen introduciendo datos inválidos; S3 marca Owner; S5 muestra tres noticias y cinco puntos
con el primero activo; solo S5 tiene tabs; ningún componente importa datos ni navegación;
`npm run build` sin errores. Responde en español con archivos creados y el resultado de la verificación.
```
