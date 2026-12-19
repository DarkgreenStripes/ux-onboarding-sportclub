// Parche sobre el storyboard aceptado de US2: S2 grid + S9/S10/S11 + 4 flechas nuevas.
const fs = require('fs');
const BASE = '/home/sara/Documentos/Proyecto predeterminado/UserStories_Project/Onboarding/Ghegoiu_Sara/stories/02-user-crud/2-wireframes';
const version = process.argv[2] || 'v3';
const out = process.argv[3] || `${BASE}/.work/integrated-${version}.json`;
let counter = 0;
const cmds = [];
const C = (command, params, as) => cmds.push(as?{ command, params, as }:{ command, params });
const N = (type, parent, o = {}) => {
  const name='c'+(++counter);
  const p = { type, parent, x: o.x ?? 0, y: o.y ?? 0 };
  if (o.width !== undefined) p.width = o.width;
  if (o.height !== undefined) p.height = o.height;
  if (o.name) p.name = o.name;
  if (o.text !== undefined) p.text = o.text;
  if (o.path !== undefined) p.path = o.path;
  if (o.props) p.props = o.props;
  C('node.create', p, name); return { $ref: name };
};
const INK='#000000', RED='#B91C1C', GREEN='#15803D', GRAY='#9CA3AF', DARK='#111827', WHITE='#FFFFFF';
const arrow = (color) => ({ fill:'none', strokes:[{type:'solid',color}], strokeWeight:2,
  strokeCap:'round', strokeJoin:'round', cornerRadius:0 });
function rect(parent,x,y,w,h,name,color=INK,sw=1){return N('rectangle',parent,{x,y,width:w,height:h,name,
  props:{fill:'none',cornerRadius:0,strokes:[{type:'solid',color}],strokeWeight:sw}});}
function text(parent,x,y,w,size,value,name,color=INK,extra={}){return N('text',parent,{x,y,width:w,name,text:value,
  props:{fontFamily:'Inter',fontSize:size,fill:color,...extra}});}
function line(parent,x1,y1,x2,y2,name,color=INK,sw=1){return N('vector',parent,{name,path:`M${x1} ${y1} L${x2} ${y2}`,
  props:{fill:'none',strokes:[{type:'solid',color}],strokeWeight:sw,strokeCap:'round'}});}
function ellipse(parent,x,y,d,name,color){return N('ellipse',parent,{x,y,width:d,height:d,name,
  props:{fill:color==='none'?'none':color,strokes:color==='none'?[{type:'solid',color:GREEN}]:[],strokeWeight:2,
    cornerRadius:999}});}
function check(parent,x,y,name,color=WHITE){return N('vector',parent,{name,path:`M${x} ${y+8} L${x+5} ${y+13} L${x+15} ${y+2}`,
  props:{fill:'none',strokes:[{type:'solid',color}],strokeWeight:2,strokeCap:'round',strokeJoin:'round'}});}
function tabs(parent){
  const bar=N('frame',parent,{x:0,y:756,width:360,height:44,name:'Barra de tabs',props:{fill:DARK,cornerRadius:0}});
  ['Dashboard','Notifications','Profile','MyUsers'].forEach((t,i)=>{
    const x=20+i*85,on=t==='MyUsers';
    text(bar,x,16,80,10,t,'Tab '+t,on?WHITE:GRAY,{textAlign:'center'});
  });
}
function header(parent,title){
  rect(parent,20,20,40,40,'Logo');line(parent,20,20,60,60,'Logo X1');line(parent,60,20,20,60,'Logo X2');
  text(parent,24,32,32,9,'LOGO','Logo texto',INK);text(parent,70,26,200,16,'SportClub','Marca',INK);
  text(parent,20,66,320,14,title,'Titulo',INK);line(parent,20,94,320,94,'Separador');
}
const PEOPLE=[
  ['AL','Antonio Lobato','Staff','20/06/2026'],['LF','Lolita Flores','Admin','20/07/2026'],
  ['JR','Javier Ruiz','Coach','15/09/2026'],['PM','Pedro Molina','Athlete','20/10/2026'],
  ['MR','Marta Rios','Coach','02/09/2026'],['LF','Lucia Fernandez','Athlete','28/09/2026']];
function grid(parent, marks, activeAll){
  text(parent,20,178,320,20,'My Users','Titulo My Users',INK,{fontWeight:700});
  text(parent,20,208,200,10,'Introduce el nombre:','Titulo search');
  rect(parent,20,230,200,34,'Caja Search');
  text(parent,28,240,180,10,'Search by name/lastname','Texto Search');
  text(parent,240,208,110,10,'Introduce la fecha de alta:','Titulo fecha');
  rect(parent,240,230,100,34,'Caja Select Date');
  text(parent,248,240,90,10,'Select Date','Texto Select Date');
  text(parent,20,278,200,10,'Selecciona el rol:','Titulo role');
  rect(parent,20,300,200,34,'Caja Select Role');
  text(parent,28,310,180,10,'Select Role','Texto Select Role');
  rect(parent,240,300,100,34,'Boton Search');
  text(parent,268,310,60,10,'Search','Texto Searchbtn');
  if(marks) text(parent,20,338,320,11,'Long press to select · drag to mark more','Nota marked');
  else text(parent,20,338,320,10,'open / add','Nota');
  if(marks){
    ellipse(parent,20,360,40,'Select all circle',activeAll?GREEN:'none');
    check(parent,27,367,'Check select all',activeAll?WHITE:GREEN);
    text(parent,70,372,120,12,'Select all','Texto Select all');
  }
  const y0=marks?400:360;
  PEOPLE.forEach((p,i)=>{
    const x=20+(i%3)*110, y=y0+Math.floor(i/3)*130;
    rect(parent,x,y,100,120,'Tile '+(i+1));
    rect(parent,x+8,y+8,40,40,'Avatar '+(i+1));
    text(parent,x+14,y+20,28,10,p[0],'Iniciales '+(i+1));
    text(parent,x+6,y+56,90,9,p[1],'Nombre '+(i+1));
    text(parent,x+6,y+72,90,8,p[2],'Rol '+(i+1));
    text(parent,x+6,y+86,90,8,p[3],'Fecha '+(i+1));
    if(marks&&(activeAll||i<2)){
      ellipse(parent,x+60,y+10,32,'Check circle '+(i+1),GREEN);
      check(parent,x+68,y+17,'Check mark '+(i+1));
    }
  });
  // Flecha de swipe vertical a la derecha (reemplaza la horizontal)
  line(parent,350,y0+100,350,y0+140,'Swipe down');
  line(parent,344,y0+134,350,y0+140,'Swipe down V1');
  line(parent,356,y0+134,350,y0+140,'Swipe down V2');
  if(marks){
    rect(parent,20,692,140,40,'Boton Delete',RED);
    text(parent,52,704,80,12,'Delete','Texto Delete',RED);
    rect(parent,170,692,170,40,'Boton + Add New User');
    text(parent,196,704,130,12,'+ Add New User','Texto + Add New User');
  } else {
    rect(parent,68,692,225,40,'Boton + Add New User');
    text(parent,100,704,160,12,'+ Add New User','Texto + Add New User');
  }
}
const B={S1:40,S2:440,S3:840,E1:1240,S4:1640,S5:2040,S6:2440,S7:2840,S8:3240,S9:3640,S10:4040,S11:4440};
C('file.open',{path:`${BASE}/final/storyboard.figcraft`});
C('node.set',{id:2,width:4840,height:1400});
// borrar el contenido anterior de S2 (deja cabecera, nota y tabs)
C('edit.delete',{ids:Array.from({length:35},(_,i)=>168+i)});
C('node.set',{id:20,characters:'open / add'});
// reconstruir S2 con la rejilla
const s2=12; grid(s2,false,false); tabs(s2);
// tres frames nuevos
const ids={};
[['S9',3640,'S9 · Marked users'],['S10',4040,'S10 · All selected'],['S11',4440,'S11 · Delete confirmation']].forEach(([sid,x,title])=>{
  const f=N('frame',2,{x,y:140,width:360,height:800,name:sid,
    props:{fill:'#FFFFFF',strokes:[{type:'solid',color:INK}],strokeWeight:1,cornerRadius:0}});
  ids[sid]=f;
  header(f,title);
  if(sid==='S9'){grid(f,true,false);text(f,20,730,300,10,'select / delete / add','Nota '+sid);}
  if(sid==='S10'){grid(f,true,true);text(f,20,730,300,10,'select / delete / add','Nota '+sid);}
  if(sid==='S11'){
    text(f,0,400,360,20,'Delete selected users?','Texto delete selected',INK,{textAlign:'center',fontWeight:700});
    rect(f,68,490,225,40,'Boton Cancel');text(f,100,502,160,12,'Cancel','Texto Cancel');
    rect(f,68,692,225,40,'Boton Confirm',RED);text(f,100,704,160,12,'Confirm','Texto Confirm',RED);
    text(f,20,730,300,10,'delete','Nota '+sid);
  }
  tabs(f);
});
// cuatro flechas nuevas, carriles 1240..1300
const NEW=[
  {n:'S2-grid->S9',ox:510,oy:420,tx:3670,lane:1240,side:'right',label:'S2→S9'},
  {n:'S9->S10',ox:3700,oy:344,tx:4070,lane:1260,side:'right',label:'S9→S10'},
  {n:'S9->S11',ox:3730,oy:712,tx:4470,lane:1280,side:'right',label:'S9→S11'},
  {n:'S11->S2',ox:4620,oy:712,tx:470,lane:1300,side:'left',label:'S11→S2'},
];
NEW.forEach(a=>{
  const color=version==='v1'?INK:GREEN;
  const path=`M${a.ox} ${a.oy} L${a.ox} ${a.lane} L${a.tx} ${a.lane} L${a.tx} 944 `+
             `M${a.tx-6} 954 L${a.tx} 944 L${a.tx+6} 954`;
  N('vector',2,{name:'Flecha '+a.n,path,props:arrow(color)});
  if(version!=='v1'){
    const t=version==='v2'?`tap: ${a.label} -> ${a.n.split('->')[1]}`:a.label;
    text(2,a.tx+8,948,40,version==='v2'?9:10,t,'Punta '+a.n,INK);
    if(version==='v2') text(2,a.ox+8,a.oy-16,100,9,`tap: ok -> ${a.n.split('->')[1]}`,'Etiqueta '+a.n,GREEN);
    else text(2,a.ox+8,a.oy-16,40,10,'ok','Etiqueta '+a.n,GREEN);
  }
});
fs.writeFileSync(out,JSON.stringify(cmds));
fs.writeFileSync(out.replace('.json','-ids.json'),JSON.stringify(ids));
console.log(JSON.stringify({version,commands:cmds.length,ids}));
