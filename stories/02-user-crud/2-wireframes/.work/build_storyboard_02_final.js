// Storyboard LOW-FI · Story 02 CRUD · prompt final único (rehecho 07/12/2026)
// 9 frames 360x800 · tablero 3640x1300 · v1 negro / v2 "tap: ..." / v3 aceptada
// Uso: node build_storyboard_02_final.js <v1|v2|v3> <script.json> <ids.json> <cmds.json>
const fs = require('fs');
const [version, outFile, idsFile, cmdsFile] = process.argv.slice(2);
if (!['v1', 'v2', 'v3'].includes(version)) throw new Error('version debe ser v1, v2 o v3');

const W = 360, H = 800, TOP = 140, LEFT = 40, GAP = 40;
const BOARD_W = LEFT * 2 + 9 * W + 8 * GAP;   // 3640
const BOARD_H = 1300;
const LANES = [980, 1000, 1020, 1040, 1060, 1080, 1100, 1120, 1140, 1160,
               1180, 1200, 1220];
const TIP = 944;
const TABS_Y = 756, TABS_H = 44;
const BX = 68, BW = 225, BH = 40, BY = 692;   // botón primario, 24 px sobre la barra
const S1_BY = 736;
const INK = '#000000', RED = '#B91C1C', GREEN = '#15803D';
const GRAY = '#9CA3AF', DARK = '#111827', WHITE = '#FFFFFF', LIGHT = '#E5E7EB';
const ERR = version === 'v1' ? INK : RED;      // v1 totalmente monocromo

const ORDER = ['S1', 'S2', 'S3', 'E1', 'S4', 'S5', 'S6', 'S7', 'S8'];
const FX = { S1: 40, S2: 440, S3: 840, E1: 1240, S4: 1640,
             S5: 2040, S6: 2440, S7: 2840, S8: 3240 };
const NAMES = { S1: 'Owner home', S2: 'User list', S3: 'Add user',
  E1: 'Validation errors', S4: 'User profile', S5: 'Edit user',
  S6: 'No results', S7: 'No users', S8: 'Delete confirmation' };
const NOTES = { S1: 'home / users', S2: 'list / search / page', S3: 'invalid / ok',
  E1: 'invalid (terminal)', S4: 'edit / delete / back', S5: 'save',
  S6: 'clear / back', S7: 'add', S8: 'cancel / confirm' };

const cmds = [];
let nextId = 2;
const ids = {}, frames = {}, controls = {};
function C(command, params) { cmds.push({ command, params }); }
function N(type, parent, o = {}) {
  const id = nextId++;
  const p = { type, parent, x: o.x ?? 0, y: o.y ?? 0 };
  if (o.width !== undefined) p.width = o.width;
  if (o.height !== undefined) p.height = o.height;
  if (o.name) p.name = o.name;
  if (o.text !== undefined) p.text = o.text;
  if (o.path !== undefined) p.path = o.path;
  if (o.props) p.props = o.props;
  C('node.create', p);
  return id;
}
function line(parent, x1, y1, x2, y2, name, color = INK, sw = 1) {
  return N('vector', parent, { name, path: `M${x1} ${y1} L${x2} ${y2}`,
    props: { fill: 'none', strokes: [{ type: 'solid', color }],
             strokeWeight: sw, strokeCap: 'round' } });
}
function rect(parent, x, y, w, h, name, stroke = INK, sw = 1, fill = 'none') {
  return N('rectangle', parent, { x, y, width: w, height: h, name,
    props: { fill, cornerRadius: 0,
             strokes: stroke ? [{ type: 'solid', color: stroke }] : [],
             strokeWeight: sw } });
}
function text(parent, x, y, w, size, value, name, color = INK, extra = {}) {
  return N('text', parent, { x, y, width: w, name, text: value,
    props: { fontFamily: 'Inter', fontSize: size, fill: color,
             textAutoResize: 'height', ...extra } });
}
function box(parent, x, y, w, h, value, name, size = 11, stroke = INK, sw = 1) {
  rect(parent, x, y, w, h, 'Caja ' + name, stroke, sw);
  text(parent, x + 8, y + (h - size - 2) / 2, w - 16, size, value, 'Texto ' + name);
}
function btn(parent, x, y, w, h, value, name, size = 11) {
  box(parent, x, y, w, h, value, name, size);
}
function field(parent, x, y, w, labelText, value, name, bad = false, msg = '', labelW, labelSize = 11) {
  text(parent, x, y - 24, labelW || w, labelSize, labelText, 'Titulo ' + name);
  rect(parent, x, y, w, 34, 'Caja ' + name, bad ? ERR : INK, bad ? 2 : 1);
  text(parent, x + 8, y + 10, w - 16, 11, value, 'Texto ' + name);
  if (bad) text(parent, x, y + 39, w, 11, msg, 'Error ' + name, ERR);
}
// origen absoluto de un control (centro inferior o centro del borde superior)
function record(fid, key, x, y) { controls[fid + ':' + key] = { x: FX[fid] + x, y: TOP + y }; }
function logoLarge(parent) {
  rect(parent, 140, 110, 80, 80, 'Logo grande');
  line(parent, 140, 110, 220, 190, 'Logo grande X1');
  line(parent, 220, 110, 140, 190, 'Logo grande X2');
  text(parent, 150, 140, 60, 14, 'LOGO', 'Logo grande texto');
  text(parent, 0, 200, W, 24, 'Club name', 'Club name grande', INK,
       { textAlign: 'center', fontWeight: 700 });
  text(parent, 0, 234, W, 11, 'Your reliable club managing app', 'Eslogan',
       INK, { textAlign: 'center' });
}
function logoSmall(parent) {
  rect(parent, 20, 12, 40, 40, 'Logo');
  line(parent, 20, 12, 60, 52, 'Logo X1');
  line(parent, 60, 12, 20, 52, 'Logo X2');
  text(parent, 24, 26, 32, 10, 'LOGO', 'Logo texto');
  text(parent, 70, 20, 200, 16, 'SportClub', 'Marca', INK, { fontWeight: 700 });
}
function tabs(parent) {
  const bar = N('frame', parent, { x: 0, y: TABS_Y, width: W, height: TABS_H,
    name: 'Barra de tabs', props: { fill: DARK, cornerRadius: 0 } });
  const icons = {
    Dashboard: 'M7 4 L2 8 H4 V14 H10 V8 H12 Z',
    Notifications: 'M4 12 V7 A4 4 0 0 1 12 7 V12 L14 14 H2 Z',
    Profile: 'M8 3 A3 3 0 1 0 8 9 A3 3 0 1 0 8 3 M2 14 C2 10 5 9 8 9 C11 9 14 10 14 14',
    MyUsers: 'M5 4 A3 3 0 1 0 5 10 A3 3 0 1 0 5 4 M11 5 A3 3 0 1 0 11 11 A3 3 0 1 0 11 5',
  };
  ['Dashboard', 'Notifications', 'Profile', 'MyUsers'].forEach((name, i) => {
    const lx = 12 + i * 85, on = name === 'MyUsers';
    N('vector', bar, { name: 'Icono ' + name, x: lx + 34, y: 7, path: icons[name],
      props: { fill: 'none', strokes: [{ type: 'solid', color: on ? WHITE : GRAY }],
               strokeWeight: 1.5 } });
    text(bar, lx, 26, 80, 10, name, 'Tab ' + name, on ? WHITE : GRAY);
  });
}

// ---- tablero y frames -----------------------------------------------------
C('node.create', { type: 'frame', name: 'Storyboard 02 CRUD ' + version,
  x: 0, y: 0, width: BOARD_W, height: BOARD_H,
  props: { fill: WHITE, cornerRadius: 0 } });
const board = 2; nextId = 3;

ORDER.forEach(fid => {
  const f = N('frame', board, { x: FX[fid], y: TOP, width: W, height: H,
    name: fid, props: { fill: WHITE, cornerRadius: 0,
      strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
  ids[fid] = f; frames[fid] = f;
  if (fid === 'S1') logoLarge(f); else logoSmall(f);
  // S1: título justo debajo del bloque grande; resto: bajo la cabecera pequeña
  text(f, 20, fid === 'S1' ? 254 : 66, 320, 16, fid + ' · ' + NAMES[fid],
       'Titulo ' + fid, INK, { fontWeight: 700 });
  line(f, 20, fid === 'S1' ? 286 : 94, 340, fid === 'S1' ? 286 : 94,
       'Separador ' + fid, GRAY);
  if (fid !== 'S1') tabs(f);
});

// ---- S1 · Owner home ------------------------------------------------------
text(frames.S1, 0, 330, W, 12, 'Hello {Owner}. What do you feel like doing today?',
     'Saludo', INK, { textAlign: 'center' });
['I want to manage my users', 'I want to check my profile', 'Take me to dashboard']
  .forEach((t, i) => {
    const x = 20 + i * 110;
    rect(frames.S1, x, 380, 100, 64, 'Boton S1 ' + (i + 1));
    text(frames.S1, x + 6, 392, 88, 9, t, 'Texto boton S1 ' + (i + 1));
  });
// licencia de pie: cuadro LOGO pequeño + SportClub
rect(frames.S1, 140, 650, 40, 40, 'Pie logo');
line(frames.S1, 140, 650, 180, 690, 'Pie logo X1');
line(frames.S1, 180, 650, 140, 690, 'Pie logo X2');
text(frames.S1, 148, 664, 24, 9, 'LOGO', 'Pie logo texto');
text(frames.S1, 186, 662, 100, 11, 'SportClub', 'Pie licencia');
btn(frames.S1, BX, S1_BY, BW, BH, 'Manage my users', 'S1-manage');
record('S1', 'manage', BX + BW / 2, S1_BY + BH);

// ---- S2 · User list --------------------------------------------------------
text(frames.S2, 20, 180, 320, 20, 'My Users', 'Titulo My Users', INK, { fontWeight: 700 });
field(frames.S2, 20, 240, 180, 'Introduce el nombre:', 'Search by name/lastname', 'S2-search');
text(frames.S2, 200, 214, 150, 8, 'Introduce la fecha de alta:', 'Titulo fecha S2');
box(frames.S2, 208, 240, 132, 34, 'Select Date', 'S2-date');
field(frames.S2, 20, 310, 180, 'Selecciona el rol:', 'Select Role', 'S2-role');
btn(frames.S2, 208, 310, 132, 34, 'Search', 'S2-searchbtn');
[['AL', 'Antonio Lobato', 'Staff', '20/06/2026'],
 ['LF', 'Lolita Flores', 'Admin', '20/07/2026'],
 ['JR', 'Javier Ruiz', 'Coach', '11/07/2026'],
 ['PM', 'Pedro Molina', 'Player', '20/10/2026'],
 ['MS', 'Maria Silva', 'Staff', '04/10/2026']].forEach((r, i) => {
  const y = 360 + i * 40;
  rect(frames.S2, 20, y, 300, 36, 'Fila ' + (i + 1));
  rect(frames.S2, 26, y + 6, 24, 24, 'Avatar ' + (i + 1));
  text(frames.S2, 30, y + 12, 18, 9, r[0], 'Iniciales ' + (i + 1));
  text(frames.S2, 58, y + 4, 250, 10, r[1], 'Nombre ' + (i + 1), INK, { fontWeight: 700 });
  text(frames.S2, 58, y + 19, 250, 9, 'Role: ' + r[2] + ' · Join: ' + r[3], 'Datos ' + (i + 1));
});
record('S2', 'row', 320, 378);
record('S2', 'search', 110, 282);   // 8 px bajo el buscador, sin tocar «Select Date»
['1', '2', '3', '>'].forEach((v, i) => {
  const on = i === 0;
  N('ellipse', frames.S2, { x: 20 + i * 40, y: 572, width: 20, height: 20,
    name: 'Pagina ' + v, props: { fill: on ? INK : LIGHT,
      strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
  text(frames.S2, 26 + i * 40, 576, 10, 10, v, 'Numero ' + v, on ? WHITE : INK,
       { textAlign: 'center' });
});
btn(frames.S2, BX, BY, BW, BH, '+ Add New User', 'S2-add');
record('S2', 'add', BX + BW / 2, BY + BH);

// ---- S3 · Add user / E1 · Validation errors --------------------------------
const formFields = [
  ['Introduce el nombre:', 'Antonio', 'Name cannot be empty.'],
  ['Introduce el apellido:', 'Lobato', 'Last name cannot be empty.'],
  ['Introduce el correo:', 'antonio@club.com', 'Invalid email; already used.'],
  ['Introduce la fecha de alta:', '20/06/2026', 'Select a join date.'],
  ['Selecciona el rol:', 'Staff', 'Select a role.'],
];
[['S3', false, 224, 72], ['E1', true, 188, 86]].forEach(([id, isErr, y0, step]) => {
  formFields.forEach((ff, i) => {
    field(frames[id], 30, y0 + i * step, 300, ff[0], ff[1],
          id + '-' + i, isErr && version !== 'v1', ff[2],
          ff[0] === 'Introduce la fecha de alta:' ? 300 : undefined, 11);
  });
  btn(frames[id], BX, BY, BW, BH, 'Create', id + '-create');
  record(id, 'create', BX + BW / 2, BY + BH);
});

// ---- S4 · User profile ----------------------------------------------------
[['Antonio Lobato', 287, 16], ['antonio@club.com', 327, 12],
 ['Role: Staff', 367, 12], ['Join: 20/06/2026', 407, 12]].forEach(p => {
  text(frames.S4, 20, p[1], 320, p[2], p[0], 'Dato ' + p[0], INK,
       p[2] === 16 ? { fontWeight: 700 } : {});
});
btn(frames.S4, 20, 444, 150, 40, 'Edit', 'S4-edit');
btn(frames.S4, 190, 444, 150, 40, 'Delete', 'S4-delete');
record('S4', 'edit', 20 + 75, 685);      // 7 px sobre el borde superior del botón
record('S4', 'delete', 190 + 75, 685);
btn(frames.S4, BX, BY, BW, BH, 'Back', 'S4-back');
record('S4', 'back', BX + BW / 2, 685);

// ---- S5 · Edit user --------------------------------------------------------
[['Introduce el nombre:', 'Antonio'], ['Introduce el apellido:', 'Lobato'],
 ['Introduce el correo:', 'antonio@club.com'], ['Selecciona el rol:', 'Staff']]
  .forEach((ff, i) => {
    field(frames.S5, 30, 263 + i * 70, 300, ff[0], ff[1], 'S5-' + i);
  });
btn(frames.S5, BX, BY, BW, BH, 'Save changes', 'S5-save');
record('S5', 'save', BX + BW / 2, 685);

// ---- S6 · No results -------------------------------------------------------
field(frames.S6, 20, 283, 180, 'Introduce el nombre:', 'zzz', 'S6-search');
text(frames.S6, 200, 257, 150, 8, 'Introduce la fecha de alta:', 'Titulo fecha S6');
box(frames.S6, 208, 283, 132, 34, 'Select Date', 'S6-date');
field(frames.S6, 20, 353, 180, 'Selecciona el rol:', 'Select Role', 'S6-role');
btn(frames.S6, 208, 353, 132, 34, 'Search', 'S6-searchbtn');
text(frames.S6, 20, 407, 320, 12, '0 resultados para «zzz»', 'Sin resultados');
btn(frames.S6, 20, 447, 150, 40, 'Delete search filters', 'S6-filters', 10);
btn(frames.S6, 190, 447, 150, 40, 'Go back', 'S6-back');
record('S6', 'filters', 20 + 75, 685);
record('S6', 'back', 190 + 75, 685);

// ---- S7 · No users / S8 · Delete confirmation ------------------------------
text(frames.S7, 0, 380, W, 20, 'No users still. Add a new one!', 'Vacio', INK,
     { textAlign: 'center', fontWeight: 700 });
btn(frames.S7, BX, BY, BW, BH, '+ Add New User', 'S7-add');
record('S7', 'add', BX + BW / 2, 685);
text(frames.S8, 0, 380, W, 20, 'Delete this user?', 'Pregunta', INK,
     { textAlign: 'center', fontWeight: 700 });
btn(frames.S8, BX, 628, BW, BH, 'Cancel', 'S8-cancel');
btn(frames.S8, BX, BY, BW, BH, 'Confirm', 'S8-confirm');
record('S8', 'confirm', BX + BW / 2, 685);

// ---- anotación corta al pie ------------------------------------------------
ORDER.forEach(fid => {
  if (version === 'v1') return;
  const y = fid === 'S1' ? 782 : 740;
  text(frames[fid], 20, y, 320, 10,
       version === 'v2' ? 'tap: ' + NOTES[fid] : NOTES[fid], 'Nota ' + fid);
});

// ---- flechas ---------------------------------------------------------------
function arrowProps(color) {
  return { fill: 'none', strokes: [{ type: 'solid', color }], strokeWeight: 2,
           strokeCap: 'round', strokeJoin: 'round', cornerRadius: 0 };
}
// Roja: única, recta, desde el borde derecho de Create a la altura del botón
// (y absoluta 852) hasta 4 px antes del borde izquierdo de E1.
{
  const sx = FX.S3 + BX + BW, sy = TOP + BY + BH / 2, tx = FX.E1 - 4;
  const col = version === 'v1' ? INK : RED;
  N('vector', board, { name: 'Flecha S3-create->E1',
    path: `M${sx} ${sy} L${tx} ${sy} ` +
          `M${tx - 8} ${sy - 6} L${FX.E1} ${sy} L${tx - 8} ${sy + 6}`,
    props: arrowProps(col) });
  if (version === 'v2') text(board, sx + 8, sy - 16, 130, 9,
    'tap: S3→E1 ! invalid', 'Etiqueta roja', col);
  if (version === 'v3') text(board, sx + 8, sy - 16, 110, 10,
    'S3→E1 ! invalid', 'Etiqueta roja', col);
}
// Verdes: 13 carriles propios, 20 px entre ellos (980..1220), subida y punta V
// en y=944. Seis puntas en S2 repartidas 40 px: 460, 500, 540, 580, 620, 660.
const GREENS = [ // [origen, control, destino, x de punta, lado de salida]
  ['S1', 'manage',  'S2',  460,  'right'],
  ['S2', 'row',     'S4',  1670, 'right'],
  ['S2', 'add',     'S3',  870,  'right'],
  ['S2', 'search',  'S6',  2470, 'right'],
  ['S3', 'create',  'S2',  500,  'left'],
  ['S4', 'edit',    'S5',  2070, 'right'],
  ['S4', 'back',    'S2',  540,  'left'],
  ['S4', 'delete',  'S8',  3270, 'right'],
  ['S5', 'save',    'S4',  1970, 'left'],
  ['S6', 'filters', 'S2',  580,  'left'],
  ['S6', 'back',    'S2',  620,  'left'],
  ['S7', 'add',     'S3',  1170, 'left'],
  ['S8', 'confirm', 'S2',  660,  'left'],
];
const exitCount = {};
GREENS.forEach(([src, key, dst, tip, side], i) => {
  const cp = controls[src + ':' + key];
  const col = version === 'v1' ? INK : GREEN;
  const ck = src + ':' + side;
  const n = exitCount[ck] || 0; exitCount[ck] = n + 1;
  const ex = side === 'left' ? FX[src] - 8 - n * 8 : FX[src] + W + 8 + n * 8;
  const lane = LANES[i];
  const path = `M${cp.x} ${cp.y} L${ex} ${cp.y} L${ex} ${lane} ` +
               `L${tip} ${lane} L${tip} ${TIP} ` +
               `M${tip - 6} ${TIP + 10} L${tip} ${TIP} L${tip + 6} ${TIP + 10}`;
  N('vector', board, { name: `Flecha ${src}-${key}->${dst}`, path, props: arrowProps(col) });
  if (version === 'v2') {
    const lx = side === 'left' ? ex - 92 : ex + 4;
    text(board, lx, cp.y - 16, 90, 9, 'tap: ok -> ' + dst,
         `Etiqueta ${src}-${key}->${dst}`, col);
  }
  if (version !== 'v1') {
    text(board, tip + 8, TIP + 3, 36, 9, src + '→' + dst,
         `Punta ${src}->${dst}`, INK);
  }
});

fs.writeFileSync(outFile, JSON.stringify(cmds));
fs.writeFileSync(idsFile, JSON.stringify(ids));
fs.writeFileSync(cmdsFile, JSON.stringify(cmds, null, 2));
console.log(JSON.stringify({ version, frames: ORDER.length, reds: 1,
  greens: GREENS.length, commands: cmds.length, board: [BOARD_W, BOARD_H], ids }));
