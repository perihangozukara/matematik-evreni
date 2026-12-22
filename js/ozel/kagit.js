/* Çalışma kâğıdı: konu seç, soruları üret, yazdır. Aynı kâğıt numarası hep aynı soruları getirir. */
(function(){
'use strict';
const h=SZ.h,R=SZ.R,B=n=>SZ.sayi(n,0),{max,min,floor}=Math;
const TEMA={zemin:'#DDE4EC',panel:'#F6F8FB',murekkep:'#16233A',soluk:'#4F5F7A',a1:'#1D5BC4',a2:'#0F7B6C',a3:'#B4441E',cizgi:'rgba(22,35,58,.2)',koyu:false};

/* ---------- üreteçler ---------- */
const basamak=d=>R.t(d===1?1:10**(d-1),10**d-1), rak=(n,i)=>floor(n/10**i)%10;
const elde=(a,b)=>{ for(let i=0,e=0;i<9;i++){ e=rak(a,i)+rak(b,i)+e>9?1:0; if(e) return true; } return false; };
const bozma=(a,b)=>{ for(let i=0;i<9;i++) if(rak(a,i)<rak(b,i)) return true; return false; };
const ISLEM={t:'Toplama',c:'Çıkarma',x:'Çarpma',b:'Bölme'},IM={t:'+',c:'−',x:'×',b:'÷'};
// [işlem, basamak1, basamak2, kısıt]  kısıt: 0 fark etmez, 1 olmasın, 2 olsun (elde / onluk bozma / kalan)
function islem(o,d1,d2,e){
  let a,b; if((o==='c'||o==='b')&&d1<d2) [d1,d2]=[d2,d1];
  for(let k=0;k<900;k++){ a=basamak(d1); b=basamak(d2);
    if(o==='t'){ if(!e||elde(a,b)===(e===2)) break; }
    else if(o==='c'){ if(a<b) [a,b]=[b,a]; if(a===b) continue; if(!e||bozma(a,b)===(e===2)) break; }
    else if(o==='x'){ if(a>1&&b>1) break; }
    else { if(b<2||a<b) continue; if(e===1){ a-=a%b; if(String(a).length!==d1||a<b) continue; break; } if(e===2&&a%b===0) continue; break; } }
  const c=o==='t'?a+b:o==='c'?a-b:o==='x'?a*b:floor(a/b); return {tip:'dikey',o,a,b,c,kalan:o==='b'?a%b:0,q:a+IM[o]+b};
}
const satir=(q,c)=>({tip:'satir',q,c});
function tablo(n){ const a=R.t(2,n),b=R.t(1,10); return satir(R.t(0,1)?`${a} × ${b} = □`:`${b} × ${a} = □`,a*b); }
function eksik(n){ const t=R.t(1,n>20?5:4),a=R.t(2,floor(n*.6)),b=R.t(1,n-a); if(t===1) return satir(`${a} + □ = ${a+b}`,b); if(t===2) return satir(`□ + ${b} = ${a+b}`,a); if(t===3) return satir(`□ − ${b} = ${a}`,a+b); if(t===4) return satir(`${a+b} − □ = ${a}`,b); const x=R.t(2,9),y=R.t(2,9); return R.t(0,1)?satir(`${x} × □ = ${x*y}`,y):satir(`□ ÷ ${x} = ${y}`,x*y); }
function coz(kod){ let m;
  if(m=/^([tcxb])([1-4])([1-4])([012])$/.exec(kod)) return {kod,ad:ISLEM[m[1]],tip:'dikey',uret:()=>islem(m[1],+m[2],+m[3],+m[4])};
  if(m=/^m(5|10|12)$/.exec(kod)) return {kod,ad:'Çarpım tablosu',tip:'satir',uret:()=>tablo(+m[1])};
  if(m=/^e(20|100)$/.exec(kod)) return {kod,ad:'Eksik sayı',tip:'satir',uret:()=>eksik(+m[1])};
  const d=SZ.dersBilgi(kod); if(!d) return null;
  return {kod,ad:d.ad,tip:'ders',uret(){ const ic=SZ.dersler[kod]; if(!ic||!ic.soru) return null; const s=R.s([].concat(ic.soru))(R); return {tip:'ders',q:s.q,s:s.s?R.k(s.s.map((x,i)=>({x,d:!i}))):null,c:s.c,gost:s.gost,birim:s.birim,a:s.a||[]}; }};
}
/* Math.random kısa süreliğine tohumlu üreteçle değişir: numara aynıysa sorular da aynı */
function tohumla(n,f){ const e=Math.random; let a=(n*2654435761)>>>0; Math.random=()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; try{ return f(); } finally{ Math.random=e; } }
function uret(ay){ return tohumla(ay.no,()=>{
  let k=ay.k.map(coz).filter(Boolean); if(!k.length) return []; if(k.length>ay.n) k=R.k(k).slice(0,ay.n).sort((x,y)=>ay.k.indexOf(x.kod)-ay.k.indexOf(y.kod));
  const l=[],gor=new Set(); k.forEach((t,i)=>{ const kac=floor(ay.n/k.length)+(i<ay.n%k.length?1:0); for(let j=0;j<kac;j++){ let s=null; for(let d=0;d<40;d++){ s=t.uret(); if(!s||!gor.has(s.q)) break; } if(!s) break; gor.add(s.q); s.konu=t.ad; l.push(s); } });
  const sira={dikey:0,satir:1,ders:2}; return (ay.r?R.k(l):l).map((s,i)=>[s,i]).sort((x,y)=>sira[x[0].tip]-sira[y[0].tip]||x[1]-y[1]).map(x=>x[0]); }); }
const cevap=s=>s.tip==='dikey'?B(s.c)+(s.kalan?` kalan ${B(s.kalan)}`:''):s.tip==='satir'?B(s.c):s.s?'**'+'ABCDE'[s.s.findIndex(x=>x.d)]+')** '+s.s.find(x=>x.d).x:(s.gost||'$'+String(SZ.sayi(s.c,4)).replace('−','-').replace('.','\\,')+'$')+(s.birim?' '+s.birim:'');

/* ---------- kâğıda dizme ---------- */
function dikey(s){ const A=[...String(s.a)],D=[...String(s.b)],la=A.length,lb=D.length,e=[]; let C,S; const koy=(l,r,c)=>l.forEach((x,i)=>e.push(h('span',{stil:{gridArea:`${r}/${c+i}`}},x)));
  if(s.o!=='b'){ C=max(s.o==='x'?la+lb:max(la,lb)+1,max(la,lb)+1); S=2+(s.o==='x'&&lb>1?lb+1:1); koy(A,1,C-la+1); koy(D,2,C-lb+1); e.push(h('span',{stil:{gridArea:`2/${C-max(la,lb)}`}},IM[s.o]),h('i.cizgi',{stil:{gridArea:`2/1/3/${C+1}`}})); }
  else { const q=String(s.c).length; C=la+2+max(lb,q); S=max(3,1+2*q); koy(A,1,2); koy(D,1,la+3); e.push(h('i.dik',{stil:{gridArea:`1/${la+3}/3/${C+1}`}}),h('i.cizgi',{stil:{gridArea:`1/${la+3}/2/${C+1}`}})); }
  return h('div.kg-is',{role:'img','aria-label':`${s.a} ${IM[s.o]} ${s.b}`,stil:{'--c':C,'--r':S}},e); }
const kutulu=t=>t.split('□').flatMap((p,i)=>i?[h('i.kg-kutu',{role:'img','aria-label':'boş kutu'}),p]:[p]);
function kagit(ay,l){
  const say=h('div.kg-sayfa'),G={dikey:l.filter(s=>s.tip==='dikey'),satir:l.filter(s=>s.tip==='satir'),ders:l.filter(s=>s.tip==='ders')}; let no=0; const N=()=>h('b.kg-no',++no+'.');
  const im=()=>h('p.kg-imza',h('span','Sonsuz · Matematik Evreni'),h('span','Kâğıt no '+ay.no));
  say.append(h('header.kg-ust',h('h2',ay.t),h('p.kg-kim',h('span','Ad soyad'),h('i'),h('span','Tarih'),h('i.dar'),h('span','Doğru'),h('i.dar'))));
  /* aynı işlemler yan yana: küçük olanlar sayfada daha çok sütuna sığar */
  const gen=s=>s.o==='b'?String(s.a).length+2+max(String(s.b).length,String(s.c).length):s.o==='x'?String(s.a).length+String(s.b).length:max(String(s.a).length,String(s.b).length)+1;
  const ob=[]; G.dikey.forEach(s=>{ const z=ob[ob.length-1]; z&&(ay.r||z[0].o===s.o)?z.push(s):ob.push([s]); });
  ob.forEach(g=>say.append(h('div.kg-isler',{stil:{'--g':max(...g.map(gen))}},g.map(s=>h('div.kg-kutucuk',N(),dikey(s))))));
  if(G.satir.length) say.append(h('div.kg-satirlar',G.satir.map(s=>h('p',N(),h('span',kutulu(s.q))))));
  if(G.ders.length) say.append(h('div.kg-sorular.b'+ay.b,G.ders.map(s=>h('div.kg-soru',h('p',N(),h('span',{m:s.q})),s.s?h('div.kg-sik',s.s.map((x,i)=>h('span',h('b','ABCDE'[i]+')'),' ',h('span',{m:x.x})))):null,h('div.kg-bosluk'),s.s?null:h('p.kg-cev','Cevap:',h('i'))))));
  say.append(im()); no=0;
  const cv=h('div.kg-sayfa.kg-cevap',h('header.kg-ust',h('h2','Cevap anahtarı'),h('p.kg-kim',h('span',ay.t)))); const kisa=l.filter(s=>!ay.c||s.tip!=='ders'),uzun=l.filter(s=>ay.c&&s.tip==='ders');
  if(kisa.length) cv.append(h('div.kg-kisa',kisa.map(s=>h('p',N(),h('span',{m:cevap(s)}))))); if(uzun.length) cv.append(h('div.kg-cozumler',uzun.map(s=>h('div',h('p',N(),h('span',{m:cevap(s)})),s.a.length?h('ol',s.a.map(x=>h('li',{m:x}))):null)))); cv.append(im());
  return [say,cv];
}

/* ---------- sayfa ---------- */
const HAZIR=[['İlk toplamalar','t111,e20',16],['Elde ve onluk bozma','t222,c222',20],['Çarpım tablosu','m10',40],['Dört işlem','t330,c330,x210,b310',16],['Kesir ve yüzde','sayilar/kesir,sayilar/yuzde,cebir/oran',12],['Denklemler','cebir/denklem,cebir/sistem,cebir/ikinci',12],['Üçgenler','geometri/aci,geometri/ucgen,geometri/pisagor,geometri/benzerlik',12],['Sayma ve olasılık','olasilik/sayma,olasilik/permutasyon,olasilik/kombinasyon,olasilik/olasilik',12],['Türev ve integral','analiz/turev,analiz/kurallar,analiz/integral,analiz/temel',12]];
const yeniNo=()=>10000+floor(Math.random()*90000);
SZ.ozel=SZ.ozel||{};
SZ.ozel.kagit=function(kok,id,par){ SZ.temaUygula(TEMA);
  const P=k=>par?par.get(k):null; const ay={k:(P('k')||'').split(',').filter(x=>coz(x)),n:max(1,min(60,parseInt(P('n'))||12)),no:/^\d{1,6}$/.test(P('no')||'')?+P('no'):yeniNo(),b:'012'.includes(P('b')||'x')?+P('b'):1,c:P('c')==='1',r:P('r')==='1',t:(P('t')||'').slice(0,60)}; if(!ay.k.length){ const z=HAZIR[1]; ay.k=z[1].split(','); ay.n=z[2]; ay.t=ay.t||z[0]; }
  let ozelAd=!!ay.t,hazirAd=HAZIR.some(z=>z[0]===ay.t)?ay.t:null,sira=0; const kag=h('article.kg-kagit',{'aria-label':'Kâğıdın önizlemesi'}),bil=h('p.kg-bil',{'aria-live':'polite'});
  const kendiAd=()=>{ const a=[...new Set(ay.k.map(x=>coz(x).ad))]; return a.length===1?a[0]:a.length<4?a.slice(0,-1).join(', ')+' ve '+a[a.length-1].toLocaleLowerCase('tr'):'Karışık çalışma'; };
  const ad=h('input',{type:'text',maxlength:60,'aria-label':'Kâğıdın başlığı',oninput(){ ozelAd=!!ad.value.trim(); ay.t=ad.value.trim(); const b=kag.querySelector('h2'); if(b) b.textContent=ay.t||kendiAd(); yolYaz(); }});
  const yolYaz=()=>history.replaceState(null,'','#/kagit?k='+ay.k.join(',')+'&n='+ay.n+'&no='+ay.no+'&b='+ay.b+(ay.c?'&c=1':'')+(ay.r?'&r=1':'')+(ozelAd?'&t='+encodeURIComponent(ay.t):''));
  async function kur(){ const bu=++sira; if(!ozelAd) ay.t=ay.k.length?kendiAd():''; ad.value=ay.t; yaz2.disabled=!ay.k.length; yolYaz(); if(!ay.k.length){ SZ.bosalt(kag).append(h('div.kg-sayfa',h('p','Kâğıda girecek en az bir konu seç.'))); bil.textContent=''; return; }
    const ev=[...new Set(ay.k.filter(x=>x.includes('/')).map(x=>x.split('/')[0]))]; try{ await Promise.all(ev.map(e=>SZ.yukle('js/dersler/'+e+'.js'))); }catch(x){ if(bu===sira) SZ.bosalt(kag).append(h('div.kg-sayfa',h('p','Sorular yüklenemedi. Bağlantını kontrol edip yeniden dene.'))); return; } if(bu!==sira) return;
    const l=uret(ay); SZ.bosalt(kag).append(...kagit(ay,l)); SZ.ozel.kagit.son={ay,l}; bil.textContent=l.length<ay.n?`Bu konulardan ${l.length} farklı soru çıktı.`:''; }
  const yeni=()=>{ ay.no=yeniNo(); kur(); };
  /* konu seçimi */
  const isaret=(kod,a)=>{ ay.k=ay.k.filter(x=>x!==kod); if(a) ay.k.push(kod); if(ay.t===hazirAd) ozelAd=false; }; // hazır kâğıda konu eklenince hazır başlık bırakılır
  const sec=(ad2,l,v,f)=>h('select',{'aria-label':ad2,onchange(e){ f(e.target.value); }},l.map(([d,a])=>h('option',{value:d,selected:String(d)===String(v)},a)));
  const BS=[[1,'1 basamaklı'],[2,'2 basamaklı'],[3,'3 basamaklı'],[4,'4 basamaklı']],KIS={t:['Elde: fark etmez','Elde yok','Elde var'],c:['Bozma: fark etmez','Onluk bozma yok','Onluk bozma var'],b:['Kalan: fark etmez','Kalansız','Kalanlı']};
  const islemSat=o=>{ let kod=ay.k.find(x=>x[0]===o&&coz(x).tip==='dikey')||o+(o==='x'?'210':o==='b'?'310':'220'); const v=[+kod[1],+kod[2],+kod[3]]; const dg=(i,d)=>{ const acik=ay.k.includes(kod),yr=ay.k.indexOf(kod); v[i]=+d; const y=o+v.join(''); if(acik) ay.k[yr]=y; kod=y; kur(); };
    const ek=h('span.kg-ek',sec('Birinci sayı',BS,v[0],d=>dg(0,d)),h('b',{'aria-hidden':'true'},IM[o]),sec('İkinci sayı',BS,v[1],d=>dg(1,d)),KIS[o]?sec('Koşul',KIS[o].map((a,i)=>[i,a]),v[2],d=>dg(2,d)):null); const c=h('input',{type:'checkbox',checked:ay.k.includes(kod),onchange(){ isaret(kod,c.checked); ek.hidden=!c.checked; kur(); }}); ek.hidden=!c.checked; return h('div.kg-op',h('label.acma',c,ISLEM[o]),ek); };
  const satirSat=(on,a,l,vars)=>{ let kod=ay.k.find(x=>x[0]===on&&coz(x).tip==='satir')||on+vars; const ek=h('span.kg-ek',sec('Sınır',l,kod.slice(1),d=>{ const yr=ay.k.indexOf(kod); kod=on+d; if(yr>=0) ay.k[yr]=kod; kur(); })); const c=h('input',{type:'checkbox',checked:ay.k.includes(kod),onchange(){ isaret(kod,c.checked); ek.hidden=!c.checked; kur(); }}); ek.hidden=!c.checked; return h('div.kg-op',h('label.acma',c,a),ek); };
  const islemler=h('div'),konular=h('div.kg-konu');
  function paneller(){ SZ.bosalt(islemler).append(...'tcxb'.split('').map(islemSat),satirSat('m','Çarpım tablosu',[[5,'5’lere kadar'],[10,'10’lara kadar'],[12,'12’lere kadar']],10),satirSat('e','Eksik sayıyı bul',[[20,'20’ye kadar'],[100,'100’e kadar']],20));
    SZ.bosalt(konular).append(...SZ.evrenler.filter(e=>e.dersler.length).map(e=>{ const kac=h('small'),say2=()=>{ const n=e.dersler.filter(d=>ay.k.includes(e.id+'/'+d.id)).length; kac.textContent=n?n+' seçili':e.dersler.length+' konu'; kac.classList.toggle('var',!!n); }; say2(); return h('details',{open:false},h('summary',h('span',e.ad),kac),h('div',e.dersler.map(d=>{ const y=e.id+'/'+d.id,c=h('input',{type:'checkbox',checked:ay.k.includes(y),onchange(){ isaret(y,c.checked); say2(); kur(); }}); return h('label.acma',c,d.ad); }))); })); }
  const hz=h('div.kg-hazir',HAZIR.concat(SZ.kayit.bekleyen().filter(y=>SZ.dersBilgi(y)).length?[['Tekrar zamanı gelenler',SZ.kayit.bekleyen().filter(y=>SZ.dersBilgi(y)).slice(0,20).join(','),16]]:[]).map(([a,k,n])=>h('button.dg',{type:'button',onclick(){ ay.k=k.split(','); ay.n=n; ay.t=hazirAd=a; ozelAd=true; ay.no=yeniNo(); nS.value=String([...nS.options].map(o=>+o.value).find(v=>v>=n)); ay.n=+nS.value; paneller(); kur(); }},a)));
  const NL=[4,6,8,10,12,16,20,24,30,40,50,60]; if(!NL.includes(ay.n)) NL.push(ay.n),NL.sort((x,y)=>x-y); const nS=sec('Soru sayısı',NL.map(n=>[n,n+' soru']),ay.n,v=>{ ay.n=+v; kur(); });
  const bS=sec('Yazma boşluğu',[[0,'Boşluk yok'],[1,'Az boşluk'],[2,'Bol boşluk']],ay.b,v=>{ ay.b=+v; kur(); });
  const kutu=(a,k)=>{ const c=h('input',{type:'checkbox',checked:ay[k],onchange(){ ay[k]=c.checked; kur(); }}); return h('label.acma',c,a); };
  const yazdir=()=>{ const b=document.title; document.title=(ay.t||'Çalışma kâğıdı')+' '+ay.no; const g=()=>{ document.title=b; removeEventListener('afterprint',g); }; addEventListener('afterprint',g); print(); };
  const yaz2=h('button.dg.ana',{type:'button',onclick:yazdir},'Yazdır'); const bol=(b,...c)=>h('section',h('h2',b),c);
  const kopya=h('button.dg',{type:'button',async onclick(){ try{ await navigator.clipboard.writeText(location.href); SZ.bildir('Bağlantı kopyalandı. Açan herkes aynı kâğıdı görür.'); }catch(e){ SZ.bildir('Kopyalanamadı. Adres çubuğundaki bağlantıyı kopyalayabilirsin.'); } }},'Bağlantıyı kopyala');
  paneller();
  kok.append(h('div.sayfa.ders.kg',h('div.kap',h('header.ders-bas',h('h1','Çalışma kâğıdı'),h('p.merak','Konuyu seç, kâğıdı yazdır. Her basışta yeni sorular gelir; cevap anahtarı ayrı sayfadadır.')),h('section.kg-hz',h('h2','Hazır kâğıtlar'),hz),h('div.kg-gov',h('div.kg-pano',{tabindex:'-1'},bol('İşlemler',islemler),bol('Gezegenlerden konular',konular),bol('Kâğıdın düzeni',h('div.kg-duz',nS,bS),h('div.kg-duz',kutu('Çözümleri de yaz','c'),kutu('Soruları karıştır','r')),h('label.kg-ad','Başlık',ad))),h('div.kg-sag',h('div.kg-eylem',yaz2,h('button.dg',{type:'button',onclick:yeni},'Yeni sorular'),h('button.dg.kg-git',{type:'button',onclick(){ kok.querySelector('.kg-pano').scrollIntoView({behavior:SZ.azHareket()?'auto':'smooth',block:'start'}); }},'Konuları değiştir'),kopya,bil),kag)))));
  kur();
};
Object.assign(SZ.ozel.kagit,{uret,cevap,coz,HAZIR,islem,elde,bozma});
})();
