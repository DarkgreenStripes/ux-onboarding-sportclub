# Prompt único autosuficiente · Story 01 — wireframe exacto

Copia el bloque siguiente en una sesión nueva y sustituye `<CARPETA_DE_ENTREGA>` por la carpeta
donde quieras generar los archivos. No necesitas leer ningún otro fichero ni mirar imágenes:
todas las decisiones están aquí.

```text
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
```
