/* Ramacciato Vintage - avviso cookie e statistiche (25/12/2026), come da manuale Studio Digital Italia.
   Microsoft Clarity e Google Analytics 4 partono SOLO dopo il consenso. I codici sono pubblici, non sono password.
   Con i due codici vuoti e' tutto spento. "Rifiuta" e la X valgono come no. La scelta dura 6 mesi.
   "Preferenze cookie" in fondo alle pagine serve per cambiare idea. Testi in piu' lingue qui sotto. */
(function(){
  'use strict';
  var CLARITY='zypa0wdx34', GOOGLE='G-CWNBYPELTY', DOMINIO='ramacciatovintage.it';
  if(!CLARITY && !GOOGLE) return;
  if(window.__consensoCookie || window.top!==window.self) return; window.__consensoCookie=true;
  var NOME='rv_cookie', VER=1, DURATA=180*864e5, partite=false;
  /* Nelle pagine con i dati dell'ordine niente registrazioni Clarity, e a Google va l'indirizzo senza parametri */
  var RISERVATA=/\/(checkout|success)(\.html)?\/?$/.test(location.pathname);
  var VERO=location.hostname.replace(/^www\./,'')===DOMINIO;
  var PRIVACY=new URL('cookie-policy.html',document.currentScript&&document.currentScript.src||location.href).href;
  var T={"it": {"titolo": "Scelta sui cookie", "chiudi": "Chiudi e rifiuta", "testo": "Vorremmo usare cookie statistici per capire come viene usato il sito. Senza il tuo sì non partono.", "privacy": "Privacy e cookie", "clarity": "Microsoft Clarity: come si usano le pagine", "google": "Google Analytics: quante visite e da dove", "no": "Rifiuta", "si": "Accetta", "pers": "Personalizza", "salva": "Salva queste scelte", "pref": "Preferenze cookie"}, "en": {"titolo": "Cookie choice", "chiudi": "Close and reject", "testo": "We would like to use analytics cookies to understand how the site is used. They stay off unless you say yes.", "privacy": "Privacy and cookies", "clarity": "Microsoft Clarity: how pages are used", "google": "Google Analytics: how many visits and from where", "no": "Reject", "si": "Accept", "pers": "Customise", "salva": "Save these choices", "pref": "Cookie preferences"}, "es": {"titolo": "Elección de cookies", "chiudi": "Cerrar y rechazar", "testo": "Nos gustaría usar cookies estadísticas para entender cómo se usa el sitio. Sin tu sí no se activan.", "privacy": "Privacidad y cookies", "clarity": "Microsoft Clarity: cómo se usan las páginas", "google": "Google Analytics: cuántas visitas y desde dónde", "no": "Rechazar", "si": "Aceptar", "pers": "Personalizar", "salva": "Guardar estas opciones", "pref": "Preferencias de cookies"}};
  function t(){ return T[(window.rvLang?window.rvLang.get():document.documentElement.lang)]||T.it; }
  function leggi(){ try{ var v=JSON.parse(localStorage.getItem(NOME)); return v && v.ver===VER && Date.now()-v.quando<DURATA ? v : null; }catch(e){ return null; } }
  function carica(src){ var s=document.createElement('script'); s.async=true; s.src=src; document.head.appendChild(s); }
  function avvia(v){
    if(partite || !VERO) return; partite=true;
    if(v.clarity && CLARITY && !RISERVATA){ window.clarity=window.clarity||function(){ (window.clarity.q=window.clarity.q||[]).push(arguments); }; carica('https://www.clarity.ms/tag/'+CLARITY); }
    if(v.google && GOOGLE){ window.dataLayer=window.dataLayer||[]; window.gtag=function(){ window.dataLayer.push(arguments); }; window.gtag('js',new Date()); window.gtag('config',GOOGLE,RISERVATA?{page_location:location.origin+location.pathname}:{}); carica('https://www.googletagmanager.com/gtag/js?id='+GOOGLE); }
  }
  function pulisci(){ document.cookie.split(';').forEach(function(c){ var n=c.split('=')[0].trim(); if(!/^(_ga|_clck|_clsk)/.test(n)) return;
      ['','; domain='+location.hostname,'; domain=.'+location.hostname.replace(/^www\./,'')].forEach(function(d){ document.cookie=n+'=; max-age=0; path=/'+d; }); }); }
  function salva(clarity,google){
    try{ localStorage.setItem(NOME,JSON.stringify({ver:VER,quando:Date.now(),clarity:clarity,google:google})); }catch(e){}
    var b=document.getElementById('ck-avviso'); if(b) b.remove();
    if(partite){ pulisci(); location.reload(); return; }
    if(clarity||google) avvia({clarity:clarity,google:google}); else pulisci();
  }
  function scrivi(d){ var x=t();
    d.setAttribute('aria-label',x.titolo); d.querySelector('.x').setAttribute('aria-label',x.chiudi);
    d.querySelector('.tx').textContent=x.testo+' '; d.querySelector('p a').textContent=x.privacy;
    d.querySelector('.cl').textContent=x.clarity; d.querySelector('.go').textContent=x.google;
    d.querySelector('.no').textContent=x.no; d.querySelector('.si').textContent=x.si;
    d.querySelector('.pers').textContent=d.querySelector('.det').hidden?x.pers:x.salva;
  }
  function mostra(fuoco){
    if(document.getElementById('ck-avviso')) return;
    var p=leggi()||{}, d=document.createElement('div');
    d.id='ck-avviso'; d.setAttribute('role','region'); d.setAttribute('translate','no');
    d.innerHTML='<button type="button" class="x">&times;</button><p><span class="tx"></span><a href="'+PRIVACY+'"></a></p>'+
      '<div class="det" hidden><label><input type="checkbox" data-k="clarity"><span class="cl"></span></label><label><input type="checkbox" data-k="google"><span class="go"></span></label></div>'+
      '<div class="sc"><button type="button" class="no"></button><button type="button" class="si"></button></div><button type="button" class="pers" aria-expanded="false"></button>';
    var det=d.querySelector('.det'), cl=d.querySelector('[data-k=clarity]'), go=d.querySelector('[data-k=google]'), pers=d.querySelector('.pers');
    cl.checked=!!p.clarity; go.checked=!!p.google; scrivi(d);
    pers.onclick=function(){ if(det.hidden){ det.hidden=false; pers.setAttribute('aria-expanded','true'); scrivi(d); } else salva(cl.checked,go.checked); };
    d.querySelector('.no').onclick=d.querySelector('.x').onclick=function(){ salva(false,false); };
    d.querySelector('.si').onclick=function(){ salva(true,true); };
    document.body.appendChild(d); if(fuoco) d.querySelector('.no').focus();
  }
  var CSS="#ck-avviso{position:fixed;z-index:9990;left:14px;bottom:62px;width:min(410px,calc(100vw - 32px));max-height:80vh;overflow:auto;padding:18px;background:#fff;color:#0b2545;border:1px solid rgba(11,37,69,.14);border-radius:18px;box-shadow:0 14px 40px rgba(11,37,69,.28);font-family:Archivo,Arial,sans-serif;font-size:14.5px;line-height:1.45;text-align:left;box-sizing:border-box}#ck-avviso p{margin:0 30px 0 0;color:inherit;font-size:inherit}#ck-avviso a{color:#0d3b75;text-decoration:underline}#ck-avviso button{font:inherit;cursor:pointer;margin:0}#ck-avviso .x{position:absolute;top:2px;right:2px;width:44px;height:44px;padding:0;border:0;background:none;color:inherit;font-size:24px}#ck-avviso .sc{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}#ck-avviso .sc button{min-height:44px;padding:8px;border:0;background:#0b2545;color:#fff;border-radius:999px;font-weight:800}#ck-avviso .sc button:hover{background:#0d3b75}#ck-avviso .pers,.ck-pref{min-height:40px;padding:0;border:0;background:none;color:inherit;text-decoration:underline;cursor:pointer}#ck-avviso label{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid rgba(128,128,128,.4)}#ck-avviso .det{margin-top:12px}#ck-avviso .det[hidden]{display:none}#ck-avviso input{width:20px;height:20px;flex:none;margin:0}#ck-avviso button:focus-visible,.ck-pref:focus-visible{outline:2px solid currentColor;outline-offset:2px}.ck-pref{font:inherit;min-height:0}@media (max-width:760px){#ck-avviso{left:8px;right:8px;width:auto;bottom:calc(8px + env(safe-area-inset-bottom));padding:12px 14px 2px;font-size:13.5px}@media (max-width:760px){#ck-avviso{bottom:calc(92px + env(safe-area-inset-bottom))}}}";
  function pulsante(){ var b=document.createElement('button'); b.type='button'; b.className='ck-pref'; b.setAttribute('translate','no'); b.textContent=t().pref; b.onclick=function(){ mostra(true); }; return b; }
  function via(){
    var st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st);
    var ls=document.querySelectorAll('footer a[href*="cookie-policy"]'), a=ls[ls.length-1], f=a&&a.parentNode;
    if(f&&f.tagName==='LI'){ var li=document.createElement('li'); li.appendChild(pulsante()); f.parentNode.appendChild(li); }
    else if(f){ var c=document.createElement('span'); c.textContent=' \u00b7 '; c.setAttribute('translate','no'); var q=document.createElement('span'); q.setAttribute('translate','no'); q.style.opacity='1'; q.appendChild(c); q.appendChild(pulsante()); f.appendChild(q); }
    var qui=document.getElementById('cookie-preferenze'); if(qui) qui.appendChild(pulsante());
    document.addEventListener('rvlangchange',function(){ var d=document.getElementById('ck-avviso'); if(d) scrivi(d); [].forEach.call(document.querySelectorAll('.ck-pref'),function(b){ b.textContent=t().pref; }); });
    var v=leggi();
    if(v) avvia(v); else mostra(false);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',via); else via();
})();
