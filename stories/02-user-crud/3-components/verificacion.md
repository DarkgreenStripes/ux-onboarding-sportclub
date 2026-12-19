# Verificación manual · Story 02 (storyboard final)

App arrancada en navegador; cada criterio se probó pulsando controles reales. IDs vigentes:
`S1,S2,S3,E1,S4,S5,S6,S7,S8`. Los antiguos E2/E3/E4 del `1-story.md` son ahora los estados
**S6, S7 y S8**; el único error es **E1**.

| # | Criterio (`1-story.md`) | Acción con IDs nuevos | Resultado | Captura |
|---|---|---|---|---|
| 1 | S1 → Manage → S2 con ≥5 registros | Pulsar `I want to manage my users` | ✅ S2 con 8 usuarios; 5 filas por página (`Page 1 of 2`) | `screenshots/S1.jpg`, `screenshots/S2.jpg` |
| 2 | Búsqueda sin coincidencias → pantalla con limpiar y volver | Escribir `zzz` y `Search` | ✅ S6; `0 resultados para «zzz»`, `Delete search filters` y `Go back` | `screenshots/S6.jpg` |
| 3 | Club sin usuarios → estado vacío y alta | Control «No users (S7)» y `+ Add New User` | ✅ S7 con "No users still. Add a new one!" → S3 | `screenshots/S7.jpg` |
| 4 | Formulario vacío → error con un mensaje por campo, valores conservados | S3 `Create` sin rellenar; escribir "Ana" y reintentar | ✅ E1 con los cinco mensajes; "Ana" se conserva | `screenshots/E1.jpg` |
| 5 | Email ya existente → mensaje específico | Usar `antonio@club.com` y `Create` | ✅ E1; `Invalid email; already used.` | `screenshots/E1.jpg` |
| 6 | Usuario válido → S2 con el nuevo registro | Email `ana@club.com`, `Create`, buscar al usuario | ✅ S2; usuario localizable y con el rol elegido | `screenshots/S2.jpg` |
| 7 | Fila de S2 → S4 con email, rol y fecha | Pulsar la fila de Antonio Lobato | ✅ S4; `antonio@club.com`, `Role: Staff`, `Join: 20/06/2026` | `screenshots/S4.jpg` |
| 8 | S4 → Edit → cambiar rol → Save → S4 con el rol nuevo | `Edit`, elegir Coach, `Save changes` | ✅ S5 → S4; `Role: Coach` | `screenshots/S5.jpg` |
| 9 | Delete → confirmación antes de borrar | Pulsar `Delete` en S4 | ✅ S8; "Delete this user?" con **Cancel encima de Confirm**; Confirm borra y vuelve a S2 | `screenshots/S8.jpg` |

Comprobaciones adicionales: el pie de `PhoneShell` se renderiza **antes** de la barra de tabs, así
que ningún botón de acción queda por debajo de ella (verificado por geometría del DOM en S2, S3, S4,
S5, S6, S7, S8 y en S5 de US1; S1 de US1 no lleva tabs). La paginación `1 2 3 >` aparece bajo las
cinco filas y por encima del pie, con el **1 activo**, usando la molécula `Pagination` sin datos ni
navegación interna. Tabs con MyUsers activo en todas menos S1 (incluida S8), S2 con
`Search by name/lastname`, `Select Date`, `Select Role`, `Search`, cinco filas y paginación
`1 2 3 >` (los números fuera de rango aparecen deshabilitados y `>` avisa de que no hay más),
S3/S5 sin errores hasta enviar, cero errores de consola. Capturas con los IDs nuevos.
