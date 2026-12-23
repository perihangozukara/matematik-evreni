/* 2B sahne: DPR'ye duyarlı tuval, grafik ekseni, sürüklenebilir tutamaç, denetimler */
(function(){
'use strict';
const h=SZ.h;
const YAZI='"Onest",system-ui,"Segoe UI",sans-serif';

/* Görünürken çalışan tuval */
SZ.tuval=function(ust,o,kapat){
  const c=h('canvas',{tabindex:o.odak?0:null}), g=c.getContext('2d'); ust.append(c);
  const a={c,g,w:0,h:0,t:0,gorunur:true,kirli:true};
  const boy=()=>{ const r=ust.getBoundingClientRect(); const w=Math.max(40,Math.round(r.width)); const oran=typeof o.oran==='function'?o.oran(w):o.oran; const y=o.dolu?Math.max(40,Math.round(r.height)):Math.round(Math.min(w/oran,o.enfazla||innerHeight*.72));
    const d=Math.min(2,devicePixelRatio||1); if(a.w===w&&a.h===y) return; a.w=w;a.h=y;a.d=d;c.width=w*d;c.height=y*d;c.style.width=w+'px';c.style.height=y+'px'; a.kirli=true; o.boy&&o.boy(a); };
  const ro=new ResizeObserver(boy); ro.observe(ust); boy();
  const io=new IntersectionObserver(e=>{a.gorunur=e[0].isIntersecting; a.kirli=true;}); io.observe(c);
  a.yenile=()=>{a.kirli=true;};
  const ciz=dt=>{ a.kirli=false; a.t+=dt; g.setTransform(a.d,0,0,a.d,0,0); g.clearRect(0,0,a.w,a.h); g.lineJoin=g.lineCap='round'; o.ciz(g,a.w,a.h,a.t,dt,a); }; a.simdi=()=>ciz(0); const dur=SZ.tik((t,dt)=>{ if(a.gorunur&&(o.canli||a.kirli)) ciz(dt); });
  // işaretçi
  const kon=e=>{ const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*a.w/r.width,(e.clientY-r.top)*a.h/r.height]; };
  let bas=false;
  if(o.bas||o.surukle||o.gez||o.birak){ c.style.touchAction=o.kaydirSerbest?'pan-y':'none';
    c.addEventListener('pointerdown',e=>{ const [x,y]=kon(e); const r=o.bas?o.bas(x,y,e,a):true; if(r!==false){ bas=true; try{c.setPointerCapture(e.pointerId);}catch(_){} } a.yenile(); });
    c.addEventListener('pointermove',e=>{ const [x,y]=kon(e); if(bas){ o.surukle&&o.surukle(x,y,e,a); a.yenile(); } else if(o.gez){ o.gez(x,y,e,a); a.yenile(); } });
    const bir=e=>{ if(bas){ bas=false; const [x,y]=kon(e); o.birak&&o.birak(x,y,e,a); a.yenile(); } }; c.addEventListener('pointerup',bir); c.addEventListener('pointercancel',bir); c.addEventListener('pointerleave',()=>{ o.cik&&o.cik(a); a.yenile(); }); }
  a.kapat=()=>{dur();ro.disconnect();io.disconnect();}; kapat&&kapat(a.kapat);
  return a;
};

/* ortak çizim yardımcıları */
const C2=SZ.c2={
  yazi(g,s,x,y,o={}){ g.save(); g.font=(o.kalin||500)+' '+(o.boy||14)+'px '+(o.aile||YAZI); g.fillStyle=o.renk||'#fff'; g.textAlign=o.hiza||'center'; g.textBaseline=o.taban||'middle'; if(o.arka){ const w=g.measureText(s).width+10,b=(o.boy||14)+8; g.save(); g.fillStyle=o.arka; const x0=o.hiza==='left'?x-5:o.hiza==='right'?x-w+5:x-w/2; C2.kutu(g,x0,y-b/2,w,b,5); g.fill(); g.restore(); } if(o.hale){ g.save(); g.lineJoin='round'; g.strokeStyle=o.hale; g.lineWidth=(o.boy||14)*.34; g.strokeText(s,x,y); g.restore(); } g.fillText(s,x,y); g.restore(); },
  kutu(g,x,y,w,b,r=6){ g.beginPath(); g.roundRect(x,y,w,b,r); },
  ok(g,x1,y1,x2,y2,renk,k=2.5,u=11){ const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1); if(L<.5) return; u=Math.min(u,L*.6); g.save(); g.strokeStyle=g.fillStyle=renk; g.lineWidth=k; g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2-Math.cos(a)*u*.8,y2-Math.sin(a)*u*.8); g.stroke(); g.beginPath(); g.moveTo(x2,y2); g.lineTo(x2-u*Math.cos(a-.42),y2-u*Math.sin(a-.42)); g.lineTo(x2-u*Math.cos(a+.42),y2-u*Math.sin(a+.42)); g.closePath(); g.fill(); g.restore(); },
  cizgi(g,n,renk,k=2,kes){ g.save(); g.strokeStyle=renk; g.lineWidth=k; if(kes) g.setLineDash(kes); g.beginPath(); n.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.stroke(); g.restore(); },
  cokgen(g,n,dolgu,cizgi,k=2){ g.beginPath(); n.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); if(dolgu){g.fillStyle=dolgu;g.fill();} if(cizgi){g.strokeStyle=cizgi;g.lineWidth=k;g.stroke();} },
  daire(g,x,y,r,dolgu,cizgi,k=2){ g.beginPath(); g.arc(x,y,Math.max(0,r),0,7); if(dolgu){g.fillStyle=dolgu;g.fill();} if(cizgi){g.strokeStyle=cizgi;g.lineWidth=k;g.stroke();} },
  saydam(c,a){ if(c[0]!=='#') return c; const n=SZ.hex(c); return `rgba(${n>>16},${n>>8&255},${n&255},${a})`; },
  kar(a,b,t){ const p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),f=s=>Math.round(((p>>s)&255)*(1-t)+((q>>s)&255)*t); return `rgb(${f(16)},${f(8)},${f(0)})`; }
};

/* güzel aralık */
const aralik=(d,n)=>{ const r=d/n,p=10**Math.floor(Math.log10(r)),m=r/p; return (m<1.5?1:m<3.5?2:m<7.5?5:10)*p; };
SZ.aralik=aralik;

/* Koordinat düzlemi. o:{x:[a,b],y:[c,d],esit,izgara,ciz(p,t,dt),tut:[...],gezin,piX,canli,oran} */
SZ.grafik=function(ust,o,T,kapat){
  const p={x0:o.x[0],x1:o.x[1],y0:o.y[0],y1:o.y[1],T}; let aktif=null,pan=null;
  const tut=o.tut||[];
  const olcek=a=>{ p.w=a.w;p.h=a.h;p.g=a.g; let sx=a.w/(p.x1-p.x0),sy=a.h/(p.y1-p.y0); if(o.esit){ const s=Math.min(sx,sy); const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2; p.sx=p.sy=s; p.gx0=cx-a.w/2/s;p.gx1=cx+a.w/2/s;p.gy0=cy-a.h/2/s;p.gy1=cy+a.h/2/s; } else { p.sx=sx;p.sy=sy;p.gx0=p.x0;p.gx1=p.x1;p.gy0=p.y0;p.gy1=p.y1; } };
  p.X=x=>(x-p.gx0)*p.sx; p.Y=y=>(p.gy1-y)*p.sy; p.tx=X=>p.gx0+X/p.sx; p.ty=Y=>p.gy1-Y/p.sy;
  const enyakin=(X,Y)=>{ let e=null,m=30; tut.forEach(k=>{ if(k.gizli) return; const d=Math.hypot(p.X(k.x)-X,p.Y(k.y)-Y); if(d<m){m=d;e=k;} }); return e; };
  Object.assign(p,{
    izgara(){ const g=p.g; const ax=o.piX?Math.PI/2:aralik(p.gx1-p.gx0,Math.max(4,p.w/80)), ay=aralik(p.gy1-p.gy0,Math.max(3,p.h/64)); g.lineWidth=1; g.strokeStyle=T.izgara; g.beginPath();
      for(let x=Math.ceil(p.gx0/ax)*ax;x<=p.gx1;x+=ax){ const X=Math.round(p.X(x))+.5; g.moveTo(X,0);g.lineTo(X,p.h);} for(let y=Math.ceil(p.gy0/ay)*ay;y<=p.gy1;y+=ay){ const Y=Math.round(p.Y(y))+.5; g.moveTo(0,Y);g.lineTo(p.w,Y);} g.stroke();
      if(o.eksensiz) return; g.strokeStyle=T.eksen; g.lineWidth=1.5; g.beginPath(); const Y0=p.Y(0),X0=p.X(0); g.moveTo(0,Y0);g.lineTo(p.w,Y0);g.moveTo(X0,0);g.lineTo(X0,p.h);g.stroke();
      const yy=SZ.sikis(Y0+13,12,p.h-9),xx=SZ.sikis(X0-7,26,p.w-4), b=k=>{const d=Math.max(0,Math.ceil(-Math.log10(k)-1e-9));return v=>SZ.sayi(v,d);}, bx=b(ax),by=b(ay);
      for(let x=Math.ceil(p.gx0/ax)*ax;x<=p.gx1;x+=ax){ if(Math.abs(x)<ax/2) continue; const X=p.X(x); if(X<12||X>p.w-12) continue; let s; if(o.piX){ const n=Math.round(x/ax); s=n%2===0?(n/2===1?'π':n/2===-1?'−π':SZ.sayi(n/2,0)+'π'):(Math.abs(n)===1?'':SZ.sayi(Math.abs(n),0))+'π/2'; if(n%2&&n<0) s='−'+s; } else s=bx(x); C2.yazi(g,s,X,yy,{boy:12,renk:T.soluk}); }
      for(let y=Math.ceil(p.gy0/ay)*ay;y<=p.gy1;y+=ay){ if(Math.abs(y)<ay/2) continue; const Y=p.Y(y); if(Y<10||Y>p.h-10) continue; C2.yazi(g,by(y),xx,Y,{boy:12,renk:T.soluk,hiza:'right'}); } },
    fn(f,renk,k=2.5,a,b,kes){ const g=p.g; g.save(); g.strokeStyle=renk; g.lineWidth=k; if(kes)g.setLineDash(kes); g.beginPath(); let ac=false,po=0; const X0=a!=null?Math.max(0,p.X(a)):0,X1=b!=null?Math.min(p.w,p.X(b)):p.w; const son=X1; for(let X=X0;;X+=1.5){ if(X>son) X=son; const y=f(p.tx(X)); const Y=p.Y(y); if(!isFinite(y)||Math.abs(Y)>6e4){ac=false;} else { if(ac&&Math.abs(Y-po)>p.h*1.6&&(Y<0)!==(po<0)) ac=false; ac?g.lineTo(X,Y):g.moveTo(X,Y); ac=true; po=Y; } if(X>=son) break; } g.stroke(); g.restore(); },
    alan(f,a,b,renk,f2){ const g=p.g; g.fillStyle=renk; g.beginPath(); const n=Math.max(2,Math.ceil(Math.abs(p.X(b)-p.X(a))/2)); g.moveTo(p.X(a),p.Y(f2?f2(a):0)); for(let i=0;i<=n;i++){ const x=a+(b-a)*i/n; g.lineTo(p.X(x),p.Y(f(x))); } if(f2) for(let i=n;i>=0;i--){ const x=a+(b-a)*i/n; g.lineTo(p.X(x),p.Y(f2(x))); } else g.lineTo(p.X(b),p.Y(0)); g.closePath(); g.fill(); },
    nokta(x,y,renk,r=6,ici){ C2.daire(p.g,p.X(x),p.Y(y),r+2,T.zemin); C2.daire(p.g,p.X(x),p.Y(y),r,ici||renk,renk,2); },
    cizgi(n,renk,k=2,kes){ C2.cizgi(p.g,n.map(q=>[p.X(q[0]),p.Y(q[1])]),renk,k,kes); },
    cokgen(n,d,c,k){ C2.cokgen(p.g,n.map(q=>[p.X(q[0]),p.Y(q[1])]),d,c,k); },
    ok(x1,y1,x2,y2,renk,k){ C2.ok(p.g,p.X(x1),p.Y(y1),p.X(x2),p.Y(y2),renk,k); },
    daire(x,y,r,d,c,k){ C2.daire(p.g,p.X(x),p.Y(y),r*p.sx,d,c,k); },
    yazi(s,x,y,b={}){ C2.yazi(p.g,s,p.X(x)+(b.dx||0),p.Y(y)+(b.dy||0),{renk:T.murekkep,...b}); },
    yay(x,y,r,a,b,renk,k=2,dolgu){ const g=p.g; g.beginPath(); if(dolgu){g.moveTo(p.X(x),p.Y(y));} g.arc(p.X(x),p.Y(y),r,-a,-b,b>a); if(dolgu){g.closePath();g.fillStyle=dolgu;g.fill();} g.strokeStyle=renk;g.lineWidth=k;g.beginPath();g.arc(p.X(x),p.Y(y),r,-a,-b,b>a);g.stroke(); }
  });
  const tv=SZ.tuval(ust,{oran:o.oran||16/10,enfazla:o.enfazla,dolu:o.dolu,canli:o.canli,kaydirSerbest:!o.gezin&&!tut.length&&!o.bas,
    ciz(g,w,b,t,dt,a){ olcek(a); if(o.izgara!==false) p.izgara(); o.ciz(p,t,dt); tut.forEach(k=>{ if(k.gizli) return; const X=p.X(k.x),Y=p.Y(k.y),r=k===aktif?12:9; C2.daire(g,X,Y,r+6,C2.saydam(k.renk||T.a1,.22)); C2.daire(g,X,Y,r,k.renk||T.a1,T.zemin,2.5); if(k.ad) C2.yazi(g,k.ad,X,Y-r-13,{boy:15,kalin:700,renk:T.murekkep}); }); },
    bas(X,Y,e,a){ if(!p.g) olcek(a); aktif=enyakin(X,Y); if(aktif) return true; if(o.bas){ return o.bas(p.tx(X),p.ty(Y),p); } if(o.gezin){ pan=[X,Y,p.x0,p.x1,p.y0,p.y1]; return true; } return !!(o.sur); },
    surukle(X,Y){ if(aktif){ let x=p.tx(X),y=p.ty(Y); if(aktif.kisit)[x,y]=aktif.kisit(x,y); aktif.x=x;aktif.y=y; aktif.degisti&&aktif.degisti(aktif); o.degisti&&o.degisti(p); } else if(pan){ const dx=(X-pan[0])/p.sx,dy=(Y-pan[1])/p.sy; p.x0=pan[2]-dx;p.x1=pan[3]-dx;p.y0=pan[4]+dy;p.y1=pan[5]+dy; } else if(o.sur) o.sur(p.tx(X),p.ty(Y),p); },
    birak(){ if(aktif){ aktif.birak&&aktif.birak(aktif); o.degisti&&o.degisti(p);} aktif=null;pan=null; o.birak&&o.birak(p); },
    gez(X,Y,e,a){ if(!p.g) return; a.c.style.cursor=enyakin(X,Y)?'grab':(o.gezin?'move':(o.bas?'crosshair':'default')); p.fx=p.tx(X);p.fy=p.ty(Y); o.uzerinde&&o.uzerinde(p.fx,p.fy,p); }, cik(){ p.fx=null; o.uzerinde&&o.uzerinde(null,null,p); }
  },kapat);
  if(o.gezin) tv.c.addEventListener('wheel',e=>{ e.preventDefault(); const k=Math.exp(SZ.sikis(e.deltaY,-120,120)*.0016),r=tv.c.getBoundingClientRect(); const mx=p.tx(e.clientX-r.left),my=p.ty(e.clientY-r.top); p.x0=mx+(p.x0-mx)*k;p.x1=mx+(p.x1-mx)*k;p.y0=my+(p.y0-my)*k;p.y1=my+(p.y1-my)*k; tv.yenile(); },{passive:false});
  p.yenile=tv.yenile; p.tv=tv; p.tut=tut; p.yakin=k=>{ const cx=(p.x0+p.x1)/2,cy=(p.y0+p.y1)/2; p.x0=cx+(p.x0-cx)*k;p.x1=cx+(p.x1-cx)*k;p.y0=cy+(p.y0-cy)*k;p.y1=cy+(p.y1-cy)*k; tv.yenile(); };
  return p;
};

/* Ders sahnesine verilen araç takımı */
SZ.arac=function(kok,T){
  const kapa=[]; const alan=h('div.sahne-tuval'), pano=h('div.sahne-pano'), bilgi=h('div.sahne-bilgi'); kok.append(alan,bilgi,pano);
  const cizerler=[]; const yen=()=>cizerler.forEach(c=>c.yenile());
  const api={ T, alan, pano, R:SZ.R, c2:C2, yenile:yen, kapanis:f=>kapa.push(f),
    tuval(o){ const t=SZ.tuval(o.yer||alan,{oran:16/10,...o},f=>kapa.push(f)); cizerler.push(t); return t; },
    grafik(o){ const p=SZ.grafik(o.yer||alan,o,T,f=>kapa.push(f)); cizerler.push(p); return p; },
    uc(o){ const s=SZ.uc(o.yer||alan,o,T,f=>kapa.push(f)); cizerler.push(s); return s; },
    kaydir(o){ const k={v:o.deger}; const bic=o.bicim||(v=>SZ.sayi(v,o.adim<1?(o.adim<.1?2:1):0)); const cik=h('output',bic(k.v)); const g=h('input',{type:'range',min:o.min,max:o.max,step:o.adim||1,value:o.deger,'aria-label':o.ad.replace(/\$/g,''),oninput(){ k.v=+g.value; cik.textContent=bic(k.v); g.style.setProperty('--d',((k.v-o.min)/(o.max-o.min)*100)+'%'); o.degisti&&o.degisti(k.v); yen(); }}); g.style.setProperty('--d',((k.v-o.min)/(o.max-o.min)*100)+'%');
      const el=h('label.kaydir'+(o.renk?'.k'+o.renk:''),h('span.kad',{m:o.ad}),g,cik); pano.append(el); k.el=el; k.ayarla=v=>{ g.value=v; k.v=+g.value; cik.textContent=bic(k.v); g.style.setProperty('--d',((k.v-o.min)/(o.max-o.min)*100)+'%'); o.degisti&&o.degisti(k.v); yen(); }; return k; },
    dugme(ad,f,sinif){ const b=h('button.dg'+(sinif?'.'+sinif:''),{type:'button',m:ad,onclick(){ SZ.ses.tik(); f(b); yen(); }}); let s=pano.lastElementChild; if(!s||!s.classList.contains('dg-sira')){ s=h('div.dg-sira'); pano.append(s); } s.append(b); return b; },
    secim(ad,l,f,ilk=0){ const k={v:ilk}; const g=h('div.secim',{role:'group','aria-label':ad}); const bs=l.map((x,i)=>h('button',{type:'button',m:x,'aria-pressed':i===ilk?'true':'false',onclick(){ k.sec(i); SZ.ses.tik(); }})); k.sec=i=>{ k.v=i; bs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j)); f&&f(i); yen(); }; g.append(...bs); pano.append(h('div.secim-kap',ad?h('span.kad',{m:ad}):null,g)); return k; },
    ac(ad,v,f){ const k={v}; const c=h('input',{type:'checkbox',onchange(){ k.v=c.checked; f&&f(k.v); yen(); }}); c.checked=v; pano.append(h('label.acma',c,h('span',{m:ad}))); k.ayarla=x=>{c.checked=k.v=x;}; return k; },
    yaz(m){ if(bilgi._s!==m){ bilgi._s=m; bilgi.innerHTML=SZ.metin(m); } },
    kapat(){ kapa.forEach(f=>{try{f();}catch(e){}}); kapa.length=0; }
  };
  return api;
};
})();
