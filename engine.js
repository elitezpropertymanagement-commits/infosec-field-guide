/* InfoSec Field Guide engine: routing, course rail, animated diagram stage, step panel, deep dives, practice, lab, cheatsheets, playbooks. */
(function(){
"use strict";
const COURSE = window.COURSE || [];
const LAYERS = window.LAYERS || [];
const ALL = [];
COURSE.sort((a,b)=>a.num-b.num).forEach(c=>c.lessons.forEach((l,i)=>{l.chapter=c;l.idx=i;l.g=ALL.length;ALL.push(l);}));
const byId = Object.fromEntries(ALL.map(l=>[l.id,l]));
const $ = (s,r=document)=>r.querySelector(s);
const esc = s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const md = s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`(.+?)`/g,"<code>$1</code>");
const paras = b=>(Array.isArray(b)?b:String(b||"").split(/\n\n/)).filter(Boolean).map(p=>`<p>${md(p)}</p>`).join("");
const NS="http://www.w3.org/2000/svg";

/* ---------- storage ---------- */
const store = {
  get(k,d){try{const v=localStorage.getItem("did2:"+k);return v?JSON.parse(v):d;}catch(e){return d;}},
  set(k,v){try{localStorage.setItem("did2:"+k,JSON.stringify(v));}catch(e){}}
};
const prog = store.get("prog",{done:{},quiz:{}});
const saveProg = ()=>store.set("prog",prog);

/* ---------- icons ---------- */
const IC = {
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5c2.4.6 4 2.4 4 5.5"/>',
laptop:'<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>',
phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
server:'<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01"/>',
db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
cloud:'<path d="M7 18a5 5 0 1 1 1-9.9A6 6 0 0 1 19.5 10 4 4 0 0 1 18 18z"/>',
globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
router:'<rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 16.5h.01M11 16.5h.01M12 13V9M8 6a6 6 0 0 1 8 0M5.5 3.5a9.5 9.5 0 0 1 13 0"/>',
wall:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.6h18M9 4v5.3M15 4v5.3M6 9.3v5.3M12 9.3v5.3M18 9.3v5.3M9 14.6V20M15 14.6V20"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
unlock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.5-2"/>',
key:'<circle cx="7.5" cy="15.5" r="4.5"/><path d="M10.7 12.3 20 3M16 7l3 3M14 9l2 2"/>',
shield:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
hacker:'<path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5"/><path d="M5 10a7 7 0 0 1 14 0v1.5H5z"/><path d="M9 8.5h.01M15 8.5h.01"/>',
mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M8 13h8M8 17h6"/>',
eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
bug:'<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9 8a3 3 0 0 1 6 0M12 12v8M3 13h4M17 13h4M4 7l3 2M20 7l-3 2M4 19l3-2M20 19l-3-2"/>',
gear:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
id:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16c.6-1.6 1.9-2.4 3.5-2.4s2.9.8 3.5 2.4M14 10h4M14 13.5h3"/>',
building:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
code:'<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
box:'<path d="M12 2 3 7v10l9 5 9-5V7z"/><path d="M3 7l9 5 9-5M12 12v10"/>',
chart:'<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><path d="M12 19.5h.01"/>',
alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
cpu:'<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
book:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
card:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
backup:'<rect x="3" y="4" width="18" height="5" rx="1"/><path d="M5 9v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
ticket:'<path d="M3 7a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v3a2 2 0 0 0 0 4v3a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-3a2 2 0 0 0 0-4z"/><path d="M9 9h6M9 15h6"/>',
clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
check:'<path d="m5 12 5 5 9-10"/>',
x:'<path d="M6 6l12 12M18 6 6 18"/>',
list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
flag:'<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
scale:'<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/>',
target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
api:'<path d="M4 7h16v10H4z"/><path d="M8 11h.01M12 11h.01M16 11h.01M8 20h8"/>',
cookie:'<path d="M21 12a9 9 0 1 1-9-9 3 3 0 0 0 3 3 3 3 0 0 0 3 3 3 3 0 0 0 3 3z"/><path d="M8.5 10.5h.01M12 15h.01M15.5 13.5h.01M9 16h.01"/>',
slides:'<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>',
speaker:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
mute:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9 5 6M22 9l-5 6"/>',
play:'<path d="M7 4l13 8-13 8z"/>',
pausei:'<path d="M8 5v14M16 5v14"/>',
fingerprint:'<path d="M12 11v3a8 8 0 0 1-2 5M8 8.5a5 5 0 0 1 9 3v1a12 12 0 0 1-1 5M5 11a7 7 0 0 1 1.3-4M4 16a11 11 0 0 0 1-4M17.5 4.5A9 9 0 0 1 21 12"/>'
};
const ico = (n,cls="i")=>`<svg class="${cls}" viewBox="0 0 24 24">${IC[n]||IC.box}</svg>`;

/* ---------- routing ---------- */
let view="learn", cur=null, stepI=0;
function route(){
  const h=decodeURIComponent(location.hash.slice(1));
  if(h.startsWith("l-") && byId[h.slice(2)]){ openLesson(h.slice(2)); return; }
  if(h.startsWith("pb-")&&(window.PLAYBOOKS||[]).some(p=>p.id===h.slice(3))){ showView("playbooks"); viewPlaybook(h.slice(3)); return; }
  const v=h==="careers"?"playbooks":["learn","practice","lab","cheatsheets","playbooks","tools"].includes(h)?h:"learn";
  showView(v);
}
function go(h){ if(location.hash.slice(1)===h) route(); else location.hash=h; }
window.addEventListener("hashchange",route);

function setNav(v){ if(v==="tools") v="playbooks"; document.querySelectorAll(".nav button").forEach(b=>b.setAttribute("aria-current",b.dataset.view===v?"page":"false"));}
document.querySelectorAll(".nav button").forEach(b=>b.onclick=()=>{closeDrawer();go(b.dataset.view);});
$("#brandBtn").onclick=()=>go("learn");

/* ---------- rail ---------- */
const openCh = new Set(store.get("openCh",[1]));
function renderRail(){
  const el=$("#courseList");
  el.innerHTML=`<div class="course-h">Course <span>${ALL.length} lessons</span></div>`+COURSE.map(c=>{
    const d=c.lessons.filter(l=>prog.done[l.id]).length;
    const open=openCh.has(c.num)||(cur&&cur.chapter===c);
    return `<div class="ch${open?" open":""}" data-ch="${c.num}">
      <button class="ch-btn" aria-expanded="${open}"><svg class="i chev" viewBox="0 0 24 24"><path d="m9 6 6 6-6 6"/></svg><i class="ch-sw" style="background:var(--${c.color}-soft)"></i><span class="ch-name">${String(c.num).padStart(2,"0")}. ${esc(c.title)}</span><span class="ch-count">${d}/${c.lessons.length}</span></button>
      <div class="ch-list">${c.lessons.map(l=>`<button class="ls-btn" data-id="${l.id}" aria-current="${cur&&cur.id===l.id}"><i class="ls-dot${prog.done[l.id]?" done":""}"></i>${esc(l.title)}</button>`).join("")}</div></div>`;
  }).join("");
  el.querySelectorAll(".ch-btn").forEach(b=>b.onclick=()=>{
    const ch=b.parentElement, n=+ch.dataset.ch; ch.classList.toggle("open");
    ch.classList.contains("open")?openCh.add(n):openCh.delete(n); b.setAttribute("aria-expanded",ch.classList.contains("open"));
    store.set("openCh",[...openCh]);
  });
  el.querySelectorAll(".ls-btn").forEach(b=>b.onclick=()=>{closeDrawer();go("l-"+b.dataset.id);});
  const n=Object.keys(prog.done).filter(k=>byId[k]).length;
  $("#progTxt").textContent=`${n} / ${ALL.length}`;
  $("#progBar").style.width=(n/ALL.length*100)+"%";
}
function closeDrawer(){document.body.classList.remove("drawer");}
$("#menuBtn").onclick=()=>document.body.classList.toggle("drawer");
$("#drawerBg").onclick=closeDrawer;

/* ---------- theme ---------- */
$("#themeBtn").onclick=()=>{
  const r=document.documentElement;
  const dark = r.dataset.theme ? r.dataset.theme==="dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  r.dataset.theme = dark?"light":"dark"; store.set("theme",r.dataset.theme);
};
{const t=store.get("theme",null); if(t) document.documentElement.dataset.theme=t;}

/* ---------- lesson steps ---------- */
function stepsOf(l){
  if(l._steps) return l._steps;
  if(window.DGLayout) DGLayout.normalize(l);
  const s=l.steps.map(x=>Object.assign({kind:"teach"},x));
  if(l.work) s.push(Object.assign({kind:"work",n:"At work",tag:"work"},l.work));
  if(l.try) s.push(Object.assign({kind:"try",n:"Try it",tag:"try"},l.try));
  if(l.quiz) s.push({kind:"quiz",n:"Test",tag:"test",h:"Check what you know"});
  s.push({kind:"recap",n:"Recap",tag:"recap",h:"Recap"});
  // inherit diagram state
  let last={show:null,flow:[],badge:{},m:null,dim:"",alarm:"",zones:null};
  s.forEach(st=>{
    ["show","flow","badge","m","dim","alarm"].forEach(k=>{ if(st[k]===undefined) st[k]=last[k]; });
    last=st;
  });
  return (l._steps=s);
}
const TAGTXT={problem:"Problem",concept:"Concept",how:"How it works",solution:"Solution",work:"At work",try:"Try it",test:"Test",recap:"Recap"};
const TAGCLS={problem:"problem",concept:"concept",how:"how",solution:"solution",work:"work",try:"try",test:"test",recap:"recap"};
const LV={Beginner:"lv-b",Intermediate:"lv-i",Advanced:"lv-a"};

function openLesson(id){
  const l=byId[id]; if(!l) return;
  const changed = cur!==l;
  cur=l; view="lesson"; setNav("learn");
  if(changed){ stepI=Math.min(store.get("step:"+id,0), stepsOf(l).length-1); prevShown=new Set(); }
  openCh.add(l.chapter.num);
  renderRail(); renderLesson(); window.scrollTo({top:0});
  store.set("last",id);
}

function renderLesson(){
  const l=cur, S=stepsOf(l), c=l.chapter;
  const lg=(l.legend||"a:request g:response r:attack x:blocked").split(/\s(?=\w:)/).map(p=>[p[0],p.slice(2)]);
  const legNames={a:"#f7b731",g:"var(--green)",r:"var(--red)",x:"var(--red-soft)",k:"var(--amber)",v:"var(--violet)"};
  $("#main").innerHTML=`
  <div class="lesson">
    <div>
      <section class="card stagecard">
        <div class="crumb">${String(c.num).padStart(2,"0")}. ${esc(c.title)} / Lesson ${l.idx+1} of ${c.lessons.length}</div>
        <div class="lhead"><h1>${esc(l.title)}</h1>
          <div class="chips"><span class="chip">${l.min||8} min</span><span class="chip ${LV[l.level]||""}">${l.level}</span><span class="chip t">${S.length} steps</span></div></div>
        <p class="lsub">${md(l.sub)}</p>
        <div class="stage">
          <div class="hud" id="hud"></div>
          <div class="stage-top"><div class="metrics" id="metrics"></div>
            <div class="ctl"><button class="btn" id="voiceBtn" title="Voice notes (V)"></button><button class="btn" id="slidesBtn" title="Slides mode (F)">${ico("slides")}Slides</button><button class="btn" id="replay" title="Replay (R)">${ico("clock")}Replay</button><button class="btn" id="pause" title="Pause (Space)"></button></div></div>
          <div class="svgwrap"><svg class="diagram" id="dg" viewBox="0 -20 1000 600" role="img" aria-label="Animated diagram for this step"></svg></div>
          <div class="swipe">Swipe sideways to see the whole diagram</div><div class="legend">${lg.map(([k,t])=>`<span><i style="background:${legNames[k]}"></i>${esc(t)}</span>`).join("")}</div>
        </div>
      </section>
      <section class="card stepper"><div class="stepper-h">In this lesson <span id="stepOf"></span></div><div class="steps" id="steps"></div></section>
      ${deepCard(l)}
    </div>
    <div class="side">
      <section class="card panel" id="panel" aria-live="polite"></section>
      <section class="card learn"><h3>You'll learn</h3><ul id="learn"></ul></section>
    </div>
  </div>`;
  $("#steps").innerHTML=S.map((s,i)=>`<button class="st${s.kind!=="teach"?" sp":""}" data-i="${i}"><b>${i+1}</b>${esc(s.n)}</button>`).join("");
  $("#steps").querySelectorAll(".st").forEach(b=>b.onclick=()=>setStep(+b.dataset.i));
  $("#replay").onclick=replay; $("#pause").onclick=togglePause;
  $("#voiceBtn").onclick=toggleVoice; $("#slidesBtn").onclick=()=>setSlides(!document.body.classList.contains("slides"));
  setVoiceBtn(); wireDeep(l);
  setStep(stepI,true);
  requestAnimationFrame(()=>{const sw=$(".svgwrap"); if(sw) sw.scrollLeft=(sw.scrollWidth-sw.clientWidth)/2;});
}


/* ---------- deep dive (reading column) ---------- */
function deepCard(l){ const d=(window.DEEP||{})[l.id]; if(!d) return "";
  const tabs=[["how","How it works"],["wf","Workflow at work"],["tools","Tools"]]; if(d.latest) tabs.push(["latest","Latest data"]);
  return `<section class="card deep" id="deep"><div class="stepper-h" style="margin-bottom:10px">Read deeper</div><div class="deep-tabs" role="tablist">${tabs.map(([k,t],i)=>`<button role="tab" data-k="${k}" aria-pressed="${i?"false":"true"}">${t}</button>`).join("")}</div><div class="deep-body" id="deepBody"></div></section>`; }
function deepBody(d,k){
  if(k==="how") return paras(d.how)+(d.latest?`<div class="latest"><b>Latest:</b> ${md(d.latest[0])} <a href="${d.latest[2]}" target="_blank" rel="noopener">${esc(d.latest[1])} ↗</a></div>`:"");
  if(k==="wf") return `<p class="muted" style="font-size:13.5px">How this usually runs on the job:</p><ol>${d.wf.map(x=>`<li><span>${md(x)}</span></li>`).join("")}</ol>`;
  if(k==="tools") return `<div class="tool-grid">${d.tools.map(t=>`<div><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join("")}</div><p class="muted" style="font-size:12.5px;margin-top:10px">More in <a href="#tools">the tools directory</a>.</p>`;
  return `<div class="latest">${md(d.latest[0])}<br><a href="${d.latest[2]}" target="_blank" rel="noopener">Source: ${esc(d.latest[1])} ↗</a></div>`; }
function wireDeep(l){ const d=(window.DEEP||{})[l.id]; const box=$("#deep"); if(!d||!box) return;
  const set=k=>{ box.querySelectorAll(".deep-tabs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===k?"true":"false")); $("#deepBody").innerHTML=deepBody(d,k); };
  box.querySelectorAll(".deep-tabs button").forEach(b=>b.onclick=()=>set(b.dataset.k)); set("how"); }

let tryPick=null;
function setStep(i,first){
  const S=stepsOf(cur); stepI=Math.max(0,Math.min(S.length-1,i)); store.set("step:"+cur.id,stepI);
  tryPick=null;
  const s=S[stepI];
  document.querySelectorAll(".st").forEach((b,j)=>{b.className="st"+(S[j].kind!=="teach"?" sp":"")+(j<stepI?" past":j===stepI?" cur":"");});
  const cb=document.querySelector(".st.cur"); if(cb&&!first) cb.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"});
  $("#stepOf").textContent=`Step ${stepI+1} of ${S.length}`;
  renderPanel(s,S);
  drawDiagram(s);
  renderLearn();
  playVoice(s);
  updateSlidebar();
  if(s.kind==="recap" && !prog.done[cur.id]){prog.done[cur.id]=Date.now();saveProg();renderRail();}
}
function renderLearn(){
  const S=stepsOf(cur), L=cur.learn||[];
  $("#learn").innerHTML=L.map((t,i)=>{const on=stepI>=Math.floor((i+1)*(S.length-1)/L.length)-1||prog.done[cur.id];return `<li class="${on?"on":""}"><i></i>${md(t)}</li>`;}).join("");
}

function keyBox(k){ if(!k) return ""; const [type,txt]=Array.isArray(k)?k:["idea",k];
  const T={idea:["Key idea","target"],watch:["Watch out","alert"],tip:["Good to know","check"]}[type]||["Key idea","target"];
  return `<div class="keybox ${type}"><span class="kb-i">${ico(T[1])}</span><div><b>${T[0]}</b>${md(txt)}</div></div>`;}

function renderPanel(s,S){
  const p=$("#panel"); const nextS=S[stepI+1];
  let body="";
  if(s.kind==="teach"){
    body=paras(s.b)+keyBox(s.key)+(s.ch?`<div class="changed"><h4>WHAT CHANGED</h4>${s.ch.map(x=>{const c=x[0]==="+"?"p":x[0]==="-"?"m":"t";return `<div><span class="${c}">${x[0]==="+"?"+":x[0]==="-"?"−":"~"}</span><span>${md(x.slice(1).trim())}</span></div>`;}).join("")}</div>`:"");
  } else if(s.kind==="work"){
    body=`<div class="role">${ico("id")}On the job: ${esc(s.role)}</div>`+paras(s.b)+
      (s.tasks?`<div class="ticket"><div class="th"><span>${esc(s.ticket||"TICKET")}</span><span>${esc(s.prio||"P2")}</span></div><ol>${s.tasks.map(t=>`<li>${md(t)}</li>`).join("")}</ol></div>`:"")+keyBox(s.key);
  } else if(s.kind==="try"){
    body=paras(s.b)+`<div class="opts" id="tryOpts">${s.opts.map((o,i)=>`<button class="opt" data-i="${i}"><span class="ol">${"ABCD"[i]}</span><span>${md(o[0])}</span></button>`).join("")}</div><div id="tryFb"></div>`;
  } else if(s.kind==="quiz"){
    const best=prog.quiz[cur.id];
    body=`<p class="muted" style="margin:0 0 8px;font-size:13.5px">${cur.quiz.length} questions. Pick an answer to see why it is right or wrong.${best!=null?` Your best: ${best}/${cur.quiz.length}.`:""}</p><div id="quiz">${cur.quiz.map((q,qi)=>`<div class="q" data-q="${qi}"><p>${qi+1}. ${md(q[0])}</p><div class="opts">${q[1].map((o,i)=>`<button class="opt" data-i="${i}"><span class="ol">${"ABCD"[i]}</span><span>${md(o)}</span></button>`).join("")}</div><div class="qfb"></div></div>`).join("")}</div><div id="qscore"></div>`;
  } else {
    const nl=ALL[cur.g+1];
    body=`<div class="recap"><ul>${(cur.learn||[]).map(t=>`<li>${md(t)}</li>`).join("")}</ul></div>`+keyBox(["idea",cur.takeaway||"Security is layers. Each control here buys time and visibility when another one fails."])+
      (nl?`<button class="nextup" id="nextLesson" style="width:100%;text-align:left"><small>Coming up${nl.chapter!==cur.chapter?" · new chapter":""}</small><b>${esc(nl.title)}</b><span class="muted" style="font-size:13px">${md(nl.sub)}</span></button>`:`<div class="nextup"><small>Course complete</small><b>You finished every lesson.</b><span class="muted" style="font-size:13px">Try the Security Lab or a mixed Practice drill next.</span></div>`);
  }
  const vf=voiceFile(s);
  p.innerHTML=`<div class="ph"><span>STEP ${stepI+1} / ${S.length}</span><span class="tag ${TAGCLS[s.tag]||"concept"}">${TAGTXT[s.tag]||s.tag}</span></div>
    <h2>${md(s.h)}</h2>${vf?`<div class="vn"><img class="vn-av" src="img/guide-sm.jpg" alt="" width="36" height="36"><button class="vn-b" id="vnBtn" aria-label="Play voice note">${ico("play")}</button><div class="vn-m"><b>Your guide explains</b><div class="vn-bar"><i id="vnProg"></i></div></div><span class="vn-t mono" id="vnTime">0:00</span></div>`:""}<div class="pbody">${body}</div>
    <div class="pfoot"><div class="navbtns"><button class="btn" id="back" ${stepI===0?"disabled":""}>${ico("x").replace(IC.x,'<path d="M19 12H5M11 18l-6-6 6-6"/>')}Back</button>
    <button class="btn primary next" id="next">${nextS?`Next: ${esc(nextS.n)}`:(ALL[cur.g+1]?"Next lesson":"Course home")}<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>
    <div class="hint"><kbd>←</kbd> <kbd>→</kbd> step · <kbd>R</kbd> replay · <kbd>Space</kbd> pause · <kbd>V</kbd> voice · <kbd>F</kbd> slides</div></div>`;
  const vb=$("#vnBtn"); if(vb) vb.onclick=()=>{ if(audio.src.endsWith(vf)&&!audio.paused){audio.pause();} else { if(!audio.src.endsWith(vf)) audio.src=vf; audio.play().catch(()=>{}); } };
  $("#back").onclick=()=>setStep(stepI-1);
  $("#next").onclick=()=>{ if(nextS) setStep(stepI+1); else if(ALL[cur.g+1]) go("l-"+ALL[cur.g+1].id); else go("learn"); };
  const nlb=$("#nextLesson"); if(nlb) nlb.onclick=()=>go("l-"+ALL[cur.g+1].id);
  if(s.kind==="try") p.querySelectorAll("#tryOpts .opt").forEach(b=>b.onclick=()=>{
    const o=s.opts[+b.dataset.i]; tryPick=o[1]?"good":"bad";
    p.querySelectorAll("#tryOpts .opt").forEach((x,j)=>{ if(x===b) x.classList.add(o[1]?"ok":"no"); x.disabled=true; });
    $("#tryFb").innerHTML=`<div class="fb ${o[1]?"ok":"no"}">${md(o[2])}</div>`+(o[1]?"":`<button class="btn" id="retry">Try again</button>`);
    const r=$("#retry"); if(r) r.onclick=()=>setStep(stepI);
    drawDiagram(s);
  });
  if(s.kind==="quiz"){
    const ans={};
    p.querySelectorAll(".q").forEach(qd=>{
      const qi=+qd.dataset.q, q=cur.quiz[qi];
      qd.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
        const i=+b.dataset.i; ans[qi]=i===q[2];
        qd.querySelectorAll(".opt").forEach((x,j)=>{x.disabled=true; if(j===q[2]) x.classList.add("ok"); else if(j===i) x.classList.add("no");});
        qd.querySelector(".qfb").innerHTML=`<div class="fb ${i===q[2]?"ok":"no"}">${md(q[3])}</div>`;
        if(Object.keys(ans).length===cur.quiz.length){
          const sc=Object.values(ans).filter(Boolean).length;
          prog.quiz[cur.id]=Math.max(sc,prog.quiz[cur.id]||0); saveProg();
          $("#qscore").innerHTML=`<div class="score">Score ${sc} / ${cur.quiz.length}. ${sc===cur.quiz.length?"Full marks.":"Review the steps above, then retake it any time."}</div>`;
        }
      });
    });
  }
}

/* ---------- diagram ---------- */
let prevShown=new Set(), anim=null, t0=0, paused=false, pauseAt=0;
function svgEl(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e;}
function pill(parent,x,y,text,tone,cls=""){
  const o=svgEl("g",{transform:`translate(${x},${y})`},parent);
  const g=svgEl("g",{class:"pill "+(tone||"")+" "+cls},o);
  const w=Math.max(30,text.length*8.9+24);
  svgEl("rect",{x:-w/2,y:-15,width:w,height:30,rx:15},g);
  const t=svgEl("text",{x:0,y:5,"text-anchor":"middle"},g); t.textContent=text;
  return o;
}
function parseFlow(f){ const m=f.match(/^(\w+)>(\w+)(?::(\w))?(?::(.*))?$/); return m?{a:m[1],b:m[2],t:m[3]||"a",label:m[4]||""}:null; }
function stateFor(s){
  if(s.kind==="try"&&tryPick&&s[tryPick]) return Object.assign({},s,s[tryPick]);
  return s;
}
function drawDiagram(s0){
  const s=stateFor(s0), l=cur, svg=$("#dg"); if(!svg) return;
  svg.innerHTML="";
  const defs=svgEl("defs",{},svg);
  if(window.ISO3D) ISO3D.stage(svg,defs);
  else { const pat=svgEl("pattern",{id:"dots",width:24,height:24,patternUnits:"userSpaceOnUse"},defs); svgEl("circle",{cx:2,cy:2,r:1.3,fill:"var(--dot)"},pat); svgEl("rect",{x:0,y:-20,width:1000,height:620,fill:"url(#dots)"},svg); }
  // zones
  (s.zones||l.zones||[]).forEach(z=>{svgEl("rect",{class:"zone",x:z[0],y:z[1],width:z[2],height:z[3],rx:16},svg);const t=svgEl("text",{class:"zone-l",x:z[0]+14,y:z[1]+22},svg);t.textContent=z[4];});
  const shown=new Set(s.show&&s.show!=="*"?s.show.split(/\s+/):Object.keys(l.nodes));
  (s.flow||[]).map(parseFlow).forEach(f=>{ if(f&&l.nodes[f.a]&&l.nodes[f.b]){ shown.add(f.a); shown.add(f.b); } });
  const dim=new Set((s.dim||"").split(/\s+/).filter(Boolean));
  const alarm=new Set((s.alarm||"").split(/\s+/).filter(Boolean));
  const P=id=>({x:l.nodes[id][0],y:l.nodes[id][1]});
  // flows
  const flows=(s.flow||[]).map(parseFlow).filter(f=>f&&l.nodes[f.a]&&l.nodes[f.b]);
  const pairs={}; flows.forEach(f=>{const k=[f.a,f.b].sort().join("|");pairs[k]=(pairs[k]||0)+1;});
  const eg=svgEl("g",{},svg), ng=svgEl("g",{},svg), lg=svgEl("g",{},svg), pg=svgEl("g",{},svg);
  const lblIn=[];
  const base=flows.map(f=>{
    let A=P(f.a),B=P(f.b); const dx=B.x-A.x,dy=B.y-A.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
    let off=0; if(pairs[[f.a,f.b].sort().join("|")]>1) off=(f.a<f.b?1:-1)*9;
    const nx=-uy*off, ny=ux*off, trimA=68, trimB=72;
    return Object.assign({},f,{x1:A.x+ux*trimA+nx,y1:A.y+uy*trimA+ny,x2:B.x-ux*trimB+nx,y2:B.y-uy*trimB+ny,ux,uy});
  });
  DGLayout.bend(base,l.nodes,shown);
  const geo=base.map((f,i)=>{
    const {x1,y1,x2,y2}=f; let tx=x2-(f.cx==null?x1:f.cx), ty=y2-(f.cx==null?y1:f.cy); const tl=Math.hypot(tx,ty)||1; tx/=tl; ty/=tl;
    svgEl("path",{class:"edge "+f.t,d:f.cx==null?`M${x1},${y1} L${x2},${y2}`:`M${x1},${y1} Q${f.cx},${f.cy} ${x2},${y2}`},eg);
    svgEl("path",{class:"edge "+f.t,d:`M${x2-tx*10-ty*6},${y2-ty*10+tx*6} L${x2},${y2} L${x2-tx*10+ty*6},${y2-ty*10-tx*6}`,style:"stroke-dasharray:none"},eg);
    if(f.label) lblIn.push(f);
    const pk=svgEl("circle",{class:"pk "+f.t,r:6.5,cx:x1,cy:y1,opacity:0,filter:window.ISO3D?"url(#i3glow)":null},pg); if(!window.ISO3D) pk.removeAttribute("filter");
    let bx=null; if(f.t==="x"){ const [bxX,bxY]=DGLayout.pt(f,.6); bx=svgEl("g",{opacity:0,transform:`translate(${bxX},${bxY})`},pg); svgEl("circle",{class:"blockc",r:12},bx); svgEl("path",{class:"blockx",d:"M-5,-5L5,5M5,-5L-5,5"},bx); }
    return {f,pk,bx,t:f.t,delay:i*0.55};
  });
  // nodes
  Object.entries(l.nodes).forEach(([id,n])=>{
    if(!shown.has(id)) return;
    const [x,y,label,icon,kind]=n;
    const g=svgEl("g",{class:`node k-${kind||"sys"}${dim.has(id)?" dim":""}${alarm.has(id)?" alarm":""}${prevShown.has(id)?"":" enter"}`,transform:`translate(${x},${y})`,style:`--t:translate(${x}px,${y}px);transform-origin:0 0`},ng);
    if(window.ISO3D) ISO3D.node(g,icon,kind||"sys",IC);
    else { svgEl("rect",{class:"n-depth",x:-50,y:-42,width:112,height:96,rx:18},g); svgEl("rect",{class:"n-top",x:-56,y:-48,width:112,height:96,rx:18},g);
      const ig=svgEl("g",{transform:"translate(-22.8,-22.8) scale(1.9)"},g); ig.innerHTML=`<g class="n-ico">${IC[icon]||IC.box}</g>`; }
    pill(g,0,76,label,"");
  });
  // badges + flow labels, placed so they don't collide
  const bIn=Object.entries(s.badge||{}).filter(([id])=>l.nodes[id]&&shown.has(id)).map(([id,v])=>{ const m=v.match(/^(\w):(.*)$/); return {id,tone:m?m[1]:"",txt:m?m[2]:v}; });
  const lay=DGLayout.layout(l.nodes,shown,lblIn,bIn);
  lblIn.forEach((f,i)=>{ const p=lay.flows[i]; if(p) pill(lg,p.x,p.y,f.label,{r:"r",x:"r",g:"g",k:"a",v:"v",a:""}[f.t],"badge-in"); });
  bIn.forEach((b,i)=>{ const p=lay.badges[i]; pill(lg,p.x,p.y,b.txt,b.tone,"badge-in"); });
  prevShown=shown;
  // metrics
  const met=$("#metrics");
  if(l.metrics&&met){ const vals=s.m||[]; met.innerHTML=l.metrics.map((lab,i)=>{let v=vals[i]==null?"—":String(vals[i]); let c=""; if(/^[!+~]/.test(v)){c={"!":"r","+":"g","~":"a"}[v[0]];v=v.slice(1);} const pc=v.match(/(\d+(?:\.\d+)?)\s*%/); const w=pc?Math.min(100,+pc[1]):(v==="—"?0:100); return `<div class="metric ${c}"><b>${esc(lab)}</b><span>${esc(v)}</span><i style="width:${w}%"></i></div>`;}).join(""); }
  const hud=$("#hud"); if(hud){ const S=stepsOf(l), n=S.length; hud.innerHTML=`<span>STEP <b>${stepI+1}</b> / ${n}</span><span class="segs">${S.map((_,i)=>`<i class="${i<=stepI?"on":""}"></i>`).join("")}</span>`; }
  // animate
  geoNow=geo; t0=performance.now(); pauseAt=0; if(paused) pauseAt=t0;
  setPauseBtn(); if(!anim) anim=requestAnimationFrame(tick);
}
let geoNow=[];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
function tick(now){
  anim=requestAnimationFrame(tick);
  if(!document.getElementById("dg")){cancelAnimationFrame(anim);anim=null;return;}
  const t=((paused?pauseAt:now)-t0)/1000;
  const CY=2.6, TR=1.5;
  geoNow.forEach(g=>{
    let u; if(reduce){u=g.t==="x"?.6:.5;} else { const lt=t-g.delay; if(lt<0){g.pk.setAttribute("opacity",0);if(g.bx)g.bx.setAttribute("opacity",0);return;} u=(lt%CY)/TR; }
    const stop=g.t==="x"?.6:1;
    if(u>1.25){g.pk.setAttribute("opacity",0); if(g.bx)g.bx.setAttribute("opacity",g.t==="x"?.9:0); return;}
    const e=Math.min(u,stop), ee=e<.5?2*e*e:1-Math.pow(-2*e+2,2)/2;
    const k=g.t==="x"?Math.min(u/stop,1)*stop:ee;
    const [px,py]=DGLayout.pt(g.f,k); g.pk.setAttribute("cx",px); g.pk.setAttribute("cy",py);
    g.pk.setAttribute("opacity",u>1?Math.max(0,1-(u-1)*4):1);
    if(g.bx) g.bx.setAttribute("opacity",u>=stop?1:0);
  });
}
function replay(){ if(!cur) return; prevShown=new Set(); drawDiagram(stepsOf(cur)[stepI]); }
function togglePause(){ paused=!paused; if(paused) pauseAt=performance.now(); else { t0+=performance.now()-pauseAt; } setPauseBtn(); }
function setPauseBtn(){ const b=$("#pause"); if(b) b.innerHTML=paused?`<svg class="i" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>Play`:`<svg class="i" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>Pause`; }

/* ---------- voice notes ---------- */
const VOICE=window.VOICE||{};
const audio=new Audio(); audio.preload="auto";
let voiceOn=store.get("voice",true), autoplay=false, autoTimer=null;
const VX=window.VOICEX||{work:{},gen:{}};
function voiceFile(s){ if(!cur) return null;
  if(s.kind==="teach"){ const i=stepsOf(cur).indexOf(s); return (VOICE[cur.id]||0)>i?`audio/v/${cur.id}-${i}.mp3`:null; }
  if(s.kind==="work") return VX.work[cur.id]?`audio/v/${cur.id}-work.mp3`:null;
  const n=(VX.gen||{})[s.kind]; return n?`audio/v/_${s.kind}-${cur.g%n}.mp3`:null; }
function setVoiceBtn(){ const b=$("#voiceBtn"); if(b) b.innerHTML=(voiceOn?ico("speaker"):ico("mute"))+(voiceOn?"Voice on":"Voice off"); }
function toggleVoice(){ voiceOn=!voiceOn; store.set("voice",voiceOn); setVoiceBtn(); if(!voiceOn) audio.pause(); else playVoice(stepsOf(cur)[stepI]); }
function playVoice(s){
  clearTimeout(autoTimer); audio.pause();
  const f=voiceFile(s);
  if(f && (voiceOn||autoplay)){ audio.src=f; audio.currentTime=0; audio.play().catch(()=>{}); }
  else if(autoplay){ scheduleAdvance(s); }
}
function scheduleAdvance(s){
  clearTimeout(autoTimer);
  if(!autoplay) return;
  if(s.kind==="try"||s.kind==="quiz"){ autoplay=false; updateSlidebar(); return; }
  autoTimer=setTimeout(()=>{ if(autoplay && cur) { const S=stepsOf(cur); if(stepI<S.length-1) setStep(stepI+1); else { autoplay=false; updateSlidebar(); } } }, s.kind==="recap"?6000:(audio.src&&!audio.paused?900:9000));
}
audio.addEventListener("ended",()=>{ const b=$("#vnBtn"); if(b) b.innerHTML=ico("play"); if(autoplay&&cur) scheduleAdvance(stepsOf(cur)[stepI]); });
audio.addEventListener("play",()=>{ const b=$("#vnBtn"); if(b) b.innerHTML=ico("pausei"); });
audio.addEventListener("pause",()=>{ const b=$("#vnBtn"); if(b) b.innerHTML=ico("play"); });
audio.addEventListener("timeupdate",()=>{ const p=$("#vnProg"), t=$("#vnTime"); if(!p||!audio.duration) return; p.style.width=(audio.currentTime/audio.duration*100)+"%"; const r=Math.max(0,audio.duration-audio.currentTime); t.textContent=Math.floor(r/60)+":"+String(Math.floor(r%60)).padStart(2,"0"); });

/* ---------- slides mode ---------- */
const sb=document.createElement("div"); sb.className="slidebar"; sb.hidden=true;
sb.innerHTML=`<button class="btn" id="sbPrev" aria-label="Previous slide"><svg class="i" viewBox="0 0 24 24"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button><button class="btn go" id="sbPlay"></button><button class="btn" id="sbNext" aria-label="Next slide"><svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button><div class="sb-dots" id="sbDots"></div><span class="mono sb-c" id="sbCount"></span><button class="btn" id="sbExit" aria-label="Exit slides">${ico("x")}<span class="sbl">Exit</span></button>`;
document.body.appendChild(sb);
$("#sbPrev").onclick=()=>{autoplay=false;setStep(stepI-1);}; $("#sbNext").onclick=()=>{autoplay=false;setStep(stepI+1);};
$("#sbExit").onclick=()=>setSlides(false);
$("#sbPlay").onclick=()=>{ autoplay=!autoplay; if(autoplay){ const S=stepsOf(cur); if(stepI>=S.length-1) setStep(0); else playVoice(S[stepI]); } else { clearTimeout(autoTimer); audio.pause(); } updateSlidebar(); };
function setSlides(on){
  if(!cur && on) return;
  document.body.classList.toggle("slides",on); sb.hidden=!on;
  if(!on){ autoplay=false; clearTimeout(autoTimer); }
  else if(document.documentElement.requestFullscreen){ document.documentElement.requestFullscreen().catch(()=>{}); }
  if(!on && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(()=>{});
  updateSlidebar(); if(cur) drawDiagram(stepsOf(cur)[stepI]);
}
function updateSlidebar(){
  if(sb.hidden||!cur) return; const S=stepsOf(cur);
  $("#sbPlay").innerHTML=autoplay?`${ico("pausei")}Pause`:`${ico("play")}Play<span class="sbl"> with voice</span>`;
  $("#sbCount").textContent=`${stepI+1} / ${S.length}`;
  $("#sbDots").innerHTML=S.map((x,j)=>`<i class="${j<stepI?"p":j===stepI?"c":""}"></i>`).join("");
}
document.addEventListener("fullscreenchange",()=>{ if(!document.fullscreenElement && document.body.classList.contains("slides")) {/* stay in slides; user can exit with button */} });

document.addEventListener("keydown",e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSearch();return;}
  if(e.key==="Escape"){closeSearch();closeDrawer();if(document.body.classList.contains("slides"))setSlides(false);return;}
  if(!$("#search").hidden) return;
  if(/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if(view!=="lesson") return;
  if(e.key==="ArrowRight"){setStep(stepI+1);} else if(e.key==="ArrowLeft"){setStep(stepI-1);}
  else if(e.key==="r"||e.key==="R"){replay();} else if(e.key==="v"||e.key==="V"){toggleVoice();} else if(e.key==="f"||e.key==="F"){setSlides(!document.body.classList.contains("slides"));} else if(e.key===" "){e.preventDefault();togglePause();}
});

/* ---------- search ---------- */
const idx=ALL.map(l=>({l,text:(l.title+" "+l.sub+" "+l.chapter.title+" "+l.steps.map(s=>s.n+" "+s.h).join(" ")).toLowerCase()}));
let hl=0;
function openSearch(){ $("#search").hidden=false; $("#searchIn").value=""; doSearch(); $("#searchIn").focus(); }
function closeSearch(){ $("#search").hidden=true; }
function doSearch(){
  const q=$("#searchIn").value.toLowerCase().trim();
  const r=(q?idx.filter(x=>q.split(/\s+/).every(w=>x.text.includes(w))):idx).slice(0,12);
  hl=0; $("#results").innerHTML=r.length?r.map((x,i)=>`<button data-id="${x.l.id}" class="${i===0?"hl":""}"><span>${esc(x.l.title)}</span><small>${String(x.l.chapter.num).padStart(2,"0")}. ${esc(x.l.chapter.title)} · ${x.l.level}</small></button>`).join(""):`<p class="muted" style="padding:10px">No lessons match. Try “phishing”, “firewall” or “hash”.</p>`;
  $("#results").querySelectorAll("button").forEach(b=>b.onclick=()=>{closeSearch();go("l-"+b.dataset.id);});
}
$("#searchBtn").onclick=openSearch;
$("#searchIn").oninput=doSearch;
$("#searchIn").onkeydown=e=>{const bs=[...$("#results").querySelectorAll("button")]; if(!bs.length) return;
  if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();bs[hl].classList.remove("hl");hl=(hl+(e.key==="ArrowDown"?1:-1)+bs.length)%bs.length;bs[hl].classList.add("hl");bs[hl].scrollIntoView({block:"nearest"});}
  if(e.key==="Enter"){bs[hl].click();}};
$("#search").onclick=e=>{if(e.target.id==="search")closeSearch();};

/* ---------- views ---------- */
function showView(v){
  audio.pause(); autoplay=false; document.body.classList.remove("slides"); sb.hidden=true;
  view=v; cur=null; setNav(v); renderRail();
  ({learn:viewLearn,practice:viewPractice,lab:viewLab,cheatsheets:viewCheats,playbooks:viewPlaybooks,tools:viewTools})[v]();
  window.scrollTo({top:0});
}

function viewLearn(){
  const last=byId[store.get("last","")]; const first=ALL[0];
  const nDone=Object.keys(prog.done).filter(k=>byId[k]).length;
  const totSteps=ALL.reduce((a,l)=>a+stepsOf(l).length,0);
  $("#main").innerHTML=`
  <section class="card hero">
    <div>
      <div class="guide-hi"><img src="img/guide.jpg" alt="Your guide" width="72" height="72"><div class="bubble"><b>Hey, I'm your guide.</b> I'll walk you through every lesson and talk you through the diagrams. Let's level up your security game.</div></div>
      <div class="eyebrow">${ALL.length} lessons · ${COURSE.length} chapters · ${totSteps} interactive steps</div>
      <h1>Your field guide for everyday InfoSec work.</h1>
      <p>Stuck on something at work? Open a <b>playbook</b> for step-by-step help. Want to understand it properly? Each lesson tells the story on a live network map: the problem, the attack, the fix, a real ticket from the job, plus deeper reading on how it works, the workflow and the tools.</p>
      <div class="hero-actions">
        <button class="btn go" id="startBtn">${last&&!prog.done[last.id]?"Continue: "+esc(last.title):nDone?"Continue course":"Start lesson 1"}<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>
        <button class="btn" data-go="playbooks">I have a problem at work</button>
        <button class="btn" data-go="lab">Security Lab</button>
      </div>
    </div>
    <div class="howgrid">
      <div class="how"><span class="tag concept">Concept</span><b>How it works</b><span>Plain words and an animated diagram, one idea per step.</span></div>
      <div class="how"><span class="tag work">At work</span><b>Real job tickets</b><span>What an analyst or engineer actually does with it on Monday.</span></div>
      <div class="how"><span class="tag try">Try it</span><b>Make the call</b><span>Pick a fix and watch the diagram react to your choice.</span></div>
      <div class="how"><span class="tag test">Test</span><b>Check yourself</b><span>Three questions with the reasoning behind each answer.</span></div>
    </div>
  </section>
  <div class="seg" id="lvlSeg" role="group" aria-label="Filter by level"><button aria-pressed="true" data-l="">All levels</button><button aria-pressed="false" data-l="Beginner">Beginner</button><button aria-pressed="false" data-l="Intermediate">Intermediate</button><button aria-pressed="false" data-l="Advanced">Advanced</button></div>
  <div class="chgrid" id="chgrid"></div>
  <div class="footer">Progress is saved in this browser.</div>`;
  const draw=lv=>{
    $("#chgrid").innerHTML=COURSE.map(c=>{
      const ls=c.lessons.filter(l=>!lv||l.level===lv); if(!ls.length) return "";
      const d=c.lessons.filter(l=>prog.done[l.id]).length;
      return `<section class="card chcard"><div class="chcard-h"><span class="chnum" style="background:var(--${c.color}-soft)">${String(c.num).padStart(2,"0")}</span><div><h3>${esc(c.title)}</h3><div class="lvl">${esc(c.range)} · ${d}/${c.lessons.length} done</div></div></div>
      <p>${md(c.blurb)}</p><ol>${ls.map(l=>`<li><button data-id="${l.id}"><span class="n">${l.chapter.num}.${l.idx+1}</span><i class="ls-dot${prog.done[l.id]?" done":""}"></i><span style="flex:1">${esc(l.title)}</span><span class="chip ${LV[l.level]}" style="font-size:10px;padding:0 7px">${l.level[0]}</span></button></li>`).join("")}</ol></section>`;}).join("");
    $("#chgrid").querySelectorAll("button[data-id]").forEach(b=>b.onclick=()=>go("l-"+b.dataset.id));
  };
  draw("");
  $("#lvlSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("#lvlSeg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));draw(b.dataset.l);});
  $("#startBtn").onclick=()=>{const nx=(last&&!prog.done[last.id])?last:(ALL.find(l=>!prog.done[l.id])||first);go("l-"+nx.id);};
  $("#main").querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
}

/* ---------- practice ---------- */
function viewPractice(){
  $("#main").innerHTML=`<section class="card pad"><div class="eyebrow">Practice</div><h2 class="ttl">Mixed drill</h2>
  <p class="muted" style="max-width:62ch">Ten questions pulled from across the course. Pick a chapter to focus on one area, or mix everything. Each answer shows the reasoning, the way a senior teammate would explain it.</p>
  <div class="seg" id="pseg"><button aria-pressed="true" data-c="0">All chapters</button>${COURSE.map(c=>`<button aria-pressed="false" data-c="${c.num}">${esc(c.title)}</button>`).join("")}</div></section>
  <section class="card pad" id="drill"></section>`;
  let ch=0;
  const run=()=>{
    const pool=[]; ALL.forEach(l=>{ if(!ch||l.chapter.num===ch) (l.quiz||[]).forEach(q=>pool.push({q,l})); });
    for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];}
    const set=pool.slice(0,10); let k=0, sc=0;
    const show=()=>{
      if(k>=set.length){ $("#drill").innerHTML=`<div class="score" style="font-size:15px">Drill finished: ${sc} / ${set.length}</div><p class="muted">Missed some? Open the lesson each question came from and replay its diagram.</p><button class="btn go" id="again">Run another drill</button>`; $("#again").onclick=run; return; }
      const {q,l}=set[k];
      $("#drill").innerHTML=`<div class="ph"><span>QUESTION ${k+1} / ${set.length}</span><span class="tag test">${esc(l.title)}</span></div><h2 style="font-family:var(--f-display);font-size:20px;margin:12px 0">${md(q[0])}</h2>
      <div class="opts">${q[1].map((o,i)=>`<button class="opt" data-i="${i}"><span class="ol">${"ABCD"[i]}</span><span>${md(o)}</span></button>`).join("")}</div><div id="dfb"></div>`;
      $("#drill").querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
        const i=+b.dataset.i; if(i===q[2]) sc++;
        $("#drill").querySelectorAll(".opt").forEach((x,j)=>{x.disabled=true;if(j===q[2])x.classList.add("ok");else if(j===i)x.classList.add("no");});
        $("#dfb").innerHTML=`<div class="fb ${i===q[2]?"ok":"no"}">${md(q[3])}</div><div class="navbtns"><button class="btn" id="src">Open lesson</button><button class="btn primary next" id="nq">${k+1<set.length?"Next question":"See score"}<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></div>`;
        $("#nq").onclick=()=>{k++;show();}; $("#src").onclick=()=>go("l-"+l.id);
      });
    };
    show();
  };
  $("#pseg").querySelectorAll("button").forEach(b=>b.onclick=()=>{$("#pseg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));ch=+b.dataset.c;run();});
  run();
}

/* ---------- lab ---------- */
let labTab="hash";
function viewLab(){
  const tabs=[["hash","Password hash lab"],["phish","Phishing inbox"],["fw","Firewall rules"],["logs","Log triage"]];
  $("#main").innerHTML=`<section class="card pad"><div class="eyebrow">Security Lab</div><h2 class="ttl">Hands-on tools</h2>
  <p class="muted" style="max-width:62ch">Four small simulations of daily security work. Nothing here leaves your browser.</p>
  <div class="seg labtabs" id="ltabs">${tabs.map(t=>`<button data-t="${t[0]}" aria-pressed="${t[0]===labTab}">${t[1]}</button>`).join("")}</div></section><section class="card pad" id="labbody"></section>`;
  $("#ltabs").querySelectorAll("button").forEach(b=>b.onclick=()=>{labTab=b.dataset.t;viewLab();});
  ({hash:labHash,phish:labPhish,fw:labFw,logs:labLogs})[labTab]();
}
async function sha256(s){ const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)); return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join(""); }
function labHash(){
  const salt=[...crypto.getRandomValues(new Uint8Array(8))].map(x=>x.toString(16).padStart(2,"0")).join("");
  $("#labbody").innerHTML=`<h3 class="sect-h">Type a password (use a fake one)</h3>
  <input type="text" id="pw" value="Summer2024!" autocomplete="off" spellcheck="false">
  <div class="cols2" style="margin-top:14px">
    <div><h3 class="sect-h">Plain SHA-256 (no salt)</h3><div class="labout" id="h1"></div><p class="muted" style="font-size:13px">Same password, same hash, for every user. Attackers keep giant tables of these.</p></div>
    <div><h3 class="sect-h">Salted with <code>${salt}</code></h3><div class="labout" id="h2"></div><p class="muted" style="font-size:13px">A random salt per user makes every stored hash unique, so precomputed tables are useless.</p></div>
  </div>
  <h3 class="sect-h" style="margin-top:14px">Time to guess it by brute force</h3>
  <div id="crack"></div>`;
  const upd=async()=>{
    const p=$("#pw").value; $("#h1").textContent=await sha256(p); $("#h2").textContent=await sha256(salt+p);
    let cs=0; if(/[a-z]/.test(p))cs+=26; if(/[A-Z]/.test(p))cs+=26; if(/\d/.test(p))cs+=10; if(/[^a-zA-Z0-9]/.test(p))cs+=33;
    let comb=Math.pow(cs||1,p.length); const common=/^(password|123456|qwerty|letmein|admin|welcome|summer|winter|spring|fall)/i.test(p);
    if(common) comb=Math.min(comb,1e7);
    const fmt=s=>s<1?"instantly":s<60?Math.round(s)+" seconds":s<3600?Math.round(s/60)+" minutes":s<86400?Math.round(s/3600)+" hours":s<31536000?Math.round(s/86400)+" days":s<3.15e9?Math.round(s/31536000).toLocaleString()+" years":"longer than recorded history";
    const rows=[["Fast hash (SHA-256 on GPUs)",1e10,"var(--red)"],["Slow hash (bcrypt / Argon2)",1e4,"var(--green)"]];
    $("#crack").innerHTML=rows.map(r=>{const s=comb/r[1]/2; const w=Math.min(100,Math.max(3,Math.log10(s+1)/12*100)); return `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:13.5px"><span>${r[0]}</span><b class="mono">${fmt(s)}</b></div><div class="meter"><i style="width:${w}%;background:${r[2]}"></i></div></div>`;}).join("")+
    (common?`<div class="fb no">Starts with a common word or pattern. Attackers try those first, so length barely helps.</div>`:`<div class="fb ok">Length matters most. A four-word passphrase beats a short password full of symbols.</div>`);
  };
  $("#pw").oninput=upd; upd();
}
const MAILS=[
  {from:"IT Service Desk <helpdesk@micros0ft-support.com>",s:"Your mailbox is full. Verify within 24 hours",b:"Click here to keep your account active or it will be deleted.",p:1,why:"Look-alike domain (zero instead of o), urgency, and a link to “verify” your login."},
  {from:"Priya Shah <priya.shah@yourcompany.com>",s:"Notes from Tuesday's planning call",b:"Attached are the notes we agreed on. Let me know if I missed anything.",p:0,why:"Known colleague, internal domain, expected topic, no request for credentials or money."},
  {from:"CEO <ceo.office.mobile@gmail.com>",s:"Quick favor, are you at your desk?",b:"I need you to buy 5 gift cards for a client. Keep this between us.",p:1,why:"Executive on a personal address, secrecy, and gift cards. Classic CEO fraud. Confirm by phone."},
  {from:"DocuSign <dse@docusign.net>",s:"Contract #4471 completed",b:"All parties have signed. View the completed document in your DocuSign account.",p:0,why:"Real sender domain and no action beyond viewing. Still, open DocuSign yourself instead of clicking."},
  {from:"Payroll <payroll@yourcompany-hr.co>",s:"Update your direct deposit before Friday",b:"Log in with your company password to confirm bank details.",p:1,why:"Domain is not your company's, and it asks for your password plus bank details."},
  {from:"GitHub <noreply@github.com>",s:"[GitHub] A new SSH key was added",b:"If you did not add this key, remove it in your settings.",p:0,why:"Legitimate security notice. If you didn't add a key, go to GitHub directly and check."}
];
function labPhish(){
  const ans={};
  $("#labbody").innerHTML=`<h3 class="sect-h">Six emails landed in your inbox. Report the phish, keep the rest.</h3><div style="display:flex;flex-direction:column;gap:10px" id="mails">${MAILS.map((m,i)=>`<div class="mail" data-i="${i}"><div style="min-width:0"><div class="from">${esc(m.from)}</div><div class="subj">${esc(m.s)}</div><div class="bodytxt">${esc(m.b)}</div></div><div class="acts"><button class="btn" data-a="1">${ico("flag")}Report</button><button class="btn" data-a="0">${ico("check")}Safe</button></div><div class="why" hidden></div></div>`).join("")}</div><div id="pscore"></div>`;
  $("#mails").querySelectorAll(".mail").forEach(el=>el.querySelectorAll("button").forEach(b=>b.onclick=()=>{
    const m=MAILS[+el.dataset.i], ok=(+b.dataset.a)===m.p; ans[el.dataset.i]=ok;
    el.classList.remove("ok","no"); el.classList.add(ok?"ok":"no");
    const w=el.querySelector(".why"); w.hidden=false; w.innerHTML=`<b>${ok?"Correct.":"Not quite."}</b> ${m.p?"Phishing":"Legitimate"}: ${esc(m.why)}`;
    if(Object.keys(ans).length===MAILS.length){const sc=Object.values(ans).filter(Boolean).length;$("#pscore").innerHTML=`<div class="score">You sorted ${sc} of ${MAILS.length} correctly.</div>`;}
  }));
}
const FW_RULES=[["Internet → Web server, TCP 443 (HTTPS)","allow"],["Internet → Web server, TCP 22 (SSH)","allow"],["Admin VPN → Web server, TCP 22 (SSH)","deny"],["Internet → Database, TCP 5432","allow"],["Web server → Database, TCP 5432","deny"],["Anything else","allow"]];
const FW_TRAFFIC=[["Customer loads the shop over HTTPS",[0],"allow"],["Bot scans SSH from the internet",[1],"deny"],["Admin patches the server over VPN SSH",[2],"allow"],["Attacker hits the database directly",[3],"deny"],["Web app reads orders from the database",[4],"allow"],["Random RDP probe on port 3389",[5],"deny"]];
function labFw(){
  const st=FW_RULES.map(r=>r[1]);
  const draw=()=>{
    $("#labbody").innerHTML=`<h3 class="sect-h">Fix the rules so customers and admins get in and attackers don't</h3>
    <div style="display:flex;flex-direction:column;gap:8px">${FW_RULES.map((r,i)=>`<div class="rule"><span class="mono muted">${i+1}</span><span>${esc(r[0])}</span><button class="toggle ${st[i]}" data-i="${i}">${st[i].toUpperCase()}</button></div>`).join("")}</div>
    <div style="margin:14px 0"><button class="btn go" id="send">${ico("router")}Send test traffic</button></div><div id="fwres" style="display:flex;flex-direction:column;gap:6px"></div>`;
    $("#labbody").querySelectorAll(".toggle").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;st[i]=st[i]==="allow"?"deny":"allow";draw();});
    $("#send").onclick=()=>{
      let good=0; $("#fwres").innerHTML=FW_TRAFFIC.map(t=>{const res=st[t[1][0]];const ok=res===t[2]; if(ok)good++; return `<div class="pkt ${res==="allow"?"pass":"block"}${ok?"":" wrong"}"><span>${esc(t[0])}</span><span class="res">${res==="allow"?"PASSED":"BLOCKED"}${ok?"":" ✗"}</span></div>`;}).join("")+
      `<div class="score">${good}/${FW_TRAFFIC.length} outcomes correct. ${good===6?"Default deny at the bottom, only what is needed above it. That is least privilege for networks.":"Red outlines show traffic that went the wrong way. Flip the rules and send again."}</div>`;
    };
  }; draw();
}
const LOGS=(()=>{const r=[];const t=(m,s)=>`09:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`;
  r.push([t(1,12),"10.0.4.21","j.lee","SUCCESS"]); r.push([t(2,3),"10.0.4.33","m.ortiz","FAILED"]); r.push([t(2,9),"10.0.4.33","m.ortiz","SUCCESS"]);
  const users=["admin","s.kim","backup","j.lee","finance","a.patel","svc_sql","r.cho"];
  users.forEach((u,i)=>r.push([t(4,10+i*4),"185.220.101.7",u,"FAILED"]));
  r.push([t(5,2),"185.220.101.7","svc_sql","FAILED"]); r.push([t(5,6),"185.220.101.7","svc_sql","SUCCESS"]);
  r.push([t(6,40),"10.0.4.18","p.nguyen","SUCCESS"]); return r;})();
function labLogs(){
  let pick=null;
  $("#labbody").innerHTML=`<h3 class="sect-h">An alert fired: “many failed logins”. Click the log line that proves an account was compromised.</h3>
  <div class="tblwrap"><table class="tbl logtbl"><thead><tr><th>Time</th><th>Source IP</th><th>Account</th><th>Result</th></tr></thead><tbody>${LOGS.map((r,i)=>`<tr data-i="${i}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td style="color:var(--${r[3]==="FAILED"?"red":"green"})">${r[3]}</td></tr>`).join("")}</tbody></table></div><div id="logfb" style="margin-top:10px"></div>`;
  $("#labbody").querySelectorAll("tbody tr").forEach(tr=>tr.onclick=()=>{
    $("#labbody").querySelectorAll("tr.sel").forEach(x=>x.classList.remove("sel")); tr.classList.add("sel");
    const r=LOGS[+tr.dataset.i]; const ok=r[1]==="185.220.101.7"&&r[3]==="SUCCESS";
    $("#logfb").innerHTML=ok?`<div class="fb ok"><b>Found it.</b> One external IP sprayed eight accounts, then got into <code>svc_sql</code>. Next steps: disable the account, rotate its password, block the IP, and check what <code>svc_sql</code> touched after 09:05.</div>`:
      `<div class="fb no">${r[3]==="SUCCESS"?"That is a normal login from an internal address.":"A failure alone is noise."} Look for one source IP trying many accounts, followed by a success.</div>`;
  });
}

/* ---------- cheatsheets ---------- */
function viewCheats(){
  const ports=[["20/21","FTP","File transfer, plain text. Replace with SFTP."],["22","SSH","Remote admin shell. Restrict to VPN or bastion."],["23","Telnet","Plain-text remote shell. Disable."],["25","SMTP","Mail between servers."],["53","DNS","Name lookups. Watch for tunneling."],["80","HTTP","Web, unencrypted. Redirect to 443."],["88","Kerberos","Windows domain logins."],["123","NTP","Time sync. Logs need correct clocks."],["389/636","LDAP/LDAPS","Directory lookups. Use 636."],["443","HTTPS","Web over TLS."],["445","SMB","Windows file sharing. Never expose to internet."],["3389","RDP","Windows remote desktop. Top ransomware entry point."],["3306","MySQL","Database. Internal only."],["5432","PostgreSQL","Database. Internal only."]];
  const gloss=[["CIA triad","Confidentiality, integrity, availability."],["Threat","Someone or something that could cause harm."],["Vulnerability","A weakness that can be used."],["Risk","Likelihood times impact."],["Least privilege","Give only the access a job needs."],["MFA","A second proof beyond the password."],["Hash","One-way fingerprint of data."],["Salt","Random value added before hashing."],["TLS","Encryption for data in transit."],["PKI","The system of certificates and authorities."],["SIEM","Collects and correlates logs, raises alerts."],["EDR","Agent on laptops and servers that detects and stops threats."],["IOC","Indicator of compromise, such as a bad IP or file hash."],["TTP","Tactics, techniques and procedures an attacker uses."],["CVE","Public ID for a known vulnerability."],["CVSS","0 to 10 severity score for a CVE."],["Zero trust","Verify every request, trust no network by default."],["Phishing","A fake message that tricks you into acting."],["Lateral movement","Attacker hopping from one machine to the next."],["Exfiltration","Data leaving the company without permission."],["IAM","Identity and access management."],["RBAC","Access based on job role."],["WAF","Firewall that inspects web requests."],["SOC","Security operations center, the team watching alerts."]];
  const ir=[["Prepare","Playbooks, contacts, logging and backups ready before anything happens."],["Identify","Confirm it is real, scope which systems and accounts are involved."],["Contain","Isolate hosts, disable accounts, block IPs. Stop the spread first."],["Eradicate","Remove malware, close the hole, reset credentials."],["Recover","Restore from clean backups, monitor closely."],["Lessons learned","Write it up within two weeks. Fix the process, not the person."]];
  const owasp=["Broken access control","Security misconfiguration","Software supply chain failures","Cryptographic failures","Injection","Insecure design","Authentication failures","Software or data integrity failures","Security logging and alerting failures","Mishandling of exceptional conditions"];
  $("#main").innerHTML=`<section class="card pad"><div class="eyebrow">Cheatsheets</div><h2 class="ttl">Keep these next to your keyboard</h2></section>
  <div class="cols2">
    <section class="card pad"><h3 class="sect-h">Ports you will see every day</h3><div class="tblwrap"><table class="tbl"><thead><tr><th>Port</th><th>Service</th><th>What to know</th></tr></thead><tbody>${ports.map(p=>`<tr><td class="mono">${p[0]}</td><td><b>${p[1]}</b></td><td>${p[2]}</td></tr>`).join("")}</tbody></table></div></section>
    <div class="page">
      <section class="card pad"><h3 class="sect-h">Incident response, in order</h3><ol style="margin:0;padding-left:20px;display:flex;flex-direction:column;gap:6px;font-size:14px">${ir.map(x=>`<li><b>${x[0]}.</b> ${x[1]}</li>`).join("")}</ol></section>
      <section class="card pad"><h3 class="sect-h">OWASP Top 10 for web apps (2025)</h3><ol style="margin:0;padding-left:24px;display:flex;flex-direction:column;gap:3px;font-size:14px" class="mono">${owasp.map(x=>`<li>${x}</li>`).join("")}</ol></section>
    </div>
  </div>
  <section class="card pad"><h3 class="sect-h">Glossary</h3><div class="gloss">${gloss.map(g=>`<div><b>${g[0]}</b>${g[1]}</div>`).join("")}</div></section>`;
}

/* ---------- playbooks + tools ---------- */
function viewPlaybooks(){
  const P=window.PLAYBOOKS||[]; const cats=[...new Set(P.map(p=>p.cat))];
  $("#main").innerHTML=`<section class="card pad"><div class="eyebrow">Field playbooks</div><h2 class="ttl">Something just happened at work? Start here.</h2><p class="muted" style="max-width:66ch">Step-by-step runbooks for the situations security people hit every week: what to do in the first five minutes, the full checklist, what not to do, and a report outline (summary, impact, timeline, actions, status, next steps).</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:12px"><input class="pb-search" id="pbq" type="search" placeholder="Search: ransomware, phishing, audit, AI…" aria-label="Search playbooks"><button class="btn" data-go="tools">Open the tools directory</button></div></section>
  <div class="seg" id="pbSeg" style="margin:12px 0"><button aria-pressed="true" data-c="">All</button>${cats.map(c=>`<button aria-pressed="false" data-c="${c}">${c}</button>`).join("")}</div>
  <div class="pb-grid" id="pbGrid"></div>`;
  let cat="", q="";
  const draw=()=>{ $("#pbGrid").innerHTML=P.filter(p=>(!cat||p.cat===cat)&&(!q||(p.t+" "+p.sym+" "+p.steps.join(" ")).toLowerCase().includes(q))).map(p=>`<button class="card pb-card" data-id="${p.id}"><div class="pb-meta"><span class="${p.sev==="P1"?"p1":""}">${p.sev}</span><span>${esc(p.cat)}</span><span>${esc(p.time)}</span></div><h3>${esc(p.t)}</h3><span class="muted" style="font-size:13.5px">${esc(p.sym)}</span></button>`).join("")||`<p class="muted">No playbook matches. Try another word.</p>`;
    $("#pbGrid").querySelectorAll(".pb-card").forEach(b=>b.onclick=()=>go("pb-"+b.dataset.id)); };
  $("#pbq").oninput=ev=>{q=ev.target.value.toLowerCase().trim();draw();};
  $("#pbSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;$("#pbSeg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));draw();});
  document.querySelectorAll("#main [data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  draw();
}
function viewPlaybook(id){
  const p=(window.PLAYBOOKS||[]).find(x=>x.id===id); const L=byId[p.lesson];
  $("#main").innerHTML=`<section class="card pb-detail"><button class="btn" id="pbBack">← All playbooks</button>
   <div class="pb-meta" style="margin-top:14px"><span class="${p.sev==="P1"?"p1":""}">Typical priority ${p.sev}</span><span>${esc(p.cat)}</span><span>${esc(p.time)}</span></div>
   <h2>${esc(p.t)}</h2><p class="muted">${esc(p.sym)}</p>
   <h3>First 5 minutes</h3><div class="pb-first"><ul>${p.first.map(x=>`<li>${md(x)}</li>`).join("")}</ul></div>
   <h3>Step by step</h3><div class="deep-body"><ol>${p.steps.map(x=>`<li><span>${md(x)}</span></li>`).join("")}</ol></div>
   <h3>Don't</h3><ul class="pb-dont">${p.dont.map(x=>`<li>${md(x)}</li>`).join("")}</ul>
   <h3>Done when</h3><p style="margin:0">${md(p.done)}</p>
   <h3>Report outline</h3><div class="pb-report">${esc(p.report)}</div>
   ${L?`<h3>Learn the background</h3><button class="nextup" id="pbLesson" style="width:100%;text-align:left"><small>Lesson</small><b>${esc(L.title)}</b><span class="muted" style="font-size:13px">${md(L.sub)}</span></button>`:""}
   <p class="muted" style="font-size:12.5px;margin-top:14px">General guidance. Follow your organization's incident response plan, and involve legal counsel for breach and notification decisions.</p></section>`;
  $("#pbBack").onclick=()=>go("playbooks"); const lb=$("#pbLesson"); if(lb) lb.onclick=()=>go("l-"+p.lesson);
  window.scrollTo({top:0});
}
function viewTools(){
  const T=window.TOOLS||[]; const cats=[...new Set(T.map(t=>t[1]))].sort();
  $("#main").innerHTML=`<section class="card pad"><div class="eyebrow">Tools directory</div><h2 class="ttl">The security tools people actually use</h2><p class="muted" style="max-width:66ch">${T.length} tools by area, what each is for, whether there's a free option, and the lesson that shows it in action. Use offensive tools only on systems you're authorized to test.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px"><input class="pb-search" id="tq" type="search" placeholder="Search tools…" aria-label="Search tools"><button class="btn" data-go="playbooks">← Playbooks</button></div></section>
  <div class="seg" id="tSeg" style="margin:12px 0"><button aria-pressed="true" data-c="">All</button>${cats.map(c=>`<button aria-pressed="false" data-c="${c}">${c}</button>`).join("")}</div>
  <section class="card pad"><div class="tblwrap"><table class="tbl"><thead><tr><th>Tool</th><th>Area</th><th>What it's for</th><th>Cost</th><th>Lesson</th></tr></thead><tbody id="tBody"></tbody></table></div></section>`;
  let cat="",q="";
  const draw=()=>{ $("#tBody").innerHTML=T.filter(t=>(!cat||t[1]===cat)&&(!q||t.join(" ").toLowerCase().includes(q))).map(t=>{const L=byId[t[4]];return `<tr><td><b>${esc(t[0])}</b></td><td>${esc(t[1])}</td><td>${esc(t[2])}</td><td class="mono">${esc(t[3])}</td><td>${L?`<a href="#l-${L.id}">${esc(L.title)}</a>`:""}</td></tr>`;}).join(""); };
  $("#tq").oninput=ev=>{q=ev.target.value.toLowerCase().trim();draw();};
  $("#tSeg").querySelectorAll("button").forEach(b=>b.onclick=()=>{cat=b.dataset.c;$("#tSeg").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b?"true":"false"));draw();});
  document.querySelectorAll("#main [data-go]").forEach(b=>b.onclick=()=>go(b.dataset.go));
  draw();
}

/* boot */
route();
})();
