/* Evren sayfası, ders sayfası ve alıştırma motoru */
(function(){
'use strict';
const h=SZ.h, m=SZ.metin;

/* ---------- alıştırma ---------- */
// uret() → {q, c, s?:[doğru, yanlış...], a:[çözüm adımları], ipucu?, tol?, birim?}
SZ.alistirma=function(kok,o){
  let d=0, no=0; const hedef=o.hedef||3; const yil=h('div.yildizlar',{'aria-label':'Üst üste doğru sayısı'}); for(let i=0;i<hedef;i++) yil.append(h('i'));
  const govde=h('div'); kok.append(h('div.alis',h('div.alis-ust',h('h2',o.baslik||'Şimdi sen dene'),yil),govde)); let son='';
  const ciz=()=>[...yil.children].forEach((e,i)=>e.classList.toggle('d',i<d));
  const yeni=()=>{ no++; let s; for(let i=0;i<8;i++){ s=o.uret(); if(s.q!==son) break; } son=s.q; SZ.bosalt(govde); let bitti=false;
    govde.append(h('p.s',{m:s.q})); if(s.ciz){ const y=h('div'); govde.append(y); s.ciz(y); }
    const son2=h('div',{'aria-live':'polite'});
    const bit=(ok,ver)=>{ if(bitti) return; bitti=true; ok?(SZ.ses.dogru(),d++):(SZ.ses.yanlis(),d=Math.max(0,d-1)); ciz(); o.id&&SZ.kayit.cevap(o.id,ok); o.cevap&&o.cevap(ok,s,ver);
      const tam=d>=hedef; const k=h('div.sonuc',h('p.bas',ok?SZ.R.s(['Doğru.','Aynen öyle.','Tam isabet.','Doğru, güzel gördün.']):'Olmadı. Doğrusu:'));
      if(!ok){ k.lastChild.append(' '); k.lastChild.append(h('span',{m:s.s?s.s[0]:(s.gost||'$'+String(SZ.sayi(s.c,4)).replace('−','-').replace('.','\\,')+'$')+(s.birim?' '+s.birim:'')})); }
      if(s.a&&s.a.length){ const c=h('details.cozum',{open:!ok},h('summary','Çözümü göster'),h('ol',s.a.map(x=>h('li',{m:x})))); k.append(c); }
      if(tam&&o.bitti){ d=0; o.bitti(k); } const b=h('button.dg.ana',{type:'button',onclick(){ ciz(); yeni(); }},tam&&o.bitti?'Alıştırmaya devam et':'Sıradaki soru'); k.append(h('div.dg-sira',{stil:{marginTop:'14px'}},b)); son2.append(k); b.focus({preventScroll:true}); };
    if(s.s){ const l=SZ.R.k(s.s.map((x,i)=>[x,i===0])); const g=h('div.sek'); l.forEach(([x,ok])=>{ const b=h('button',{type:'button',m:x,onclick(){ if(bitti) return; b.classList.add(ok?'dogru':'yanlis'); [...g.children].forEach(e=>{e.disabled=true; if(e._ok) e.classList.add('dogru');}); bit(ok,x); }}); b._ok=ok; g.append(b); }); govde.append(g); }
    else { const i=h('input',{type:'text',inputmode:/[.\/]/.test(String(s.c))||s.c<0?'text':'decimal',autocomplete:'off','aria-label':'Cevabın',placeholder:'Cevabın'}); const f=h('form.yanit',{onsubmit(e){ e.preventDefault(); if(bitti||!i.value.trim()) return; const v=SZ.oku(i.value); if(isNaN(v)){ SZ.bildir('Sayı olarak yaz: 12, −3, 0,5 ya da 3/4'); return; } const ok=Math.abs(v-s.c)<=(s.tol??1e-6*Math.max(1,Math.abs(s.c))); i.classList.add(ok?'dogru':'yanlis'); i.disabled=true; bit(ok,v); }},i,h('button.dg.ana',{type:'submit'},'Kontrol')); govde.append(f); if(no>1) i.focus({preventScroll:true}); }
    if(s.ipucu){ const p=h('p',{stil:{marginTop:'12px'}}); const b=h('button.dg',{type:'button',onclick(){ p.replaceChildren(h('span',{m:'**İpucu:** '+s.ipucu})); }},'İpucu ver'); p.append(b); govde.append(p); }
    govde.append(son2); };
  yeni(); return {yeni};
};

/* ---------- evren sayfası ---------- */
SZ.evrenHero=function(e,ek){
  const o=h('div.ortam',{'aria-hidden':'true'}); const p=SZ.kayit.evren(e);
  const b=h('section.eh',o,h('div.kap',h('h1',e.ad),h('p.soz',e.soz),e.dersler.length?h('div.ilerleme',h('i',{stil:{'--p':p*100+'%'}}),h('span',`${Math.round(p*e.dersler.length)} / ${e.dersler.length} durak tamam`)):null,ek));
  const f=SZ.ortam&&SZ.ortam[e.id]; if(f){ const s={T:e.tema,fare:[.5,.5]}; const tv=SZ.tuval(o,{dolu:true,canli:!SZ.azHareket(),ciz:(g,w,b2,t,dt)=>f(g,w,b2,t,dt,s)}); SZ.sayfaKapanis(tv.kapat); b.addEventListener('pointermove',v=>{const r=o.getBoundingClientRect();s.fare=[(v.clientX-r.left)/r.width,(v.clientY-r.top)/r.height];}); }
  return b;
};
SZ.evrenSayfa=function(kok,e){
  const l=h('ol.durak'); const siradaki=e.dersler.find(d=>!SZ.kayit.bitti(e.id+'/'+d.id));
  e.dersler.forEach(d=>{ const y=e.id+'/'+d.id,b=SZ.kayit.bitti(y); l.append(h('li',h('a'+(b?'.bitti':''),{href:'#/'+y},h('span.sim'+(d.sim.length>4?'.uz':''),{'aria-hidden':'true'},d.sim),h('span',h('b',d.ad),h('span.ne',{m:d.ne}))))); });
  const ek=h('div.dg-sira',{stil:{marginTop:'22px'}},h('a.dg.ana',{href:'#/'+e.id+'/'+(siradaki||e.dersler[0]).id},siradaki===e.dersler[0]?'İlk durağa git':siradaki?'Kaldığın yerden: '+siradaki.ad:'Baştan gez'),h('a.dg',{href:'#/kagit?k='+e.dersler.map(d=>e.id+'/'+d.id).join(',')+'&n=20&t='+encodeURIComponent(e.ad)},'Çalışma kâğıdı'),e.arac?h('a.dg',{href:'#/'+e.arac[0]},e.arac[1]):null);
  kok.append(h('div.sayfa',SZ.evrenHero(e,ek),h('div.kap',l,SZ.altBilgi(e))));
};
SZ.altBilgi=function(e){ const i=SZ.evrenler.indexOf(e),o=SZ.evrenler[i-1],s=SZ.evrenler[i+1]; return h('nav.ders-alt',{'aria-label':'Komşu gezegenler'},o?h('a',{href:'#/'+o.id},h('small','Önceki gezegen'),h('b',o.ad)):h('span'),s?h('a',{href:'#/'+s.id},h('small','Sonraki gezegen'),h('b',s.ad)):h('span')); };

/* ---------- metin ve adım adım örnek ---------- */
const paraf=t=>SZ.paraf(t);
const adimli=(o,not)=>{ const l=h('ol'); let k=0; const b=h('button.dg',{type:'button',onclick(){ if(k>=o.c.length) return; l.append(h('li',{m:o.c[k++]})); SZ.ses.tik(); if(k>=o.c.length) b.remove(); else b.textContent='Sonraki adım'; }},'İlk adımı göster'); return h('div.ornek',h('p.soru',{m:o.s}),not?h('p.kaynak',not):null,l,b); };
addEventListener('beforeprint',()=>{ const s=SZ.ses.acik; SZ.ses.acik=false; document.querySelectorAll('.ornek .dg').forEach(b=>{ for(let i=0;i<12&&b.isConnected;i++) b.click(); }); SZ.ses.acik=s; }); // yazdırınca çözümler açık basılır
const ISLEM={'sayilar/toplama':['t','Kendi sayılarınla topla, çıkar'],'sayilar/carpma':['x','Kendi sayılarınla çarp'],'sayilar/bolme':['b','Kendi sayılarınla böl']};

/* ---------- ders sayfası ---------- */
SZ.dersSayfa=function(kok,e,d){
  const yol=e.id+'/'+d.id,ic=SZ.dersler[yol]; const i=e.dersler.indexOf(d),on=e.dersler[i-1],so=e.dersler[i+1]; SZ.kayit.ziyaret(yol);
  const bas=h('header.ders-bas',h('h1',d.ad)); if(!ic){ kok.append(h('div.sayfa.ders',h('div.kap',bas,h('p','Bu durak yüklenemedi. Sayfayı yenilemeyi dene.')))); return; }
  bas.append(h('p.merak',{m:ic.merak})); if(d.on.length) bas.append(h('p.on-bilgi','Önce şunları bilmek işini kolaylaştırır: ',d.on.map((o,k)=>[k?', ':'',h('a',{href:'#/'+o},SZ.dersBilgi(o).ad)])));
  const dr=SZ.derinler[yol],serit=h('div.serit-sira'); SZ.filmBul(yol).forEach(f=>serit.append(h('a.film-serit',{href:'#/sinema/'+f.id+'?o=1'},h('i',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15a1 1 0 0 0 1.500.86l12-7.500a1 1 0 0 0 0-1.720l-12-7.500A1 1 0 0 0 7 4.500z"/></svg>'}),h('span',h('small','Bir dakikalık film'),f.ad))));
  if(ISLEM[yol]) serit.append(h('a.film-serit',{href:'#/islem?o='+ISLEM[yol][0]},h('i.iki',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M8 4v8M4 8h8M14 17h7M5 20 19 4"/></svg>'}),h('span',h('small','İşlem atölyesi'),ISLEM[yol][1])));
  if(dr) serit.append(h('button.film-serit',{type:'button',onclick(){ der.scrollIntoView({behavior:SZ.azHareket()?'auto':'smooth',block:'start'}); der.focus({preventScroll:true}); }},h('i.uc',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v15M6 13l6 6 6-6"/></svg>'}),h('span',h('small','Derine in'),h('span',{m:dr.n[0]}))));
  const ist=SZ.ispatBul(yol); if(ist.length) serit.append(h('button.film-serit',{type:'button',onclick(){ isb.scrollIntoView({behavior:SZ.azHareket()?'auto':'smooth',block:'start'}); isb.focus({preventScroll:true}); }},h('i.isp-im',{html:'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h10M4 12h7M4 18h5"/><path d="M15 17.500l2.200 2.200L21.500 15"/></svg>'}),h('span',h('small',ist.length>1?ist.length+' ispat':'İspatı'),h('span',{m:ist[0].b}))));
  if(serit.children.length) bas.append(serit);
  const sahne=h('div.sahne'),an=h('div.anlatim');
  (ic.adim||[]).forEach(([b,t])=>an.append(h('section',b?h('h2',{m:b}):null,...paraf(t))));
  if(ic.formul) an.append(h('section',h('h2','Aklında kalsın'),h('div.formul',{html:[].concat(ic.formul).map(f=>'<div class="bolk">'+SZ.texBol(f,true)+'</div>').join('')})));
  if(ic.ornek) an.append(h('section',h('h2','Birlikte çözelim'),adimli(ic.ornek,'Önce kendin dene, sonra adımları aç.')));
  if(ic.dikkat) an.append(h('section',h('div.dikkat',h('h2','Sık yapılan hata'),h('p',{m:ic.dikkat}))));
  if(ic.nerede) an.append(h('section',h('h2','Nerede işe yarar?'),h('p',{m:ic.nerede})));
  const al=h('section'); if(ic.soru){ const ur=[].concat(ic.soru); let n=0; const sir=SZ.R.k(ur.map((_,j)=>j)); an.append(al); SZ.alistirma(al,{id:yol,uret:()=>ur[sir[n++%sir.length]](SZ.R),bitti(k){ const ilk=!SZ.kayit.bitti(yol); SZ.kayit.tamam(yol); SZ.ses.zafer(); k.prepend(h('p.bas',{stil:{fontSize:'1.2rem'}},ilk?'Bu durağı tamamladın. Birkaç gün sonra seni tekrar için çağıracağız.':'Tekrar tamam. Bilgi biraz daha kalıcılaştı.')); if(so) k.append(h('p',{stil:{marginTop:'14px'}},h('a.dg',{href:'#/'+e.id+'/'+so.id},'Sıradaki durak: '+so.ad))); SZ.ustTazele(); }}); al.append(h('p.kg-bag',h('a',{href:'#/kagit?k='+yol+'&n=12'},'Bu konudan çalışma kâğıdı yazdır'))); }
  const devam=SZ.tumDersler().filter(x=>x.on.includes(yol)); if(devam.length) an.append(h('section',h('h2','Buradan nereye çıkılır?'),h('div.baglar',devam.map(x=>h('a',{href:'#/'+x.yol},x.ad)))));
  const isb=ist.length?h('section.isp-bol',{tabindex:'-1','aria-label':'İspat'},h('h2',ist.length>1?'İspatlar':'İspat'),ist.map(p=>SZ.ispatKutu(p,e.tema,{link:true}))):null;
  const der=dr?h('section.derin',{tabindex:'-1','aria-label':'Derine in'},h('h2','Derine in'),h('div.derin-iki',h('div.neden',h('h3',{m:dr.n[0]}),...paraf(dr.n[1])),h('div.derin-or',h('h3','Orta zorlukta'),adimli(dr.o[0]),h('h3','Zor'),adimli(dr.o[1])))):null;
  kok.append(h('div.sayfa.ders',h('div.kap',bas,h('div.ders-gov',sahne,an),isb,der,h('nav.ders-alt',{'aria-label':'Dersler arası'},on?h('a',{href:'#/'+e.id+'/'+on.id},h('small','Önceki durak'),h('b',on.ad)):h('a',{href:'#/'+e.id},h('small','Gezegen'),h('b',e.ad)),so?h('a',{href:'#/'+e.id+'/'+so.id},h('small','Sonraki durak'),h('b',so.ad)):h('a',{href:'#/'+e.id},h('small','Gezegene dön'),h('b',e.ad))))));
  if(ic.sahne){ const a=SZ.arac(sahne,e.tema); SZ.sayfaKapanis(a.kapat); try{ ic.sahne(a); }catch(x){ console.error(yol,x); a.alan.append(h('p.uyari','Bu sahne açılamadı.')); } if(ic.gorev) sahne.append(h('div.gorev',{m:'**Dene:** '+ic.gorev})); }
};
})();
