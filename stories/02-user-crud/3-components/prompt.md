# Prompt único autosuficiente · Story 02 — componentes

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
<CARPETA_DE_ENTREGA>, la app de componentes de la UserStory 2 (gestión de usuarios). No consultes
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
src/pages/02/              una página por ID (S1, S2, S3, E1, S4, S5, S6, S7, S8)
src/data/                  club.json, news.json, roles.json, users.json (8 registros)
src/lib/validation.js      validación pura
src/theme.css, src/index.css, src/App.jsx
REGLAS DE CAPAS: los átomos y moléculas reciben TODO por props y no importan datos ni navegación.
Los organismos combinan moléculas y tampoco importan datos ni rutas. Las plantillas solo distribuyen.
Las páginas SON contenedores: tienen estado, importan el JSON que necesitan, validan con
lib/validation.js y llaman a `navigate`. App.jsx es el único dueño del estado global y de la ruta.
Cada archivo de página lleva su ID en el nombre y en el primer comentario.

== 2. COMPONENTES EXACTOS (props y comportamiento) ==
ÁTOMOS
- Button({ label, onClick, variant='primary', type='button', disabled=false }): variantes primary
  (bg-primary text-on-primary), secondary (bg-surface text-primary border border-outline),
  destructive (bg-error text-on-error) y link (bg-transparent text-primary underline
  underline-offset-4). Forma min-h-10 px-4 py-2 rounded-md; link px-2 py-2; disabled:opacity-50.
- TextField({ id, value, onChange, error, placeholder, type='text' }): input controlado,
  aria-invalid={Boolean(error)}, borde border-error si hay error y border-outline si no.
- Label({ htmlFor, children, required=false }): etiqueta SIEMPRE visible encima del campo; si
  required añade « *» en text-error.
- Chip({ label, active=false, onClick, disabled=false }): min-h-9 rounded-full border px-3,
  aria-pressed, activo = border-primary bg-primary text-on-primary.
- Avatar({ initials, large=false }): círculo con iniciales; small h-8 w-8, large h-20 w-20;
  bg-primary-container text-on-primary-container.
- Icon({ name, className='h-4 w-4' }): SVG viewBox 0 0 20 20, stroke currentColor de 1,5.
  Nombres logo, search, user, bell, grid, menu, check; por defecto check.
MOLÉCULAS
- LabeledField({ id, label, value, onChange, error, type='text', placeholder }): Label + TextField +
  párrafo role="alert" con «!» en negrita y el mensaje de error.
- CheckboxRow({ label, checked, onChange, error }): casilla + texto + error con «!».
- SearchFilters({ query, onQuery, onDate, onRole, onSearch }): TextField con placeholder
  «Search by name/lastname», botones «Select Date» y «Select Role» variant secondary y «Search».
- UserRow({ user, onSelect }): Avatar con iniciales, nombre completo, «email · joinDate» y Chip con
  el rol; button si recibe onSelect, div si no.
- RoleOption({ role, selected, onSelect }): botón ancho con aria-pressed que añade « (selected)».
- Pagination({ page, pageCount, onPage }): chips 1 2 3 >, active en la página actual, números
  mayores que pageCount deshabilitados y «>» deshabilitado cuando page >= pageCount.
ORGANISMOS
- BrandHeader({ brand='SportClub', tagline, compact=false, name, dark=false }): compacto = cuadro
  40×40 con logo + brand 16 px en negrita + nombre opcional; grande = cuadro 80×80, nombre
  (name ?? brand) 20 px negrita, tagline y pie «LOGO · brand» si hay name.
- BottomTabs({ items, active, onSelect }): Dashboard, Notifications, Profile, MyUsers; Icon por
  pestaña, aria-current en la activa, activa font-bold text-primary.
- UserList({ users, page, onPage, onSelect, emptyMessage }): PAGE_SIZE 5, UserRow por fila,
  Pagination y texto «Page {page} of {pageCount} · {users.length} users».
- UserForm({ values, errors, roleOptions, onChange, showJoinDate=true }): etiquetas literales
  «Introduce el nombre:», «Introduce el apellido:», «Introduce el correo:»,
  «Introduce la fecha de alta:» y «Selecciona el rol:»; select de rol y errores con «!».
  showJoinDate=false omite la fecha (S5).
- NewsCarousel({ news, onSelect, activeDot=1 }): tres noticias «Noticia del club» y cinco puntos
  con el primero activo.
- ConfirmDialog({ message, onConfirm, onCancel }): «Delete this user?», Cancel (secondary) ENCIMA
  de Confirm (destructive), mismo tamaño; no realiza el borrado por sí mismo.
PLANTILLAS
- PhoneShell({ children, footer, tabs, dark=false }): marco 360×800, barra de estado «9:41»,
  contenido con scroll, pie centrado y slot de tabs; sin datos.
- ScreenTemplate({ id, title, subtitle, brand, tagline, compactBrand=false, name, children,
  footer, tabs, dark=false }): PhoneShell + BrandHeader + cabecera con id, título y subtitle.

== 3. PÁGINAS, TEXTOS Y FLUJO ==
IDs: S1 Owner home, S2 User list, S3 Add user, E1 Validation errors, S4 User profile, S5 Edit user,
S6 No results, S7 No users, S8 Delete confirmation. Los antiguos E2/E3/E4 son ahora S6/S7/S8;
E1 es el único error.
S1: bloque de marca grande con «Club name» 24 px, «Your reliable club managing app», saludo
«Hello {Owner}. What do you feel like doing today?» (sustituye el marcador por club.json.owner) y
tres botones: «I want to manage my users» → S2, «I want to check my profile» y
«Take me to dashboard». Pie «LOGO · SportClub». S1 NO lleva tabs.
Resto de pantallas: cabecera compacta y BottomTabs con MyUsers activo.
S2: «My Users», SearchFilters («Search by name/lastname», «Select Date», «Select Role», «Search»),
UserList con cinco filas por página y paginación «1 2 3 >», y CTA «+ Add New User» → S3. Sin
«Mass delete current page» ni «Edit current page».
S3: UserForm con los cinco campos en español y botón «Create». Inválido → E1; válido → S2.
E1: mismo UserForm con mensajes rojos y «Create»; terminal.
S4: datos «Antonio Lobato», «antonio@club.com», «Role: Staff», «Join: 20/06/2026» del usuario
seleccionado; botones «Edit» → S5, «Delete» → S8 y «Back» → S2.
S5: UserForm con showJoinDate=false y valores del usuario; «Save changes» → S4. No muestra errores
hasta enviar.
S6: mismos filtros que S2 con la query «zzz», texto «0 resultados para «zzz»» en negro,
«Delete search filters» → S2 y «Go back» → S2. Sin rojo.
S7: «No users still. Add a new one!» en 20 px negrita centrada y CTA «+ Add New User» → S3.
S8: «Delete this user?» en 20 px negrita centrada, Confirm → S2 y Cancel → S4; Cancel va encima
de Confirm y ambos tienen el mismo tamaño.
El estado «sin usuarios» (S7) se alcanza al vaciar la lista; la búsqueda sin coincidencias (S6) al
buscar «zzz». Los botones primarios van centrados abajo con 24 px de margen.

== 4. VALIDACIÓN Y DATOS ==
src/lib/validation.js exporta validateLinkRequest({email,terms}), validatePassword(password),
validateClubName(name), validateUser(values, users=[], editingId=null) y hasErrors(errors).
validateUser comprueba email duplicado (ignorando editingId) y devuelve:
«Name cannot be empty.», «Last name cannot be empty.», «Invalid email; already used.»,
«Select a join date.» y «Select a role.». El email se valida con /^[^\s@]+@[^\s@]+\.[^\s@]+$/.
src/data/users.json tiene 8 registros {id,name,lastName,email,joinDate,role}:
Antonio Lobato / antonio@club.com / 20/06/2026 / Staff; Lolita Flores / lolita@club.com /
20/07/2026 / Admin; Pedro Sánchez / pedro@club.com / 11/07/2026 / Athlete; Marta Ríos /
marta@club.com / 02/09/2026 / Coach; Javier Ruiz / javier@club.com / 15/09/2026 / Staff;
Lucía Fernández / lucia@club.com / 28/09/2026 / Athlete; Andrés Molina / andres@club.com /
03/10/2026 / Coach; Carmen Ortega / carmen@club.com / 17/10/2026 / Admin.
src/data/club.json: {"name":"Club name","tagline":"Tu app de gestión de clubes",
"owner":"Antonio Lobato","memberCount":12}.
src/data/news.json: tres objetos (Club news, Training sessions, Your profile) con id, title y body.
src/data/roles.json: ["Regular user","Athlete","Staff","Coach","Owner","Admin"].

== 5. TOKENS Y VERIFICACIÓN ==
src/theme.css define @theme con estos tokens y NO se cambian: --color-primary #0b5d57,
--color-on-primary #ffffff, --color-primary-container #b8f2e6, --color-on-primary-container
#003b36, --color-neutral #f2f7f5, --color-surface #ffffff, --color-on-surface #14201e,
--color-outline #6b7f7a, --color-error #b3261e, --color-error-container #fde9e7. Fuentes Inter y
escalas --text-headline-md 20px, --text-body-md 14px, --text-label-md 13px, --text-label-sm 11px,
--radius-none 0px, --radius-sm 4px, --radius-md 8px, --spacing-md 16px, --spacing-lg 24px.
index.css importa tailwindcss y theme.css. CERO hex escritos a mano en src/components: todos los
colores vienen de los tokens.
Comprueba a mano los nueve IDs y su flujo: S1→S2; S2→fila→S4→Edit→S5→Save→S4;
S4→Delete→S8→Confirm→S2; búsqueda «zzz»→S6; lista vacía→S7; S3 inválido→E1 y válido→S2.
Verifica que S2 tiene cinco filas y paginación sin Mass delete/Edit, que Cancel está encima de
Confirm con el mismo tamaño, que ningún componente importa datos ni navegación y que
`npm run build` termina sin errores. Responde en español con archivos creados y verificación.
```
