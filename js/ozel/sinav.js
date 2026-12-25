/* Deneme sınavı: LGS ve YKS ortak. Aynı deneme numarası herkese aynı soruları getirir.
   Süre duvar saatiyle işler; sayfadan çıkınca durur ve deneme kaldığı yerden sürer. */
(function(){
'use strict';
const h=SZ.h,R=SZ.R,S=SZ.sayi,V=SZ.kayit.veri,{floor,max,min}=Math;
const depo=()=>{ const s=V.sinav=V.sinav||{}; s.acik=s.acik||{}; s.gecmis=s.gecmis||[]; return s; };
const saat=ms=>{ const s=max(0,Math.ceil(ms/1000)); return `${floor(s/60)}.${String(s%60).padStart(2,'0')}`; };
const sure=ms=>{ const s=Math.round(ms/1000); return s<60?`${s} sn`:`${floor(s/60)} dk${s%60?` ${s%60} sn`:''}`; };
const yeniNo=()=>10000+floor(Math.random()*90000);
SZ.sinavNo=x=>/^\d{5}$/.test(x||'')?+x:null;

/* o: {ev, ad, tip:[{id,ad,dr,l|u}], harf, got, tur:[{ad,n,dk,konu:[[id,kaç]]}]} */
function kur(o,d,no){ const T=o.tur[d]; return SZ.tohumla(no*10+d,()=>{ const gor=new Set(),l=[]; T.konu.forEach(([id,kac])=>{ const k=o.tip.find(x=>x.id===id),u=k.l?R.k(k.l):null; for(let i=0;i<kac;i++){ let s; for(let j=0;j<40;j++){ s=u?u[i%u.length]():k.u(); if(!gor.has(s.q)) break; } gor.add(s.q); l.push({k,s,sr:R.k(s.s.slice(0,o.harf.length).map((x,j)=>[x,j===0]))}); } }); return R.k(l); }); }
SZ.sinavKur=kur;
const dogruMu=(q,v)=>v>=0&&q.sr[v][1];
const adres=(o,d,no,ek='')=>`#/${o.ev}${ek}?d=${d+1}&no=${no}`;
const kopyala=async y=>{ try{ await navigator.clipboard.writeText(y); SZ.bildir('Bağlantı kopyalandı. Açan herkes aynı soruları görür.'); }catch(e){ SZ.bildir('Kopyalanamadı. Bağlantı: '+y); } };
const tam=y=>location.href.split('#')[0]+y;

SZ.sinav=function(p,o,ist){
  p.classList.add('snv-kutu'); let dur=null; const kapat=()=>{ dur&&dur(); dur=null; }; SZ.sayfaKapanis(kapat);
  const kay=()=>p.scrollIntoView({block:'start',behavior:'instant'});

  const yarim=()=>{ const a=depo().acik[o.ev]; return a&&a.surum===SZ.surum&&o.tur[a.d]&&Array.isArray(a.v)&&a.v.length===o.tur[a.d].n?a:null; };
  /* ---- başlangıç ---- */
  const bas=()=>{ kapat(); const dp=depo(),gec=dp.gecmis.filter(g=>g.ev===o.ev).slice(-6).reverse(),gir=h('input.snv-no',{type:'text',inputmode:'numeric',maxlength:5,placeholder:'Örneğin 48213','aria-label':'Deneme numarası'});
    const acik=yarim(),basla=d=>{ const n=SZ.sinavNo(gir.value.trim()); if(gir.value.trim()&&!n){ SZ.bildir('Deneme numarası beş rakamdır.'); gir.focus(); return; } oyna(d,n||yeniNo()); };
    SZ.bosalt(p).append(h('div.ic',
      acik?h('div.snv-yarim',h('p',h('b','Yarım kalan denemen var. '),`${o.tur[acik.d].ad}, ${acik.v.filter(v=>v>=0).length} soru işaretli, ${saat(o.tur[acik.d].dk*6e4-acik.gec)} dakika kaldı. Yeni bir deneme başlatırsan bu silinir.`),h('div.dg-sira',h('button.dg.ana',{type:'button',onclick:()=>oyna(acik.d,acik.no,acik)},'Kaldığın yerden sürdür'),h('button.dg',{type:'button',onclick(){ delete dp.acik[o.ev]; SZ.kayit.yaz(); bas(); }},'Bırak'))):null,
      h('div.snv-turler',o.tur.map((b,i)=>{ const r=V.oyun[o.ev+i]; return h('div.snv-tur',h('button.dg',{type:'button',onclick:()=>basla(i)},h('span',h('b',b.ad),h('small',`${b.n} soru, ${b.dk} dakika`)),h('small',r!=null?'En iyi net '+S(r,2):'Başla')),h('a',{href:adres(o,i,yeniNo(),'/kagit')},'Kâğıda bas')); })),
      h('label.snv-gir',h('span','Elinde bir deneme numarası varsa yaz, sonra denemeni seç. Aynı numara herkese aynı soruları getirir.'),gir),
      gec.length?h('div.snv-gecmis',h('h3','Son denemelerin'),h('ul',gec.map(g=>h('li',h('span',o.tur[g.d]?o.tur[g.d].ad:'Deneme',h('small',new Date(g.g*864e5).toLocaleDateString('tr-TR',{timeZone:'UTC',day:'numeric',month:'long'}))),h('i',{'aria-hidden':'true',stil:{'--p':max(0,g.net/g.n*100)+'%'}}),h('b',`${S(g.net,2)} net`,h('small',` / ${g.n}`)))))):null,
      o.not?h('p.kaynak',{stil:{marginTop:'16px'},m:o.not}):null)); };

  /* ---- sınav ---- */
  const oyna=(d,no,dv)=>{ kapat(); const T=o.tur[d],l=kur(o,d,no),n=l.length,st=dv||{d,no,surum:SZ.surum,v:l.map(()=>-1),isr:l.map(()=>0),t:l.map(()=>0),i:0,gec:0},top=T.dk*6e4; let son=performance.now(),yazS=0,uy=0,bitti=false;
    const ck=h('span.sayac.snv-saat',{role:'timer'}),gv=h('div.snv-soru',{tabindex:-1}),nv=h('div.snv-dizi',{role:'group','aria-label':'Sorular'}),sakla=()=>{ depo().acik[o.ev]=st; SZ.kayit.yaz(); };
    const git=(i,odak)=>{ st.i=max(0,min(n-1,i)); ciz(); if(odak) gv.focus({preventScroll:true}); if(p.getBoundingClientRect().top<-40) kay(); };
    const isaret=j=>{ st.v[st.i]=st.v[st.i]===j?-1:j; SZ.ses.tik(); sakla(); ciz(j); };
    const ciz=odak=>{ const i=st.i,q=l[i]; SZ.bosalt(gv).append(h('p.snv-bas',h('span',`Soru ${i+1} / ${n}`),h('button.dg.snv-isr',{type:'button','aria-pressed':!!st.isr[i],onclick(){ st.isr[i]=st.isr[i]?0:1; sakla(); ciz(); gv.querySelector('.snv-isr').focus(); }},st.isr[i]?'Dönülecek ✓':'Sonra dön')),h('p.snv-q',{m:q.s.q})); if(q.s.ciz){ const y=h('div'); gv.append(y); q.s.ciz(y); }
      const sk=h('div.sek.snv-sek'+(q.sr.some(([x])=>/<svg/.test(x))?'.gorsel':''),q.sr.map(([x],j)=>h('button',{type:'button','aria-pressed':st.v[i]===j,onclick:()=>isaret(j)},h('b',o.harf[j]+')'),' ',h('span',{m:x})))); gv.append(sk,h('div.dg-sira',{stil:{marginTop:'18px'}},h('button.dg',{type:'button',disabled:i===0,onclick:()=>git(st.i-1,1)},'Önceki'),i<n-1?h('button.dg.ana',{type:'button',onclick:()=>git(st.i+1,1)},'Sonraki'):null,h('button.dg'+(i<n-1?'':'.ana'),{type:'button',onclick:sor},'Sınavı bitir'))); if(odak!=null) sk.children[odak].focus({preventScroll:true});
      SZ.bosalt(nv).append(...l.map((_,j)=>h('button',{type:'button','aria-current':j===i?'true':null,'aria-label':`Soru ${j+1}${st.v[j]>=0?', işaretli':', boş'}${st.isr[j]?', sonra dönülecek':''}`,class:(st.v[j]>=0?'var':'')+(st.isr[j]?' isr':''),onclick:()=>git(j)},j+1))); };
    const say=()=>{ const s=performance.now(),dt=s-son; son=s; st.gec+=dt; st.t[st.i]+=dt; const kal=top-st.gec,m=saat(kal); if(ck.textContent!==m) ck.textContent=m; ck.classList.toggle('az',kal<=3e5); if(kal<=0){ st.gec=top; bitir(); return; } if(s-yazS>5000){ yazS=s; sakla(); } if(!uy&&kal<=3e5&&top>6e5){ uy=1; SZ.bildir('Son beş dakika. İşaretlediklerini gözden geçir.'); } };
    const tus=e=>{ if(e.ctrlKey||e.altKey||e.metaKey||document.querySelector('.ortu')||/^(input|textarea|select)$/i.test(e.target.tagName)) return; const r=p.getBoundingClientRect(); if(r.bottom<80||r.top>innerHeight-80) return; const j=o.harf.indexOf(e.key.toLocaleUpperCase('en')); if(e.key.length===1&&j>=0){ e.preventDefault(); isaret(j); } else if(e.key==='ArrowRight'){ e.preventDefault(); git(st.i+1); } else if(e.key==='ArrowLeft'){ e.preventDefault(); git(st.i-1); } };
    const zm=setInterval(say,250); addEventListener('keydown',tus); addEventListener('pagehide',sakla); dur=()=>{ clearInterval(zm); removeEventListener('keydown',tus); removeEventListener('pagehide',sakla); if(!bitti){ const s=performance.now(); st.gec+=s-son; st.t[st.i]+=s-son; sakla(); } };
    const sor=()=>{ const b=st.v.filter(v=>v<0).length,s=st.isr.filter(Boolean).length; if(!b&&!s){ bitir(); return; } const kp=SZ.pencere([h('h2','Sınavı bitiriyor musun?'),h('p',[b?`${b} soru boş.`:'',s?`${s} soruya “sonra dön” demiştin.`:'',`Kalan süre ${saat(top-st.gec)}.`].filter(Boolean).join(' ')),h('div.dg-sira',h('button.dg.ana',{type:'button',onclick(){ kp(); }},'Sorulara dön'),h('button.dg',{type:'button',onclick(){ kp(); bitir(); }},'Bitir'))]); };
    const bitir=()=>{ if(bitti) return; bitti=true; kapat(); document.querySelectorAll('.ortu').forEach(x=>x.remove()); delete depo().acik[o.ev]; sonuc(T,d,no,l,st); };
    SZ.bosalt(p).append(h('div.ic',h('div.snv-ust.canli',h('p',h('b',T.ad),h('small','Deneme no '+no)),ck),h('div.snv-govde',gv,h('div',nv,h('p.kaynak.snv-ipucu',`Klavyeden ${o.harf[0]}–${o.harf[o.harf.length-1]} ile işaretle, ← → ile gez. Sayfadan çıkarsan süre durur, denemen saklanır.`))))); sakla(); ciz(); say(); kay(); };

  /* ---- sonuç ---- */
  const sonuc=(T,d,no,l,st)=>{ const n=l.length,D=l.filter((q,j)=>dogruMu(q,st.v[j])).length,Y=l.filter((q,j)=>st.v[j]>=0&&!dogruMu(q,st.v[j])).length,net=D-Y/o.got; l.forEach((q,j)=>{ if(st.v[j]>=0) SZ.kayit.cevap(o.ev+'/'+q.k.id,dogruMu(q,st.v[j])); }); const rk=net>0&&SZ.kayit.rekor(o.ev+d,net),dp=depo(); dp.gecmis.push({ev:o.ev,d,no,net:+net.toFixed(4),n,g:SZ.kayit.bugun()}); dp.gecmis=dp.gecmis.slice(-60); SZ.kayit.yaz(); net>n*.6?SZ.ses.zafer():SZ.ses.tik();
    const kn=new Map(); l.forEach((q,j)=>{ const z=kn.get(q.k)||{k:q.k,d:0,y:0,b:0,n:0}; z.n++; dogruMu(q,st.v[j])?z.d++:st.v[j]>=0?z.y++:z.b++; kn.set(q.k,z); }); const zl=[...kn.values()],ek=zl.filter(z=>z.d<z.n).sort((a,b)=>(b.n-b.d)-(a.n-a.d)||a.d/a.n-b.d/b.n||b.y-a.y);
    const uz=st.t.map((t,j)=>[t,j]).sort((a,b)=>b[0]-a[0]).filter(([t])=>t>=max(15e3,1.5*st.gec/n)).slice(0,3),ders=y=>{ const b=SZ.dersBilgi(y); return b?h('a',{href:'#/'+y},b.ad):null; };
    SZ.bosalt(p).append(h('div.ic',h('div.snv-ust',h('p',h('b',T.ad),h('small','Deneme no '+no))),
      h('div.sayi-sira',[[S(net,2),'net'],[D,'doğru'],[Y,'yanlış'],[n-D-Y,'boş'],[sure(st.gec),'süre']].map(([v,m])=>h('div',h('span.sayac',v),h('small',m)))),rk?h('p',{stil:{marginTop:'16px',fontWeight:600}},'Bu denemede en iyi netin.'):null,
      h('h3.snv-h',ek.length?'Önce şunlara dön':'Eksik konu çıkmadı'),ek.length?h('ol.snv-don',ek.slice(0,4).map(z=>h('li',h('div',h('b',z.k.ad),h('small',[z.y?`${z.y} yanlış`:'',z.b?`${z.b} boş`:'',`${z.n} soruda`].filter(Boolean).join(', '))),h('div.baglar',z.k.dr.map(ders),o.tipAc?h('button',{type:'button',onclick:()=>o.tipAc(z.k.id)},'Bu konudan soru çöz'):null)))):h('p','Bu denemede her soruyu doğru yaptın. Bir üst denemeye geç ya da süreni kısaltmayı dene.'),
      h('h3.snv-h','Konulara göre'),h('div.snv-konu',zl.sort((a,b)=>a.d/a.n-b.d/b.n||o.tip.indexOf(a.k)-o.tip.indexOf(b.k)).map(z=>h('div',h('span',z.k.ad),h('b',`${z.d}/${z.n}`),h('i',{'aria-hidden':'true',stil:{'--p':z.d/z.n*100+'%'}})))),
      h('h3.snv-h','Zamanın'),h('p',{stil:{margin:0}},`Soru başına ortalama ${sure(st.gec/n)}.`+(uz.length?` En uzun kaldıkların: ${uz.map(([t,j])=>`${j+1}. soru (${sure(t)})`).join(', ')}.`:'')),
      D<n?[h('h3.snv-h','Yanlış ve boşların çözümü'),h('div.snv-coz',l.map((q,j)=>{ if(dogruMu(q,st.v[j])) return null; const y=h('div'),dt=h('details.cozum',h('summary',h('b',`${j+1}. `),q.k.ad,h('small',st.v[j]>=0?'yanlış':'boş')),h('p',{m:q.s.q}),y,h('p',h('b','Doğru yanıt: '),h('span',{m:q.s.s[0]}),st.v[j]>=0?[h('br'),'Senin yanıtın: ',h('span',{m:q.sr[st.v[j]][0]})]:null),h('ol',q.s.a.map(m=>h('li',{m})))); if(q.s.ciz) q.s.ciz(y); return dt; }))]:null,
      h('div.dg-sira',{stil:{marginTop:'26px'}},h('button.dg.ana',{type:'button',onclick(){ bas(); kay(); }},'Yeni deneme'),h('button.dg',{type:'button',onclick:()=>oyna(d,no)},'Aynı denemeyi yeniden çöz'),h('button.dg',{type:'button',onclick:()=>kopyala(tam(adres(o,d,no)))},'Bağlantısını kopyala'),h('a.dg',{href:adres(o,d,no,'/kagit')},'Kâğıda bas')))); kay(); };

  /* bağlantıyla gelen deneme: süre, “başla” denince işler */
  if(ist&&o.tur[ist.d]&&ist.no){ const T=o.tur[ist.d]; SZ.bosalt(p).append(h('div.ic',h('p',{stil:{fontSize:'1.2rem',fontWeight:600,marginBottom:'6px'}},`${T.ad}, deneme no ${ist.no}`),h('p',`${T.n} soru, ${T.dk} dakika. Bu bağlantıyı açan herkes aynı soruları görür. Hazır olunca başla.`),yarim()&&yarim().no!==ist.no?h('p',h('b','Yarım kalan bir denemen var. '),'Bunu başlatırsan o silinir. Sürdürmek için “Başka deneme seç”e bas.'):null,h('div.dg-sira',h('button.dg.ana',{type:'button',onclick:()=>oyna(ist.d,ist.no)},'Denemeyi başlat'),h('a.dg',{href:adres(o,ist.d,ist.no,'/kagit')},'Kâğıda bas'),h('button.dg',{type:'button',onclick:bas},'Başka deneme seç')))); }
  else bas();
};

/* ---- konu listesi: strateji, tuzak, dersler ve sınırsız alıştırma ---- */
SZ.sinavTipler=function(o,{grup,ilk}={}){
  const l=h('ul.liste.serit'),p=h('div'),sec=grup?h('div.secim',{stil:{marginBottom:'16px'}}):null; let sz=grup&&(o.tip.find(k=>k.id===ilk)||{b:grup[0]}).b,acik=null;
  const ac=k=>{ acik=k.id; [...l.querySelectorAll('button')].forEach(b=>b.setAttribute('aria-current',b._id===k.id)); const al=h('div'); SZ.bosalt(p).append(h('div.iki',{stil:{marginBottom:'22px'}},h('div',h('h3',{stil:{marginBottom:'8px'}},'Strateji'),h('p',{m:k.st})),h('div.dikkat',h('h3',{stil:{marginBottom:'8px'}},'Tuzak'),h('p',{stil:{margin:0},m:k.tz}))),h('p.snv-ders',k.dr.length>1?'Dersleri: ':'Dersi: ',h('span.baglar',k.dr.map(y=>{ const b=SZ.dersBilgi(y); return b?h('a',{href:'#/'+y},b.ad):null; }))),al); let son=-1; const uret=k.l?()=>{ let i; do i=R.t(0,k.l.length-1); while(i===son); son=i; return k.l[i](); }:()=>k.u(); SZ.alistirma(al,{baslik:k.ad,id:o.ev+'/'+k.id,uret}); };
  const ciz=id=>{ if(sec) SZ.bosalt(sec).append(...grup.map(k=>h('button',{type:'button','aria-pressed':sz===k,onclick(){ sz=k; ciz(); }},k))); const f=o.tip.filter(k=>!grup||k.b===sz); SZ.bosalt(l).append(...f.map(k=>{ const d=V.ders[o.ev+'/'+k.id],b=h('button',{type:'button',onclick:()=>ac(k)},k.ad,d&&d.d+d.y?h('small',`%${Math.round(100*d.d/(d.d+d.y))}`):null); b._id=k.id; return h('li',b); })); ac(f.find(k=>k.id===id)||f[0]); };
  ciz(ilk); return {el:[sec,h('div.ikili',l,p)],ac(id){ const k=o.tip.find(x=>x.id===id); if(!k) return; if(grup) sz=k.b; ciz(id); const b=[...l.querySelectorAll('button')].find(b=>b._id===id); if(b) l.scrollLeft=b.offsetLeft-20; }};
};

/* ---- kâğıt: soru kitapçığı ve cevap anahtarı ---- */
SZ.sinavKagit=function(kok,o,par){
  const d=max(0,min(o.tur.length-1,(parseInt(par.get('d'))||1)-1)),no=SZ.sinavNo(par.get('no'))||yeniNo(),T=o.tur[d],l=kur(o,d,no); let coz=par.get('c')==='1'; const yol=()=>history.replaceState(null,'',adres(o,d,no,'/kagit')+(coz?'&c=1':'')); yol();
  const kag=h('article.kg-kagit',{'aria-label':'Deneme kitapçığının önizlemesi'}),N=j=>h('b.kg-no',j+1+'.'),im=()=>h('p.kg-imza',h('span','Sonsuz · Matematik Evreni'),h('span','Deneme no '+no)),hf=q=>o.harf[q.sr.findIndex(x=>x[1])];
  const ciz=()=>SZ.bosalt(kag).append(
    h('div.kg-sayfa',h('header.kg-ust',h('h2',`${o.ad}: ${T.ad}`),h('p.kg-kim',h('span','Ad soyad'),h('i'),h('span','Tarih'),h('i.dar'),h('span','Net'),h('i.dar')),h('p.snv-yon',`${T.n} soru, ${T.dk} dakika. ${o.got} yanlış bir doğruyu götürür. Sorular bu site için yazılmıştır; gerçek sınav sorusu değildir.`)),h('div.kg-sorular.b1',l.map((q,j)=>{ const y=h('div.snv-kg-sekil'); if(q.s.ciz) q.s.ciz(y); return h('div.kg-soru',h('p',N(j),h('span',{m:q.s.q})),q.s.ciz?y:null,h('div.kg-sik',q.sr.map(([x],i)=>h('span',h('b',o.harf[i]+')'),' ',h('span',{m:x})))),h('div.kg-bosluk')); })),im()),
    h('div.kg-sayfa.kg-cevap',h('header.kg-ust',h('h2','Cevap anahtarı'),h('p.kg-kim',h('span',`${o.ad}: ${T.ad}`))),h('div.kg-kisa.snv-anahtar',l.map((q,j)=>h('p',N(j),h('span',hf(q))))),coz?h('div.kg-cozumler',l.map((q,j)=>h('div',h('p',N(j),h('span',h('b',hf(q)+') '),/<svg/.test(q.s.s[0])?null:h('span',{m:q.s.s[0]}))),h('ol',q.s.a.map(x=>h('li',{m:x})))))):null,im()));
  const c=h('input',{type:'checkbox',checked:coz,onchange(){ coz=c.checked; yol(); ciz(); }}),yazdir=()=>{ const b=document.title; document.title=`${o.ad} ${T.ad} ${no}`; const g=()=>{ document.title=b; removeEventListener('afterprint',g); }; addEventListener('afterprint',g); print(); };
  kok.append(h('div.sayfa.ders.kg.snv-kagit',h('div.kap',h('header.ders-bas',h('h1','Kâğıtta deneme'),h('p.merak','Soruları yazdır, süreyi kendin tut. Cevap anahtarı ayrı sayfadadır; bağlantıyı alan herkes aynı kitapçığı görür.')),h('div.kg-sag',h('div.kg-eylem',h('button.dg.ana',{type:'button',onclick:yazdir},'Yazdır'),h('a.dg',{href:adres(o,d,yeniNo(),'/kagit')},'Yeni sorular'),h('button.dg',{type:'button',onclick:()=>kopyala(location.href)},'Bağlantıyı kopyala'),h('a.dg',{href:adres(o,d,no)},'Ekranda çöz'),h('label.acma',c,'Çözümleri de yaz')),kag)))); ciz();
};
})();
