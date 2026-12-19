// Storyboard LOW-FI · Story 02 · estilo del prompt final de US1 · frames 360x800
// v1 monocromo sin notas · v2 etiquetas «tap: …» · v3 aceptada
// Uso: node build_storyboard_02.js <v1|v2|v3> <script.json> <ids.json> <cmds.json>
const fs = require('fs');
const [version, outFile, idsFile, cmdsFile] = process.argv.slice(2);
if (!['v1', 'v2', 'v3'].includes(version)) throw new Error('version debe ser v1, v2 o v3');

const W = 360, H = 800, TOP = 140, LEFT = 40, GAP = 40, STEP = W + GAP;
const LANE = TOP + H + 20;          // 960: 20 px bajo el borde inferior (940)
const TIP = TOP + H + 4;            // 944: punta en V
const NOTE_Y = 710, TABS_Y = 756, TABS_H = 44;
const BUTTON_X = 68, BUTTON_W = 224, BUTTON_H = 40, BUTTON_Y = 692;
const INK = '#000000', RED = '#B91C1C', GREEN = '#15803D';
const GRAY = '#9CA3AF', DARK = '#111827', WHITE = '#FFFFFF', LIGHT = '#E5E7EB';
const ERR = version === 'v1' ? INK : RED;   // v1 monocromo
const ORDER = ['S1', 'S2', 'S3', 'E1', 'S4', 'S5', 'S6', 'S7', 'S8'];
const FX = { S1: 40, S2: 440, S3: 840, E1: 1240, S4: 1640,
             S5: 2040, S6: 2440, S7: 2840, S8: 3240 };
const TITLES = {
  S1: 'S1 · Owner home',       S2: 'S2 · User list',
  S3: 'S3 · Add user',         E1: 'E1 · Validation errors',
  S4: 'S4 · User profile',     S5: 'S5 · Edit user',
  S6: 'S6 · No results',       S7: 'S7 · No users',
  S8: 'S8 · Delete confirmation',
};
const NOTES = {
  S1: 'invalid / ok',        S2: 'list / search / page',
  S3: 'invalid / ok',        E1: 'invalid',
  S4: 'edit / delete / back', S5: 'save / back',
  S6: 'no results / back',   S7: 'empty / add',
  S8: 'cancel / confirm',
};
const LARGE = ['S1', 'S2', 'E1', 'S6'];

const cmds = [];
let nextId = 2;
const ids = {}, controls = {};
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
             strokes: stroke ? [{ type: 'solid', color: stroke }] : [], strokeWeight: sw } });
}
function text(parent, x, y, w, size, value, name, color = INK, extra = {}) {
  return N('text', parent, { x, y, width: w, name, text: value,
    props: { fontFamily: 'Inter', fontSize: size, fill: color,
             textAutoResize: 'height', ...extra } });
}
function box(parent, x, y, w, h, value, name, size = 11, stroke = INK, sw = 1) {
  rect(parent, x, y, w, h, 'Caja ' + name, stroke, sw);
  text(parent, x + 8, y + (h - size - 3) / 2, w - 16, size, value, 'Texto ' + name);
}
function record(fid, key, x, y, w, h) {
  controls[fid + ':' + key] = {
    x: FX[fid] + x + w / 2, y: TOP + y + h / 2,
    left: FX[fid] + x, right: FX[fid] + x + w,
    top: TOP + y, bottom: TOP + y + h,
  };
}
function logo(parent, kind) {
  if (kind === 'large') {
    rect(parent, 140, 90, 80, 80, 'Logo grande');
    line(parent, 140, 90, 220, 170, 'Logo grande X1');
    line(parent, 220, 90, 140, 170, 'Logo grande X2');
    text(parent, 150, 120, 60, 14, 'LOGO', 'Logo grande texto');
    text(parent, 0, 180, W, 24, 'SportClub', 'SportClub grande', INK,
         { textAlign: 'center', fontWeight: 700 });
    text(parent, 0, 214, W, 11, 'Your reliable club managing app', 'Eslogan',
         INK, { textAlign: 'center' });
    return;
  }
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

// ---- contenido por frame -------------------------------------------------
function content(fid, f) {
  if (fid === 'S1') {
    text(f, 20, 480, 320, 16, 'Manage my users', 'Acceso', INK,
         { textAlign: 'center', fontWeight: 700 });
    // S1 no tiene tabs: botón en y=736, con 24 px de margen hasta el borde del frame.
    box(f, BUTTON_X, 736, BUTTON_W, BUTTON_H, 'Manage my users', 'S1-manage');
    record(fid, 'manage', BUTTON_X, 736, BUTTON_W, BUTTON_H);
  } else if (fid === 'S2') {
    text(f, 20, 300, 320, 18, 'My Users', 'Titulo My Users', INK, { fontWeight: 700 });
    text(f, 20, 328, 180, 11, 'Introduce el nombre:', 'Titulo buscador');
    box(f, 20, 348, 180, 34, 'Search by name/lastname', 'S2-search', 11);
    record(fid, 'search', 20, 348, 180, 34);
    text(f, 200, 326, 160, 10, 'Introduce la fecha de alta:', 'Titulo fecha');
    box(f, 210, 348, 130, 34, 'Select Date', 'S2-date', 11);
    text(f, 20, 390, 180, 11, 'Selecciona el rol:', 'Titulo rol');
    box(f, 20, 410, 180, 34, 'Select Role', 'S2-role', 11);
    box(f, 210, 410, 130, 34, 'Search', 'S2-searchbtn', 11);
    // dos tarjetas con botón «Check profile» dentro
    [['Antonio Lobato', 'Staff', '20/06/2026', 458],
     ['Lolita Flores', 'Admin', '20/07/2026', 522]].forEach(([n, r, d, y], i) => {
      rect(f, 20, y, 320, 56, 'Tarjeta ' + (i + 1));
      text(f, 30, y + 8, 190, 12, `${n} · ${r}`, 'Nombre ' + (i + 1), INK, { fontWeight: 700 });
      text(f, 30, y + 28, 190, 10, 'Join: ' + d, 'Fecha ' + (i + 1));
      box(f, 232, y + 15, 98, 26, 'Check profile', 'S2-check' + (i + 1), 10);
    });
    record(fid, 'row', 20, 458, 320, 56);
    // paginación 1 2 3 > con el 1 activo
    ['1', '2', '3', '>'].forEach((v, i) => {
      const on = i === 0;
      N('ellipse', f, { x: 20 + i * 40, y: 588, width: 20, height: 20,
        name: 'Pagina ' + v, props: { fill: on ? INK : LIGHT,
          strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
      text(f, 26 + i * 40, 592, 10, 10, v, 'Numero ' + v, on ? WHITE : INK,
           { textAlign: 'center' });
    });
    box(f, 20, 622, 150, 34, 'Mass delete current page', 'S2-mass', 10);
    box(f, 190, 622, 150, 34, 'Edit current page', 'S2-editpage', 11);
    record(fid, 'mass', 20, 622, 150, 34);
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, '+ Add New User', 'S2-add');
    record(fid, 'add', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  } else if (fid === 'S3' || fid === 'E1') {
    const fields = [
      ['Introduce el nombre:', 'name [____]', 'Name cannot be empty.'],
      ['Introduce el apellido:', 'last name [___]', 'Last name cannot be empty.'],
      ['Introduce el correo:', 'email [____]', 'Invalid email; already used.'],
      ['Introduce la fecha de alta:', 'Select Date', 'Select a join date.'],
      ['Selecciona el rol:', 'No Role Selected', 'Select a role.'],
    ];
    const ys = fid === 'E1' ? [312, 384, 456, 528, 600] : [256, 326, 396, 466, 536];
    fields.forEach(([title, value, msg], i) => {
      const y = ys[i], bad = fid === 'E1';
      text(f, 20, y - 24, 320, 11, title, 'Titulo ' + fid + '-' + i);
      if (bad) {
        rect(f, 20, y, 320, 34, 'Caja ' + fid + '-' + i, ERR, 2);
        text(f, 30, y + 9, 300, 11, value + ' !', 'Texto ' + fid + '-' + i);
        text(f, 20, y + 36, 320, 11, msg, 'Error ' + fid + '-' + i, ERR);
      } else {
        box(f, 20, y, 320, 34, value, fid + '-' + i, 11);
      }
    });
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, 'Create', fid + '-create');
    record(fid, 'create', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  } else if (fid === 'S4') {
    text(f, 20, 160, 320, 16, 'Antonio Lobato', 'Nombre perfil', INK, { fontWeight: 700 });
    text(f, 20, 190, 320, 12, 'antonio@club.com', 'Email perfil');
    text(f, 20, 220, 320, 12, 'Role: Staff', 'Rol perfil');
    text(f, 20, 250, 320, 12, 'Join: 20/06/2026', 'Alta perfil');
    box(f, 20, 310, 120, 34, 'Edit', 'S4-edit', 11);
    box(f, 220, 310, 120, 34, 'Delete', 'S4-delete', 11);
    record(fid, 'edit', 20, 310, 120, 34);
    record(fid, 'delete', 220, 310, 120, 34);
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, 'Back', 'S4-back');
    record(fid, 'back', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  } else if (fid === 'S5') {
    [['Introduce el nombre:', 'Antonio', 262],
     ['Introduce el apellido:', 'Lobato', 352],
     ['Introduce el correo:', 'antonio@club.com', 442],
     ['Selecciona el rol:', 'Staff', 532]].forEach(([title, value, y], i) => {
      text(f, 20, y - 24, 320, 11, title, 'Titulo ' + fid + '-' + i);
      box(f, 20, y, 320, 34, value, fid + '-' + i, 11);
    });
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, 'Save changes', 'S5-save');
    record(fid, 'save', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  } else if (fid === 'S6') {
    text(f, 20, 300, 320, 11, 'Introduce el nombre:', 'Titulo buscador');
    box(f, 20, 322, 320, 34, 'zzz', 'S6-search', 11);
    text(f, 20, 390, 320, 12, '0 resultados para «zzz»', 'Sin resultados');
    box(f, 20, 430, 160, 34, 'Delete search filters', 'S6-filters', 10);
    box(f, 190, 430, 150, 34, 'Go back', 'S6-back', 11);
    record(fid, 'filters', 20, 430, 160, 34);
    record(fid, 'back', 190, 430, 150, 34);
  } else if (fid === 'S7') {
    text(f, 0, 400, W, 12, 'No users still. Add a new one!', 'Estado vacio', INK,
         { textAlign: 'center' });
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, '+ Add New User', 'S7-add');
    record(fid, 'add', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  } else if (fid === 'S8') {
    text(f, 0, 380, W, 12, 'Delete this user?', 'Pregunta', INK, { textAlign: 'center' });
    box(f, 20, 440, 150, 34, 'Cancel', 'S8-cancel', 11);
    box(f, BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H, 'Confirm', 'S8-confirm');
    record(fid, 'confirm', BUTTON_X, BUTTON_Y, BUTTON_W, BUTTON_H);
  }
}

// id, control, destino, punta, salida (left/right), separación del marco, etiqueta
const GREENS = [
  ['S1', 'manage', 'S2', 460, 'right', 8, 'ok'],
  ['S2', 'row', 'S4', 1660, 'left', 8, 'ok'],
  ['S2', 'add', 'S3', 860, 'right', 8, 'ok'],
  ['S2', 'search', 'S6', 2460, 'left', 16, 'ok'],
  ['S6', 'filters', 'S2', 500, 'left', 8, 'ok'],
  ['S6', 'back', 'S2', 540, 'right', 8, 'ok'],
  ['S7', 'add', 'S3', 900, 'left', 8, 'ok'],
  ['S3', 'create', 'S2', 580, 'left', 8, 'ok'],
  ['S4', 'edit', 'S5', 2060, 'left', 8, 'ok'],
  ['S4', 'back', 'S2', 620, 'left', 16, 'ok'],
  ['S4', 'delete', 'S8', 3260, 'right', 8, 'ok'],
  ['S2', 'mass', 'S8', 3300, 'left', 24, 'ok'],
  ['S8', 'confirm', 'S2', 660, 'left', 8, 'ok'],
  ['S5', 'save', 'S4', 1700, 'right', 8, 'ok'],
];
const REDS = [['S3', 'create', 'E1', FX.E1 - 4, '! invalid']];

C('node.create', { type: 'frame', name: 'Storyboard 02 US2 ' + version,
  x: 0, y: 0, width: LEFT * 2 + 9 * W + 8 * GAP, height: 1060,
  props: { fill: WHITE, cornerRadius: 0 } });
const board = 2; nextId = 3;

ORDER.forEach(fid => {
  const fx = FX[fid];
  const f = N('frame', board, { x: fx, y: TOP, width: W, height: H, name: fid,
    props: { fill: WHITE, cornerRadius: 0,
             strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
  ids[fid] = f;
  logo(f, LARGE.includes(fid) ? 'large' : 'small');
  text(f, 20, LARGE.includes(fid) ? 246 : 66, 320, 16, TITLES[fid], 'Titulo ' + fid,
       INK, { fontWeight: 700 });
  line(f, 20, LARGE.includes(fid) ? 278 : 94, 340,
       LARGE.includes(fid) ? 278 : 94, 'Separador ' + fid, GRAY);
  content(fid, f);
  if (version !== 'v1') {
    text(f, 20, fid === 'S1' ? NOTE_Y : 738, 320, 10,
      version === 'v2' ? 'tap: ' + NOTES[fid] : NOTES[fid], 'Nota ' + fid);
  }
  if (fid !== 'S1') tabs(f);
});

function arrowProps(color) {
  return { fill: 'none', strokes: [{ type: 'solid', color }], strokeWeight: 2,
           strokeCap: 'round', strokeJoin: 'round', cornerRadius: 0 };
}
// Roja: recta desde el borde derecho del botón a su altura hasta 4 px antes del destino.
REDS.forEach(([src, key, dst, tx, label]) => {
  const cp = controls[src + ':' + key], col = version === 'v1' ? INK : RED;
  const p = `M${cp.right} ${cp.y} L${tx} ${cp.y}`;
  N('vector', board, { name: `Flecha ${src}-${key}->${dst}`, path: p, props: arrowProps(col) });
  if (version !== 'v1') {
    text(board, cp.right + 8, cp.y - 16, 110, 10,
      version === 'v2' ? `tap: ${label} -> ${dst}` : label,
      `Etiqueta ${src}-${key}->${dst}`, col);
  }
});
// Verdes: centro del control → salida horizontal corta → vertical por fuera del frame
// → carril y=960 → subida → punta en V en y=944.
GREENS.forEach(([src, key, dst, tip, side, off, label]) => {
  const cp = controls[src + ':' + key], col = version === 'v1' ? INK : GREEN;
  const ex = side === 'left' ? FX[src] - off : FX[src] + W + off;
  // origen: centro del borde del control por el que se sale (no atraviesa su texto)
  const sx = side === 'left' ? cp.left : cp.right;
  const p = `M${sx} ${cp.y} L${ex} ${cp.y} L${ex} ${LANE} L${tip} ${LANE} ` +
            `L${tip} ${TIP} M${tip - 6} ${TIP + 10} L${tip} ${TIP} L${tip + 6} ${TIP + 10}`;
  N('vector', board, { name: `Flecha ${src}-${key}->${dst}`, path: p, props: arrowProps(col) });
  if (version !== 'v1') {
    const lx = side === 'left' ? ex - 14 : ex + 4;
    text(board, lx, cp.y - 16, 90, 10,
      version === 'v2' ? `tap: ${label} -> ${dst}` : label,
      `Etiqueta ${src}-${key}->${dst}`, col);
  }
});

fs.writeFileSync(outFile, JSON.stringify(cmds));
fs.writeFileSync(idsFile, JSON.stringify(ids));
fs.writeFileSync(cmdsFile, JSON.stringify(cmds, null, 2));
console.log(JSON.stringify({ version, frames: ORDER.length,
  reds: REDS.length, greens: GREENS.length, commands: cmds.length,
  board: [LEFT * 2 + 9 * W + 8 * GAP, 1060] }));
