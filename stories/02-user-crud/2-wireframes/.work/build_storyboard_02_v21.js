// Storyboard LOW-FI · Story 02 CRUD · prompt final único (estilo US1)
// v1 monocromo sin notas · v2 etiquetas «tap: ...» · v3 aceptada
// Uso: node build_storyboard_02_v21.js <v1|v2|v3> <script.json> <ids.json> <cmds.json>
const fs = require('fs');
const [version, outFile, idsFile, cmdsFile] = process.argv.slice(2);
if (!['v1', 'v2', 'v3'].includes(version)) throw new Error('version debe ser v1, v2 o v3');

const W = 360, H = 800, TOP = 140, LEFT = 40, GAP = 40, STEP = W + GAP;
const BOARD_W = LEFT * 2 + 9 * W + 8 * GAP;   // 3640
const BOARD_H = 1060;
const LANE = 960, TIP = 944;                  // carril y punta en V
const TABS_Y = 756, TABS_H = 44;
const BX = 68, BW = 225, BH = 40, BY = 692;   // botón primario: 24 px sobre la barra
const INK = '#000000', RED = '#B91C1C', GREEN = '#15803D';
const GRAY = '#9CA3AF', DARK = '#111827', WHITE = '#FFFFFF', LIGHT = '#E5E7EB';
const ERR = version === 'v1' ? INK : RED;     // v1 totalmente en negro

const ORDER = ['S1', 'S2', 'S3', 'E1', 'S4', 'S5', 'S6', 'S7', 'S8'];
const FX = { S1: 40, S2: 440, S3: 840, E1: 1240, S4: 1640,
             S5: 2040, S6: 2440, S7: 2840, S8: 3240 };
const TITLES = {
  S1: 'S1 · Owner home',      S2: 'S2 · User list',
  S3: 'S3 · Add user',        E1: 'E1 · Validation errors',
  S4: 'S4 · User profile',    S5: 'S5 · Edit user',
  S6: 'S6 · No results',      S7: 'S7 · No users',
  S8: 'S8 · Delete confirmation',
};
const NOTES = {
  S1: 'ok', S2: 'list / search / page', S3: 'invalid / ok', E1: 'terminal',
  S4: 'edit / delete / back', S5: 'save', S6: 'clear / back', S7: 'add', S8: 'confirm',
};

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
  text(parent, x + 8, y + (h - size - 2) / 2, w - 16, size, value, 'Texto ' + name);
}
function btn(parent, x, y, w, h, value, name, size = 11) {
  box(parent, x, y, w, h, value, name, size);
}
function field(parent, x, y, w, labelText, value, name, bad = false, msg = '') {
  text(parent, x, y - 24, w, 11, labelText, 'Titulo ' + name);
  rect(parent, x, y, w, 34, 'Caja ' + name, bad ? ERR : INK, bad ? 2 : 1);
  text(parent, x + 8, y + 10, w - 16, 11, value, 'Texto ' + name);
  if (bad) text(parent, x, y + 38, w, 11, msg, 'Error ' + name, ERR);
}
function record(fid, key, x, y, edge = 'bottom') {
  const cp = { x: FX[fid] + x, y: TOP + y };
  if (edge === 'left') cp.x = FX[fid] + x;
  if (edge === 'right') cp.x = FX[fid] + x;
  controls[fid + ':' + key] = cp;
}
function logoLarge(parent) {
  rect(parent, 140, 90, 80, 80, 'Logo grande');
  line(parent, 140, 90, 220, 170, 'Logo grande X1');
  line(parent, 220, 90, 140, 170, 'Logo grande X2');
  text(parent, 150, 118, 60, 14, 'LOGO', 'Logo grande texto');
  text(parent, 0, 180, W, 24, 'Club name', 'Club name grande', INK,
       { textAlign: 'center', fontWeight: 700 });
  text(parent, 0, 214, W, 11, 'Your reliable club managing app', 'Eslogan',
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

// ---- contenido -----------------------------------------------------------
function content(fid, f) {
  if (fid === 'S1') {
    text(f, 0, 320, W, 12, 'Hello {Owner}. What do you feel like doing today?',
         'Saludo', INK, { textAlign: 'center' });
    ['I want to manage my users', 'I want to check my profile', 'Take me to dashboard']
      .forEach((t, i) => {
        const x = 20 + i * 108;
        rect(f, x, 440, 104, 60, 'Boton S1 ' + (i + 1));
        text(f, x + 6, 452, 92, 9, t, 'Texto boton S1 ' + (i + 1));
      });
    // licencia al pie
    rect(f, 140, 660, 40, 40, 'Pie logo');
    line(f, 140, 660, 180, 700, 'Pie logo X1');
    line(f, 180, 660, 140, 700, 'Pie logo X2');
    text(f, 148, 674, 24, 9, 'LOGO', 'Pie logo texto');
    text(f, 186, 674, 100, 11, 'SportClub', 'Pie licencia');
    if (version !== 'v1') text(f, 20, 674, 110, 10,
      version === 'v2' ? 'tap: ok' : 'ok', 'Nota S1 pie');
    // CTA centrado abajo, sin barra de tabs
    btn(f, BX, 736, BW, BH, 'Manage my users', 'S1-manage');
    record(fid, 'manage', BX + BW / 2, 736 + BH);   // borde inferior del botón
  } else if (fid === 'S2') {
    text(f, 20, 110, 320, 20, 'My Users', 'Titulo My Users', INK, { fontWeight: 700 });
    field(f, 20, 164, 180, 'Introduce el nombre:', 'Search by name/lastname', 'S2-search');
    text(f, 208, 140, 132, 10, 'Introduce la fecha de alta:', 'Titulo fecha');
    box(f, 208, 164, 132, 34, 'Select Date', 'S2-date', 11);
    field(f, 20, 230, 180, 'Selecciona el rol:', 'Select Role', 'S2-role');
    btn(f, 208, 230, 132, 34, 'Search', 'S2-searchbtn', 11);
    // cinco filas con avatar de iniciales, nombre, rol y fecha
    [['AL', 'Antonio Lobato', 'Staff', '20/06/2026'],
     ['LF', 'Lolita Flores', 'Admin', '20/07/2026'],
     ['JR', 'Javier Ruiz', 'Coach', '11/07/2026'],
     ['PM', 'Pedro Molina', 'Player', '20/10/2026'],
     ['MS', 'Maria Silva', 'Staff', '04/10/2026']].forEach((r, i) => {
      const y = 280 + i * 36;
      rect(f, 20, y, 300, 36, 'Fila ' + (i + 1));
      rect(f, 26, y + 6, 24, 24, 'Avatar ' + (i + 1));
      text(f, 30, y + 12, 18, 9, r[0], 'Iniciales ' + (i + 1));
      text(f, 58, y + 4, 250, 10, r[1], 'Nombre ' + (i + 1), INK, { fontWeight: 700 });
      text(f, 58, y + 18, 250, 9, 'Role: ' + r[2] + ' · Join: ' + r[3], 'Datos ' + (i + 1));
    });
    record(fid, 'row', 320, 280 + 18, 'right');
    record(fid, 'search', 20, 164 + 17, 'left');
    // paginación 1 2 3 > con el 1 activo
    ['1', '2', '3', '>'].forEach((v, i) => {
      const on = i === 0;
      N('ellipse', f, { x: 20 + i * 40, y: 474, width: 20, height: 20,
        name: 'Pagina ' + v, props: { fill: on ? INK : LIGHT,
          strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
      text(f, 26 + i * 40, 478, 10, 10, v, 'Numero ' + v, on ? WHITE : INK,
           { textAlign: 'center' });
    });
    btn(f, BX, BY, BW, BH, '+ Add New User', 'S2-add');
    record(fid, 'add', BX + BW / 2, BY + BH);
  } else if (fid === 'S3' || fid === 'E1') {
    const form = [
      ['Introduce el nombre:', 'Antonio', 'Name cannot be empty.'],
      ['Introduce el apellido:', 'Lobato', 'Last name cannot be empty.'],
      ['Introduce el correo:', 'antonio@club.com', 'Invalid email; already used.'],
      ['Introduce la fecha de alta:', '20/06/2026', 'Select a join date.'],
      ['Selecciona el rol:', 'Staff', 'Select a role.'],
    ];
    const ys = fid === 'E1' ? [250, 330, 410, 490, 570] : [270, 336, 402, 468, 534];
    form.forEach(([label, value, msg], i) => {
      field(f, 30, ys[i], 300, label, value, fid + '-' + i, fid === 'E1', msg);
    });
    btn(f, BX, BY, BW, BH, 'Create', fid + '-create');
    record(fid, 'create', BX + BW / 2, BY + BH);
  } else if (fid === 'S4') {
    text(f, 20, 160, 320, 16, 'Antonio Lobato', 'Nombre perfil', INK, { fontWeight: 700 });
    text(f, 20, 200, 320, 12, 'antonio@club.com', 'Email perfil');
    text(f, 20, 240, 320, 12, 'Role: Staff', 'Rol perfil');
    text(f, 20, 280, 320, 12, 'Join: 20/06/2026', 'Alta perfil');
    btn(f, 20, 340, 150, 40, 'Edit', 'S4-edit');
    btn(f, 190, 340, 150, 40, 'Delete', 'S4-delete');
    record(fid, 'edit', 20 + 75, 340 + 40);
    record(fid, 'delete', 190 + 75, 340 + 40);
    btn(f, BX, BY, BW, BH, 'Back', 'S4-back');
    record(fid, 'back', BX + BW / 2, BY + BH);
  } else if (fid === 'S5') {
    [['Introduce el nombre:', 'Antonio'],
     ['Introduce el apellido:', 'Lobato'],
     ['Introduce el correo:', 'antonio@club.com'],
     ['Selecciona el rol:', 'Staff']].forEach(([label, value], i) => {
      field(f, 30, 270 + i * 80, 300, label, value, fid + '-' + i);
    });
    btn(f, BX, BY, BW, BH, 'Save changes', 'S5-save');
    record(fid, 'save', BX + BW / 2, BY + BH);
  } else if (fid === 'S6') {
    field(f, 20, 164, 180, 'Introduce el nombre:', 'zzz', 'S6-search');
    text(f, 208, 140, 132, 10, 'Introduce la fecha de alta:', 'Titulo fecha');
    box(f, 208, 164, 132, 34, 'Select Date', 'S6-date', 11);
    field(f, 20, 230, 180, 'Selecciona el rol:', 'Select Role', 'S6-role');
    btn(f, 208, 230, 132, 34, 'Search', 'S6-searchbtn', 11);
    text(f, 20, 300, 320, 12, '0 resultados para «zzz»', 'Sin resultados');
    btn(f, 20, 340, 160, 40, 'Delete search filters', 'S6-filters', 10);
    btn(f, 190, 340, 150, 40, 'Go back', 'S6-back', 11);
    record(fid, 'filters', 20 + 80, 340 + 40);
    record(fid, 'back', 190 + 75, 340 + 40);
  } else if (fid === 'S7') {
    text(f, 0, 400, W, 14, 'No users still. Add a new one!', 'Estado vacio', INK,
         { textAlign: 'center' });
    btn(f, BX, BY, BW, BH, '+ Add New User', 'S7-add');
    record(fid, 'add', BX + BW / 2, BY + BH);
  } else if (fid === 'S8') {
    text(f, 0, 400, W, 14, 'Delete this user?', 'Pregunta', INK, { textAlign: 'center' });
    btn(f, BX, 640, BW, BH, 'Cancel', 'S8-cancel');       // Cancel encima de Confirm
    btn(f, BX, BY, BW, BH, 'Confirm', 'S8-confirm');      // mismas cotas, 225×40
    record(fid, 'confirm', BX + BW / 2, BY + BH);
  }
}

// [origen, control, destino, x de punta, lado de salida]
const GREENS = [
  ['S1', 'manage', 'S2', 460, 'right'],
  ['S2', 'row', 'S4', 1660, 'right'],
  ['S2', 'add', 'S3', 860, 'right'],
  ['S2', 'search', 'S6', 2460, 'left'],
  ['S6', 'filters', 'S2', 500, 'left'],
  ['S6', 'back', 'S2', 540, 'right'],
  ['S7', 'add', 'S3', 900, 'left'],
  ['S3', 'create', 'S2', 580, 'right'],
  ['S4', 'edit', 'S5', 2060, 'left'],
  ['S4', 'back', 'S2', 620, 'left'],
  ['S4', 'delete', 'S8', 3260, 'right'],
  ['S8', 'confirm', 'S2', 660, 'left'],
  ['S5', 'save', 'S4', 1700, 'left'],
];
const REDS = [['S3', 'create', 'E1', 1236, '! invalid']];

C('node.create', { type: 'frame', name: 'Storyboard 02 US2 ' + version,
  x: 0, y: 0, width: BOARD_W, height: BOARD_H,
  props: { fill: WHITE, cornerRadius: 0 } });
const board = 2; nextId = 3;

ORDER.forEach(fid => {
  const fx = FX[fid];
  const f = N('frame', board, { x: fx, y: TOP, width: W, height: H, name: fid,
    props: { fill: WHITE, cornerRadius: 0,
             strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
  ids[fid] = f;
  if (fid === 'S1') logoLarge(f); else logoSmall(f);
  text(f, 20, fid === 'S1' ? 246 : 66, 320, 16, TITLES[fid], 'Titulo ' + fid,
       INK, { fontWeight: 700 });
  line(f, 20, fid === 'S1' ? 278 : 94, 340,
       fid === 'S1' ? 278 : 94, 'Separador ' + fid, GRAY);
  content(fid, f);
  if (version !== 'v1' && fid !== 'S1') {
    text(f, 20, 740, 320, 10,
      version === 'v2' ? 'tap: ' + NOTES[fid] : NOTES[fid], 'Nota ' + fid);
  }
  if (fid !== 'S1') tabs(f);
});

function arrowProps(color) {
  return { fill: 'none', strokes: [{ type: 'solid', color }], strokeWeight: 2,
           strokeCap: 'round', strokeJoin: 'round', cornerRadius: 0 };
}
// Roja: recta desde el borde derecho del botón a su altura (y absoluta 852)
// hasta 4 px antes del borde izquierdo de E1, con etiqueta encima.
REDS.forEach(([src, key, dst, tx, label]) => {
  const cp = controls[src + ':' + key];           // borde inferior del botón
  const sy = TOP + BY + BH / 2;                   // altura del botón = 852
  const sx = FX[src] + BX + BW;                   // borde derecho = 1133
  const col = version === 'v1' ? INK : RED;
  const path = `M${sx} ${sy} L${tx} ${sy} M${tx - 8} ${sy - 6} L${tx} ${sy} L${tx - 8} ${sy + 6}`;
  N('vector', board, { name: `Flecha ${src}-${key}->${dst}`, path, props: arrowProps(col) });
  if (version !== 'v1') {
    text(board, sx + 8, sy - 16, 100, 10,
      version === 'v2' ? `tap: ${label} -> ${dst}` : label,
      `Etiqueta ${src}-${key}->${dst}`, col);
  }
});
// Verdes: centro del control → salida lateral corta → recta vertical por fuera
// del frame → carril y=960 → subida → punta en V en y=944.
GREENS.forEach(([src, key, dst, tip, side]) => {
  const cp = controls[src + ':' + key];
  const col = version === 'v1' ? INK : GREEN;
  const ex = side === 'left' ? FX[src] - 8 : FX[src] + W + 8;
  const path = `M${cp.x} ${cp.y} L${ex} ${cp.y} L${ex} ${LANE} L${tip} ${LANE} ` +
               `L${tip} ${TIP} M${tip - 6} ${TIP + 10} L${tip} ${TIP} L${tip + 6} ${TIP + 10}`;
  N('vector', board, { name: `Flecha ${src}-${key}->${dst}`, path, props: arrowProps(col) });
  if (version !== 'v1') {
    const lx = side === 'left' ? ex - 36 : ex + 4;
    const ly = version === 'v2' ? cp.y - 30 : cp.y - 14;
    text(board, lx, ly, version === 'v2' ? 74 : 34, 10,
      version === 'v2' ? 'tap: ok' : 'ok',
      `Etiqueta ${src}-${key}->${dst}`, col);
  }
});

fs.writeFileSync(outFile, JSON.stringify(cmds));
fs.writeFileSync(idsFile, JSON.stringify(ids));
fs.writeFileSync(cmdsFile, JSON.stringify(cmds, null, 2));
console.log(JSON.stringify({ version, frames: ORDER.length,
  reds: REDS.length, greens: GREENS.length, commands: cmds.length,
  board: [BOARD_W, BOARD_H] }));
