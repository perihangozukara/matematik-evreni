/* İspat oyunu: karışık adımları sıraya diz, gizlenmiş hatayı bul, karışık tura çık */
(function(){
'use strict';
const h=SZ.h,R=SZ.R,K=SZ.kayit;
const TEMA={...SZ.evren('dusunme').tema}; const SEV=['','Kolay','Orta','Zor'];
const V=()=>{ const v=K.veri.io=K.veri.io||{}; v.k=v.k||{}; v.h=v.h||{}; return v; };
const yildiz=n=>'★'.repeat(n)+'☆'.repeat(3-n);
const yil=(n,ek='')=>h('i.io-yil'+ek,{role:'img','aria-label':`3 üzerinden ${n} yıldız`},yildiz(n));
const puanla=(tur,id,n)=>{ const v=V()[tur]; if(!(v[id]>=n)) v[id]=n; const b=K.bugun(); K.veri.gun[b]=(K.veri.gun[b]||0)+1; K.yaz(); };
const yildizSay=ceza=>ceza?ceza<3?2:1:3;
/* "2. adım" gibi göndermeler oyuncunun dizdiği sıraya çevrilir; henüz konmamış adım "?" olur */
const esle=(t,yer)=>String(t).replace(/(?<!ispatın )(\d)\.(?=(?:(?:, | ve )\d\.)* adım)/g,(m,d)=>{ const s=yer(+d-1); return s?s+'.':'?.'; }); SZ.ispatEsle=esle;
/* karıştır; doğru sırayla başlamasın */
const karistir=(n,on)=>{ let a; const dogru=s=>s.every((x,i)=>on[x].every(q=>s.indexOf(q)<i)); for(let i=0;i<40;i++){ a=R.k([...Array(n).keys()]); if(!dogru(a)&&on[a[0]].length) break; } return a; };
/* başka bir ispattan kaçmış kart */
const yabanci=p=>{ const l=SZ.ispatListe().filter(q=>q.grup===p.grup&&q!==p&&q.id.replace(/\d$/,'')!==p.id.replace(/\d$/,'')).flatMap(q=>q.a.map(a=>[a,q])).filter(([a])=>a[0].length>45&&!/\d\. adım|doğru olsun|[Tt]ersini varsay|[Bb]itti|[Bb]ütün hâller|İlk domino/.test(a[0])); return l.length?R.s(l):null; };

const kutuVI=(v,g)=>h('dl.isp-vi',h('div',h('dt','Hipotez',h('small','verilen')),h('dd',SZ.paraf(v))),h('div',h('dt','Hüküm',h('small','gösterilecek')),h('dd',SZ.paraf(g))));
const sekilAl=(ciz,al,T,ad)=>{ const el=h('div.isp-sekil',{role:'img','aria-label':'Şekil: '+ad.replace(/\$[^$]*\$/g,'').trim()}); let tv=null; const [a,b,c,d]=al; requestAnimationFrame(()=>{ if(!el.isConnected) return; tv=SZ.tuval(el,{oran:Math.max(.95,(b-a)/(d-c)),enfazla:Math.min(460,innerHeight*.5),canli:true,ciz(g,w,y,t,dt){ try{ ciz(g,w,y,SZ.azHareket()?0:t,dt); }catch(x){ console.error(ad,x); ciz=()=>{}; } }}); SZ.sayfaKapanis(tv.kapat); }); return el; };
const salla=el=>{ el.classList.remove('io-salla'); void el.offsetWidth; el.classList.add('io-salla'); };

/* ---------- 1 · İspatı kur ---------- */
SZ.ispatKur=function(p,T,o={}){
  const n=p.a.length,on=SZ.siraOn(p),yz=o.yabanci?yabanci(p):null; let dz=[],ceza=0,ip=-1,ip2=false; const yer=i=>dz.indexOf(i)+1;
  const ol=h('ol.isp-ad.io-dizi'),hv=h('div.io-havuz',{role:'group','aria-label':'Karışık adımlar'}),ms=h('p.io-ms',{'aria-live':'polite'}),so=h('div.io-sonuc',{hidden:true,tabindex:'-1'});
  const ipb=h('button.dg',{type:'button',onclick:()=>ipucu()},'İpucu'),soru=h('h2.io-soru',''); let an=1,ek=0; const ekK=()=>{ let k=0; while(dz.includes(k)) k++; return k; };
  const S=karistir(n,on),kart={}; const yaz=()=>S.forEach(i=>{ const b=kart[i]; if(b&&b.isConnected&&/\d\.(?=(?:(?:, | ve )\d\.)* adım)/.test(p.a[i][0])) SZ.bosalt(b).append(...SZ.paraf(esle(p.a[i][0],yer))); });
  const de=(m,k)=>{ ms.className='io-ms'+(k?' '+k:''); ms.innerHTML=SZ.metin(m); };
  const say=()=>{ soru.textContent=dz.length?`${dz.length+1}. adım hangisi?`:'İspat hangi adımla başlar?'; };
  const uygun=i=>on[i].every(q=>dz.includes(q));
  function ipucu(){ if(dz.length>=n) return; const l=S.filter(i=>!dz.includes(i)&&uygun(i)).sort((a,b)=>a-b),i=l[0]; if(ip!==i){ ip=i; ip2=false; ceza++; de(`**Bu adımın nedeni:** ${esle(p.a[i][1],yer)}`,'ipuc'); } else if(!ip2){ ip2=true; ceza++; kart[i].classList.add('io-parla'); de('Işıyan kart sıradaki adım. Neden orada olduğunu düşün, sonra dokun.','ipuc'); } SZ.ses.tik(); }
  function sec(i,e){ const b=kart[i]; if(!uygun(i)){ ceza++; salla(b); SZ.ses.yanlis(); const ks=on[i].filter(q=>!dz.includes(q)).length; de(dz.length?(ks>1?`Daha erken. Bu adım, henüz koymadığın ${ks} adıma birden dayanıyor.`:'Daha erken. Bu adım, henüz koymadığın bir adıma dayanıyor. “Bunu nereden biliyorum?” diye sor.'):'İspat buradan başlayamaz: bu adım, daha önce kurulmuş bir şeyi kullanıyor. Yalnız hipoteze dayanan adımı ara.','kotu'); return; }
    dz.push(i); const k0=ek; ek=ekK(); if(ek!==k0) an=0; b.remove(); const [x,ne]=p.a[i]; const li=h('li.yeni',h('div.isp-x',...SZ.paraf(esle(x,yer))),h('div.isp-ne',...SZ.paraf(esle(ne||'',yer)))); ol.append(li); ip=-1; yaz(); say(); de(dz.length<n?'Doğru.':'','iyi'); if(dz.length<n){ SZ.ses.tik(); if(e&&e.detail===0){ const s=hv.querySelector('button'); s&&s.focus({preventScroll:true}); } } else bitir(); }
  function bitir(){ const y=yildizSay(ceza); hv.hidden=ipb.hidden=soru.hidden=ms.hidden=true; puanla('k',p.yol,y); y===3?SZ.ses.zafer():SZ.ses.dogru(); const baska=dz.some((x,i)=>x!==i); const kac=yz&&hv.contains(yz.el)?h('p',{m:`Dışarıda kalan kart yabancıydı: “${yz[1].b}” ispatından kaçmış. Ona hiç dokunmadın.`}):null;
    so.hidden=false; SZ.bosalt(so).append(...[h('p.isp-kare',yil(y,'.buyuk'),ceza?`İspatı ${ceza} kez takılarak kurdun.`:'İspatı hiç takılmadan kurdun.'),baska?h('p','Kütüphanedekinden başka bir sıra seçtin. O da geçerli: her adım yalnız kendinden öncekilere dayanıyor.'):null,kac,...SZ.paraf(p.s||'')].filter(Boolean)); if(o.bitti) o.bitti(y,so); }
  S.forEach(i=>{ kart[i]=h('button.io-kart',{type:'button',onclick:e=>sec(i,e)},...SZ.paraf(esle(p.a[i][0],yer))); hv.append(kart[i]); });
  if(yz){ yz.el=h('button.io-kart',{type:'button',onclick(){ ceza++; SZ.ses.yanlis(); yz.el.remove(); de(`Bu kart buraya ait değil: “${yz[1].b}” ispatından kaçmış. Onu kenara aldım.`,'kotu'); }},...SZ.paraf(yz[0][0])); hv.insertBefore(yz.el,hv.children[R.t(0,n)]||null); }
  say(); const sag=h('div.isp-govde',kutuVI(p.v,p.g),ol,soru,ms,hv,h('div.isp-dg',ipb),so);
  const ku=h('article.isp.io',h('header.isp-bas',h(o.bas||'h1',{m:p.b}),h('p',h('span',SZ.ispatAd(p.grup)),h('span',`${n} adım`))));
  if(p.c){ const al=p.al||[-1.3,1.3,-1.1,1.1]; ku.append(h('div.isp-iki',sekilAl((g,w,y,t,dt)=>{ if(an<1) an=SZ.azHareket()?1:Math.min(1,an+dt/1.1); p.c(SZ.sekil(g,w,y,T,al,ek,an,t)); },al,T,p.b),sag)); } else ku.append(sag);
  ku._sec=sec; ku._kart=kart; return ku;
};

/* ---------- 2 · Hatayı bul ---------- */
SZ.ispatAvla=function(q,T,o={}){
  let ceza=0,bit=false,ipv=false; const [ta,tk]=SZ.hataTur[q.t]; const ms=h('p.io-ms',{'aria-live':'polite'}),so=h('div.io-sonuc',{hidden:true,tabindex:'-1'}); const de=(m,k)=>{ ms.className='io-ms'+(k?' '+k:''); ms.innerHTML=SZ.metin(m); };
  const li=q.a.map(([x,ne],i)=>h('li',h('div.isp-x',...SZ.paraf(x)),h('div.isp-ne',...SZ.paraf(ne||''),h('button.io-isaret',{type:'button','aria-label':`Hata ${i+1}. adımda`,onclick:()=>sec(i)},'Hata burada')))); const ol=h('ol.isp-ad.io-av',li);
  function sec(i){ if(bit||li[i].classList.contains('saglam')) return; if(i!==q.k){ ceza++; SZ.ses.yanlis(); li[i].classList.add('saglam'); salla(li[i]); de(i<q.k?`${i+1}. adım sağlam. Buraya kadar bir sorun yok.`:q.sahte?`${i+1}. adım kendinden öncekilere dayanıyor. Zincir **daha önce** kopmuş.`:`${i+1}. adıma dokunmadım. Hata **daha önce**.`,'kotu'); return; }
    bit=true; const y=yildizSay(ceza); ms.hidden=ipb.hidden=soru.hidden=true; ol.classList.add('bitti'); li[i].classList.add('hatali'); puanla('h',q.id,y); y===3?SZ.ses.zafer():SZ.ses.dogru(); tz=1;
    const dog=q.dog?h('div.io-dogru',h('b','Doğrusu'),...SZ.paraf(q.dog[0])):null; li[i].append(h('div.io-acik',h('p.io-tur',h('b',ta)),...SZ.paraf(q.d),dog));
    so.hidden=false; SZ.bosalt(so).append(h('p.isp-kare',yil(y,'.buyuk'),ceza?`Hatayı ${ceza} kez takılarak buldun.`:'Hatayı hiç takılmadan buldun.'),h('p',{m:(q.dg?'Hüküm doğru; bozuk olan yalnız ispattı. ':'Hüküm de yanlış, ispat da. ')+'**Korunmak için:** '+tk})); if(o.bitti) o.bitti(y,so); }
  const ipb=h('button.dg',{type:'button',onclick(){ if(ipv) return; ipv=true; ceza++; ipb.disabled=true; de(`**Aradığın: ${ta.toLocaleLowerCase('tr')}.** ${tk}`,'ipuc'); SZ.ses.tik(); }},'İpucu'),soru=h('h2.io-soru','Hangi adım bozuk?'); let tz=0;
  const sag=h('div.isp-govde',kutuVI(q.v,q.g),h('p.io-gor',q.sahte?'Bu ispat baştan sona inandırıcı görünüyor. Bir adımı bozuk.':'Gerçek bir ispatın bir adımını bozdum.'),soru,ms,ol,h('div.isp-dg',ipb),so);
  const ku=h('article.isp.io',h('header.isp-bas',h(o.bas||'h1',{m:q.b}),h('p',h('span',q.sahte?'Sahte ispat':SZ.ispatAd(q.grup)),h('span',SEV[q.z])))); if(q.c) ku.append(h('div.isp-iki',sekilAl((g,w,y,t)=>q.c(SZ.sekil(g,w,y,T,q.al,99,1,t),!!tz,t),q.al,T,q.b),sag)); else ku.append(sag);
  ku._sec=sec; ku._li=li; return ku;
};

/* ---------- sayfalar ---------- */
const ad0=s=>s.replace(/\\[a-z]+|[${}\\]/g,'').trim();
const kab=(kok,...c)=>kok.append(h('div.sayfa.ders',h('div.kap',{stil:{paddingBottom:'70px'}},c)));
const iz=(...c)=>h('p.isl-iz',h('a',{href:'#/ispatoyunu'},'İspat oyunu'),c.flatMap(x=>[h('span',{'aria-hidden':'true'},'/'),x]));
const kay=el=>el.scrollIntoView({behavior:SZ.azHareket()?'auto':'smooth',block:'center'});
const zorMu=()=>!!K.veri.ayar.ioYabanci;

SZ.ozel=SZ.ozel||{};
SZ.ozel.ispatoyunu=async function(kok,b,par,e,dg){
  const yuk=h('div.yukle',{role:'status','aria-label':'Yükleniyor'},h('i')); kok.append(yuk); const no=SZ._isp=(SZ._isp||0)+1;
  try{ await SZ.yukle('js/ozel/ispat.js'); await SZ.ispatYukle(); await SZ.yukle('js/ispat/oyun.js'); }catch(x){ if(yuk.isConnected){ yuk.remove(); kab(kok,h('h1','Bağlantı koptu.'),h('p','İspatlar yüklenemedi. İnternetini kontrol edip sayfayı yenile.')); } return; }
  if(no!==SZ._isp||!yuk.isConnected) return; yuk.remove(); dg=dg||[];
  if(b==='kur'&&dg[1]){ const p=SZ.ispatGercek(SZ.ispatlar[dg[0]+'/'+dg[1]]); if(p) return kurSayfa(kok,p); }
  if(b==='hata'&&dg[0]){ const q=SZ.ispatHata().find(x=>x.id===dg[0]); if(q) return hataSayfa(kok,q); }
  if(b==='tur') return turSayfa(kok,Math.max(1,Math.min(3,+dg[0]||1)));
  liste(kok,b==='hata'?'hata':'kur',b==='kur'&&dg[0]?dg[0]:'');
};
const sonraki=(L,i,ok)=>{ for(let k=1;k<=L.length;k++){ const x=L[(i+k)%L.length]; if(!ok(x)) return x; } return L[(i+1)%L.length]; };
function kurSayfa(kok,p){
  const L=SZ.ispatListe(),i=L.indexOf(p),T=SZ.ispatTema(p.grup),[u,ad]=SZ.ispatNere(p); SZ.temaUygula(T); document.title=ad0(p.b)+' · İspatı kur · Sonsuz'; const kp=h('div');
  const bas=()=>SZ.bosalt(kp).append(SZ.ispatKur(p,T,{yabanci:zorMu(),bitti(y,so){ const s=sonraki(L,i,x=>V().k[x.yol]),hs=SZ.ispatHata().find(q=>q.l===p.yol&&!q.sahte); so.append(h('div.isp-dg',h('a.dg.ana',{href:'#/ispatoyunu/kur/'+s.yol},'Sıradaki ispat'),h('button.dg',{type:'button',onclick(){ bas(); scrollTo({top:0,behavior:'instant'}); }},'Yeniden kur'),hs?h('a.dg',{href:'#/ispatoyunu/hata/'+hs.id},'Bu ispattaki gizli hatayı bul'):null),h('div.baglar',{stil:{marginTop:'16px'}},h('a',{href:'#/ispat/'+p.yol},'Nedenleriyle oku'),h('a',{href:u},ad))); kay(so); }})); bas();
  kab(kok,iz(h('a',{href:'#/ispatoyunu/kur/'+p.grup},'İspatı kur')),kp);
}
function hataSayfa(kok,q){
  const L=SZ.ispatHata(),i=L.indexOf(q),T=SZ.ispatTema(q.grup); SZ.temaUygula(T); document.title=ad0(q.b)+' · Hatayı bul · Sonsuz'; const kp=h('div');
  const bg=()=>{ const g=q.l.split('/')[0]; if(!q.sahte){ const [u,ad]=SZ.ispatNere(q.p); return [h('a',{href:'#/ispat/'+q.l},'İspatın doğrusu'),h('a',{href:u},ad)]; } return [SZ.dersBilgi(q.l)?h('a',{href:'#/'+q.l},'Dersi: '+SZ.dersBilgi(q.l).ad):h('a',{href:'#/'+q.l},'Hipotezin sayfası'),SZ.ispatlar[q.l]?h('a',{href:'#/ispat/'+q.l,m:'İlgili ispat: '+SZ.ispatlar[q.l].b}):null]; };
  kp.append(SZ.ispatAvla(q,T,{bitti(y,so){ const s=sonraki(L,i,x=>V().h[x.id]); so.append(h('div.isp-dg',h('a.dg.ana',{href:'#/ispatoyunu/hata/'+s.id},'Sıradaki hata')),h('div.baglar',{stil:{marginTop:'16px'}},bg())); kay(kp.querySelector('.hatali')); }}));
  kab(kok,iz(h('a',{href:'#/ispatoyunu/hata'},'Hatayı bul')),kp);
}
/* karışık tur: üç kurma, üç av */
const TURG=[,['sayilar','cebir','geometri'],['fonksiyonlar','trigonometri','olasilik','dusunme'],['analiz','lineer','bilgisayar','doga','burclar','tarih','hipotez']];
const turSec=z=>{ const v=V(),az=(l,ok)=>{ const y=R.k(l.filter(x=>!ok(x))),e=R.k(l.filter(ok)); return [...y,...e].slice(0,3); }; const k=az(SZ.ispatListe().filter(p=>TURG[z].includes(p.grup)),p=>v.k[p.yol]),a=az(SZ.ispatHata().filter(q=>q.z===z),q=>v.h[q.id]); return R.k([...k.map(x=>['kur',x]),...a.map(x=>['hata',x])]); }; SZ.ispatTurSec=turSec;
function turSayfa(kok,z){
  SZ.temaUygula(TEMA); document.title='Karışık tur · İspat oyunu · Sonsuz'; const L=turSec(z),Y=[],kp=h('div'),cu=h('ol.io-yol',{'aria-label':'Turun ilerlemesi'},L.map(()=>h('li'))); let i=-1;
  const ileri=()=>{ i++; [...cu.children].forEach((l,j)=>{ l.className=j<i?'y'+Y[j]:j===i?'bu':''; l.textContent=j<i?Y[j]:''; l.setAttribute('aria-label',j<i?`${j+1}. ispat, ${Y[j]} yıldız`:`${j+1}. ispat`); }); if(i>=L.length) return son(); const [t,x]=L[i],T=SZ.ispatTema(x.grup); SZ.temaUygula(T); const o={bas:'h1',yabanci:zorMu(),bitti(y,so){ Y.push(y); so.append(h('div.isp-dg',h('button.dg.ana',{type:'button',onclick(){ ileri(); scrollTo({top:0,behavior:'instant'}); }},i+1<L.length?'Sonraki ispat':'Turu bitir'))); kay(so); }}; SZ.bosalt(kp).append(h('p.io-tr',t==='kur'?'Adımları sıraya diz':'Gizli hatayı bul'),t==='kur'?SZ.ispatKur(x,T,o):SZ.ispatAvla(x,T,o)); };
  const son=()=>{ SZ.temaUygula(TEMA); const t=Y.reduce((a,b)=>a+b,0),re=K.rekor('ispattur'+z,t); SZ.ses.zafer(); SZ.bosalt(kp).append(h('div.ders-bas',h('h1',`${t} yıldız`),h('p.merak',t===18?'Altı ispat, tek takılma yok. Kusursuz.':re?'Bu seviyedeki en iyi turun.':`18 üzerinden. Bu seviyedeki en iyi turun: ${K.veri.oyun['ispattur'+z]}.`)),h('ul.isl.io-liste',L.map(([a,x],j)=>h('li',h('a',{href:a==='kur'?'#/ispat/'+x.yol:'#/ispatoyunu/hata/'+x.id},h('b',{m:x.b}),h('small',a==='kur'?'Kurduğun ispatı oku':'Hataya yeniden bak'),yil(Y[j]))))),h('div.isp-dg',{stil:{marginTop:'26px'}},h('button.dg.ana',{type:'button',onclick(){ SZ.bosalt(kok); turSayfa(kok,z); scrollTo({top:0,behavior:'instant'}); }},'Yeni tur'),z<3?h('a.dg',{href:'#/ispatoyunu/tur/'+(z+1)},`Bir üst seviye: ${SEV[z+1].toLocaleLowerCase('tr')}`):null,h('a.dg',{href:'#/ispatoyunu'},'Bütün ispatlar'))); };
  kab(kok,iz(h('span',`Karışık tur, ${SEV[z].toLocaleLowerCase('tr')}`)),cu,kp); ileri();
}
function liste(kok,mod,grup){
  SZ.temaUygula(TEMA); const P=SZ.ispatListe(),H=SZ.ispatHata(),v=V(),GR=[...new Set(P.map(p=>p.grup))]; let g=GR.includes(grup)?grup:'';
  const kb=P.filter(p=>v.k[p.yol]).length,hb=H.filter(q=>v.h[q.id]).length; const go=h('div'),sec=h('select.giris-alan',{'aria-label':'Konu',onchange(){ g=sec.value; adr(); ciz(); }},h('option',{value:''},'Bütün konular'),GR.map(x=>h('option',{value:x},SZ.ispatAd(x)))); sec.value=g;
  const adr=()=>history.replaceState(null,'','#/ispatoyunu/'+mod+(mod==='kur'&&g?'/'+g:'')); const md=h('div.secim.io-mod',{role:'group','aria-label':'Oyun türü'},[['kur','İspatı kur',kb,P.length],['hata','Hatayı bul',hb,H.length]].map(([k,a,b,t])=>{ const d=h('button',{type:'button',onclick(){ mod=k; adr(); SZ.ses.tik(); ciz(); }},a,h('small',`${b}/${t}`)); d._k=k; return d; }));
  const yb=h('input',{type:'checkbox',checked:zorMu(),onchange(){ K.veri.ayar.ioYabanci=yb.checked; K.yaz(); }}),ybl=h('label.io-yb',yb,h('span',h('b','Araya yabancı kart karıştır'),h('small','Başka bir ispattan kaçmış bir kart eklenir. Ona dokunma.')));
  const sat=(u,b,k,y)=>h('li',h('a',{href:u},h('b',{m:b}),h('small',k),y?yil(y):null)); const oge=(bas,sag,l)=>h('section.isl-grup',h('h2',bas,h('small',sag)),h('ul.isl.io-liste',l));
  const ciz=()=>{ [...md.children].forEach(d=>d.setAttribute('aria-pressed',d._k===mod)); ybl.hidden=mod!=='kur'; SZ.bosalt(go);
    if(mod==='kur') GR.forEach(x=>{ if(g&&x!==g) return; const l=P.filter(p=>p.grup===x); go.append(oge(SZ.ispatAd(x),`${l.filter(p=>v.k[p.yol]).length}/${l.length}`,l.map(p=>sat('#/ispatoyunu/kur/'+p.yol,p.b,`${p.a.length} adım${p.c?' · şekilli':''}`,v.k[p.yol])))); });
    else { const f=H.filter(q=>q.sahte&&(!g||q.grup===g)); if(f.length) go.append(oge('Ünlü sahte ispatlar',`${f.filter(q=>v.h[q.id]).length}/${f.length}`,f.sort((a,b)=>a.z-b.z).map(q=>sat('#/ispatoyunu/hata/'+q.id,q.b,SEV[q.z]+(q.c?' · şekilli':''),v.h[q.id])))); GR.forEach(x=>{ if(g&&x!==g) return; const l=H.filter(q=>!q.sahte&&q.grup===x); if(l.length) go.append(oge(SZ.ispatAd(x),`${l.filter(q=>v.h[q.id]).length}/${l.length}`,l.map(q=>sat('#/ispatoyunu/hata/'+q.id,q.b,SEV[q.z],v.h[q.id])))); });
      if(!g){ const bt=new Set(H.filter(q=>v.h[q.id]).map(q=>q.t)),A=Object.entries(SZ.hataTur); go.append(h('section.isl-grup',h('h2','Hata türleri',h('small',`${bt.size}/${A.length}`)),h('p.io-gor',bt.size?'Yakaladığın her türün korunma yolu burada birikir.':'Bir hata yakalayınca türü ve korunma yolu burada açılır.'),h('ul.io-turler',A.map(([k,[a,s]])=>h('li'+(bt.has(k)?'.acik':''),h('b',a),bt.has(k)?h('span',{m:s}):null))))); } } };
  const tur=h('div.io-tur-kap',h('p','Altı ispatlık karışık tur: üçünü kurarsın, üçünde hatayı bulursun.'),h('div.dg-sira',[1,2,3].map(z=>h('a.dg'+(z===1?'.ana':''),{href:'#/ispatoyunu/tur/'+z},SEV[z]+' tur',K.veri.oyun['ispattur'+z]?h('small',` en iyi ${K.veri.oyun['ispattur'+z]}`):null))));
  kab(kok,h('header.ders-bas',h('h1','İspat oyunu'),h('p.merak','Bir ispatı okumak başka, kurmak başka. Karışık adımları sıraya diz ya da ispatın içine gizlenmiş hatayı yakala.')),tur,h('div.io-ust',md,sec,ybl),go); ciz();
}
})();
