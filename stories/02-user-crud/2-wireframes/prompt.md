# Prompt único autosuficiente · Story 02 — wireframe exacto

Copia el bloque siguiente en una sesión nueva y sustituye `<CARPETA_DE_ENTREGA>` por la carpeta
donde quieras generar los archivos. No necesitas leer ningún otro fichero ni mirar imágenes:
todas las decisiones están aquí.

```text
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
