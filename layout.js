/* Label placement for diagrams: keeps pills off nodes and off each other. Shared by the app and the checker. */
(function(root){
  const pw=t=>Math.max(30,String(t).length*8.9+24);
  const R=(cx,cy,w,h)=>({x1:cx-w/2,y1:cy-h/2,x2:cx+w/2,y2:cy+h/2});
  const area=(a,b,pad)=>{const w=Math.min(a.x2,b.x2)-Math.max(a.x1,b.x1)+pad, h=Math.min(a.y2,b.y2)-Math.max(a.y1,b.y1)+pad; return (w>0&&h>0)?w*h:0;};
  const oob=r=>Math.max(0,8-r.x1)+Math.max(0,r.x2-992)+Math.max(0,-12-r.y1)+Math.max(0,r.y2-552);
  // segment vs rect (for labels sitting on top of other edges) — approximate by sampling
  function layout(nodes, shown, flows, badges){
    // nodes: {id:[x,y,label]}, shown: Set, flows: [{a,b,label,x1,y1,x2,y2,ux,uy}], badges: [{id,txt}]
    const obst=[], labels=[];
    shown.forEach(id=>{ const n=nodes[id]; if(!n) return; const [x,y,lab]=n;
      obst.push({k:"node",id,r:{x1:x-58,y1:y-50,x2:x+64,y2:y+56}});
      obst.push({k:"nlabel",id,r:R(x,y+76,pw(lab),30)}); });
    const score=(r,pad)=>{ let s=oob(r)*400; obst.forEach(o=>s+=area(r,o.r,pad)); labels.forEach(o=>s+=area(r,o,pad)*1.5); return s; };
    // badges first: they sit above their node
    const bOut=badges.map(b=>{ const n=nodes[b.id]; const [x,y]=n; const w=pw(b.txt);
      const cands=[[x,y-80],[x+w/2-40,y-80],[x-w/2+40,y-80],[x,y-108],[x+70+w/2,y-28],[x-64-w/2,y-28],[x+70+w/2,y+14],[x-64-w/2,y+14],[x,y-136],[x+w/2-40,y-108],[x-w/2+40,y-108]];
      let best=null,bs=Infinity; for(const [cx,cy] of cands){ const r=R(cx,cy,w,30); const s=score(r,6); if(s<bs){bs=s;best=[cx,cy,r];} if(s===0) break; }
      labels.push(best[2]); return {id:b.id,x:best[0],y:best[1],score:bs}; });
    const fOut=flows.map(f=>{ if(!f.label) return null; const w=pw(f.label);
      const px=-f.uy, py=f.ux; let best=null,bs=Infinity;
      outer: for(const t of [.5,.42,.58,.34,.66,.26,.74,.18,.82,.12,.88]) for(const d of [16,-16,0,34,-34,52,-52]){
        const P0=pt(f,t); const cx=P0[0]+px*d, cy=P0[1]+py*d; const r=R(cx,cy,w,30); const s=score(r,6);
        if(s<bs){bs=s;best=[cx,cy,r];} if(s===0) break outer; }
      labels.push(best[2]); return {x:best[0],y:best[1],score:bs}; });
    // node labels colliding with each other / nodes (data problems)
    const issues=[];
    const nl=obst.filter(o=>o.k==="nlabel"), nb=obst.filter(o=>o.k==="node");
    nl.forEach((a,i)=>{ nl.forEach((b,j)=>{ if(j>i&&area(a.r,b.r,4)>0) issues.push(`node labels ${a.id}/${b.id} touch`); });
      nb.forEach(b=>{ if(b.id!==a.id&&area(a.r,b.r,2)>0) issues.push(`label of ${a.id} hits node ${b.id}`); });
      if(oob(a.r)>0) issues.push(`label of ${a.id} off canvas`); });
    nb.forEach((a,i)=>nb.forEach((b,j)=>{ if(j>i&&area(a.r,b.r,6)>0) issues.push(`nodes ${a.id}/${b.id} overlap`); }));
    bOut.forEach((b,i)=>{ if(b.score>0) issues.push(`badge on ${badges[i].id} "${badges[i].txt}" overlaps`); });
    fOut.forEach((f,i)=>{ if(f&&f.score>0) issues.push(`flow label "${flows[i].label}" (${flows[i].a}>${flows[i].b}) overlaps ${Math.round(f.score)}`); });
    return {badges:bOut, flows:fOut, issues};
  }
  // Fit each lesson's nodes (and zones) to the canvas: spreads cramped layouts, pulls labels back on canvas.
  function fit1(vals, lo, hi, extL, extR, cap){
    let b=cap; const n=vals.length;
    for(let i=0;i<n;i++) for(let j=0;j<n;j++){ const d=vals[j]-vals[i]; if(d>0) b=Math.min(b,(hi-lo-extR[j]-extL[i])/d); }
    let mn=Infinity,mx=-Infinity; for(let i=0;i<n;i++){ mn=Math.min(mn,b*vals[i]-extL[i]); mx=Math.max(mx,b*vals[i]+extR[i]); }
    const a=(lo+hi)/2-(mn+mx)/2; return [a,b];
  }
  function normalize(l){
    if(l._norm) return; l._norm=true;
    const ids=Object.keys(l.nodes); if(!ids.length) return;
    const xs=ids.map(id=>l.nodes[id][0]), ys=ids.map(id=>l.nodes[id][1]);
    const eL=ids.map(id=>Math.max(58,pw(l.nodes[id][2])/2)), eR=ids.map(id=>Math.max(64,pw(l.nodes[id][2])/2));
    const [ax,bx]=fit1(xs,10,990,eL,eR,1.35);
    const [ay,by]=fit1(ys,-14,548,ids.map(()=>96),ids.map(()=>92),1.25);
    ids.forEach(id=>{ const n=l.nodes[id]; n[0]=Math.round(ax+bx*n[0]); n[1]=Math.round(ay+by*n[1]); });
    const fz=z=>[Math.round(ax+bx*z[0]),Math.round(ay+by*z[1]),Math.round(bx*z[2]),Math.round(by*z[3]),z[4]];
    if(l.zones) l.zones=l.zones.map(fz);
    (l.steps||[]).forEach(st=>{ if(Array.isArray(st.zones)) st.zones=st.zones.map(fz); });
  }
  // Point on a flow (straight or bent)
  function pt(f,t){ if(f.cx==null) return [f.x1+(f.x2-f.x1)*t, f.y1+(f.y2-f.y1)*t];
    const a=(1-t)*(1-t), b=2*(1-t)*t, c=t*t; return [a*f.x1+b*f.cx+c*f.x2, a*f.y1+b*f.cy+c*f.y2]; }
  function hits(f,nodes,shown){ let n=0; for(const id of shown){ if(id===f.a||id===f.b) continue; const q=nodes[id]; if(!q) continue;
      const bx={x1:q[0]-62,y1:q[1]-54,x2:q[0]+68,y2:q[1]+94};
      for(let t=0.04;t<0.97;t+=0.03){ const [x,y]=pt(f,t); if(x>bx.x1&&x<bx.x2&&y>bx.y1&&y<bx.y2){ n++; break; } } } return n; }
  // Bend edges that would pass through another node
  function bend(flows,nodes,shown){
    flows.forEach(f=>{ f.cx=null; if(!hits(f,nodes,shown)) return;
      const mx=(f.x1+f.x2)/2, my=(f.y1+f.y2)/2, px=-f.uy, py=f.ux; let best=null,bn=Infinity;
      for(const d of [70,-70,110,-110,150,-150,200,-200,260,-260]){ const g=Object.assign({},f,{cx:mx+px*d*2,cy:my+py*d*2});
        if(g.cy<-10||g.cy>560||g.cx<0||g.cx>1000){ continue; }
        const h=hits(g,nodes,shown); if(h<bn){bn=h;best=g;} if(h===0) break; }
      if(best){ f.cx=best.cx; f.cy=best.cy; } });
    return flows;
  }
  root.DGLayout={layout,pw,normalize,bend,pt};
})(typeof window!=="undefined"?window:globalThis);
