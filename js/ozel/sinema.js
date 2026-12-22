/* Sinema: anlatımlı canlandırmalar. Her sahne yalnız "ilerleme"ye bakarak çizilir, bu yüzden ileri geri sarılabilir. */
(function(){
'use strict';
const h=SZ.h, C=SZ.c2, {min,max}=Math;

/* ---------- çizim yüzeyi: tuval + formül katmanı ---------- */
// Mantıksal ölçü: geniş ekranda yükseklik 900, dar ekranda genişlik 900 birim. Başlangıç noktası ortadadır.
function yuzey(kap,T){
  const kat=h('div.film-tex',{'aria-hidden':'true'}); kap.append(kat); const hav=new Map(); let kare=0, ox=0,oy=0,ok=1;
  const F={T,
    kur(g,w,b){ F.g=g; F.gen=w/b>1.15; F.W=F.gen?900*w/b:900; F.H=F.gen?900:900*b/w; F.k=w/F.W; F.A=F.gen?{x:-F.W*.235,y:0,k:1}:{x:0,y:-F.H*.17,k:.84}; F.B=F.gen?{x:F.W*.25,y:0,en:F.W*.46}:{x:0,y:F.H*.33,en:850}; ox=oy=0;ok=1; g.translate(w/2,b/2); g.scale(F.k,F.k); kare++; },
    son(){ hav.forEach(e=>{ if(e._k!==kare&&!e._g){ e._g=true; e.style.opacity=0; } }); },
    e:(a,b)=>SZ.yumusak((F.u-a)/((b-a)||1e-9)), l:(a,b)=>SZ.sikis((F.u-a)/((b-a)||1e-9),0,1),
    grup(Z,f){ const g=F.g,k=Z.k||1,s=[ox,oy,ok]; g.save(); g.translate(Z.x,Z.y); g.scale(k,k); ox+=Z.x*ok; oy+=Z.y*ok; ok*=k; f(); [ox,oy,ok]=s; g.restore(); },
    op(a,f){ const g=F.g,o=g.globalAlpha; g.globalAlpha=o*a; f(); g.globalAlpha=o; },
    tex(id,s,x,y,o={}){ let e=hav.get(id); if(!e){ e=h('span'); hav.set(id,e); kat.append(e); } const op=(o.op??1)*F.g.globalAlpha; e._k=kare; if(op<.01){ e._g=true; e.style.opacity=0; return; } e._g=false; const boy=(o.boy||46)*F.k*ok,en=(o.en||F.B.en)*F.k; if(e._s!==s||e._b!==boy){ e._s=s; e._b=boy; e.innerHTML=SZ.tex(s); e.style.fontSize=boy+'px'; const w=e.offsetWidth; if(w>en) e.style.fontSize=boy*en/w+'px'; } e.style.color=o.renk||T.murekkep; e.style.opacity=op; e.style.transform=`translate(${(F.W/2+ox+x*ok)*F.k}px,${(F.H/2+oy+y*ok)*F.k}px) translate(${o.hiza==='left'?0:o.hiza==='right'?-100:-50}%,-50%)`; },
    yazi(s,x,y,o={}){ if((o.op??1)<.01) return; F.op(o.op??1,()=>C.yazi(F.g,s,x,y,{boy:34,kalin:600,renk:T.murekkep,...o})); },
    cizgi(n,renk,k=5,o={}){ const p=o.p??1; if(p<=0) return; if(p<1){ let L=0; const b=[]; for(let i=1;i<n.length;i++){ const d=Math.hypot(n[i][0]-n[i-1][0],n[i][1]-n[i-1][1]); b.push(d); L+=d; } let kal=L*p; const m=[n[0]]; for(let i=1;i<n.length&&kal>0;i++){ const d=b[i-1]; if(d<=kal){ m.push(n[i]); kal-=d; } else { const t=kal/d; m.push([n[i-1][0]+(n[i][0]-n[i-1][0])*t,n[i-1][1]+(n[i][1]-n[i-1][1])*t]); kal=0; } } n=m; } F.op(o.op??1,()=>C.cizgi(F.g,n,renk,k,o.kes)); },
    cok(n,d,c,k=4,op=1){ if(op<.01) return; F.op(op,()=>C.cokgen(F.g,n,d,c,k)); },
    kare(x,y,w,b,d,c,k=4,op=1){ F.cok([[x,y],[x+w,y],[x+w,y+b],[x,y+b]],d,c,k,op); },
    daire(x,y,r,d,c,k=4,op=1){ if(op<.01||r<=0) return; F.op(op,()=>C.daire(F.g,x,y,r,d,c,k)); },
    ok(x1,y1,x2,y2,renk,k=6,op=1){ if(op<.01) return; F.op(op,()=>C.ok(F.g,x1,y1,x2,y2,renk,k,26)); },
    yay(x,y,r,a,b,renk,k=5,op=1){ F.op(op,()=>{ const g=F.g; g.beginPath(); g.arc(x,y,r,a,b,b<a); g.strokeStyle=renk; g.lineWidth=k; g.stroke(); }); },
    egri(f,x0,x1,X,Y,renk,k=6,p=1){ const n=[]; const N=140; for(let i=0;i<=N*p;i++){ const x=x0+(x1-x0)*i/N; n.push([X(x),Y(f(x))]); } if(n.length>1) C.cizgi(F.g,n,renk,k); },
    s:C.saydam };
  return F;
}
const cizKare=(F,f,i,u,t,g,w,b)=>{ F.kur(g,w,b); F.u=u; F.t=t; F.i=i; try{ f[i].ciz(F); }catch(e){ if(!f._h){ f._h=1; console.error('film',i,e); } } F.son(); };

/* durağan ya da üzerine gelince oynayan küçük kare */
SZ.filmKare=function(ust,m){
  const T=SZ.evren(m.ders.split('/')[0]).tema, kap=h('div.film-on',{stil:{background:T.zemin}}); ust.append(kap); const F=yuzey(kap,T), f=SZ.filmTanim[m.id]; let u=m.afis[1],oyna=false,t=0;
  const o={dolu:true,canli:false,ciz(g,w,b,_,dt){ if(oyna){ t+=dt; u=(m.afis[1]+t/f[m.afis[0]].s)%1; } cizKare(F,f,m.afis[0],u,u*f[m.afis[0]].s,g,w,b); }}, tv=SZ.tuval(kap,o);
  kap._oyna=v=>{ if(SZ.azHareket()) return; oyna=o.canli=v; if(!v){ u=m.afis[1]; t=0; } tv.yenile(); };
  SZ.sayfaKapanis(tv.kapat); return kap;
};

/* ---------- oynatıcı ---------- */
const sure=s=>max(s.s,s.y.length/14+1.4);
SZ.filmSure=id=>SZ.filmTanim[id].reduce((a,s)=>a+sure(s),0);
const saat=x=>{ x=Math.floor(x+.01); return Math.floor(x/60)+':'+String(x%60).padStart(2,'0'); };
const IK={oyna:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15a1 1 0 0 0 1.500.86l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>',dur:'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><rect x="5.500" y="4" width="4.500" height="16" rx="1.200"/><rect x="14" y="4" width="4.500" height="16" rx="1.200"/></svg>',tam:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>'};
function oynatici(kok,m,T){
  const f=SZ.filmTanim[m.id], S=f.map(sure), bas=S.map((_,i)=>S.slice(0,i).reduce((a,b)=>a+b,0)), top=S.reduce((a,b)=>a+b,0);
  let i=0,t=0,oyn=false,bitti=false,hiz=1,sesli=false,kon=0; const HIZ=[1,1.5,.75];
  const ekran=h('div.film-ekran'), alt=h('p.film-alt'); const F=yuzey(ekran,T);
  const oy=h('button.film-oyna',{type:'button','aria-label':'Oynat',html:IK.oyna,onclick:()=>oyna(!oyn)}), cub=h('input',{type:'range',min:0,max:top,step:.05,value:0,'aria-label':'Filmde konum'}), zam=h('span.film-zaman'), hz=h('button.dg',{type:'button','aria-label':'Hız: 1 kat',onclick(){ hiz=HIZ[(HIZ.indexOf(hiz)+1)%3]; hz.textContent=SZ.sayi(hiz,2)+'×'; hz.setAttribute('aria-label','Hız: '+SZ.sayi(hiz,2)+' kat'); if(sesli&&oyn) konus(); }},'1×'), ss=h('button.dg',{type:'button','aria-pressed':'false',onclick:sesDegis},'Sesli anlat'), tm=h('button.dg.film-tam',{type:'button','aria-label':'Tam ekran',html:IK.tam,onclick(){ document.fullscreenElement?document.exitFullscreen():kutu.requestFullscreen&&kutu.requestFullscreen(); }});
  const bol=h('div.film-bol',{'aria-hidden':'true'},bas.slice(1).map(b=>h('i',{stil:{left:b/top*100+'%'}})));
  const son=h('div.film-son',{hidden:true}); const metin=h('ol.film-metin',f.map((s,k)=>h('li',h('button',{type:'button',onclick(){ git(bas[k]+.01); oyna(true); kutu.scrollIntoView({block:'nearest',behavior:SZ.azHareket()?'auto':'smooth'}); }},s.y))));
  const kutu=h('div.film',{tabindex:0,'aria-label':m.ad+' filmi. Boşluk tuşu oynatır, oklar bölüm değiştirir.',onkeydown(e){ if(e.target!==kutu&&e.key===' ') return; if(e.key===' '){ e.preventDefault(); oyna(!oyn); } else if(e.target!==cub&&(e.key==='ArrowRight'||e.key==='ArrowLeft')){ e.preventDefault(); const k=SZ.sikis(i+(e.key==='ArrowRight'?1:t>1.5?0:-1),0,f.length-1); git(bas[k]+.01); } }},
    h('div.film-cer',ekran,h('button.film-dokun',{type:'button',tabindex:-1,'aria-hidden':'true',onclick:()=>oyna(!oyn)}),son),alt,h('div.film-kon',oy,h('div.film-cub',cub,bol),zam,ss,hz,document.fullscreenEnabled?tm:null));
  kok.append(kutu,h('details.film-det',h('summary','Filmin metni'),metin));
  const konus=()=>{ kon=0; if(!window.speechSynthesis) return; speechSynthesis.cancel(); if(!sesli||!oyn) return; const no=kon=Math.random(); const x=new SpeechSynthesisUtterance(f[i].o||f[i].y); x.lang='tr-TR'; x.rate=min(1.6,.98*hiz); const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang)); if(v) x.voice=v; const bit=()=>{ if(kon===no) kon=0; }; x.onend=bit; x.onerror=bit; setTimeout(bit,S[i]*2600/hiz); speechSynthesis.speak(x); };
  function sesDegis(){ if(!window.speechSynthesis){ SZ.bildir('Bu tarayıcı sesli okumayı desteklemiyor. Altyazıyla izleyebilirsin.'); return; } const ac=()=>{ sesli=!sesli; ss.setAttribute('aria-pressed',sesli); ss.classList.toggle('secili',sesli); if(sesli&&!speechSynthesis.getVoices().some(v=>/^tr/i.test(v.lang))) SZ.bildir('Bu cihazda Türkçe ses bulamadım. Okunuş bozuk çıkarsa sesi kapatıp altyazıyla izle.'); konus(); }; if(!speechSynthesis.getVoices().length) setTimeout(ac,250); else ac(); }
  const gir=()=>{ alt.textContent=f[i].y; [...metin.children].forEach((e,k)=>e.classList.toggle('su',k===i)); konus(); };
  const cubuk=()=>{ const x=bas[i]+t; cub.value=x; cub.style.setProperty('--d',x/top*100+'%'); zam.textContent=saat(x)+' / '+saat(top); cub.setAttribute('aria-valuetext',`Bölüm ${i+1}, ${saat(x)}`); };
  function git(x){ x=SZ.sikis(x,0,top-.02); const k=bas.reduce((a,b,j)=>x>=b?j:a,0); t=x-bas[k]; bitti=false; son.hidden=true; if(k!==i){ i=k; gir(); } else if(sesli) konus(); cubuk(); }
  function oyna(v){ if(v&&bitti) git(0); oyn=v; kutu.classList.toggle('oynuyor',v); oy.innerHTML=v?IK.dur:IK.oyna; oy.setAttribute('aria-label',v?'Duraklat':'Oynat'); if(v) konus(); else window.speechSynthesis&&speechSynthesis.cancel(); }
  cub.addEventListener('input',()=>git(+cub.value));
  const bitir=()=>{ bitti=true; oyna(false); const k=SZ.kayit.veri; (k.film=k.film||{})[m.id]=1; SZ.kayit.yaz(); const l=SZ.filmListe,sn=l[(l.indexOf(m)+1)%l.length]; SZ.bosalt(son).append(h('div',h('h2',m.ad),h('div.dg-sira',h('a.dg.ana',{href:'#/'+m.ders},'Derse git: '+SZ.dersBilgi(m.ders).ad),h('a.dg',{href:'#/sinema/'+sn.id},'Sıradaki: '+sn.ad),h('button.dg',{type:'button',onclick:()=>{ git(0); oyna(true); }},'Baştan izle')))); son.hidden=false; };
  const tv=SZ.tuval(ekran,{dolu:true,canli:true,ciz(g,w,b,_,dt){ if(oyn){ t+=dt*hiz; if(t>=S[i]){ if(sesli&&kon) t=S[i]; else if(i===f.length-1){ t=S[i]; bitir(); } else { i++; t=0; gir(); } } cubuk(); } cizKare(F,f,i,min(1,t/S[i]),t,g,w,b); }});
  SZ.sayfaKapanis(()=>{ tv.kapat(); window.speechSynthesis&&speechSynthesis.cancel(); document.fullscreenElement&&document.exitFullscreen(); }); gir(); cubuk();
  return {git,oyna,bas,S,kutu,get i(){return i;},top};
}

/* ---------- sayfa ---------- */
SZ.ozel.sinema=function(kok,id,par){
  const m=id&&SZ.filmListe.find(x=>x.id===id);
  if(m){ const e=SZ.evren(m.ders.split('/')[0]); SZ.temaUygula(e.tema); document.title=m.ad+' · Sinema · Sonsuz'; const yer=h('div'); const l=SZ.filmListe,k=l.indexOf(m); kok.append(h('div.sayfa.ders',h('div.kap.film-sayfa',h('header.ders-bas',h('h1',m.ad),h('p.merak',m.soz)),yer,h('nav.ders-alt',{'aria-label':'Filmler arası'},h('a',{href:'#/sinema'},h('small','Bütün filmler'),h('b','Sinema')),h('a',{href:'#/sinema/'+l[(k+1)%l.length].id},h('small','Sıradaki film'),h('b',l[(k+1)%l.length].ad)))))); const o=oynatici(yer,m,e.tema); SZ.ozel.sinema.son=o; if(par.get('t')) o.git(+par.get('t')); if(par.get('o')) o.oyna(true); return; }
  if(id){ location.replace('#/sinema'); return; }
  const g=h('div.oy-galeri'); const cek=['Hepsi','Temel','Orta','İleri']; let sec=0; const iz=SZ.kayit.veri.film||{};
  const doldur=()=>{ [...g.children].forEach((a,k)=>{ a.hidden=!!sec&&SZ.filmListe[k].duzey!==cek[sec]; }); };
  SZ.filmListe.forEach(x=>{ const a=h('a',{href:'#/sinema/'+x.id}); const on=SZ.filmKare(a,x); a.addEventListener('pointerenter',()=>on._oyna(true)); a.addEventListener('pointerleave',()=>on._oyna(false)); a.append(h('h2',x.ad),h('p',x.soz),h('p.film-kun',`${x.duzey} · ${saat(SZ.filmSure(x.id))}${iz[x.id]?' · izledin':''}`)); g.append(a); });
  const s=h('div.sekme',{role:'group','aria-label':'Düzey'},cek.map((c,k)=>h('button.dg'+(k?'':'.secili'),{type:'button','aria-pressed':String(!k),onclick(){ sec=k; [...s.children].forEach((b,j)=>{ b.classList.toggle('secili',j===k); b.setAttribute('aria-pressed',j===k); }); doldur(); }},c)));
  kok.append(h('div.sayfa.ders',h('div.kap',h('header.ders-bas',h('h1','Sinema'),h('p.merak','Büyük fikirler, birer dakikalık filmlerde. Dur, geri sar, bölüm atla; istersen sesli dinle.')),s,g)));
};
})();
