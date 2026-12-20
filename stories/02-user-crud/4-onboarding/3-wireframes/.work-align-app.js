// Align the onboarding wireframes with the current app. Low fidelity only.
// Every arrow lives on the root page and is never referenced here.
const fs = require('fs');
const BASE = '/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Onboarding/Ghegoiu_Sara/stories/02-user-crud/4-onboarding/3-wireframes';
const INK = '#000000', GREY = '#9CA3AF';
const cmds = [];
const C = (command, params, as) => cmds.push(as ? { command, params, as } : { command, params });
const SET = (id, props) => C('node.set', { id, ...props });
const DEL = ids => C('edit.delete', { ids });
const N = (type, parent, o, as) => {
  const name = as || 'new' + cmds.length;
  const p = { type, parent, x: o.x ?? 0, y: o.y ?? 0 };
  if (o.width !== undefined) p.width = o.width;
  if (o.height !== undefined) p.height = o.height;
  if (o.name) p.name = o.name;
  if (o.text !== undefined) p.text = o.text;
  if (o.props) p.props = o.props;
  C('node.create', p, name);
  return { $ref: name };
};
const box = (parent, x, y, w, h, name) => N('rectangle', parent, {
  x, y, width: w, height: h, name,
  props: { fill: 'none', cornerRadius: 0, strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 }
});
const label = (parent, x, y, w, size, text, name, color = INK) => N('text', parent, {
  x, y, width: w, text, name,
  props: { fontFamily: 'Inter', fontSize: size, fill: color }
});
// Small pressable control: box + dropdown glyph + "opens bottom sheet" hint.
function control(parent, x, y, w, value, name, valueWidth = 250, noteY = y + 38) {
  box(parent, x, y, w, 34, name + ' box');
  label(parent, x + 10, y + 10, valueWidth, 10, value, name + ' value');
  label(parent, x + w - 24, y + 10, 16, 12, '▾', name + ' dropdown');
  label(parent, x, noteY, w, 8, 'opens bottom sheet', name + ' note', GREY);
}
function cancelButton(parent, y, tag) {
  box(parent, 20, y, 150, 40, 'Boton Cancel ' + tag);
  label(parent, 50, y + 12, 90, 11, 'Cancel', 'Texto Cancel ' + tag);
}
function splitPrimary(id, textId, y, w, textW) {
  SET(id, { x: 180, y, width: w, height: 40 });
  SET(textId, { x: 196, y: y + 12, width: textW });
}

C('file.open', { path: `${BASE}/final/storyboard.figcraft` });

// ---- S2 (12) --------------------------------------------------------------
DEL([331, 20, 343, 601]);                       // My Users, two "open / add" notes, O1 note
N('ellipse', 12, { x: 306, y: 174, width: 24, height: 24, name: 'Ayuda ? circulo',
  props: { fill: 'none', cornerRadius: 999, strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
label(12, 312, 179, 12, 11, '?', 'Ayuda ? texto');

// ---- S3 (30) --------------------------------------------------------------
const ph = [[205, 'e.g. Alex'], [208, 'e.g. Morgan'], [211, 'name@example.com'],
            [214, 'DD/MM/YYYY'], [217, 'e.g. Coach or Athlete']];
ph.forEach(([id, text]) => SET(id, { characters: text, fills: [{ type: 'solid', color: GREY }], width: 250 }));
label(30, 306, 456, 16, 12, '▾', 'S3 join date dropdown');
label(30, 30, 482, 200, 8, 'opens bottom sheet', 'S3 join date note', GREY);
SET(215, { y: 504 }); SET(216, { y: 528 }); SET(217, { y: 538, fills: [{ type: 'solid', color: GREY }], width: 250 });
label(30, 306, 538, 16, 12, '▾', 'S3 role dropdown');
label(30, 30, 566, 200, 8, 'opens bottom sheet', 'S3 role note', GREY);
splitPrimary(218, 219, 692, 150, 120);
cancelButton(30, 692, 'S3');

// ---- S5 (84) --------------------------------------------------------------
control(84, 30, 455, 300, '20/06/2026', 'S5 join date', 250);
SET(261, { y: 533 }); SET(262, { y: 557 }); SET(263, { y: 567, width: 250 });
label(84, 306, 567, 16, 12, '▾', 'S5 role dropdown');
label(84, 30, 595, 200, 8, 'opens bottom sheet', 'S5 role note', GREY);
splitPrimary(264, 265, 692, 150, 120);
cancelButton(84, 692, 'S5');

// ---- E1 (48) --------------------------------------------------------------
SET(234, { width: 140 }); SET(238, { width: 140 });
label(48, 306, 458, 16, 12, '▾', 'E1 join date dropdown');
label(48, 190, 459, 110, 7, 'opens bottom sheet', 'E1 join date note', GREY);
label(48, 306, 538, 16, 12, '▾', 'E1 role dropdown');
label(48, 190, 539, 110, 7, 'opens bottom sheet', 'E1 role note', GREY);
splitPrimary(240, 241, 692, 150, 120);
cancelButton(48, 692, 'E1');
DEL([56]);
label(48, 20, 740, 320, 7, 'Create when opened from S3 · Save changes when opened from S5; Cancel → S3 or S4', 'E1 origin note', GREY);

// ---- S6 (102) -------------------------------------------------------------
DEL([280, 281, 110]);                           // Go back, its label, "clear / back"

// ---- S7 (120) -------------------------------------------------------------
DEL([613]);                                     // obsolete O3 note

// ---- S9 (390) -------------------------------------------------------------
DEL([606, 398, 410]);                           // O2 note, My Users, duplicate instruction
box(390, 200, 362, 120, 36, 'Boton Cancel S9');
label(390, 226, 373, 68, 10, 'Cancel', 'Texto Cancel S9');

// ---- S10 (467) ------------------------------------------------------------
DEL([475, 546]);                                // My Users, "selected / delete / add"
box(467, 200, 362, 120, 36, 'Boton Cancel S10');
label(467, 226, 373, 68, 10, 'Cancel', 'Texto Cancel S10');

fs.writeFileSync(`${BASE}/.work-align-app.json`, JSON.stringify(cmds));
console.log(JSON.stringify({ commands: cmds.length }));
