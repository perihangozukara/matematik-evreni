/* SONSUZ · Matematik Evreni — çekirdek yardımcılar */
(function(){
'use strict';
const SZ = window.SZ = { surum:'1.5.0', dersler:{}, ozel:{}, evrenler:[] };

/* ---------- DOM ---------- */
// h('div.kart#id', {onclick}, çocuklar...)
SZ.h = function(sec, oz, ...coc){
  const m = sec.match(/^([a-z0-9]+)?(.*)$/i);
  const el = document.createElement(m[1]||'div');
  (m[2].match(/[.#][^.#]+/g)||[]).forEach(p=> p[0]==='.' ? el.classList.add(p.slice(1)) : el.id=p.slice(1));
  if(oz!=null && (typeof oz!=='object' || oz.nodeType || Array.isArray(oz))){ coc.unshift(oz); oz=null; }
  if(oz) for(const k in oz){
    const v=oz[k]; if(v==null||(v===false&&!k.startsWith('aria-'))) continue;
    if(k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if(k==='html') el.innerHTML=v;
    else if(k==='m') el.innerHTML=SZ.metin(v);
    else if(k==='stil') for(const s in v) s.startsWith('--')?el.style.setProperty(s,v[s]):el.style[s]=v[s];
    else el.setAttribute(k, v===true&&!k.startsWith('aria-')?'':v);
  }
  const ekle=c=>{ if(c==null||c===false) return; Array.isArray(c)?c.forEach(ekle):el.append(c.nodeType?c:document.createTextNode(c)); };
  coc.forEach(ekle);
  return el;
};
SZ.$ = (s,k)=> (k||document).querySelector(s);
SZ.bosalt = el=>{ while(el.firstChild) el.removeChild(el.firstChild); return el; };

/* '#rgb' ya da '#rrggbb' → 24 bitlik sayı */
SZ.hex=c=>{ c=c.slice(1); return parseInt(c.length===3?c.replace(/./g,'$&$&'):c,16); };
/* metin: **kalın** (içinde formül de olabilir), $tex$, satır sonu */
/* sayıdan ya da formülden sonra gelen ek: kesme işareti ve (sayılarda) ünlü uyumu */
{ const SES=[['ı',0,0],['i',0,0],['i',1,0],['ü',0,1],['ü',0,1],['e',0,1],['ı',1,0],['i',1,0],['i',0,0],['u',0,0]],ON=[,['u',0,0],['i',1,0],['u',0,0],['ı',0,1],['i',1,0],['ı',0,1],['i',0,1],['e',0,0],['a',0,0]];
  const son=s=>{ s=s.replace(/^0+(?=\d)/,''); const n=s.length; if(s[n-1]!=='0'||n===1) return SES[+s[n-1]]; if(s[n-2]!=='0') return ON[+s[n-2]]; if(s[n-3]!=='0'&&n>=3) return ['ü',0,0]; const z=/0+$/.exec(s)[0].length; return z<6?['i',0,0]:z<9?['u',0,0]:['a',0,0]; };
  SZ.ek=function(s,e){ const [v,un,sert]=son(String(s)),d=({e:'i',a:'ı'})[v]||v,k='aıou'.includes(v)?'a':'e',t=sert?'t':'d'; if(/^[iıuü]$/.test(e)||/^s[iıuü]$/.test(e)) return (un?'s':'')+d; if(/^y[iıuü]$/.test(e)) return (un?'y':'')+d; if(/^y?[ea]$/.test(e)) return (un?'y':'')+k; if(/^[dt][ea]$/.test(e)) return t+k; if(/^[dt][ea]n$/.test(e)) return t+k+'n'; if(/^[dt][ea]ki$/.test(e)) return t+k+'ki'; if(/^n?[iıuü]n$/.test(e)) return (un?'n':'')+d+'n'; if(/^[dt][iıuü]r$/.test(e)) return t+d+'r'; if(/^l[ea]r/.test(e)) return 'l'+k+'r'+(e.length>3?(k==='a'?'ı':'i')+e.slice(4):''); if(/^l[iıuü]/.test(e)) return 'l'+d+e.slice(2); if(/^ş?[ea]r$/.test(e)) return (un?'ş':'')+k+'r'; if(/^y?l[ea]$/.test(e)) return (un?'y':'')+'l'+k; return e; };
  const EK=/^(\*\*)?( |’)(yi|yı|yu|yü|i|ı|u|ü|ye|ya(?! da)|e|a|de|da|te|ta|den|dan|ten|tan|in|ın|un|ün|nin|nın|nun|nün|dir|dır|dur|dür|tir|tır|tur|tür|yle|yla|le|la|ler|lar|leri|ları|lerin|ların|lik|lık|luk|lük|li|lı|lu|lü|si|sı|su|sü|deki|daki|teki|taki|dadır|dedir|tadır|tedir|ını|ini|unu|ünü|ına|ine|una|üne|er|ar|şer|şar)(?![\wçğıöşüâîÇĞİÖŞÜ’'])/;
  const SAYI=/(?:^|[-+=<>%~≈ ]|\\cdot|\\times|\\approx|\\le|\\ge)\s*(\d[\d.]*)(?:(?:\{,\}|,)(\d+))?(?:\^\\circ)?$/;
  SZ.ekli=function(tex,s){ const m=EK.exec(s); if(!m) return s; const bos=m[2]===' '; if(bos&&/^d[ea]$/.test(m[3])) return s; let e=m[3]; const k=/^-?\\d?frac(\d|\{\d+\})(\d|\{\d+\})$/.exec(tex.trim()),n=SAYI.exec(tex.trim()); if(!/\\circ$/.test(tex.trim())){ if(k) e=SZ.ek(k[1].replace(/[{}]/g,''),e); else if(n) e=SZ.ek(n[2]||n[1].replace(/\./g,''),e); } return (m[1]||'')+'’'+e+s.slice(m[0].length); };
}
/* formül, önündeki parantez ve ardındaki ek/noktalama aynı satırda kalır */
const BIR=/([(“]*)(<math class="ms">(?:(?!<\/math>)[^])*<\/math>)((?:<\/span>)?)((?:(?:’|\u2060?\u2011)[a-zçğıöşü]+)?[).,:;!?”…]*)/g;
SZ.metin = function(s){
  if(s==null) return '';
  let on='';
  return String(s).split(/(\$[^$]+\$)/).map(p=>{
    if(p.length>2 && p[0]==='$' && p[p.length-1]==='$'){ on=p.slice(1,-1); return on.length>18&&SZ.texBol?SZ.texBol(on):SZ.tex(on); }
    if(on) p=SZ.ekli(on,p); on='';
    return p.replace(/\n/g,'<br>');
  }).join('').replace(/\*\*([^]+?)\*\*/g,'<b>$1</b>').replace(BIR,(t,a,f,s,e)=>!a&&!e||f.replace(/<[^>]+>/g,'').length>24?t:`<span class="bir">${a}${f}${e}</span>${s}`);
};
SZ.kac = s=> String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- sayı biçimi ---------- */
SZ.sayi = function(x, d){
  if(!isFinite(x)) return x>0?'∞':(x<0?'−∞':'tanımsız');
  if(d==null) d = Math.abs(x)>=1000?0:3;
  let s = (+x.toFixed(d)).toLocaleString('tr-TR',{maximumFractionDigits:d});
  return s.replace('-','−');
};
SZ.oku = function(s){ // "3/4", "1,5", "−2", "%20"
  s=String(s).trim().replace(/[−–]/g,'-').replace(/\s+/g,'').replace(/^%/,'').replace(/^[a-z]=/i,'');
  if(/^-?\d{1,3}(\.\d{3})+$/.test(s)) s=s.replace(/\./g,'');
  s=s.replace(',','.');
  const k=s.match(/^(-?\d+(?:\.\d+)?)\/(-?\d+(?:\.\d+)?)$/);
  if(k) return +k[1]/+k[2];
  return /^-?\d*\.?\d+$/.test(s)? +s : NaN;
};

/* ---------- rastgele / sayı kuramı ---------- */
const R = SZ.R = {
  t:(a,b)=> a+Math.floor(Math.random()*(b-a+1)),
  s:a=> a[Math.floor(Math.random()*a.length)],
  k:a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; },
  n:(a,b)=>{ let x; do x=R.t(a,b); while(x===0); return x; } // sıfırsız
};
/* Math.random kısa süreliğine tohumlu üreteçle değişir: numara aynıysa sorular da aynı */
SZ.tohumla=function(n,f){ const e=Math.random; let a=(n*2654435761)>>>0; Math.random=()=>{ a=(a+0x6D2B79F5)|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; try{ return f(); } finally{ Math.random=e; } };
SZ.ebob=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;};
SZ.ekok=(a,b)=> a/SZ.ebob(a,b)*b;
SZ.asal=n=>{ if(n<2) return false; for(let i=2;i*i<=n;i++) if(n%i===0) return false; return true; };
SZ.carpanlar=n=>{ const c=[]; for(let i=2;i*i<=n;i++) while(n%i===0){c.push(i);n/=i;} if(n>1)c.push(n); return c; };
SZ.fak=n=>{let r=1;for(let i=2;i<=n;i++)r*=i;return r;};
SZ.komb=(n,k)=>{ if(k<0||k>n) return 0; let r=1; for(let i=1;i<=k;i++) r=r*(n-k+i)/i; return Math.round(r); };
SZ.kes=(p,q)=>{ const g=SZ.ebob(p,q)||1; p/=g;q/=g; if(q<0){p=-p;q=-q;} return q===1? String(p) : (p<0?'-':'')+`\\frac{${Math.abs(p)}}{${q}}`; };
SZ.sikis=(x,a,b)=>Math.max(a,Math.min(b,x));
SZ.ara=(a,b,t)=>a+(b-a)*t;
SZ.yumusak=t=>{t=SZ.sikis(t,0,1);return t*t*(3-2*t);};
// a x + b biçiminde güzel terim
SZ.terim=(a,x,ilk)=>{ if(a===0) return ilk?'0':''; const s=a<0?'-':(ilk?'':'+'), m=Math.abs(a); return s+((m===1&&x)?'':m)+x; };

/* ---------- tek zamanlayıcı ---------- */
const tikler=new Set(); let son=0, calis=false;
function dongu(ms){
  if(!tikler.size){ calis=false; return; }
  const dt=Math.max(0,Math.min(.05,(ms-son)/1000||.016)); son=ms; // ilk karede ms, son'dan küçük gelebilir
  tikler.forEach(f=>{ try{f(ms/1000,dt);}catch(e){ console.error(e); tikler.delete(f);} });
  requestAnimationFrame(dongu);
}
SZ.tik=f=>{ tikler.add(f); if(!calis){calis=true;son=performance.now();requestAnimationFrame(dongu);} return ()=>tikler.delete(f); };
SZ.azHareket=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
// süreli canlandırma: SZ.gec(700,t=>...)
SZ.gec=(ms,f,bit)=>{ let g=0; const dur=SZ.tik((t,dt)=>{ g+=dt*1000; const u=Math.min(1,g/ms); f(SZ.yumusak(u),u); if(u>=1){dur(); bit&&bit();} }); return dur; };

/* ---------- kayıt (localStorage) ---------- */
const AN='sonsuz-kayit-v1';
let kayit; try{ kayit=JSON.parse(localStorage.getItem(AN))||{}; }catch(e){ kayit={}; }
kayit.ders=kayit.ders||{}; kayit.oyun=kayit.oyun||{}; kayit.gun=kayit.gun||{}; kayit.ayar=kayit.ayar||{};
const yaz=()=>{ try{localStorage.setItem(AN,JSON.stringify(kayit));}catch(e){} };
const bugun=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const ARALIK=[0,1,3,7,16,35,90]; // Leitner kutuları (gün)
SZ.kayit={
  veri:kayit, yaz, bugun,
  ziyaret(id){ const d=kayit.ders[id]=kayit.ders[id]||{k:0,g:0,d:0,y:0}; d.z=1; yaz(); },
  cevap(id,dogru){ const d=kayit.ders[id]=kayit.ders[id]||{k:0,g:0,d:0,y:0}; dogru?d.d++:d.y++;
    kayit.gun[bugun()]=(kayit.gun[bugun()]||0)+1; yaz(); },
  tamam(id){ const d=kayit.ders[id]=kayit.ders[id]||{k:0,g:0,d:0,y:0}; d.t=1; d.k=Math.min(6,(d.k||0)+1); d.g=bugun()+ARALIK[d.k]; yaz(); },
  unuttu(id){ const d=kayit.ders[id]; if(d){ d.k=1; d.g=bugun()+1; yaz(); } },
  bitti:id=>!!(kayit.ders[id]&&kayit.ders[id].t),
  bekleyen(){ const b=bugun(); return Object.keys(kayit.ders).filter(i=>kayit.ders[i].t&&kayit.ders[i].g<=b); },
  evren(e){ const t=e.dersler.length; return t? e.dersler.filter(d=>this.bitti(e.id+'/'+d.id)).length/t : 0; },
  rekor(ad,p,az){ const e=kayit.oyun[ad]; if(e==null||(az?p<e:p>e)){ kayit.oyun[ad]=p; yaz(); return true; } return false; },
  sifirla(){ ['ders','oyun','gun','ispat','io','sinav'].forEach(k=>kayit[k]={}); yaz(); }
};

/* ---------- ses: Web Audio ile üretilir, dosya yok ---------- */
let ac=null;
const ses=SZ.ses={
  acik: kayit.ayar.ses!==false,
  ctx(){ if(!ac) ac=new (window.AudioContext||window.webkitAudioContext)(); if(ac.state==='suspended') ac.resume(); return ac; },
  cal(f,sure=.12,tip='sine',g=.08,gec=0){ if(!ses.acik) return; try{ const c=ses.ctx(),o=c.createOscillator(),a=c.createGain(),t=c.currentTime+gec;
    o.type=tip;o.frequency.value=f;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.01);a.gain.exponentialRampToValueAtTime(.0001,t+sure);
    o.connect(a).connect(c.destination);o.start(t);o.stop(t+sure+.02);}catch(e){} },
  tik(){ ses.cal(880,.05,'triangle',.04); },
  dogru(){ [523,659,784].forEach((f,i)=>ses.cal(f,.18,'triangle',.07,i*.07)); },
  yanlis(){ ses.cal(196,.22,'sawtooth',.035); },
  zafer(){ [523,659,784,1047,1319].forEach((f,i)=>ses.cal(f,.3,'triangle',.07,i*.09)); },
  dalis(){ if(!ses.acik) return; try{ const c=ses.ctx(),o=c.createOscillator(),a=c.createGain(),t=c.currentTime; o.type='sine';
    o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(660,t+.9);a.gain.setValueAtTime(.0001,t);a.gain.linearRampToValueAtTime(.09,t+.3);a.gain.exponentialRampToValueAtTime(.0001,t+1);
    o.connect(a).connect(c.destination);o.start(t);o.stop(t+1.1);}catch(e){} },
  soyle(s){ if(!ses.acik||!window.speechSynthesis) return; speechSynthesis.cancel(); const u=new SpeechSynthesisUtterance(s); u.lang='tr-TR'; u.rate=.92; u.pitch=1.1;
    const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang)); if(v)u.voice=v; speechSynthesis.speak(u); },
  degis(){ ses.acik=!ses.acik; kayit.ayar.ses=ses.acik; yaz(); if(!ses.acik&&window.speechSynthesis) speechSynthesis.cancel(); return ses.acik; }
};

/* ---------- betik yükleyici ---------- */
const yuklu={};
/* birden çok dosya verilirse yazıldıkları sırayla çalışırlar (async=false): sonraki, öncekine güvenebilir */
SZ.yukle=function(yollar){
  const l=[].concat(yollar); return Promise.all(l.map(y=> yuklu[y] = yuklu[y] || new Promise((ok,no)=>{
    const s=document.createElement('script'); s.async=l.length<2; s.src=y+'?v='+SZ.surum; s.onload=ok; s.onerror=()=>no(new Error('Yüklenemedi: '+y)); document.head.append(s);
  }))).catch(x=>{ l.forEach(y=>delete yuklu[y]); throw x; });
};
SZ.ders=(evren,id,d)=>{ SZ.dersler[evren+'/'+id]=d; };
SZ.derinler={}; SZ.derin=(evren,o)=>{ for(const k in o) SZ.derinler[evren+'/'+k]=o[k]; };

/* ---------- küçük bildirim ---------- */
SZ.bildir=function(m){ const e=SZ.h('div.bildirim',{role:'status',m}); document.body.append(e); requestAnimationFrame(()=>e.classList.add('ac')); setTimeout(()=>{e.classList.remove('ac');setTimeout(()=>e.remove(),400);},2600); };
})();
