// Add O1 (S2), O2 (S9) and O3 (S7) to the accepted US2 storyboard.
// Low fidelity: black boxes and short text only. No arrow node is touched.
const fs = require('fs');
const BASE = '/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Onboarding/Ghegoiu_Sara/stories/02-user-crud/4-onboarding/3-wireframes';
const INK = '#000000';
const cmds = [];
let n = 0;
const C = (command, params, as) => cmds.push(as ? { command, params, as } : { command, params });
const N = (type, parent, o, as) => {
  const name = as || 'o' + (++n);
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
const label = (parent, x, y, w, size, text, name, bold) => N('text', parent, {
  x, y, width: w, text, name,
  props: { fontFamily: 'Inter', fontSize: size, fill: INK, fontWeight: bold ? 700 : 400 }
});

C('file.open', { path: `${BASE}/final/storyboard.figcraft` });

// ---- O1 · Guided tour on S2 (frame 12) ------------------------------------
// Three small boxes in the empty band above the grid; the grid, filters and
// "+ Add New User" stay fully visible underneath.
const S2 = 12;
const STEPS = [
  ['1', '1 of 3 · Add your first user here. They get an email to log in.', 'Next'],
  ['2', '2 of 3 · Press and hold a tile to select several users.', 'Next'],
  ['3', '3 of 3 · Use filters when the club grows.', 'Done']
];
STEPS.forEach(([k, text, next], i) => {
  const x = 20 + i * 107;
  box(S2, x, 102, 106, 68, `O1 step ${k} box`);
  label(S2, x + 5, 107, 96, 7.5, text, `O1 step ${k} text`);
  box(S2, x + 5, 148, 46, 16, `O1 step ${k} Skip box`);
  label(S2, x + 8, 151, 40, 6.5, 'Skip tour', `O1 step ${k} Skip tour`);
  box(S2, x + 55, 148, 46, 16, `O1 step ${k} ${next} box`);
  label(S2, x + 58, 151, 40, 6.5, next, `O1 step ${k} ${next}`);
});
label(S2, 20, 624, 320, 9, 'O1 ends with either button; only Help can show it again.', 'Nota O1');

// ---- O2 · Contextual tip on S9 (frame 390) --------------------------------
// Tip sits in the gap below the grid, above the buttons, so both the green
// checks and "Delete" remain visible.
const S9 = 390;
box(S9, 20, 654, 320, 34, 'O2 tip box');
label(S9, 26, 661, 212, 7.5, 'Press and hold to select users · drag to mark more.', 'O2 tip text');
box(S9, 246, 660, 88, 22, 'O2 Got it box');
label(S9, 254, 666, 72, 8, 'Got it', 'O2 Got it');
label(S9, 20, 112, 320, 9, 'O2 ends with Got it or the first selection; only Help can show it again.', 'Nota O2');

// ---- O3 · Example data on S7 (frame 120) ----------------------------------
// Banner in the empty band above the "No users still" empty state.
const S7 = 120;
box(S7, 20, 130, 320, 110, 'O3 example banner');
label(S7, 28, 140, 304, 10, 'Example data · Load 8 sample users to see how the grid works.', 'O3 example text');
box(S7, 28, 194, 140, 30, 'O3 Load examples box');
label(S7, 36, 203, 124, 9, 'Load examples', 'O3 Load examples');
box(S7, 180, 194, 140, 30, 'O3 Start empty box');
label(S7, 190, 203, 120, 9, 'Start empty', 'O3 Start empty');
label(S7, 20, 250, 320, 8.5, 'O3 ends with either button; only Help can show it again. Load examples adds the eight samples; Start empty leaves the list empty.', 'Nota O3');

fs.writeFileSync(`${BASE}/.work-add-o.json`, JSON.stringify(cmds));
console.log(JSON.stringify({ commands: cmds.length }));
