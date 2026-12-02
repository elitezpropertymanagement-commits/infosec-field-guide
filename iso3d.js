/* Isometric 3D illustration kit for the diagram stage.
   Every node is a small shaded 3D object (rack server, database stack, laptop, person, cloud, globe, padlock...)
   standing on a glowing pad, drawn in SVG so it stays sharp, animates with the stage and costs no downloads. */
(function(){
"use strict";
const NS="http://www.w3.org/2000/svg";
const C=0.866;
const ACC={user:"#5b9cff",sys:"#b9cbe0",def:"#3fd68a",bad:"#ff4d4d",data:"#b48cff",key:"#ffb020",acc:"#2fd4c0"};
function el(tag,a,p){const e=document.createElementNS(NS,tag);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
const P=(x,y,z)=>[(x-y)*C,(x+y)*.5-z];
const pts=a=>a.map(p=>P(p[0],p[1],p[2]).map(n=>n.toFixed(1)).join(",")).join(" ");
const poly=(g,arr,fill,extra)=>el("polygon",Object.assign({points:pts(arr),fill},extra||{}),g);
const M=(a,b,c,d,p)=>`matrix(${a},${b},${c},${d},${p[0].toFixed(2)},${p[1].toFixed(2)})`;
/* flat drawing groups mapped onto the three visible faces of a box */
const faceL=(g,x0,Y,zTop)=>el("g",{transform:M(C,.5,0,1,P(x0,Y,zTop))},g);      // front-left face (y = Y), u along +x, v down
const faceR=(g,X,yMax,zTop)=>el("g",{transform:M(C,-.5,0,1,P(X,yMax,zTop))},g); // front-right face (x = X), u along -y, v down
const faceT=(g,x0,y0,Z)=>el("g",{transform:M(C,.5,-C,.5,P(x0,y0,Z))},g);         // top face (z = Z), u along +x, v along +y

const MAT={
  metal:{t:"url(#i3t)",l:"url(#i3l)",r:"url(#i3r)"},
  dark:{t:"url(#i3td)",l:"url(#i3ld)",r:"url(#i3rd)"},
  glass:{t:"#262d36",l:"#141a21",r:"#0e1318"}
};
const matFor=k=>k==="bad"?MAT.dark:MAT.metal;

function box(g,x0,y0,z0,w,d,h,f){
  const x1=x0+w,y1=y0+d,z1=z0+h,s={stroke:"rgba(0,0,0,.45)","stroke-width":.7,"stroke-linejoin":"round"};
  poly(g,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],f.l,s);
  poly(g,[[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],f.r,s);
  poly(g,[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],f.t,s);
  el("polyline",{points:pts([[x0,y1,z1],[x1,y1,z1],[x1,y0,z1]]),fill:"none",stroke:"rgba(255,255,255,.6)","stroke-width":.9},g);
}
function pad(g,acc,rx=50,ry=22,cy=0){
  el("ellipse",{cx:0,cy:cy+3,rx:rx*.92,ry:ry*.9,fill:"#000",opacity:.6,filter:"url(#i3blur)"},g);
  el("ellipse",{class:"pad",cx:0,cy,rx,ry,fill:acc,"fill-opacity":.07,stroke:acc,"stroke-opacity":.6,"stroke-width":1.3},g);
  el("ellipse",{cx:0,cy,rx:rx*.72,ry:ry*.72,fill:"none",stroke:acc,"stroke-opacity":.18,"stroke-width":1},g);
}
function cyl(g,cy,h,rx,ry,side,top){
  el("path",{d:`M${-rx},${cy} L${-rx},${cy+h} A${rx},${ry} 0 0 0 ${rx},${cy+h} L${rx},${cy} Z`,fill:side,stroke:"rgba(0,0,0,.4)","stroke-width":.7},g);
  el("ellipse",{cx:0,cy,rx,ry,fill:top,stroke:"rgba(255,255,255,.55)","stroke-width":.9},g);
}
const led=(g,cx,cy,acc,r=2.2)=>el("circle",{cx,cy,r,fill:acc,filter:"url(#i3glow)"},g);

/* ---------- models ---------- */
function server(g,k,acc){
  pad(g,acc,58,26,6);
  const m=matFor(k);
  box(g,-40,-22,0,80,44,9,m); box(g,-40,-22,11,80,44,13,m);
  const t=faceT(g,-40,-22,24);
  el("rect",{x:6,y:7,width:30,height:30,rx:2,fill:"url(#i3vent)",opacity:.9},t);
  el("rect",{x:44,y:7,width:30,height:30,rx:2,fill:"url(#i3vent)",opacity:.9},t);
  [[22,13],[22,0]].forEach(([zt,z0])=>{ const f=faceL(g,-40,22,zt); const h=(zt===24?13:9);
    for(let i=0;i<9;i++) el("rect",{x:5+i*6.3,y:2.5,width:4.4,height:h-5,rx:.8,fill:"#1f252c"},f);
    led(f,68,h/2,acc,1.9); led(f,74,h/2,k==="bad"?acc:"#3fd68a",1.6); });
  const r=faceR(g,40,22,24); el("rect",{x:5,y:4,width:20,height:5,rx:1,fill:"rgba(255,255,255,.55)"},r);
  el("rect",{x:0,y:21.5,width:44,height:1.6,fill:acc,opacity:.9},r);
}
function db(g,k,acc){
  pad(g,acc,52,23,4);
  const tint=(k==="bad"||k==="key"||k==="acc"||k==="def")?acc:null;
  for(let i=0;i<3;i++){ const cy=-(i+1)*13-i*3;
    cyl(g,cy,13,36,17,"url(#i3cyl)","url(#i3ctop)");
    if(tint){ el("path",{d:`M-36,${cy} L-36,${cy+13} A36,17 0 0 0 36,${cy+13} L36,${cy} Z`,fill:tint,opacity:.32},g); el("ellipse",{cx:0,cy,rx:36,ry:17,fill:tint,opacity:.22},g); }
    el("path",{d:`M-36,${cy+7} A36,17 0 0 0 36,${cy+7}`,fill:"none",stroke:acc,"stroke-width":1.4,opacity:.85,filter:"url(#i3glow)"},g);
  }
}
function laptop(g,k,acc){
  pad(g,acc,54,24,6);
  const m=matFor(k);
  box(g,-32,-22,0,64,44,5,m);
  const kb=faceT(g,-32,-22,5); el("rect",{x:6,y:16,width:52,height:20,rx:2,fill:"url(#i3keys)"},kb); el("rect",{x:24,y:37,width:16,height:5,rx:1,fill:"rgba(0,0,0,.25)"},kb);
  box(g,-32,-25,5,64,3,40,MAT.dark);
  const s=faceL(g,-32,-22,45);
  el("rect",{x:3,y:3,width:58,height:34,rx:1.5,fill:"#07090c"},s);
  el("rect",{x:4.5,y:4.5,width:55,height:31,rx:1,fill:acc,opacity:.16},s);
  [[8,9,30],[8,15,40],[12,21,24],[8,27,34]].forEach(([x,y,w],i)=>el("rect",{x,y,width:w,height:2.6,rx:1.2,fill:i===1?acc:"#cfd8e2",opacity:i===1?.95:.55},s));
  el("rect",{x:4.5,y:4.5,width:55,height:31,rx:1,fill:"url(#i3gloss)"},s);
}
function phone(g,k,acc){
  pad(g,acc,36,16,4);
  box(g,-17,-3,0,34,6,62,k==="bad"?MAT.dark:MAT.metal);
  const s=faceL(g,-17,3,62);
  el("rect",{x:2.5,y:2.5,width:29,height:57,rx:3,fill:"#07090c"},s);
  el("rect",{x:4,y:6,width:26,height:50,rx:2,fill:acc,opacity:.18},s);
  [[7,12,18],[7,18,14],[7,24,20]].forEach(([x,y,w],i)=>el("rect",{x,y,width:w,height:2.6,rx:1.2,fill:i?"#cfd8e2":acc,opacity:i?.55:.95},s));
  el("rect",{x:7,y:36,width:20,height:12,rx:2,fill:acc,opacity:.55},s);
  el("rect",{x:12,y:3.5,width:10,height:1.6,rx:.8,fill:"#2a3038"},s);
  el("rect",{x:4,y:6,width:26,height:50,rx:2,fill:"url(#i3gloss)"},s);
}
function figure(g,x,y,s,dark,acc){
  const q=el("g",{transform:`translate(${x},${y}) scale(${s})`},g);
  el("ellipse",{cx:0,cy:1,rx:17,ry:7,fill:"#000",opacity:.55,filter:"url(#i3blur)"},q);
  el("path",{d:"M-17,0 C-17,-22 -12,-33 0,-33 C12,-33 17,-22 17,0 C10,4.5 -10,4.5 -17,0Z",fill:dark?"url(#i3sphD)":"url(#i3sph)",stroke:"rgba(0,0,0,.4)","stroke-width":.7},q);
  if(dark){
    el("path",{d:"M-15,-36 C-17,-62 17,-62 15,-36 C12,-30 -12,-30 -15,-36Z",fill:"url(#i3sphD)",stroke:"rgba(0,0,0,.5)","stroke-width":.7},q);
    el("ellipse",{cx:0,cy:-42,rx:8.5,ry:9,fill:"#040506"},q);
    el("rect",{x:-6,y:-44,width:4,height:2,rx:1,fill:acc,filter:"url(#i3glow)"},q);
    el("rect",{x:2,y:-44,width:4,height:2,rx:1,fill:acc,filter:"url(#i3glow)"},q);
  } else {
    el("circle",{cx:0,cy:-44,r:11,fill:"url(#i3sph)",stroke:"rgba(0,0,0,.35)","stroke-width":.7},q);
    el("path",{d:"M-9,-24 Q0,-19 9,-24",fill:"none",stroke:acc,"stroke-width":2.2,"stroke-linecap":"round",filter:"url(#i3glow)"},q);
  }
}
function user(g,k,acc){ pad(g,acc,40,18,2); figure(g,0,0,1.05,k==="bad",acc); }
function users(g,k,acc){ pad(g,acc,56,24,2); figure(g,-24,-8,.82,k==="bad",acc); figure(g,24,-8,.82,k==="bad",acc); figure(g,0,4,1,k==="bad",acc); }
function hacker(g,k,acc){ pad(g,ACC.bad,42,19,2); figure(g,0,0,1.05,true,ACC.bad); }
function cloud(g,k,acc){
  pad(g,acc,54,22,10);
  el("ellipse",{cx:2,cy:-4,rx:40,ry:9,fill:acc,opacity:.18,filter:"url(#i3blur)"},g);
  const c=el("g",{filter:"url(#i3soft)"},g);
  [[-22,-24,15],[22,-22,14],[-4,-34,20],[10,-30,16]].forEach(([cx,cy,r])=>el("circle",{cx,cy,r,fill:"url(#i3cloud)"},c));
  el("rect",{x:-37,y:-28,width:73,height:18,rx:9,fill:"url(#i3cloud)"},c);
  el("path",{d:"M-28,-12 H28",stroke:acc,"stroke-width":1.6,opacity:.8,filter:"url(#i3glow)"},g);
}
function globe(g,k,acc){
  const rim=k==="bad"?ACC.bad:"#6fb2ff";
  pad(g,rim,46,19,24);
  el("circle",{cx:0,cy:-10,r:39,fill:rim,opacity:.35,filter:"url(#i3blur)"},g);
  el("circle",{cx:0,cy:-10,r:36,fill:k==="bad"?"url(#i3globeR)":"url(#i3globe)",stroke:rim,"stroke-width":1.6},g);
  const s=`stroke:${rim};stroke-opacity:.35;fill:none;stroke-width:1`;
  [[36,9],[33,20],[36,0.1]].forEach(([rx,ry])=>el("ellipse",{cx:0,cy:-10,rx,ry,style:s},g));
  [12,24].forEach(rx=>el("ellipse",{cx:0,cy:-10,rx,ry:36,style:s},g));
  [[-12,-20],[8,-2],[18,-22],[-20,2],[2,-30],[-4,8]].forEach(([x,y])=>el("circle",{cx:x,cy:y,r:1.3,fill:"#ffcf5a",filter:"url(#i3glow)"},g));
  el("ellipse",{cx:-12,cy:-26,rx:14,ry:8,fill:"#fff",opacity:.12},g);
}
function wall(g,k,acc){
  pad(g,acc,58,26,4);
  box(g,-40,-9,0,80,18,40,MAT.dark);
  const f=faceL(g,-40,9,40); el("rect",{x:0,y:0,width:80,height:40,fill:"url(#i3brick)"},f);
  const r=faceR(g,40,9,40); el("rect",{x:0,y:0,width:18,height:40,fill:"url(#i3brick)",opacity:.6},r);
  const t=faceT(g,-40,-9,40); el("rect",{x:0,y:0,width:80,height:18,fill:acc,opacity:.55,filter:"url(#i3glow)"},t);
  el("polyline",{points:pts([[-40,9,40],[40,9,40]]),stroke:acc,"stroke-width":2,filter:"url(#i3glow)"},g);
}
function router(g,k,acc){
  pad(g,acc,50,22,4);
  box(g,-30,-20,0,60,40,12,matFor(k));
  [[-20,-14],[20,-14]].forEach(([x,y])=>{ const a=P(x,y,12), b=P(x,y,44); el("line",{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:"#cfd6de","stroke-width":2.4,"stroke-linecap":"round"},g); led(g,b[0],b[1],acc,2.6); });
  const f=faceL(g,-30,20,12); for(let i=0;i<5;i++) led(f,10+i*8,6,i<4?acc:"#3fd68a",1.5);
  const t=faceT(g,-30,-20,12); el("rect",{x:8,y:8,width:44,height:24,rx:2,fill:"url(#i3vent)",opacity:.8},t);
}
function building(g,k,acc){
  pad(g,acc,46,20,4);
  box(g,-24,-24,0,48,48,50,matFor(k));
  const L=faceL(g,-24,24,50), R=faceR(g,24,24,50);
  [L,R].forEach((f,fi)=>{ for(let r=0;r<6;r++) for(let c=0;c<4;c++){ const lit=((r*7+c*3+fi)%5)<2; el("rect",{x:4+c*11,y:4+r*7.6,width:7,height:4.4,rx:.6,fill:lit?acc:"#1b2128",opacity:lit?.85:.9},f);} });
  const t=faceT(g,-24,-24,50); el("rect",{x:14,y:14,width:20,height:20,rx:2,fill:"rgba(0,0,0,.18)"},t);
}
function pkg(g,k,acc){
  pad(g,acc,46,20,4);
  box(g,-26,-26,0,52,52,40,k==="bad"?MAT.dark:MAT.metal);
  const t=faceT(g,-26,-26,40); el("rect",{x:22,y:0,width:8,height:52,fill:acc,opacity:.85},t);
  const L=faceL(g,-26,26,40); el("rect",{x:22,y:0,width:8,height:40,fill:acc,opacity:.75},L);
  if(k==="bad"){ const R=faceR(g,26,26,40); el("path",{d:"M26,10 L36,28 H16Z",fill:"none",stroke:acc,"stroke-width":2.2,"stroke-linejoin":"round"},R); el("path",{d:"M26,16v6M26,25v.5",stroke:acc,"stroke-width":2.2,"stroke-linecap":"round"},R); }
}
function chip(g,k,acc){
  pad(g,acc,50,22,4);
  box(g,-30,-30,0,60,60,8,MAT.dark);
  const L=faceL(g,-30,30,8), R=faceR(g,30,30,8);
  for(let i=0;i<7;i++){ el("rect",{x:4+i*8,y:2,width:3,height:6,fill:"#c9d1da"},L); el("rect",{x:4+i*8,y:2,width:3,height:6,fill:"#9aa3ad"},R); }
  const t=faceT(g,-30,-30,8);
  el("rect",{x:14,y:14,width:32,height:32,rx:3,fill:"#20262d",stroke:"rgba(255,255,255,.25)"},t);
  el("rect",{x:21,y:21,width:18,height:18,rx:2,fill:acc,opacity:.9,filter:"url(#i3glow)"},t);
}
function mail(g,k,acc){
  pad(g,acc,50,22,6);
  box(g,-28,-20,4,56,40,4,MAT.metal); box(g,-30,-22,12,56,40,4,MAT.metal);
  const t=faceT(g,-30,-22,16);
  el("path",{d:"M0,0 L28,22 L56,0",fill:"none",stroke:"rgba(0,0,0,.35)","stroke-width":1.4},t);
  el("path",{d:"M0,40 L22,20 M56,40 L34,20",fill:"none",stroke:"rgba(0,0,0,.18)","stroke-width":1},t);
  el("circle",{cx:28,cy:22,r:4.5,fill:acc,filter:"url(#i3glow)"},t);
}
function doc(g,k,acc){
  pad(g,acc,48,21,6);
  [0,5,10].forEach((z,i)=>box(g,-22-i*2,-28+i*2,z,44,56,3,MAT.metal));
  const t=faceT(g,-26,-24,13);
  el("rect",{x:5,y:5,width:34,height:5,rx:1.5,fill:acc,opacity:.9},t);
  for(let i=0;i<6;i++) el("rect",{x:5,y:15+i*6,width:i%3===2?20:32,height:2.4,rx:1,fill:"#5a636d",opacity:.55},t);
}
function card(g,k,acc,isId){
  pad(g,acc,50,22,6);
  box(g,-30,-20,8,60,40,3,k==="bad"?MAT.dark:MAT.metal);
  const t=faceT(g,-30,-20,11);
  if(isId){ el("circle",{cx:16,cy:16,r:8,fill:acc,opacity:.85},t); el("rect",{x:8,y:28,width:16,height:4,rx:2,fill:acc,opacity:.6},t);
    [8,15,22].forEach((y,i)=>el("rect",{x:30,y,width:i?18:24,height:3,rx:1.4,fill:"#5a636d",opacity:.6},t)); }
  else { el("rect",{x:0,y:8,width:60,height:7,fill:"#20262d"},t); el("rect",{x:8,y:22,width:10,height:8,rx:1.5,fill:"#ffcf5a"},t);
    el("rect",{x:24,y:30,width:28,height:3,rx:1.4,fill:acc,opacity:.85},t); }
}
function panel(g,k,acc,mode){
  pad(g,acc,54,23,6);
  box(g,-20,-10,0,40,20,4,MAT.metal);
  box(g,-38,-2,4,76,4,50,MAT.glass);
  const s=faceL(g,-38,2,54);
  el("rect",{x:0,y:0,width:76,height:9,fill:"rgba(255,255,255,.07)"},s);
  ["#ff5f57","#febc2e","#28c840"].forEach((c,i)=>el("circle",{cx:5+i*5,cy:4.5,r:1.6,fill:c},s));
  if(mode==="chart"){ [14,24,18,32,28,38].forEach((h,i)=>el("rect",{x:8+i*10.5,y:46-h,width:7,height:h,rx:1,fill:acc,opacity:.45+i*.09},s)); }
  else { [[6,16,40,1],[6,23,28,0],[10,30,46,0],[10,37,22,1],[6,44,34,0]].forEach(([x,y,w,hl])=>el("rect",{x,y,width:w,height:2.8,rx:1.3,fill:hl?acc:"#cfd8e2",opacity:hl?.95:.5},s)); }
  el("rect",{x:0,y:0,width:76,height:50,fill:"url(#i3gloss)"},s);
}
function lock(g,k,acc,open){
  pad(g,acc,46,20,4);
  const sh=open?"M-12,-30 V-50 A12,12 0 0 1 12,-50 V-44":"M-12,-30 V-44 A12,12 0 0 1 12,-44 V-30";
  const T=open?"translate(6,-6)":"";
  el("path",{d:sh,transform:T,fill:"none",stroke:"#4b525b","stroke-width":8,"stroke-linecap":"round"},g);
  el("path",{d:sh,transform:T,fill:"none",stroke:"url(#i3shk)","stroke-width":5.5,"stroke-linecap":"round"},g);
  box(g,-18,-8,0,36,16,30,k==="key"?{t:"url(#i3tg)",l:"url(#i3lg)",r:"url(#i3rg)"}:MAT.metal);
  const f=faceL(g,-18,8,30);
  el("circle",{cx:18,cy:12,r:3.6,fill:"#14181d"},f); el("rect",{x:16.8,y:13,width:2.4,height:8,rx:1,fill:"#14181d"},f);
  el("rect",{x:0,y:26,width:36,height:1.6,fill:acc,opacity:.9},f);
}
function shield(g,k,acc){
  pad(g,acc,44,19,6);
  const S="M0,-50 L-28,-39 V-18 C-28,2 -14,14 0,20 C14,14 28,2 28,-18 V-39 Z";
  for(let i=6;i>0;i--) el("path",{d:S,transform:`translate(${i*1.1},${i*.7})`,fill:i>3?"#1a1f25":"#2b323a"},g);
  el("path",{d:S,fill:"url(#i3shd)",stroke:acc,"stroke-width":1.6},g);
  el("path",{d:"M0,-44 L-22,-35.5 V-18 C-22,-2 -11,8 0,13Z",fill:"#fff",opacity:.14},g);
  el("path",{d:"M-11,-16 L-3,-8 L12,-26",fill:"none",stroke:acc,"stroke-width":4.5,"stroke-linecap":"round","stroke-linejoin":"round",filter:"url(#i3glow)"},g);
}
function emblem(g,k,acc,icon,IC){
  pad(g,acc,46,20,6);
  cyl(g,-6,10,34,15,"url(#i3cyl)","url(#i3ctop)");
  el("path",{d:"M-34,0 A34,15 0 0 0 34,0",fill:"none",stroke:acc,"stroke-width":1.4,opacity:.85,filter:"url(#i3glow)"},g);
  el("ellipse",{cx:0,cy:-8,rx:22,ry:8,fill:acc,opacity:.35,filter:"url(#i3blur)"},g);
  const body=IC[icon]||IC.box;
  for(let i=5;i>0;i--){ const e=el("g",{transform:`translate(${-24+i*.6},${-64+i*.6}) scale(2)`,fill:"none",stroke:"#0b0f14","stroke-width":2.6,"stroke-linecap":"round","stroke-linejoin":"round",opacity:.9},g); e.innerHTML=body; }
  const top=el("g",{transform:"translate(-24,-64) scale(2)",fill:"none",stroke:acc,"stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round",filter:"url(#i3glow)"},g); top.innerHTML=body;
}

const MODELS={server,db,backup:db,laptop,phone,user,users,hacker,cloud,globe,wall,router,building,box:pkg,cpu:chip,mail,
  file:doc,list:doc,ticket:doc,book:doc,card,id:(g,k,a)=>card(g,k,a,true),code:panel,api:panel,slides:panel,chart:(g,k,a)=>panel(g,k,a,"chart"),
  lock,unlock:(g,k,a)=>lock(g,k,a,true),shield};

/* ---------- public API ---------- */
function grad(defs,id,stops,a){ const g=el(a&&a.r?"radialGradient":"linearGradient",Object.assign({id},a&&a.r?{cx:a.cx||"35%",cy:a.cy||"30%",r:a.r}:{x1:a?.x1||0,y1:a?.y1||0,x2:a?.x2??0,y2:a?.y2??1}),defs);
  stops.forEach(([o,c,op])=>el("stop",{offset:o,"stop-color":c,"stop-opacity":op==null?1:op},g)); return g; }
function defs(d){
  grad(d,"i3t",[[0,"#f7f9fb"],[1,"#c3cad2"]],{x2:1,y2:1});
  grad(d,"i3l",[[0,"#c6ccd3"],[1,"#959da6"]]);
  grad(d,"i3r",[[0,"#8a929b"],[1,"#636b74"]]);
  grad(d,"i3td",[[0,"#5a6069"],[1,"#33383f"]],{x2:1,y2:1});
  grad(d,"i3ld",[[0,"#363b42"],[1,"#24282d"]]);
  grad(d,"i3rd",[[0,"#24282d"],[1,"#16191c"]]);
  grad(d,"i3tg",[[0,"#ffe6a6"],[1,"#d9a640"]],{x2:1,y2:1});
  grad(d,"i3lg",[[0,"#d8a443"],[1,"#a87721"]]);
  grad(d,"i3rg",[[0,"#9a6c1d"],[1,"#714d12"]]);
  grad(d,"i3cyl",[[0,"#6d757e"],[.32,"#eef2f5"],[.62,"#b9c0c8"],[1,"#5d656e"]],{x2:1,y2:0});
  grad(d,"i3ctop",[[0,"#ffffff"],[1,"#bfc6ce"]],{x2:1,y2:1});
  grad(d,"i3shk",[[0,"#f2f5f8"],[1,"#8b939c"]],{x2:1,y2:0});
  grad(d,"i3shd",[[0,"#e9edf1"],[1,"#8e969f"]],{x2:1,y2:1});
  grad(d,"i3gloss",[[0,"#fff",.16],[.45,"#fff",0],[1,"#fff",0]],{x2:1,y2:1});
  grad(d,"i3sph",[[0,"#ffffff"],[.55,"#c8cfd7"],[1,"#7b838c"]],{r:"75%"});
  grad(d,"i3sphD",[[0,"#5b616a"],[.6,"#2a2e34"],[1,"#121417"]],{r:"75%"});
  grad(d,"i3cloud",[[0,"#ffffff"],[1,"#c4ccd6"]],{r:"80%",cy:"20%"});
  grad(d,"i3globe",[[0,"#2f6fd0"],[.6,"#0f2c5c"],[1,"#061428"]],{r:"80%",cx:"38%",cy:"32%"});
  grad(d,"i3globeR",[[0,"#c0443c"],[.6,"#4d1512"],[1,"#1a0605"]],{r:"80%",cx:"38%",cy:"32%"});
  grad(d,"i3bg",[[0,"#1d232b"],[.55,"#0d1116"],[1,"#06080a"]],{r:"75%",cx:"50%",cy:"38%"});
  const pv=el("pattern",{id:"i3vent",width:3,height:3,patternUnits:"userSpaceOnUse"},d); el("rect",{width:3,height:3,fill:"#4c545d"},pv); el("rect",{width:3,height:1.3,fill:"#2a3036"},pv);
  const pk=el("pattern",{id:"i3keys",width:4.4,height:4,patternUnits:"userSpaceOnUse"},d); el("rect",{width:4.4,height:4,fill:"#2a3037"},pk); el("rect",{x:.5,y:.5,width:3.4,height:3,rx:.6,fill:"#4a525b"},pk);
  const pb=el("pattern",{id:"i3brick",width:16,height:10,patternUnits:"userSpaceOnUse"},d); el("rect",{width:16,height:10,fill:"#5a2c22"},pb);
  el("path",{d:"M0,0.5H16M0,5.5H16M8,0.5V5.5M0,5.5V10M16,5.5V10",stroke:"#2a1410","stroke-width":1},pb); el("rect",{x:1,y:1.2,width:6,height:3.6,fill:"#7a3a2a",opacity:.6},pb);
  const fb=el("filter",{id:"i3blur",x:"-50%",y:"-50%",width:"200%",height:"200%"},d); el("feGaussianBlur",{stdDeviation:5},fb);
  const fs=el("filter",{id:"i3soft",x:"-20%",y:"-20%",width:"140%",height:"140%"},d); el("feDropShadow",{dx:0,dy:2,stdDeviation:1.5,"flood-color":"#000","flood-opacity":.5},fs);
  const fg=el("filter",{id:"i3glow",x:"-100%",y:"-100%",width:"300%",height:"300%"},d); el("feGaussianBlur",{in:"SourceGraphic",stdDeviation:2.2,result:"b"},fg);
  const mg=el("feMerge",{},fg); el("feMergeNode",{in:"b"},mg); el("feMergeNode",{in:"SourceGraphic"},mg);
}
function stage(svg,d){
  defs(d);
  const g=el("g",{stroke:"#ffffff","stroke-opacity":.045,"stroke-width":1},svg);
  for(let i=-700;i<=1700;i+=56){ el("line",{x1:i,y1:-20,x2:i-1200*C,y2:-20+600},g); el("line",{x1:i-1000,y1:-20,x2:i-1000+1200*C,y2:-20+600},g); }
}
function node(g,icon,kind,IC){
  const acc=ACC[kind]||ACC.sys, m=el("g",{class:"m3"},g);
  (MODELS[icon]||((gg,k,a)=>emblem(gg,k,a,icon,IC)))(m,kind,acc);
  try{ const b=m.getBBox(); if(b.width>0){ const s=Math.min(1.12,112/b.width,100/b.height); m.setAttribute("transform",`translate(${(-(b.x+b.width/2)*s).toFixed(1)},${(-(b.y+b.height/2)*s-1).toFixed(1)}) scale(${s.toFixed(3)})`);} }catch(e){}
  return m;
}
window.ISO3D={stage,node,ACC};
})();
