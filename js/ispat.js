/* İspat okuyucusu: hipotez, hüküm, gerekçeli adımlar ve adımla ilerleyen şekil */
(function(){
'use strict';
const h=SZ.h,C2=SZ.c2;
SZ.ispatlar={}; SZ.ispat=(grup,o)=>{ for(const k in o){ const p=o[k]; p.yol=grup+'/'+k; p.grup=grup; p.id=k; SZ.ispatlar[p.yol]=p; } };
SZ.ispatDosya=['sayilar','cebir','geometri','fonksiyonlar','trigonometri','olasilik','dusunme','analiz','lineer','bilgisayar','doga','burclar','tarih','hipotez'];
SZ.ispatYukle=l=>SZ.yukle([].concat(l||SZ.ispatDosya).map(x=>'js/ispat/'+x+'.js'));
/* aynı ispatı paylaşan kayıtlar asıl ispatı gösterir */
SZ.ispatGercek=p=>p&&p.ayni?SZ.ispatlar[p.ayni]:p;
/* bir dersin bütün ispatları: "kati", "kati2"… */
SZ.ispatBul=yol=>Object.values(SZ.ispatlar).filter(p=>p.yol===yol||(p.yol.startsWith(yol)&&/^\d$/.test(p.yol.slice(yol.length))));
SZ.ispatDers=p=>/^(tarih|hipotez)$/.test(p.grup)?null:p.grup+'/'+p.id.replace(/\d$/,'');
SZ.yontemler={'Doğrudan':'Verilenden başla, her adımda bilinen bir gerçeği kullan, istenene var.','Çelişki':'İstenenin yanlış olduğunu varsay. Bu varsayım imkânsız bir şeye götürüyorsa, varsayım yanlıştır.','Tümevarım':'İlk domino düşer. Her domino bir sonrakini düşürür. Öyleyse hepsi düşer.','Karşıt ters':'“Yağmur yağarsa yer ıslanır” demek, “yer kuruysa yağmur yağmamıştır” demektir. Bazen ikincisini göstermek kolaydır.','İnşa':'Var olduğunu söylemek yerine onu kur ve göster.','Hâllere ayırma':'Bütün olasılıkları birkaç duruma böl, her birini ayrı ayrı bitir. Hiçbirini unutma.','Değişmez':'Ne yaparsan yap değişmeyen bir şey bul. Başlangıçta ve sonda farklıysa, yol yoktur.','Sayma':'Aynı şeyi iki farklı yoldan say. Sonuçlar eşit olmak zorundadır.','Sıkıştırma':'Aradığını, ikisi de aynı yere giden bir alt ve bir üst sınırın arasına al.','Sonsuz iniş':'Bir çözüm varsa daha küçüğünü üret. Doğal sayılarda sonsuza kadar inilemez; demek hiç çözüm yok.'};

/* ---------- metin ---------- */
SZ.paraf=t=>String(t).split('\n\n').map(p=>/^\$\$/.test(p)?h('div.bolk',{html:SZ.texBol(p.replace(/^\$\$|\$\$$/g,''),true)}):h('p',{m:p}));

/* ---------- şekil: matematik koordinatlarıyla çizim ---------- */
const yum=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
SZ.sekil=function(g,w,b,T,al,k,p,t){
  const [x0,x1,y0,y1]=al,o=Math.min(w/(x1-x0),b/(y1-y0)),ox=w/2-o*(x0+x1)/2,oy=b/2+o*(y0+y1)/2; const X=x=>ox+x*o,Y=y=>oy-y*o,N=q=>[X(q[0]),Y(q[1])];
  const renk=c=>({m:T.murekkep,s:T.soluk,1:T.a1,2:T.a2,3:T.a3,z:T.zemin,p:T.panel,c:T.cizgi}[c]||c||T.murekkep); const yb=Math.max(13,Math.min(19,w/32));
  const S={g,w,b,T,X,Y,N,o,k,t,renk,yb,
    /* i. adım açılınca görünür; f(ilerleme) */
    v(i,f,j=99){ if(k<i||k>=j) return; const a=k===i?yum(p):1; g.save(); g.globalAlpha=Math.min(1,a*1.6); f(a); g.restore(); },
    d(n,c='m',kal=2.5,kes){ C2.cizgi(g,n.map(N),renk(c),kal,kes); },
    /* yolun a kadarını çizer */
    dy(n,a,c='m',kal=2.5){ const q=n.map(N),L=[0]; for(let i=1;i<q.length;i++) L.push(L[i-1]+Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1])); const s=L[L.length-1]*a,r=[q[0]]; for(let i=1;i<q.length;i++){ if(L[i]<=s) r.push(q[i]); else { const f=(s-L[i-1])/((L[i]-L[i-1])||1); r.push([q[i-1][0]+(q[i][0]-q[i-1][0])*f,q[i-1][1]+(q[i][1]-q[i-1][1])*f]); break; } } if(r.length>1) C2.cizgi(g,r,renk(c),kal); },
    p(n,dol,c,kal=2.5,sa=.25){ C2.cokgen(g,n.map(N),dol?C2.saydam(renk(dol),sa):null,c?renk(c):null,kal); },
    c(q,r,c='m',kal=2.5,dol,sa=.22){ C2.daire(g,X(q[0]),Y(q[1]),r*o,dol?C2.saydam(renk(dol),sa):null,c?renk(c):null,kal); },
    n(q,ad,yon='u',c='m',r=5){ C2.daire(g,X(q[0]),Y(q[1]),r,renk(c)); if(ad) S.y(q,ad,yon,c); },
    y(q,s,yon='o',c='m',boy=1){ const D={u:[0,-1.15],a:[0,1.15],l:[-1,0],r:[1,0],ul:[-.8,-.95],ur:[.8,-.95],al:[-.8,.95],ar:[.8,.95],o:[0,0]}[yon]||[0,0],B=yb*boy; C2.yazi(g,s,X(q[0])+D[0]*B,Y(q[1])+D[1]*B,{boy:B,renk:renk(c),kalin:600,hale:C2.saydam(T.panel,.72),hiza:D[0]<-.9?'right':D[0]>.9?'left':'center'}); },
    ok(a,b2,c='m',kal=2.5){ const u=N(a),q=N(b2); C2.ok(g,u[0],u[1],q[0],q[1],renk(c),kal); },
    /* o köşesinde a'dan b'ye açı yayı */
    a(o2,a,b2,r=26,c='1',ad,dik){ const O=N(o2),A=N(a),B=N(b2); let s=Math.atan2(A[1]-O[1],A[0]-O[0]),e=Math.atan2(B[1]-O[1],B[0]-O[0]); let f=e-s; while(f>Math.PI) f-=2*Math.PI; while(f<-Math.PI) f+=2*Math.PI; g.save(); if(dik){ const u=[Math.cos(s),Math.sin(s)],v=[Math.cos(e),Math.sin(e)],q=r*.62; C2.cizgi(g,[[O[0]+u[0]*q,O[1]+u[1]*q],[O[0]+(u[0]+v[0])*q,O[1]+(u[1]+v[1])*q],[O[0]+v[0]*q,O[1]+v[1]*q]],renk(c),2.2); } else { g.beginPath(); g.moveTo(...O); g.arc(O[0],O[1],r,s,s+f,f<0); g.closePath(); g.fillStyle=C2.saydam(renk(c),.3); g.fill(); g.beginPath(); g.arc(O[0],O[1],r,s,s+f,f<0); g.strokeStyle=renk(c); g.lineWidth=2.2; g.stroke(); } if(ad) C2.yazi(g,ad,O[0]+Math.cos(s+f/2)*(r+yb*.95),O[1]+Math.sin(s+f/2)*(r+yb*.95),{boy:yb,renk:T.murekkep,kalin:600}); g.restore(); },
    e(f,a,b2,c='1',kal=3,n=120){ const q=[]; for(let i=0;i<=n;i++){ const x=a+(b2-a)*i/n,y=f(x); if(isFinite(y)) q.push([x,y]); } S.d(q,c,kal); }
  }; return S; };

/* ---------- okuyucu ---------- */
let kagit=false; const KT=T=>({...T,koyu:false,zemin:'#fff',panel:'#fff',murekkep:'#14171d',soluk:'#5a606b',cizgi:'rgba(20,23,29,.28)',izgara:'rgba(20,23,29,.12)',eksen:'rgba(20,23,29,.5)'});
SZ.ispatKutu=function(p,T,o={}){
  const n=p.a.length; let k=0,an=1; const iz=SZ.kayit.veri; const ol=h('ol.isp-ad');
  const li=p.a.map(([x,ne])=>{ const l=h('li',{hidden:true},h('div.isp-x',...SZ.paraf(x)),ne?h('div.isp-ne',h('button.isp-sor',{type:'button',onclick(){ l.classList.add('ac'); SZ.ses.tik(); }},'Neden?'),h('div.isp-g',...SZ.paraf(ne))):null); ol.append(l); return l; });
  const say=h('span.isp-say',{'aria-live':'polite'}),ile=h('button.dg.ana',{type:'button',onclick:()=>git(k+1,1)}),geri=h('button.dg',{type:'button',onclick:()=>git(k-1,1)},'Geri al'),hep=h('button.dg',{type:'button',onclick:()=>git(n,1)},'Hepsini aç'); const giz=h('button.dg',{type:'button','aria-pressed':'false',onclick(){ const a=ol.classList.toggle('gizli'); li.forEach(l=>l.classList.remove('ac')); giz.setAttribute('aria-pressed',a); giz.classList.toggle('secili',a); SZ.ses.tik(); }},'Nedenleri gizle');
  const son=h('div.isp-son',{hidden:true},h('p.isp-kare',h('i',{'aria-hidden':'true'}),'İspat bitti.'),p.s?SZ.paraf(p.s):null);
  let tv=null; const git=(y,ses)=>{ y=Math.max(0,Math.min(n,y)); if(y!==k) an=y>k?0:1; k=y; li.forEach((l,i)=>{ l.hidden=i>=k; l.classList.toggle('yeni',i===k-1&&!!ses); }); son.hidden=k<n; ile.hidden=k>=n; hep.hidden=k>=n; geri.hidden=k<1; ile.textContent=k?'Sonraki adım':'İspata başla'; say.textContent=k?`${k} / ${n} adım`:`${n} adım`; if(k>=n&&ses){ (iz.ispat=iz.ispat||{})[p.yol]=1; SZ.kayit.yaz(); SZ.ses.dogru(); } else if(ses) SZ.ses.tik(); tv&&tv.yenile(); o.degisti&&o.degisti(k); };
  const sag=h('div.isp-govde',h('dl.isp-vi',h('div',h('dt','Hipotez',h('small','verilen')),h('dd',SZ.paraf(p.v))),h('div',h('dt','Hüküm',h('small','gösterilecek')),h('dd',SZ.paraf(p.g)))),ol,son,h('div.isp-dg',ile,hep,geri,giz,say));
  const kutu=h('article.isp'+(p.c?'.sek-var':''),h('header.isp-bas',h(o.bas||'h3',{m:p.b}),h('p',h('span',p.y),o.link?[h('a',{href:'#/ispat/'+p.yol},'Tam sayfa oku'),h('a',{href:'#/ispatoyunu/kur/'+p.yol},'Kendin kur')]:null)));
  if(p.c){ const al=h('div.isp-sekil',{role:'img','aria-label':'Şekil: '+p.b.replace(/\$[^$]*\$/g,'')}); kutu.append(h('div.isp-iki',al,sag)); const [a,b,c,d]=p.al||[-1.3,1.3,-1.1,1.1]; const kur=()=>{ tv=SZ.tuval(al,{oran:Math.max(.95,(b-a)/(d-c)),enfazla:Math.min(460,innerHeight*.56),canli:true,ciz(g,w,y,t,dt){ if(an<1) an=SZ.azHareket()?1:Math.min(1,an+dt/1.1); try{ p.c(SZ.sekil(g,w,y,kagit?KT(T):T,p.al||[-1.3,1.3,-1.1,1.1],k,an,SZ.azHareket()?0:t)); }catch(x){ console.error(p.yol,x); p.c=()=>{}; } }}); SZ.sayfaKapanis(tv.kapat); }; requestAnimationFrame(()=>al.isConnected&&kur()); } else kutu.append(sag);
  kutu._hepsi=()=>{ git(n); an=1; tv&&tv.simdi(); }; kutu._git=y=>git(y); git(o.acik??0); return kutu;
};
/* kâğıtta: bütün adımlar açık, şekil son hâlinde ve beyaz zemine göre */
const bas=v=>()=>{ kagit=v; document.querySelectorAll('.isp').forEach(x=>x._hepsi&&x._hepsi()); }; addEventListener('beforeprint',bas(true)); addEventListener('afterprint',bas(false));
/* ispat bağlantısı: başka sayfaların kullandığı küçük şerit */
SZ.ispatSerit=(yol,ad,us)=>h('a.film-serit.isp-serit',{href:'#/ispat'+(yol?'/'+yol:'')},h('i.isp-im',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M4 12h7M4 18h5"/><path d="M15 17.500l2.200 2.200L21.500 15"/></svg>'}),h('span',h('small',us||'İspatı'),h('span',{m:ad})));
SZ.ispatOyunSerit=()=>h('a.film-serit.isp-serit',{href:'#/ispatoyunu'},h('i.isp-im',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h11M9 12h11M4 19h11"/></svg>'}),h('span',h('small','İspat oyunu'),'Adımları diz, hatayı yakala'));
})();
