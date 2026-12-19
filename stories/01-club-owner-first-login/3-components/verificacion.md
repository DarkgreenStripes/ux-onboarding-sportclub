# Verificación manual · Story 01 (storyboard final)

App arrancada en navegador; cada criterio se probó pulsando controles reales. Los IDs son los del
`1-story.md` ya actualizado: `S1, S2, S3, S4, S5, E1, E2, E4`. La antigua creación de club es ahora
**S4**, la elección de rol es **S3** y el error de nombre es **E4** (no existe E3).

| # | Criterio (`1-story.md`) | Acción con IDs nuevos | Resultado | Captura |
|---|---|---|---|---|
| 1 | Email vacío + términos sin aceptar → error con un mensaje por problema | S1 `Send link` | ✅ E1; "Enter a valid email address." y "You must accept the Terms & Conditions." | `screenshots/E1.jpg` |
| 2 | Email válido + términos → S2 con contexto del enlace | Rellenar correo, marcar `accept Terms`, `Send link` | ✅ S2; texto "One-time link sent to your email." | `screenshots/S2.jpg` |
| 3 | Contraseña de 19 caracteres → E2 con mínimo | Escribir `short`, `Continue` | ✅ E2; "Password must be at least 20 characters." | `screenshots/E2.jpg` |
| 4 | Contraseña válida → S3 con cinco roles | Escribir 20+, `Continue` | ✅ S3; Regular user / Athlete / Staff / Coach / Owner, con Owner seleccionado | `screenshots/S3.jpg` |
| 5 | Owner en S3 + `Continue` → S4 con nombre, descripción y logo | Seleccionar Owner y pulsar `Continue` | ✅ S4; campos «Introduce el nombre del club:», «Introduce la descripción:» y `[pick logo]` | `screenshots/S3.jpg`, `screenshots/S4.jpg` |
| 6 | Nombre de club vacío en S4 → E4 con obligatorio | `Create club` sin nombre | ✅ E4; "Club name is required." | `screenshots/E4.jpg` |
| 7 | Nombre relleno → S5 con noticias y cuatro tabs | Rellenar nombre en E4, `Create club` | ✅ S5; 3 tarjetas con «Noticia del club», 5 puntos con el primero activo, «SportClub» al pie y tabs Dashboard/Notifications/Profile/MyUsers con Dashboard activo | `screenshots/S5.jpg` |

Comprobaciones adicionales: cabecera de marca centrada solo en S1/E1/S2/E2, botones de acción
centrados abajo con margen de 24 px, marco 360×800, cero placeholders literales, cero errores de
consola. Todas las capturas llevan el ID vigente en el nombre de archivo.
