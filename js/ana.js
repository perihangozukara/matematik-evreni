/* Yönlendirici, üst çubuk, ana sayfa */
(function(){
'use strict';
const h=SZ.h, kok=SZ.$('#kok'), ust=SZ.$('#ust'); let kapanis=[], uz=null, onceki=null;
SZ.sayfaKapanis=f=>kapanis.push(f);
SZ.temaUygula=function(T){ const s=document.body.style; ['zemin','panel','murekkep','soluk','a1','a2','a3','cizgi'].forEach(k=>s.setProperty('--'+k,T[k])); s.setProperty('--sahne-zemin',T.zemin); const p=SZ.rgb(T.a1).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4),L=.2126*p[0]+.7152*p[1]+.0722*p[2]; s.setProperty('--a1y',1.05/(L+.05)<4.5?'#140c02':'#ffffff'); document.documentElement.style.colorScheme=T.koyu?'dark':'light'; SZ.$('meta[name=theme-color]').content=T.zemin; };

/* üst çubuk */
let yer,ses,tek;
(function(){ yer=h('a.yer',{href:'#/'});
  const mk=h('a.marka',{href:'#/','aria-label':'Sonsuz, ana sayfa'}); mk.innerHTML='<svg viewBox="0 0 64 34" aria-hidden="true"><path d="M32 17c-6-9-11-13-17-13a13 13 0 0 0 0 26c6 0 11-4 17-13s11-13 17-13a13 13 0 0 1 0 26c-6 0-11-4-17-13z"/><path class="iz" d="M32 17c-6-9-11-13-17-13a13 13 0 0 0 0 26c6 0 11-4 17-13s11-13 17-13a13 13 0 0 1 0 26c-6 0-11-4-17-13z"/></svg><span>Sonsuz</span>';
  tek=h('span.rozet',{hidden:true}); const sesIk=()=>SZ.ses.acik?'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 8.500a5 5 0 0 1 0 7M19 6a9 9 0 0 1 0 12"/></svg>':'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="m17 9.500 5 5m0-5-5 5"/></svg>';
  ses=h('button',{type:'button','aria-label':'Sesi aç ya da kapat','aria-pressed':String(SZ.ses.acik),html:sesIk(),onclick(){ const a=SZ.ses.degis(); ses.innerHTML=sesIk(); ses.setAttribute('aria-pressed',a); a&&SZ.ses.tik(); }});
  ust.append(mk,yer,h('nav',{'aria-label':'Ana menü'},h('button',{type:'button',onclick:menu},'Gezegenler'),h('a',{href:'#/coz'},'Soru çöz'),h('a',{href:'#/harita'},h('span.uzun','Kavram haritası'),h('span.kisa','Harita')),h('a',{href:'#/defter'},h('span.uzun','Seyir defteri'),h('span.kisa','Defter'),tek),ses));
  const st=document.createElement('style'); st.textContent='.kisa{display:none}@media(max-width:860px){.kisa{display:inline}}@media(max-width:480px){.ust nav a,.ust nav button{font-size:13.500px;padding:0 7px}.ust{gap:6px}body.icerde .ust .yer{display:none}}'; document.head.append(st); })();
SZ.ustTazele=()=>{ const n=SZ.kayit.bekleyen().length; tek.hidden=!n; tek.textContent=n; tek.title=n+' ders tekrar bekliyor'; };
addEventListener('scroll',()=>ust.classList.toggle('dolu',scrollY>20&&!SZ.$('.uzay')),{passive:true});

SZ.araclar=[['ispat','İspat kütüphanesi','Her dersin, her olayın, her sorunun ispatı'],['ispatoyunu','İspat oyunu','Karışık adımları diz, gizli hatayı yakala'],['hipotez','Hipotezler','Kanıtlananlar, yıkılanlar, bekleyenler'],['sinema','Sinema','Büyük fikirler, birer dakikalık filmlerde'],['islem','İşlem atölyesi','Kendi işlemini yaz, elle nasıl yapıldığını izle'],['kagit','Çalışma kâğıdı','Konu seç, soruları yazdır'],['coz','Soru çöz','Denklem, problem, türev, integral'],['gokyuzu','Doğum haritası','Bir anın gökyüzü ve her sayının hesabı'],['harita','Kavram haritası','Hangi konu hangisine dayanıyor?'],['seviye','Seviye belirleme','On iki soruda başlangıç noktan'],['defter','Seyir defteri','İlerlemen ve tekrarların']];
/* örtü pencere */
SZ.pencere=function(ic){ const once=document.activeElement; const kapa=()=>{ o.remove(); removeEventListener('keydown',tus); once&&once.focus&&once.focus(); }; const tus=e=>{ if(e.key==='Escape'){ e.stopPropagation(); kapa(); } }; const p=h('div.pencere',{role:'dialog','aria-modal':'true',tabindex:-1},h('button.dg.kapa',{type:'button',onclick:kapa},'Kapat'),ic); const o=h('div.ortu.kaydirilir',{onclick:e=>{ if(e.target===o) kapa(); }},p); document.body.append(o); addEventListener('keydown',tus); p.focus(); addEventListener('hashchange',()=>o.isConnected&&kapa(),{once:true}); return kapa; };
function menu(){ SZ.temaUygula2=null; SZ.pencere([h('h2',{stil:{fontSize:'clamp(1.6rem,3.4vw,2.4rem)'}},'Nereye inelim?'),h('div.gz-liste',SZ.evrenler.map(e=>h('a',{href:'#/'+e.id},SZ.gezegenResim(e.id,56),h('span',h('b',e.ad),h('small',e.duzey+(e.dersler.length?` · ${e.dersler.length} durak`:'')))))),h('h2.menu-alt','Gezegenlerin dışında'),h('div.arac-liste',SZ.araclar.map(([y,a,s])=>h('a',{href:'#/'+y},h('b',a),h('small',s)))),SZ.uygulamaDugme()]); }

/* ana sayfa */
function ana(i){
  SZ.temaUygula(SZ.uzayTema); const T=SZ.uzayTema; const u=h('div.uzay');
  const gir=h('input',{type:'text',placeholder:'Bir soru yaz: x² − 5x + 6 = 0','aria-label':'Soru yaz ya da konu ara',autocomplete:'off',enterkeyhint:'go'});
  const met=h('div.uz-metin',h('h1','Sıfırdan sonsuza matematik.'),h('p','Her gezegen bir konu. İçine dal; döndür, sürükle, boz, yeniden kur. Üç yaşındaki de girsin, üniversiteli de.'),h('form.sor',{onsubmit(e){ e.preventDefault(); const v=gir.value.trim(); if(!v){gir.focus();return;} location.hash='#/coz?q='+encodeURIComponent(v); }},gir,h('button.dg.ana',{type:'submit'},'Çöz')),h('div.dg-sira',h('button.dg',{type:'button',onclick:()=>uz&&uz.sec(0)},'Yolculuğa başla'),h('a.dg',{href:'#/sinema'},'Film izle'),h('a.dg',{href:'#/seviye'},'Nereden başlamalıyım?')));
  const pan=h('div.uz-panel',{'aria-live':'polite'}); const nok=SZ.evrenler.map((e,k)=>h('li',h('button',{type:'button','aria-label':e.ad,title:e.ad,onclick:()=>uz&&uz.sec(k)},h('i',{stil:{'--r':e.tema.koyu||e.id!=='x'?e.tema.a1:e.tema.zemin}}))));
  const yol=h('div.uz-yol',h('span','Temel'),h('ol',nok),h('span','İleri'));
  u.append(met,pan,yol); kok.append(u);
  const degis=k=>{ u.classList.toggle('odakta',k>=0); nok.forEach((n,j)=>n.firstChild.setAttribute('aria-current',j===k)); if(k<0) return; const e=SZ.evrenler[k],p=SZ.kayit.evren(e); SZ.bosalt(pan).append(h('div.duz',e.duzey),h('h2',e.ad),h('p.soz',e.soz),h('p.bil',e.dersler.length?`${e.dersler.length} durak`+(p?`, ${Math.round(p*e.dersler.length)} tamam`:''):{minik:'Altı oyun, sesli anlatım',zihin:'Soroban, on dört teknik ve hız arenası',lgs:'On iki konu, süreli ve numaralı denemeler',yks:'TYT ve AYT, yirmi dört soru tipi',tarih:'Zaman çizgisi ve sayı çevirici',cozulmemis:'On soru, canlı deneyler',oyunlar:'Sekiz oyun',laboratuvar:'Çözücü, grafik çizer, 3B yüzey'}[e.id]),h('div.dg-sira',h('button.dg.ana',{type:'button',onclick:()=>uz.sec(k)},'Gezegene in'),h('button.dg',{type:'button',onclick:()=>k+1<SZ.evrenler.length?uz.sec(k+1):uz.genel()},k+1<SZ.evrenler.length?'Sonraki':'Galaksiye dön'),k>0?h('button.dg',{type:'button',onclick:()=>uz.sec(k-1)},'Önceki'):h('button.dg',{type:'button',onclick:()=>uz.genel()},'Galaksi'))); history.replaceState(null,'','#/?g='+e.id); };
  uz=SZ.uzay.ac(u,{odak:i,degisti:degis,dal(k){ u.classList.add('dalista'); const e=SZ.evrenler[k]; setTimeout(()=>perde(e.tema.zemin,()=>{location.hash='#/'+e.id;}),SZ.azHareket()?0:620); }});
  if(!uz){ u.append(h('div.kap.kaydirilir',{stil:{position:'absolute',inset:'70px 0 0',overflow:'auto'}},h('p','Bu cihazda 3B uzay açılamadı; gezegenleri buradan seçebilirsin.'),h('div.gz-liste',SZ.evrenler.map(e=>h('a',{href:'#/'+e.id},SZ.gezegenResim(e.id,56),h('span',h('b',e.ad),h('small',e.duzey))))))); met.remove(); yol.remove(); }
  if(i>=0) degis(i); kapanis.push(()=>{ uz&&uz.kapat(); uz=null; });
}
function perde(renk,f){ const p=h('div.perde',{stil:{'--pr':renk,'--x':innerWidth/2+'px','--y':innerHeight/2+'px'}}); document.body.append(p); void p.offsetWidth; p.classList.add('ac'); setTimeout(()=>{ f(); setTimeout(()=>{ p.classList.add('git'); setTimeout(()=>p.remove(),520); },120); },SZ.azHareket()?10:720); }

/* yönlendirme */
const OZEL={ispat:'js/ozel/ispat.js',ispatoyunu:'js/ozel/ispatoyunu.js',hipotez:'js/ozel/hipotez.js',sinema:SZ.filmBetik,islem:'js/ozel/islem.js',kagit:'js/ozel/kagit.js',harita:'js/ozel/harita.js',defter:'js/ozel/defter.js',seviye:'js/ozel/defter.js',coz:'js/ozel/laboratuvar.js',gokyuzu:['js/gok.js','js/ozel/gokyuzu.js']};
async function git(){
  const [y,q='']=location.hash.replace(/^#\/?/,'').split('?'); const par=new URLSearchParams(q); const [a,b,...dg]=y.split('/').filter(Boolean).map(decodeURIComponent); const bu=git.no=(git.no||0)+1;
  kapanis.forEach(f=>{try{f();}catch(e){console.error(e);}}); kapanis=[]; SZ.bosalt(kok); scrollTo({top:0,behavior:'instant'}); ust.classList.remove('dolu'); if(window.speechSynthesis) speechSynthesis.cancel(); document.querySelectorAll('.ortu').forEach(o=>o.remove());
  document.body.classList.toggle('icerde',!!a); SZ.ustTazele();
  if(!a){ document.title='Sonsuz · Matematik Evreni'; const g=par.get('g')||(onceki&&SZ.evren(onceki)?onceki:null); onceki=null; ana(g?SZ.evrenler.findIndex(e=>e.id===g):-1); return; }
  const yuk=h('div.yukle',{role:'status','aria-label':'Yükleniyor'},h('i'));
  const e=SZ.evren(a); onceki=e?a:null; const T=e?e.tema:SZ.uzayTema; SZ.temaUygula(T); yer.textContent=e?e.ad:({ispat:'İspat kütüphanesi',ispatoyunu:'İspat oyunu',hipotez:'Hipotezler',harita:'Kavram haritası',defter:'Seyir defteri',seviye:'Seviye belirleme',coz:'Soru çöz',sinema:'Sinema',islem:'İşlem atölyesi',kagit:'Çalışma kâğıdı',gokyuzu:'Doğum haritası'}[a]||''); yer.href=e?(b?'#/'+a:'#/?g='+a):'#/';
  if(!e&&!OZEL[a]){ kok.append(h('div.kap',{stil:{paddingTop:'140px'}},h('h1','Bu koordinatta gezegen yok.'),h('p',{stil:{marginTop:'20px'}},h('a.dg.ana',{href:'#/'},'Galaksiye dön')))); return; }
  kok.append(yuk); const betik=e?(e.ozel?(/^(lgs|yks)$/.test(e.ozel)?['js/ozel/sinav.js','js/ozel/'+e.ozel+'.js']:'js/ozel/'+e.ozel+'.js'):[...(e.ek||[]),'js/dersler/'+a+'.js']):OZEL[a];
  try{ if(e&&!e.ozel&&b) await Promise.all([SZ.yukle(betik),SZ.yukle('js/derin/'+a+'.js').catch(x=>console.warn(x.message)),SZ.ispatYukle(a).catch(x=>console.warn(x.message))]); else await SZ.yukle(betik); }catch(x){ if(bu!==git.no) return; SZ.bosalt(kok).append(h('div.kap',{stil:{paddingTop:'140px'}},h('h1','Bağlantı koptu.'),h('p','Bu bölüm yüklenemedi. İnternetini kontrol edip tekrar dene.'),h('button.dg.ana',{type:'button',onclick:git},'Tekrar dene'))); return; }
  if(bu!==git.no) return; yuk.remove();
  if(e&&!e.ozel){ const d=b&&e.dersler.find(x=>x.id===b); document.title=(d?d.ad+' · ':'')+e.ad+' · Sonsuz'; d?SZ.dersSayfa(kok,e,d):SZ.evrenSayfa(kok,e); }
  else { document.title=(e?e.ad:yer.textContent)+' · Sonsuz'; SZ.ozel[a](kok,b,par,e,dg); }
  if(git.no>1) kok.focus({preventScroll:true});
}
addEventListener('hashchange',git); git();

/* çevrimdışı kullanım: site bir kez açıldıktan sonra internetsiz de çalışır */
if('serviceWorker' in navigator&&(location.protocol==='https:'||/[?&]sw=1/.test(location.search))) addEventListener('load',()=>{ navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(k=>{ const b=navigator.connection||{}; if(b.saveData) return; setTimeout(()=>(window.requestIdleCallback||setTimeout)(()=>k.active&&k.active.postMessage({is:'hepsi',yazi:document.querySelector('link[rel=stylesheet][href*="fonts.googleapis"]')?.href||''})),7000); }).catch(x=>console.warn('Çevrimdışı kullanım açılamadı:',x.message)); });
if('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message',e=>{ if(e.data==='hazir') SZ.bildir('Sonsuz bu cihaza indi. Artık internetsiz de açılır.'); });
let yukleme=null; addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); yukleme=e; }); addEventListener('appinstalled',()=>{ yukleme=null; SZ.bildir('Sonsuz cihazına eklendi. İnternetsiz de açabilirsin.'); });
SZ.uygulamaDugme=()=>yukleme?h('p.uygulama',h('button.dg',{type:'button',async onclick(e){ const y=yukleme; if(!y) return; e.target.disabled=true; await y.prompt(); yukleme=null; }},'Cihazıma uygulama olarak ekle')):null;
})();
