# Workflow · AI-assisted workflow (US1 + US2)

Este kit (`Ghegoiu_Sara/`) contiene la entrega completa.

## Orden seguido

1. **Leer** el enunciado y la rúbrica (`Enunciados/Assignment_AIWorkflow.pdf`), el feedback del compañero (integrado más abajo) y el material de referencia de las dos historias.
2. **Elegir** la historia de la Parte 2: UserStory2 → *Club owner manages users (CRUD)*. El título se comunicó al profesor antes del step 2. Cumple los cuatro mínimos: 5 pantallas happy path, formulario validado, listado con JSON de 8 registros y estados de error/edge case.
3. **Step 1 · `1-story.md`** por historia: Story, Prerequisites, Screens (S), Errors (E), Out of scope y Acceptance criteria en Given/When/Then. Los IDs se fijan aquí y se mantienen en los wireframes, los prompts y el código.
4. **Step 2 · `2-wireframes/`**: storyboard de baja fidelidad, flechas desde el control pulsado, rojas en errores y verdes en ok, anotaciones cortas, un PNG por ID en `final/` y el `.figcraft`; cada versión en `iterations/v1…v3.png`.
5. **Step 3 · `3-components/`**: `plan.md` pedido al agente y corregido, app en `app/` siguiendo `DESIGN.md` y Atomic Design, sin backend y con datos JSON. Cada criterio se comprueba a mano y se documenta en `verificacion.md`; las capturas van en `screenshots/` con el ID de la pantalla.

## Los dos prompts finales limpios

Son los dos bloques que, copiados en una sesión nueva, reproducen el trabajo: **uno de wireframe** (las dos historias) y **uno de app** (las dos historias). Los cuatro `prompt.md` de las carpetas guardan la versión individual de cada historia; aquí se unen en dos.

### Prompt final limpio · wireframe (US1 + US2)

```text
Eres un agente de diseño. Crea desde cero los dos storyboards de baja fidelidad de la UserStory 1 (acceso de club owner) y la UserStory 2 (gestión de usuarios) en <CARPETA_DE_ENTREGA>. No consultes archivos externos: este prompt es autosuficiente y todas las cotas son literals. Estos dos bloques son el prompt final limpio de wireframe: cópialos tal cual en una sesión nueva.

== PARTE 1 · USERSTORY 1 ==

Eres un agente de diseño. Crea desde cero el storyboard de la UserStory 1 (acceso de club owner)
en <CARPETA_DE_ENTREGA>. No consultes archivos externos: este prompt es autosuficiente y todas las
cotas son literals. El resultado es un wireframe de BAJA FIDELIDAD: cajas, X en imágenes, flechas
y texto corto. Sin imágenes reales, sin colores de marca y sin el saludo «Hello». No añadas ni
quites pantallas, flechas ni controles.

== 1. TABLERO Y FRAMES ==
Tablero de 3240 × 1060, fondo blanco. Ocho frames de 360 × 800 px (≈20:9, Realme C55), en y=140,
con 40 px de margen a la izquierda y 40 px entre frames. Orden, de izquierda a derecha:
S1, E1, S2, E2, S3, S4, E4, S5. Sus x absolutos son 40, 440, 840, 1240, 1640, 2040, 2440 y 2840.
Cada frame lleva borde negro de 1 px, esquinas cuadradas y relleno blanco. Margen lateral interior
de 20 px. Todas las cotas de abajo son RELATIVAS al frame salvo las de las flechas, que son absolutas.

Títulos de frame (16 px, x=20, y=260 en S1/E1/S2/E2 y y=66 en S3/S4/E4/S5):
S1 · Request link | E1 · Invalid request | S2 · Enter password | E2 · Password error |
S3 · Choose role | S4 · Create club | E4 · Missing club name | S5 · Dashboard
Anotación corta al pie (10 px, x=20, y=710; en S5 y=695):
S1 «invalid / ok» | E1 «ok» | S2 «short / ok» | E2 «ok» | S3 «ok» | S4 «no name / ok» |
E4 «ok» | S5 «news / tabs».

== 2. CABECERAS ==
En S1, E1, S2 y E2: bloque de marca GRANDE centrado — cuadrado de 80 × 80 en (140,110), borde
negro 1 px, dos diagonales en X, «LOGO» 14 px centrado dentro (150,140, ancho 60); debajo
«SportClub» 24 px centrado (0,200, ancho 360); debajo el eslogan «Your reliable club managing app»
11 px centrado (0,234, ancho 360). Separador negro 1 px de (20,292) a (340,292).
En S3, S4 y E4: cabecera PEQUEÑA — cuadrado de 40 × 40 en (20,12) con X y «LOGO» 10 px (24,26,
ancho 32), y «SportClub» 16 px en negrita en (70,20, ancho 200). Separador de (20,94) a (340,94).
En S5: la misma cabecera pequeña pero el texto es «Club name»; separador en y=94.

== 3. BARRA DE TABS (SOLO EN S5) ==
Únicamente S5 lleva una franja oscura #111827 en (0,740), 360 × 60, sin borde. Cuatro tabs con
iconos de trazo sencillo (fill none, stroke #9CA3AF de 1,5 px, salvo Dashboard que es #FFFFFF):
Dashboard: icono 10 × 10 en (38,10), ruta M5 0 L0 4 L2 4 L2 10 L8 10 L8 4 L10 4 Z; etiqueta 10 px
en (20,42), ancho 80. Notifications: icono 12 × 11 en (123,9), ruta M2 9 L2 4 L6 0 L10 4 L10 9
L12 11 L0 11 Z; etiqueta en (105,42). Profile: icono 12 × 11 en (208,9), ruta M6 0 L3 3 L6 6
L9 3 Z M0 11 L6 6 L12 11; etiqueta en (190,42). MyUsers: icono 12 × 7 en (293,10), ruta M3 0
L0 3 L3 6 L6 3 Z M9 1 L6 4 L9 7 L12 4 Z; etiqueta en (275,42). Dashboard queda resaltado en
blanco; los otros tres en gris #9CA3AF. No añadas esta barra en S1, E1, S2, E2, S3, S4 ni E4:
es navegación visible, no son pantallas nuevas. En S5 añade también «SportClub» 9 px centrado en
(0,720, ancho 360) como línea de licencia justo encima de la barra.

== 4. CONTENIDO DE CADA FRAME ==
Convenciones: caja de campo 300 × 34 en x=30; botón 225 × 40 en x=68, y=736 (margen inferior de
24 px); texto de campo y botón 12 px en x+10, a 9,5 px del top de la caja (botón: y=748,5);
etiqueta de campo 12 px en x=30; mensaje de error 11 px rojo en x=30. Borde negro 1 px, sin
relleno, sin esquinas redondeadas. La caja de logo de S4 mide 300 × 34. Colores: negro #000000,
rojo #B91C1C, verde #15803D, gris #9CA3AF, gris claro #D1D5DB, punto apagado #E5E7EB,
barra #111827. Tipografía Inter (o sans-serif limpia equivalente); solo la marca pequeña va en
negrita.

S1 Request link: título «Introduce el correo:» (30,414.5); caja email (30,438.5) con
«email [________]»; caja términos (30,511.5) con «[ ] accept Terms»; botón «Send link».

E1 Invalid request: título «Introduce el correo:» (30,439); caja email (30,463) con borde rojo
de 2 px y «email [____] !»; mensaje rojo «Enter a valid email address.» en (30,502); caja términos
(30,546) con borde rojo 2 px y «[ ] accept Terms !»; mensaje rojo «You must accept the Terms &
Conditions.» en (30,585); botón «Send link».

S2 Enter password: título «Introduce la contraseña:» (30,491); caja password (30,515) con
«password [______]»; botón «Continue».

E2 Password error: título «Introduce la contraseña:» (30,480.5); caja password (30,504.5) con
borde rojo 2 px y «password [___] !»; mensaje rojo «Password must be at least 20 characters.» en
(30,543.5); botón «Continue».

S3 Choose role: cinco opciones en cajas de 300 × 34 en x=30 e y=318, 369, 420, 471 y 522
(paso de 50 px = 16 px de separación entre cajas), con textos «Regular user», «Athlete», «Staff»,
«Coach» y «Owner (selected)»; botón «Continue». Bloque centrado, sin solapes.

S4 Create club: título «Introduce el nombre del club:» (30,299.5) y caja (30,323.5) con
«club name [_____]»; título «Introduce la descripción:» (30,384.5) y caja (30,408.5) con
«description [____]»; caja de logo (30,476.5) con «[pick logo]»; botón «Create club».

E4 Missing club name: título «Introduce el nombre del club:» (30,321) y caja (30,345) con borde
rojo 2 px y «club name [__] !»; mensaje rojo «Club name is required.» en (30,384); título
«Introduce la descripción:» (30,431) y caja (30,455) con «description [____]»; botón «Create club».

S5 Dashboard: «Dashboard» 20 px en (20,120, ancho 300); epígrafe gris «What's new?» 14 px en
(20,150, ancho 300); tres tarjetas de 320 × 140 en x=20, y=175, 340 y 505, borde gris claro
#D1D5DB de 1 px, SIN las cajas genéricas; cada una con un rectángulo de imagen vacío de 100 × 116
en (30,187), (30,352) y (30,517) con doble X, y el texto «Noticia del club» 14 px en (145,233),
(145,398) y (145,563), ancho 180; cinco círculos de paginación de 12 × 12 en y=666 y x=150, 168,
186, 204 y 222, el primero relleno #000000 y los otros cuatro #E5E7EB, todos con borde negro 1 px.

== 5. FLECHAS ==
Todas continuas (sin guiones), trazo de 2 px, dibujadas como vectores con ruta en params.path y
color en props.strokes: [{type:"solid",color:"#..."}]. NINGUNA flecha cruza el interior de un frame
ni de una caja. Las rojas son errores, las verdes son el camino correcto. No hay más flechas que
estas siete.

Rojas #B91C1C, rectas y horizontales a la altura del botón pulsado (y absoluta 896 = 140 + 736 +
20), desde el borde derecho del botón hasta 4 px antes del borde izquierdo del frame de error.
Terminan con una cabeza en V ABIERTA de dos líneas (no un triángulo relleno), de 8 px de ancho y
6 px de alto; la etiqueta va justo encima de la línea:
- S1.Send link → E1: de (333,896) a (436,896); V de (428,890) a (436,896) a (428,902);
  etiqueta «! invalid» 10 px roja en (343,880).
- S2.Continue → E2: de (1133,896) a (1236,896); V de (1228,890) a (1236,896) a (1228,902);
  etiqueta «! short» en (1143,880).
- S4.Create club → E4: de (2333,896) a (2436,896); V de (2428,890) a (2436,896) a (2428,902);
  etiqueta «! no name» en (2343,880).

Verdes #15803D, exactamente cuatro: S1.Send link→S2, S2.Continue→S3, S3.Continue→S4,
S4.Create club→S5. Origen en el punto medio inferior del botón (x = frame.x + 180, y = 916).
Trazado: recta vertical desde ese origen hasta el carril y=960 (20 px por debajo del borde
inferior de los frames), carril PERFECTAMENTE HORIZONTAL, subida vertical y UNA SOLA punta hacia
arriba en y=944, dibujada como cabeza en V abierta de dos líneas desde (x−6,954) hasta (x,944)
hasta (x+6,954). La x de la punta es frame.x+30: S2=870, S3=1670, S4=2070, S5=2870. Etiqueta
«ok» 10 px verde junto al origen, en (origen.x+8, 922). Una sola punta por destino. No dibujes
ninguna verde desde E1, E2 ni E4: son pantallas terminales. Ninguna roja sale de un campo.

== 6. ITERACIONES Y ENTREGABLES ==
Genera tres versiones con el MISMO dibujo y estas diferencias:
- iterations/v1.png: todo en negro, sin notas al pie ni etiquetas de flechas; errores en negro,
  tarjetas negras, puntos apagados blancos, flechas negras.
- iterations/v2.png: igual que v3 pero las notas al pie empiezan por «tap: » (9 px) y las etiquetas
  de flecha son «tap: <etiqueta> -> <destino>» (9 px).
- iterations/v3.png: la versión aceptada, con los colores y textos descritos arriba.
Copia v3 a final/storyboard.png y final/storyboard.figcraft. Exporta además ocho PNG por ID en
final/: S1.png, E1.png, S2.png, E2.png, S3.png, S4.png, E4.png y S5.png, cada uno de 360 × 800.
Mira con read el storyboard y los ocho PNG antes de terminar.

Para generarlos usa la CLI de FigCraft en modo headless (o el equivalente del entorno):
flatpak run --command=figcraft-cli ai.storyteller.figcraft run script.json --out storyboard.figcraft
flatpak run --command=figcraft-cli ai.storyteller.figcraft render storyboard.figcraft --out iterations/v3.png --scale 1
flatpak run --command=figcraft-cli ai.storyteller.figcraft export final/storyboard.figcraft --node S1 --out final/S1.png --scale 1
(y así para los ocho IDs). El tablero se crea como un único frame raíz con los frames hijos; las
rutas de vectores van en params.path y el color en props.strokes, no en props.stroke.

== 7. VERIFICACIÓN ANTES DE TERMINAR ==
Comprueba: 8 frames de 360 × 800 en el orden dado y tablero 3240 × 1060; bloque grande en
S1/E1/S2/E2 y cabecera pequeña en S3/S4/E4/S5; «Club name» y licencia «SportClub» solo en S5;
barra de tabs solo en S5; botones centrados abajo en x relativo 68 y y relativo 736; S3 con paso
50 px; tres noticias y cinco puntos en S5; bordes y mensajes rojos legibles en E1/E2/E4; tres
rojas desde el botón a y=896 y cuatro verdes con carril y=960 y una punta por destino en
x=870/1670/2070/2870; cero cruces, cero solapes y cero trazos azules o morados de bocetos.
No busques byte-exactitud del PNG: la geometría y estas reglas son la fuente de la verdad.

Responde en español con: archivos creados, los ocho IDs y sus rutas, lista de las tres flechas
rojas y las cuatro verdes, y confirmación explícita de que ninguna flecha cruza un frame.

== PARTE 2 · USERSTORY 2 ==

Eres un agente de diseño. Crea desde cero el storyboard de la UserStory 2 (gestión de usuarios)
en <CARPETA_DE_ENTREGA>. No consultes archivos externos: este prompt es autosuficiente y todas las
cotas son literals. El resultado es un wireframe de BAJA FIDELIDAD: cajas, X en imágenes, flechas
y texto corto. Sin imágenes reales, sin colores de marca. No añadas ni quites pantallas, flechas
ni controles.

== 1. TABLERO Y FRAMES ==
Tablero de 3640 × 1300, fondo blanco. Nueve frames de 360 × 800 px, en y=140, con 40 px de margen
a la izquierda y 40 px entre frames. Orden: S1, S2, S3, E1, S4, S5, S6, S7, S8. Sus x absolutos
son 40, 440, 840, 1240, 1640, 2040, 2440, 2840 y 3240. Cada frame lleva borde negro de 1 px,
esquinas cuadradas y relleno blanco; margen lateral interior de 20 px. Todas las cotas de abajo
son RELATIVAS al frame salvo las de las flechas, que son absolutas.

Títulos de frame (16 px, x=20; y=260 en S1 y y=66 en los otros ocho):
S1 · Owner home | S2 · User list | S3 · Add user | E1 · Validation errors |
S4 · User profile | S5 · Edit user | S6 · No results | S7 · No users |
S8 · Delete confirmation
Anotaciones al pie (x=20, y=740, 10 px; la de S2 ocupa dos líneas de 12 px):
S1 no lleva anotación, lleva la licencia del pie; S2 «open / ok / none / confirm»;
S3 «invalid / ok»; E1 «terminal»; S4 «ok / confirm / back»; S5 «ok»;
S6 «clear / back»; S7 «ok»; S8 «delete».

== 2. CABECERAS Y TABS ==
S1: bloque de marca GRANDE centrado — cuadrado de 80 × 80 en (140,110), borde negro 1 px, X
diagonal, «LOGO» 14 px centrado (150,140, ancho 60); «Club name» 24 px centrado (0,200, ancho 360);
eslogan «Your reliable club managing app» 11 px centrado (0,234, ancho 360). Separador negro de
(20,292) a (340,292). Saludo «Hello {Owner}. What do you feel like doing today?» 15 px centrado
(0,320, ancho 360). Al pie, cuadro de 40 × 40 en (140,700) con X y «LOGO» 10 px (148,714, ancho 24),
y «SportClub» 12 px a su derecha (186,714, ancho 100). S1 NO lleva barra de tabs.
En los otros ocho frames: cabecera PEQUEÑA — cuadrado de 40 × 40 en (20,12) con X y «LOGO» 10 px
(24,26, ancho 32), «SportClub» 16 px en negrita (70,20, ancho 200), separador de (20,94) a
(340,94). Los ocho llevan barra de tabs: franja #111827 en (0,756), 360 × 44, sin borde, con
Dashboard / Notifications / Profile / MyUsers; MyUsers activo en blanco #FFFFFF y los otros en
gris #9CA3AF. Iconos de trazo 1,5 px: Dashboard (38,10) 10 × 10, ruta
M5 0 L0 4 L2 4 L2 10 L8 10 L8 4 L10 4 Z; Notifications (123,9) 12 × 11, ruta
M2 9 L2 4 L6 0 L10 4 L10 9 L12 11 L0 11 Z; Profile (208,9) 12 × 11, ruta
M6 0 L3 3 L6 6 L9 3 Z M0 11 L6 6 L12 11; MyUsers (293,10) 12 × 7, ruta
M3 0 L0 3 L3 6 L6 3 Z M9 1 L6 4 L9 7 L12 4 Z. Etiquetas de 10 px en y=42 del frame de la barra,
x=20/105/190/275, ancho 80. La barra no debe tapar botones ni anotaciones.

== 3. CONTENIDO ==
Convenciones: caja de campo 300 × 34 en x=30, botón primario 225 × 40 en x=68 e y=692, botones
secundarios 150 × 40, texto de botón 15 px, texto de campo 15 px, etiquetas de campo 12–15 px,
mensajes de error 11 px rojos. Borde negro 1 px, sin relleno, sin esquinas redondeadas.
Colores: negro #000000, rojo #B91C1C, verde #15803D, gris #9CA3AF, barra #111827.
Tipografía Inter (o sans-serif limpia equivalente); solo la marca pequeña va en negrita.

S1 Owner home: tres botones de 104 × 60 en (20,440), (128,440) y (236,440), con textos 12 px en
(26,450), (134,450) y (242,450), ancho 92: «I want to manage my users», «I want to check my
profile» y «Take me to dashboard».

S2 User list: «My Users» 20 px en (20,191.5, ancho 300). Filtros: «Introduce el nombre:» (20,217.5)
y caja (20,241.5, 180 × 34) con «Search by name/lastname» (30,251.5, ancho 160);
«Introduce la fecha de alta:» (208,217.5, ancho 132) y caja (208,241.5, 132 × 34) con
«Select Date» (218,251.5, ancho 112); «Selecciona el rol:» (20,277.5) y caja (20,301.5, 180 × 34)
con «Select Role» (30,311.5, ancho 160); botón/buscador «Search» (208,301.5, 132 × 34), texto
(218,313.5, ancho 112). Cinco filas de 300 × 36 en x=20 e y=361.5, 401.5, 441.5, 481.5 y 521.5,
cada una con avatar de 24 × 24 en (26, y+6), iniciales 11 px en (30, y+13, ancho 18) y texto 12 px
en (58, y+11, ancho 250): «AL / Antonio Lobato · Staff · 20/06/2026», «LF / Lolita Flores · Admin ·
20/07/2026», «JR / Javier Ruiz · Coach · 11/07/2026», «PM / Pedro Molina · Player · 20/10/2026» y
«MS / Maria Silva · Staff · 04/10/2026». Paginación «1  2  3  >» 13 px en (20,563.5, ancho 300),
con el 1 activo. Botón «+ Add New User» (68,692). No dibujes «Mass delete current page» ni
«Edit current page».

S3 Add user: cinco campos con etiquetas en y=224, 290, 356, 422 y 488; cajas en y=248, 314, 380,
446 y 512 (todas 300 × 34); textos en (40,258), (40,324), (40,390), (40,456) y (40,522), ancho 280:
«Antonio», «Lobato», «antonio@club.com», «20/06/2026» y «Staff». Etiquetas, en ese orden:
«Introduce el nombre:», «Introduce el apellido:», «Introduce el correo:»,
«Introduce la fecha de alta:» y «Selecciona el rol:». Botón «Create» (68,692).

E1 Validation errors: los mismos cinco campos, con etiquetas en y=186, 266, 346, 426 y 506;
cajas en y=210, 290, 370, 450 y 530 (con borde rojo #B91C1C de 2 px); textos en y=220, 300, 380,
460 y 540; mensajes rojos 11 px en y=249, 329, 409, 489 y 569: «Name cannot be empty.»,
«Last name cannot be empty.», «Invalid email; already used.», «Select a join date.» y
«Select a role.». Botón «Create» (68,692). E1 es terminal: no tiene flecha de salida.

S4 User profile: textos 15 px en (20,250), (20,295), (20,340) y (20,385), ancho 300:
«Antonio Lobato», «antonio@club.com», «Role: Staff» y «Join: 20/06/2026». Botones secundarios
«Edit» (20,480, 150 × 40, texto en 30,492) y «Delete» (190,480, 150 × 40, texto en 200,492);
botón «Back» (68,692, texto en 78,704).

S5 Edit user: cuatro campos con etiquetas en y=257, 323, 389 y 455; cajas en y=281, 347, 413 y
479; textos en y=291, 357, 423 y 489: «Antonio», «Lobato», «antonio@club.com» y «Staff».
Etiquetas: «Introduce el nombre:», «Introduce el apellido:», «Introduce el correo:» y
«Selecciona el rol:» (S5 omite la fecha). Botón «Save changes» (68,692).

S6 No results: los mismos filtros que S2, con etiquetas en y=268, cajas en y=292, textos en y=302
(buscador «zzz» en (30,302)), etiqueta de rol en y=328, caja en y=352, texto «Select Role» en
(30,362), y «Search» en (208,352) con texto en (218,364). Texto negro 15 px «0 resultados para
«zzz»» en (20,402, ancho 320). Botones «Delete search filters» (20,462, 150 × 40, texto 30,474)
y «Go back» (190,462, 150 × 40, texto 200,474). Sin rojo.

S7 No users: texto central «No users still. Add a new one!» en (0,390), 360 × 24, 20 px, negrita
y centrado horizontal y verticalmente. Botón «+ Add New User» (68,692).

S8 Delete confirmation: texto central «Delete this user?» en (0,390), 360 × 24, 20 px, negrita
y centrado. Botón «Cancel» (68,490, 225 × 40, texto 78,502) ENCIMA de «Confirm» (68,692,
225 × 40, texto 78,704), ambos del mismo tamaño.

== 4. FLECHAS ==
Todas continuas, trazo de 2 px, vector con ruta en params.path y color en
props.strokes: [{type:"solid",color:"#..."}]. Ninguna flecha entra en un frame ni en una caja.
Cabezas en V abiertas de dos líneas, de 12 px de ancho y 10 px de alto, no triángulos rellenos.

ROJA, una sola: S3.Create → E1. Ruta M1133 852 L1236 852; cabeza M1228 846 L1236 852 L1228 858;
etiqueta «S3→E1 ! invalid» 10 px roja en (1143,836). Nace del borde derecho de Create, a la altura
del botón (y=852) y para 4 px antes del borde izquierdo de E1.

VERDES, exactamente trece, todas con la misma forma:
M{ox} {oy} L{ox} {carril} L{punta} {carril} L{punta} 944
M{punta-6} 954 L{punta} 944 L{punta+6} 954
y una etiqueta «ok» 10 px verde junto al origen. Los datos exactos (origen x,y / carril / punta x /
etiqueta ok x,y / etiqueta negra de ruta en y=948) son:
- S1.manage→S2: 112,640 / 980 / 460 / ok 120,646 / «S1→S2» x442
- S2.row→S4: 610,646 / 1020 / 1660 / ok 618,652 / «S2→S4» x1642
- S2.add→S3: 620,872 / 1000 / 860 / ok 628,878 / «S2→S3» x842
- S2.search→S6: 714,435 / 1040 / 2460 / ok 722,441 / «S2→S6» x2442
- S6.clear→S2: 2535,596 / 1160 / 500 / ok 2543,602 / «S6→S2» x482
- S6.back→S2: 2705,596 / 1180 / 540 / ok 2713,602 / «S6→S2» x522
- S7.add→S3: 3020,869 / 1200 / 900 / ok 3028,875 / «S7→S3» x882
- S3.create→S2: 1020,872 / 1060 / 580 / ok 1028,878 / «S3→S2» x562
- S4.edit→S5: 1735,614 / 1100 / 2060 / ok 1743,620 / «S4→S5» x2042
- S4.back→S2: 1820,825 / 1080 / 620 / ok 1828,831 / «S4→S2» x602
- S4.delete→S8: 1905,614 / 1120 / 3260 / ok 1913,620 / «S4→S8» x3242
- S8.confirm→S2: 3420,869 / 1220 / 660 / ok 3428,875 / «S8→S2» x642
- S5.save→S4: 2220,869 / 1140 / 1700 / ok 2228,875 / «S5→S4» x1682
Los carriles son horizontales, van de 980 a 1220 y están separados 20 px. Cada punta tiene su
etiqueta negra pegada (las seis puntas que llegan a S2 se reparten en x=460, 500, 540, 580, 620 y
660). Ninguna verde sale de E1.

== 5. ITERACIONES Y ENTREGABLES ==
Tres versiones con el MISMO dibujo:
- iterations/v1.png: todo en negro, sin notas al pie ni etiquetas de flechas.
- iterations/v2.png: como v3 pero las notas empiezan por «tap: » (9 px) y las etiquetas de flecha
  son «tap: <origen>→<destino> -> <destino>» (9 px).
- iterations/v3.png: la aceptada, con los colores y textos de arriba.
Copia v3 a final/storyboard.png y final/storyboard.figcraft. Exporta nueve PNG por ID en final/:
S1.png, S2.png, S3.png, E1.png, S4.png, S5.png, S6.png, S7.png y S8.png, de 360 × 800.
Mira con read el storyboard y los nueve PNG antes de terminar.

CLI (o equivalente del entorno):
flatpak run --command=figcraft-cli ai.storyteller.figcraft run script.json --out storyboard.figcraft
flatpak run --command=figcraft-cli ai.storyteller.figcraft render storyboard.figcraft --out iterations/v3.png --scale 1
flatpak run --command=figcraft-cli ai.storyteller.figcraft export final/storyboard.figcraft --node S1 --out final/S1.png --scale 1
(y así para los nueve IDs). El tablero se crea como un frame raíz con los frames hijos; las rutas
de vectores van en params.path y el color en props.strokes, no en props.stroke.

== 6. VERIFICACIÓN ==
Comprueba: nueve frames de 360 × 800 en el orden dado y tablero 3640 × 1300; bloque grande y sin
tabs solo en S1; cabecera pequeña y tabs con MyUsers activo en las otras ocho; S2 con cinco filas,
filtros y paginación y sin Mass delete/Edit; S6 con los filtros y sin rojo; Cancel encima de
Confirm en S8; una roja desde Create de S3 a E1; trece verdes con carriles propios, una punta por
flecha y etiqueta Sx→Sy; cero cruces, cero solapes. No busques byte-exactitud del PNG: la geometría
y estas reglas son la fuente de la verdad.

Responde en español con: archivos creados, los nueve IDs y sus rutas, lista de la flecha roja y de
las trece verdes, y confirmación explícita de que ninguna flecha cruza un frame.
```

### Prompt final limpio · app (US1 + US2)

```text
Eres un agente de programación. Antes de empezar, pregunta al usuario: «¿Quieres usar el DESIGN.md por defecto (Tactical Green: primary #0B5D57, on-primary #FFFFFF, primary-container #B8F2E6, on-primary-container #003B36, heredado de Material Design 3) o introducir un DESIGN.md propio?». Espera la respuesta. Si elige el propio, sigue el prompt que teníamos antes con los tokens ya definidos: sustituye los tokens de la sección de estilos por los suyos en todo el código y respeta los colores, tipografías, radios y espaciados que indique. Si elige el por defecto —o no responde—, usa los tokens incluidos más abajo. En cualquier caso, crea desde cero, en <CARPETA_DE_ENTREGA>, las pantallas y los componentes React de las dos historias (UserStory 1 y UserStory 2) siguiendo los dos bloques siguientes. No consultes storyboards, plan.md ni el feedback del compañero: este prompt es autosuficiente. Es el prompt final limpio de app. Los tokens de la sección de estilos son exactamente los de `DESIGN.md` del kit; se copian aquí para que el prompt funcione sin leer ese fichero.

== PARTE 1 · USERSTORY 1 ==

Eres un agente de programación. Crea desde cero, en <CARPETA_DE_ENTREGA>, la app de componentes de
la UserStory 1 (acceso de club owner). No consultes archivos externos: este prompt es autosuficiente.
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

== PARTE 2 · USERSTORY 2 ==

Eres un agente de programación. Crea desde cero, en <CARPETA_DE_ENTREGA>, la app de componentes de
la UserStory 2 (gestión de usuarios). No consultes archivos externos: este prompt es autosuficiente.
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

## Por qué funcionaron

- **Fijan el contrato de IDs antes de dibujar o programar**: S1/E1… con nombres literales. El agente no tiene que decidir qué pantalla existe ni cómo se llama; por eso los nueve+Ocho archivos de página, los PNG y los títulos coinciden.
- **Dan cotas absolutas y texto literal** en vez de descripciones: posiciones de cajas, carriles de flechas, colores `#B91C1C`/`#15803D` y mensajes de error exactos. No hay interpretación libre que cambie el resultado entre sesiones.
- **Dicen qué NO hacer**: no añadir pantallas, no tabs fuera de S5 (US1) o fuera de S1 (US2), no `Hello`, no imágenes reales, no componentes que importen datos o navegación, no hex en componentes. Esto evita los fallos que aparecían en los prompts generales.
- **Separan capas y responsabilidades** en el prompt de app: átomos y moléculas solo reciben props, organismos combinan, plantillas distribuyen, páginas contienen estado. El prompt pregunta antes si se quiere el `DESIGN.md` por defecto o uno propio: en el primer caso usa los tokens incluidos, en el segundo los sustituye por los del usuario. Así no necesita leer ficheros externos en ninguno de los dos casos.
- **Se probaron en sesión nueva**: las iteraciones y los hashes quedan registrados en cada `prompt.md` y en `transcripts/test-prompt-nueva-sesion.json`. La geometría se reproduce; el PNG no siempre es byte-idéntico por el renderizado de figuras, y eso está documentado.

## FEEDBACK del compañero y por qué lo seguí

El feedback del compañero del grupo, fechado **3/11/2026**, se transcribe aquí íntegro. Antes vivía en
un fichero independiente; se integra en este documento para tener una sola fuente de verdad.

### Feedback del compañero · UserStory 1 (3/11/2026)

Ámbito: solo UserStory 1 (`stories/01-club-owner-first-login/2-wireframes/`).

- Cabecera: cuadrado con «LOGO» y el texto «SportClub», en los 8 frames.
- Barra inferior de 4 tabs (Dashboard / Notifications / Profile / MyUsers) **solo en S5 Dashboard**, con el tab Dashboard activo. No aparece en S1, E1, S2, E2, S3, S4 ni E4.
- Botones «Send link», «Continue» y «Create club» centrados en la parte baja de la pantalla, con un pequeño margen inferior (~24 px) hasta el borde del frame.
- S5 Dashboard: 3 tarjetas de noticia «Noticia del club» + 5 puntos de carrusel, el primero activo.
- Tamaño de frame: 360 × 800 (aprox. 20:9, tipo Realme C55).
- Títulos de campos en español: «Introduce el correo:», «Introduce la contraseña:», «Introduce el nombre del club:» y «Introduce la descripción:».
- Se conservan las flechas verdes y rojas, las puntas a 20 px del borde izquierdo y los mensajes de error en rojo acordados anteriormente.

### Feedback del compañero · UserStory 2 (3/11/2026)

1. **Estados y flujo (de los prompts P17–P18).** E2, E3 y E4 dejan de ser errores y pasan a ser S6 (No results), S7 (No users) y S8 (Delete confirmation); el único error es E1, junto a S3. S1 lleva el bloque grande con «Club name», el saludo y los tres botones de la referencia manual; el resto lleva cabecera pequeña y tabs con MyUsers activo. S2 y S6 mantienen los filtros (buscador, Select Date, Select Role, Search) y S2 la paginación `1 2 3 >` con cinco filas de empleados, sin «Mass delete» ni «Edit current page». En S8, Cancel va encima de Confirm y ambos tienen el mismo tamaño.

2. **Flechas y composición (de los prompts P19–P22).** Las flechas verdes nacen sobre su botón (6–8 px por encima, con las cotas medidas en el PNG), van en carriles propios separados 20 px con una etiqueta `Sx→Sy` junto a cada punta, y el contenido central se centra entre cabecera y botones; S7 y S8 llevan el mensaje principal en 20 px negrita y centrado. La roja única es `S3.Create→E1` y debe terminar con punta.

### Por qué decidí seguirlo en mi interacción

Lo seguí porque venía de mi usuario dentro del grupo (no es una ocurrencia del agente), porque es observable y comprobable en el artefacto —se puede ver en el PNG y medir en píxeles— y porque resolvía fallos concretos de las versiones anteriores: pantallas del tamaño incorrecto, flechas que tapaban la barra inferior y botones sin margen. Por eso cada petición posterior al agente repetía el feedback como restricción explícita del prompt (por ejemplo, «tabs solo en S5», «botones centrados abajo con 24 px», «Cancel encima de Confirm»), en lugar de darla por supuesta. Cada cambio quedó en una iteración (`v1`, `v2`, `v3`) y en la tabla de iteraciones de `prompt.md`, de modo que se ve qué cambió y qué feedback lo provocó. Los dos prompts finales limpios de este documento incluyen ya todas estas decisiones, así que una sesión nueva las reproduce sin leer el feedback. No seguí, en cambio, reintroducir *Mass delete current page* en S2: el propio feedback posterior lo eliminó, y mantener el ID contract era más importante que añadir un control.

## Por qué `DESIGN.md` es así y qué es el diseño atómico

`DESIGN.md` usa el formato abierto de Google Labs: tokens YAML enraizados en Material Design 3 más el porqué en Markdown. Lo cambié antes del step 3 para darle al producto una identidad propia (**Tactical Green**): `primary #0B5D57`, `on-primary #FFFFFF`, `primary-container #B8F2E6` y`on-primary-container #003B36`, y la línea **Primary** de `## Colors`. Elegí esos valores porque manteniendo el verde oscuro como acento, el contenedor claro permite selecciones legibles y el blanco sobre el verde da 7,73:1 de contraste; el texto sobre el contenedor claro da 10,06:1. El resto de colores (superficie, contorno, error con su contenedor) completo la escala para que un estado nunca dependa solo del color. Validé el archivo con `npx @google/design.md lint DESIGN.md` hasta 0 errores y 0 warnings (`3-components/lint.log`) y exporté los tokens a `app/src/theme.css`, de modo que los componentes usan `bg-primary`, `border-error`, etc., y no escriben hex a mano.

Atomic Design es la forma de partir la interfaz en cinco niveles: **átomos** (Button, TextField, Label, Chip, Avatar, Icon) no tienen estado propio ni saben de datos; **moléculas** (LabeledField, CheckboxRow, SearchFilters, UserRow, RoleOption, Pagination) combinan átomos para una sola tarea; **organismos** (BrandHeader, BottomTabs, UserList, UserForm, NewsCarousel, ConfirmDialog) juntan moléculas en bloques completos de pantalla; **plantillas** (PhoneShell, ScreenTemplate) solo distribuyen espacio; y las **páginas** (una por ID) son los contenedores que tienen estado, importan JSON, validan y navegan. Así el mismo `UserForm` sirve para S3 y S5 de US2 sin duplicar código, y el `ConfirmDialog` no borra nada por sí mismo: solo devuelve `onConfirm` a la página. Rechacé el primer plan del agente porque ponía varias pantallas detrás de flags y hacía que los componentes leyesen `users.json` o llamasen a `navigate`; eso rompe el contrato de IDs y hace imposible reutilizar los componentes. El plan corregido está en cada `3-components/plan.md`.

## IDs vigentes

- US1: `S1 Request link`, `E1 Invalid request`, `S2 Enter password`, `E2 Password error`,`S3 Choose role`, `S4 Create club`, `E4 Missing club name`, `S5 Dashboard`.
- US2: `S1 Owner home`, `S2 User list`, `S3 Add user`, `E1 Validation errors`, `S4 User profile`,`S5 Edit user`, `S6 No results`, `S7 No users`, `S8 Delete confirmation` (E2/E3/E4 antiguos).

Rutas de las entregas finales (misma estructura en las dos historias):

- US1: `stories/01-club-owner-first-login/2-wireframes/final/<ID>.png` para los ocho IDs anteriores,
  más `final/storyboard.png` y `final/storyboard.figcraft`. Páginas: `app/src/pages/01/<ID>_*.jsx`.
- US2: `stories/02-user-crud/2-wireframes/final/<ID>.png` para los nueve IDs anteriores,
  más `final/storyboard.png` y `final/storyboard.figcraft`. Páginas: `app/src/pages/02/<ID>_*.jsx`.
  Los antiguos `E3` (US1) y `E2/E3/E4` (US2) no existen: se convirtieron en `E4` y en `S6/S7/S8`.

## Step 3 prompt variant: DESIGN.md or defaults

The final prompt for the components step asks explicitly which design system to use before any code
is written. It offers two variants and names both in the prompt itself:

1. **Variant A — use the kit's `DESIGN.md`** (the default in this delivery). The agent reads the
   Tactical Green tokens, exports them to `app/src/theme.css` and uses token classes everywhere.
2. **Variant B — use the framework defaults** (Tailwind's base palette), without `DESIGN.md`. This
   variant is only chosen when the task asks for a neutral prototype; it must be stated in
   `3-components/prompt.md` so the result stays reproducible.

The clean final prompt therefore reads like this: *"Build the components step. Use DESIGN.md and its
Tactical Green tokens, or answer `default` to use the framework defaults; state the chosen variant
in your reply."* The report explains that the accepted result used Variant A.

## State and effects in the Atomic Design app

Atomic Design defines **where** each piece lives; React hooks define **where the data changes**.
Both are used together in `app/src/`:

- **`useState`** lives in `App.jsx` and in the page containers (`pages/01/`, `pages/02/`). It holds
  the current route, form values, the user list, the selected user and the pending delete. Atoms,
  molecules, organisms and templates never call `useState`: they receive values and callbacks as
  props. This keeps the UI reusable and makes every acceptance criterion reproducible from a
  control.
- **`useEffect`** is used only when the page must react to a change that is not a direct click — for
  example, redirecting to S7 when the club has no users, or synchronising a derived value after the
  user list changes. The effect depends on an explicit state value, cleans up after itself when
  needed, and never replaces validation: validation stays as pure functions in
  `app/src/lib/validation.js`.

Rule of thumb: a click calls a callback passed by the page; a state change that must be observed
calls `useEffect`; anything visual is rendered from props and tokens.

## Verificación

- `cd app && npm run build` sin errores (sin TypeScript; archivos `.jsx`).
- `DESIGN.md` validado con `npx @google/design.md lint DESIGN.md`: 0 errores, 0 warnings.
- Cero hex en componentes y ningún componente que importe datos o navegación.
- Todas las capturas de `3-components/screenshots/` con los IDs nuevos; botones de acción por encima de la barra de tabs.

## Herramienta

Los storyboards se generaron con la CLI headless de FigCraft porque el MCP no siempre está disponible:

```bash
flatpak run --command=figcraft-cli ai.storyteller.figcraft run script.json --out storyboard.figcraft
flatpak run --command=figcraft-cli ai.storyteller.figcraft render storyboard.figcraft --out storyboard.png --scale 1
flatpak run --command=figcraft-cli ai.storyteller.figcraft export storyboard.figcraft --node <ID> --out final/S1.png --scale 1
```

En `node.create` de tipo `vector`, la ruta va en `params.path` y el color en
`props.strokes: [{type:"solid",color:"#..."}]`; con `props.stroke` el vector no se pinta.

## Decisión verificada por Sara: rejilla y S9/S10/S11 (desviación del enunciado)

El enunciado de onboarding permite añadir pantallas nuevas («plus any new screen») pero dice que
no se cambien el resto de pantallas S y E. Antes de empezar el onboarding, Sara revisó y aprobó
personalmente dos cambios que se salen estrictamente de esa regla:

- S2 dejó de ser una lista paginada y pasó a ser una rejilla de 3 columnas con swipe vertical.
- Se añadieron `S9 Marked users`, `S10 All selected` y `S11 Delete confirmation` para la selección
  múltiple y el borrado masivo.

Se mantienen porque están verificados por Sara, **no porque los pida el enunciado**. No se deben
interpretar como un requisito del profesor ni extenderlos a US1. Los elementos de onboarding son
O1, O2 y O3 (elementos, no pantallas) y se documentan en `1-onboarding.md`, que es la fuente de
verdad: O1 en S2, O2 en S9 y O3 en S7. No se apilan dos elementos O en la misma pantalla.

Sara también decidió migrar la app a **React Native + Expo Go** (`npx expo start`) para probarla en
el móvil. El enunciado dice «keeping the platform you chose», así que esta migración también es una
desviación verificada por Sara, no un requisito. Consecuencia: la librería del tour pasa de
Joyride (web) a **react-native-spotlight-tour@4.0.0** con react-native-svg; `2-library.md` recoge la
comparación con Guideway. `AGENTS.md` y el prompt limpio de `4-components/prompt.md` ya reflejan
esta decisión.
