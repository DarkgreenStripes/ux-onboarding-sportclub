// Storyboard LOW-FI · Story 01 · feedback 3/11/2026 · frames 360x800
// v18: v1 monocromo, nota S5 en y=710, rojas sin cabeza V, bloque centrado en 405
//      (S1 en 480), S3 con paso 50 y cabecera pequeña en negrita.
// Uso: node build_storyboard_01_v18.js <v1|v2|v3> <script.json> <ids.json> <cmds.json>
const fs = require('fs');
const [version, outFile, idsFile, cmdsFile] = process.argv.slice(2);
if (!['v1', 'v2', 'v3'].includes(version)) throw new Error('version debe ser v1, v2 o v3');

const W = 360, H = 800, TOP = 140, LEFT = 40, GAP = 40, STEP = W + GAP;
const LANE = TOP + H + 20;          // 960: 20 px bajo el borde inferior (940)
const TIP = TOP + H + 4;            // 944
const NOTE_Y = 710, TABS_Y = 740, TABS_H = 60, LICENSE_Y = 726;
const INK = '#000000', RED = '#B91C1C', GREEN = '#15803D', GRAY = '#9CA3AF', DARK = '#111827';
// v1 es monocromo: sin rojo en errores, sin gris en epígrafe/tarjetas/paginación.
const ERR = version === 'v1' ? INK : RED;
const MUTE = version === 'v1' ? INK : GRAY;
const CARD = version === 'v1' ? INK : '#D1D5DB';
const DOT = version === 'v1' ? '#FFFFFF' : '#E5E7EB';
const ORDER = ['S1', 'E1', 'S2', 'E2', 'S3', 'S4', 'E4', 'S5'];
const BOARD_W = LEFT * 2 + 8 * W + 7 * GAP, BOARD_H = 1060;
const TIPS = { S2: 870, S3: 1670, S4: 2070, S5: 2870 };  // frame.x + 30
const BX = 30, BW = 300, BUTTON_W = 225, BUTTON_H = 40, BUTTON_X = 68;

// caja: k clave, t texto, y base, b botón, err borde+msj, title etiqueta «Introduce...»
const SCREENS = {
  S1: { name: 'Request link', notes: 'invalid / ok', boxes: [
    { k: 'email', title: 'Introduce el correo:', t: 'email [________]', y: 142 },
    { k: 'terms', t: '[ ] accept Terms', y: 215 },
    { k: 'send', t: 'Send link', y: 290, b: true }] },
  E1: { name: 'Invalid request', notes: 'ok', boxes: [
    { k: 'email', title: 'Introduce el correo:', t: 'email [____] !', y: 142, err: true, msg: 'Enter a valid email address.' },
    { k: 'terms', t: '[ ] accept Terms !', y: 225, err: true, msg: 'You must accept the Terms & Conditions.' },
    { k: 'send', t: 'Send link', y: 330, b: true }] },
  S2: { name: 'Enter password', notes: 'short / ok', boxes: [
    { k: 'pass', title: 'Introduce la contraseña:', t: 'password [______]', y: 172 },
    { k: 'cont', t: 'Continue', y: 300, b: true }] },
  E2: { name: 'Password error', notes: 'ok', boxes: [
    { k: 'pass', title: 'Introduce la contraseña:', t: 'password [___] !', y: 172, err: true, msg: 'Password must be at least 20 characters.' },
    { k: 'cont', t: 'Continue', y: 310, b: true }] },
  S3: { name: 'Choose role', notes: 'ok', boxes: [
    { k: 'r1', t: 'Regular user', y: 120 }, { k: 'r2', t: 'Athlete', y: 170 },
    { k: 'r3', t: 'Staff', y: 220 }, { k: 'r4', t: 'Coach', y: 270 },
    { k: 'owner', t: 'Owner (selected)', y: 320 },
    { k: 'cont', t: 'Continue', y: 360, b: true }] },
  S4: { name: 'Create club', notes: 'no name / ok', boxes: [
    { k: 'name', title: 'Introduce el nombre del club:', t: 'club name [_____]', y: 152 },
    { k: 'desc', title: 'Introduce la descripción:', t: 'description [____]', y: 237 },
    { k: 'logo', t: '[pick logo]', y: 305 },
    { k: 'create', t: 'Create club', y: 390, b: true }] },
  E4: { name: 'Missing club name', notes: 'ok', boxes: [
    { k: 'name', title: 'Introduce el nombre del club:', t: 'club name [__] !', y: 152, err: true, msg: 'Club name is required.' },
    { k: 'desc', title: 'Introduce la descripción:', t: 'description [____]', y: 262 },
    { k: 'create', t: 'Create club', y: 390, b: true }] },
  S5: { name: 'Dashboard', notes: 'news / tabs', boxes: [
    { k: 'news1', t: 'Noticia del club', y: 175 }, { k: 'news2', t: 'Noticia del club', y: 340 },
    { k: 'news3', t: 'Noticia del club', y: 505 }] },
};
// [origen, control, destino, etiqueta, tipo]
const FLOWS = [
  ['S1', 'send', 'E1', '! invalid', 'err'], ['S1', 'send', 'S2', 'ok', 'ok'],
  ['S2', 'cont', 'E2', '! short', 'err'],   ['S2', 'cont', 'S3', 'ok', 'ok'],
  ['S3', 'cont', 'S4', 'ok', 'ok'],
  ['S4', 'create', 'E4', '! no name', 'err'], ['S4', 'create', 'S5', 'ok', 'ok'],
];

const cmds = []; let nextId = 2; const ids = {}, pos = {}, controls = {}, blocks = {};
function C(command, params) { cmds.push({ command, params }); }
function N(type, parent, o = {}) {
  const id = nextId++, p = { type, parent, x: o.x ?? 0, y: o.y ?? 0 };
  if (o.width !== undefined) p.width = o.width;
  if (o.height !== undefined) p.height = o.height;
  if (o.name) p.name = o.name;
  if (o.text !== undefined) p.text = o.text;
  if (o.path !== undefined) p.path = o.path;
  if (o.props) p.props = o.props;
  C('node.create', p); return id;
}
function line(parent, x, y, x2, y2, name, color = INK, sw = 1) {
  return N('vector', parent, { name, path: `M${x} ${y} L${x2} ${y2}`,
    props: { fill: 'none', strokes: [{ type: 'solid', color }], strokeWeight: sw, strokeCap: 'round' } });
}
function rect(parent, x, y, w, h, name, stroke = INK, sw = 1) {
  return N('rectangle', parent, { x, y, width: w, height: h, name,
    props: { fill: 'none', strokes: [{ type: 'solid', color: stroke }], strokeWeight: sw, cornerRadius: 0 } });
}
function text(parent, x, y, name, content, size, color = INK, width, extra = {}) {
  const o = { x, y, name, text: content, props: { fontFamily: 'Inter', fontSize: size, fill: color, ...extra } };
  if (width) { o.width = width; o.props.textAutoResize = 'height'; }
  return N('text', parent, o);
}
function logo(parent, kind) {
  if (kind === 'large') {
    rect(parent, 140, 110, 80, 80, 'Logo grande');
    line(parent, 140, 110, 220, 190, 'Logo grande X1');
    line(parent, 220, 110, 140, 190, 'Logo grande X2');
    text(parent, 150, 140, 'Logo grande texto', 'LOGO', 14, INK, 60);
    text(parent, 0, 200, 'SportClub grande', 'SportClub', 24, INK, W, { textAlign: 'center' });
    text(parent, 0, 234, 'Eslogan', 'Your reliable club managing app', 11, INK, W, { textAlign: 'center' });
    return;
  }
  rect(parent, 20, 12, 40, 40, 'Logo');
  line(parent, 20, 12, 60, 52, 'Logo X1');
  line(parent, 60, 12, 20, 52, 'Logo X2');
  text(parent, 24, 26, 'Logo texto', 'LOGO', 10, INK, 32);
  text(parent, 70, 20, 'Marca', kind === 'club' ? 'Club name' : 'SportClub', 16, INK, 200, { fontWeight: 700 });
}
function tabs(parent, active) {
  const bar = N('frame', parent, { x: 0, y: TABS_Y, width: W, height: TABS_H, name: 'Barra de tabs',
    props: { fill: DARK, cornerRadius: 0 } });
  const icons = {
    Dashboard: 'M7 4 L2 8 H4 V14 H10 V8 H12 Z',
    Notifications: 'M4 12 V7 A4 4 0 0 1 12 7 V12 L14 14 H2 Z',
    Profile: 'M8 3 A3 3 0 1 0 8 9 A3 3 0 1 0 8 3 M2 14 C2 10 5 9 8 9 C11 9 14 10 14 14',
    MyUsers: 'M5 4 A3 3 0 1 0 5 10 A3 3 0 1 0 5 4 M11 5 A3 3 0 1 0 11 11 A3 3 0 1 0 11 5',
  };
  ['Dashboard', 'Notifications', 'Profile', 'MyUsers'].forEach((name, i) => {
    const cx = 20 + i * 85, on = name === 'Dashboard' && active;
    N('vector', bar, { name: 'Icono ' + name, x: cx + 16, y: 6, path: icons[name],
      props: { fill: 'none', strokes: [{ type: 'solid', color: on ? '#FFFFFF' : GRAY }], strokeWeight: 1.5 } });
    text(bar, cx, 42, 'Tab ' + name, name, 10, on ? '#FFFFFF' : GRAY, 80);
  });
}
function xbox(parent, x, y, w, h, name) {
  rect(parent, x, y, w, h, name);
  line(parent, x, y, x + w, y + h, name + ' X1');
  line(parent, x + w, y, x, y + h, name + ' X2');
}

C('node.create', { type: 'frame', name: 'Storyboard 01 feedback 3-11 ' + version, x: 0, y: 0,
  width: BOARD_W, height: BOARD_H, props: { fill: '#FFFFFF', cornerRadius: 0 } });
const board = 2; nextId = 3;

ORDER.forEach((id, i) => {
  const fx = LEFT + i * STEP; pos[id] = { x: fx, y: TOP };
  ids[id] = N('frame', board, { x: fx, y: TOP, width: W, height: H, name: id,
    props: { fill: '#FFFFFF', strokes: [{ type: 'solid', color: INK }], strokeWeight: 1, cornerRadius: 0 } });
  const large = ['S1', 'E1', 'S2', 'E2'].includes(id);
  logo(ids[id], large ? 'large' : (id === 'S5' ? 'club' : 'normal'));
  text(ids[id], 20, large ? 260 : 66, 'Titulo ' + id, id + ' · ' + SCREENS[id].name, 16, INK, W - 40);
  line(ids[id], 20, large ? 292 : 94, W - 20, large ? 292 : 94, 'Separador ' + id);

  // Bloque de campos + mensajes centrado verticalmente (título y cabecera arriba, botón abajo).
  const fieldBoxes = id === 'S5' ? [] : SCREENS[id].boxes.filter(b => !b.b);
  let dy = 0;
  if (fieldBoxes.length) {
    const top = Math.min(...fieldBoxes.map(b => b.y - (b.title ? 24 : 0)));
    const bottom = Math.max(...fieldBoxes.map(b => b.y + 34 + (b.err ? 21 : 0)));
    dy = Math.round((id === 'S1' ? 480 : 405) - (top + bottom) / 2);
    blocks[id] = { top: top + dy, bottom: bottom + dy, center: (top + bottom) / 2 + dy, dy };
  }
  if (id !== 'S5') SCREENS[id].boxes.forEach(b => {
    const bh = b.b ? BUTTON_H : 34, w = b.b ? BUTTON_W : BW;
    const x = b.b ? BUTTON_X : BX;
    const by = b.b ? H - 24 - bh : b.y + dy;
    if (b.title) text(ids[id], x, by - 24, 'Titulo campo ' + id + '-' + b.k, b.title, 12, INK, BW);
    rect(ids[id], x, by, w, bh, 'Caja ' + id + '-' + b.k, b.err ? ERR : INK, b.err ? 2 : 1);
    text(ids[id], x + 10, by + (bh - 15) / 2, 'Texto ' + id + '-' + b.k, b.t, 12, INK, w - 20);
    if (b.err) text(ids[id], x, by + bh + 5, 'Error ' + id + '-' + b.k, b.msg, 11, ERR, BW);
    controls[id + ':' + b.k] = { x: x + w / 2, y: by + bh / 2, top: by, bottom: by + bh };
  });
  if (id === 'S5') {
    text(ids[id], 20, 120, 'Titulo Dashboard', 'Dashboard', 20, INK, 300);
    text(ids[id], 20, 150, 'Epigrafe', "What's new?", 14, MUTE, 300);
    SCREENS.S5.boxes.forEach((b, j) => {
      const y = b.y;
      rect(ids[id], 20, y, 320, 140, 'Tarjeta ' + (j + 1), CARD, 1);
      xbox(ids[id], 30, y + 12, 100, 116, 'Imagen ' + (j + 1));
      text(ids[id], 145, y + 58, 'Noticia ' + (j + 1), b.t, 14, INK, 180);
    });
    for (let j = 0; j < 5; j++)
      N('ellipse', ids[id], { name: 'Punto ' + j, x: 150 + j * 18, y: 666, width: 12, height: 12,
        props: { fill: j === 0 ? INK : DOT, strokes: [{ type: 'solid', color: INK }], strokeWeight: 1 } });
  }
  if (version !== 'v1')
    text(ids[id], 20, NOTE_Y, 'Nota ' + id,
      version === 'v2' ? 'tap: ' + SCREENS[id].notes : SCREENS[id].notes,
      version === 'v2' ? 9 : 10, INK, 120);
  if (id === 'S5') {
    text(ids[id], 0, LICENSE_Y, 'Licencia', 'SportClub', 9, INK, W, { textAlign: 'center' });
    tabs(ids[id], true);
  }
});

const used = {};
FLOWS.forEach(fl => {
  const [src, key, dst, label, kind] = fl;
  const cp = controls[src + ':' + key], fromControl = version !== 'v1';
  const col = version === 'v1' ? INK : (kind === 'err' ? RED : GREEN);
  const props = { fill: 'none', strokes: [{ type: 'solid', color: col }], strokeWeight: 2,
    strokeCap: 'round', strokeJoin: 'round', cornerRadius: 0 };
  let path, lx, ly;
  if (kind === 'err') {
    // roja: recta desde el borde derecho del botón pulsado, a su altura,
    // hasta 4 px antes del borde izquierdo del frame destino. Sin cabeza en V.
    const sx = fromControl ? pos[src].x + BUTTON_X + BUTTON_W : pos[src].x + W;
    const sy = fromControl ? pos[src].y + cp.y : pos[src].y + H / 2;
    const tx = pos[dst].x - 4;
    path = `M${sx} ${sy} L${tx} ${sy}`;
    lx = sx + 10; ly = sy - 16;
  } else {
    // verde: punto medio inferior del botón → carril 960 → subida → única punta en V en 944.
    const tx = TIPS[dst];
    const sx = fromControl ? pos[src].x + 180 : pos[src].x + W / 2;
    const oy = fromControl ? pos[src].y + cp.bottom : pos[src].y + H + 10;
    const head = !used[dst]; used[dst] = true;
    path = `M${sx} ${oy} L${sx} ${LANE} L${tx} ${LANE}` +
      (head ? ` L${tx} ${TIP} M${tx - 6} ${TIP + 10} L${tx} ${TIP} L${tx + 6} ${TIP + 10}` : '');
    lx = sx + 8; ly = oy + 6;
  }
  N('vector', board, { name: 'Flecha ' + src + '-' + key + '->' + dst, path, props });
  if (version !== 'v1')
    text(board, lx, ly, 'Etiqueta ' + src + '-' + key + '->' + dst,
      version === 'v2' ? 'tap: ' + label + ' -> ' + dst : label,
      version === 'v2' ? 9 : 10, col);
});

fs.writeFileSync(outFile, JSON.stringify(cmds));
fs.writeFileSync(idsFile, JSON.stringify(ids));
fs.writeFileSync(cmdsFile, JSON.stringify(cmds, null, 2));
console.log(JSON.stringify({ version, frames: ORDER.length, arrows: FLOWS.length,
  commands: cmds.length, board: [BOARD_W, BOARD_H], blocks, ids }));
