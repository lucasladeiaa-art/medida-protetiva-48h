(function(){
var d=document,w=window,sec=d.getElementById('mapa');if(!sec)return;
var reduce=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
var cenas=[].slice.call(sec.querySelectorAll('.cena')),IDS=cenas.map(function(c){return c.dataset.id});
var nav=[].slice.call(sec.querySelectorAll('.lugares button[data-go]'));
var porta=sec.querySelector('.umbral'),placa=porta.querySelector('small'),hud=sec.querySelector('.hud'),topo=d.querySelector('header');
var barcaImg=sec.querySelector('.barca image.rl');if(barcaImg&&barcaImg.getAttribute('data-src')){barcaImg.setAttribute('href',barcaImg.getAttribute('data-src'));barcaImg.removeAttribute('data-src')}
var KEY='rp-travessia-ultima',CK='rp-constelacao',idx=0,via=0,tc=0;
function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
function cena(i){return cenas[i]}
function carrega(c){if(!c)return;[].forEach.call(c.querySelectorAll('[data-srcset]'),function(n){n.setAttribute('srcset',n.getAttribute('data-srcset'));n.removeAttribute('data-srcset')})}
function rotula(){var c=cena(idx);if(!c)return;placa.textContent=c.dataset.t;porta.href=c.dataset.href;porta.setAttribute('aria-label','Preciso de informação sobre isso');
 nav.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.go===c.dataset.id?'true':'false')});sec.dataset.ativo=c.dataset.id}
function chega(anima){rotula();if(cena(idx)){estrela(cena(idx).dataset.id);set(KEY,cena(idx).dataset.id);}depois(function(){carrega(cena(idx+1));carrega(cena(idx-1))});
 if(anima&&!reduce){sec.classList.remove('chegou');void sec.offsetWidth;sec.classList.add('chegou');clearTimeout(tc);tc=setTimeout(function(){sec.classList.remove('chegou')},2800)}}
var carregou=d.readyState==='complete',fila=[];function depois(f){if(carregou)f();else fila.push(f)}
if(!carregou)w.addEventListener('load',function(){setTimeout(function(){carregou=true;fila.splice(0).forEach(function(f){f()})},1200)});
function vai(i){if(i<0||i>=cenas.length||i===idx&&!via)return;var de=idx;idx=i;carrega(cena(i));clearTimeout(via);
 cenas.forEach(function(c,k){c.classList.toggle('on',k===i)});sec.dataset.ativo=cena(i).dataset.id;
 if(reduce){chega(false);return}
 sec.classList.toggle('para-tras',i<de);sec.classList.add('viajando');var t=1500;
 nav.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.go===cena(i).dataset.id?'true':'false')});
 via=setTimeout(function(){via=0;sec.classList.remove('viajando');chega(true)},t)}
nav.forEach(function(b){b.addEventListener('click',function(){vai(IDS.indexOf(b.dataset.go))})});
var x0=null,y0=0;
sec.addEventListener('touchstart',function(e){if(e.target.closest('.hud,a,button'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
sec.addEventListener('touchend',function(e){if(x0==null)return;var t=e.changedTouches[0],dx=t.clientX-x0,dy=t.clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)vai(Math.max(0,Math.min(cenas.length-1,idx+(dx<0?1:-1))))},{passive:true});
sec.addEventListener('keydown',function(e){if(e.target.closest('input,textarea'))return;if(e.key==='ArrowRight')vai(Math.min(cenas.length-1,idx+1));else if(e.key==='ArrowLeft')vai(Math.max(0,idx-1))});
/* Botões de ação: links reais (funcionam mesmo sem JS); a gaveta abre por cima quando carrega. */
var GVU=new URL('/assets/home/gaveta.js?v=20261214e',location.href).href,GV=null,IMP=null;
try{IMP=new Function('u','return import(u)')}catch(e){IMP=null}
function gaveta(){if(!GV){if(!IMP)return Promise.reject(new Error('sem import'));GV=Promise.resolve().then(function(){return IMP(GVU)}).catch(function(e){GV=null;throw e})}return GV}
function aquece(){gaveta().catch(function(){})}
['touchstart','pointerdown','scroll','keydown'].forEach(function(ev){w.addEventListener(ev,aquece,{once:true,passive:true})});
function abre(b,f){if(!b)return;b.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();var h=b.href,ok=false;b.setAttribute('aria-busy','true');
 var t=setTimeout(function(){if(!ok){b.removeAttribute('aria-busy');location.href=h}},4500);
 gaveta().then(f).then(function(){ok=true;clearTimeout(t);b.removeAttribute('aria-busy')}).catch(function(){clearTimeout(t);b.removeAttribute('aria-busy');location.href=h})})}
abre(sec.querySelector('.lado-maleta'),function(m){return m.maleta(cena(idx)?cena(idx).dataset.id:'prot')});
abre(sec.querySelector('.lado-triagem'),function(m){return m.triagem(cena(idx)?cena(idx).dataset.id:'prot')});
function acendePortal(on){sec.classList.toggle('portal-ativo',!!on)}
porta.addEventListener('pointerenter',function(){acendePortal(true)});
porta.addEventListener('pointerleave',function(){if(!porta.classList.contains('aberta'))acendePortal(false)});
porta.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();var h=porta.href;porta.classList.add('aberta');acendePortal(true);setTimeout(function(){location.href=h},reduce?0:650)});
w.addEventListener('pageshow',function(){porta.classList.remove('aberta');acendePortal(false)});

var ceuV=[];try{ceuV=JSON.parse(get(CK)||'[]')||[]}catch(e){ceuV=[]}
function astro(){var cs=sec.querySelector('.constelacao');if(!cs)return;[].forEach.call(cs.querySelectorAll('.est'),function(e){e.classList.toggle('acesa',ceuV.indexOf(e.getAttribute('data-id'))>=0)});[].forEach.call(cs.querySelectorAll('line'),function(l){l.classList.toggle('acesa',ceuV.indexOf(l.getAttribute('data-a'))>=0&&ceuV.indexOf(l.getAttribute('data-b'))>=0)});cs.classList.toggle('vista',ceuV.length>0);cs.classList.toggle('completa',ceuV.length>=IDS.length)}
function estrela(id){if(ceuV.indexOf(id)>=0)return;ceuV.push(id);set(CK,JSON.stringify(ceuV));astro();var e=sec.querySelector('.constelacao .est[data-id="'+id+'"]');if(e){e.classList.add('nasce');setTimeout(function(){e.classList.remove('nasce')},2400)}}
var luaEl=sec.querySelector('.lua'),luaCv=luaEl.querySelector('canvas'),luaImg=null,luaR=0;
function mede(){var W=sec.clientWidth,H=sec.clientHeight,sr=sec.getBoundingClientRect(),hb=topo?Math.max(0,topo.getBoundingClientRect().bottom-sr.top):0,r,x,y,topo0;
 if(W<900){r=Math.max(20,Math.min(28,W*.065));x=W-r-Math.max(18,W*.07);topo0=hb+8}
 else{r=Math.max(28,Math.min(44,H*.05));x=W*.84;topo0=hb+10}
 y=topo0+r;
 sec.style.setProperty('--lx',Math.round(x)+'px');sec.style.setProperty('--ly',Math.round(y)+'px');sec.style.setProperty('--lr',Math.round(r)+'px');luaR=r;pintaLua();
 sec.style.setProperty('--hud',hud.offsetHeight+'px');desenha()}
function pintaLua(){if(!luaImg||!luaR)return;var q=Math.min(w.devicePixelRatio||1,2),n=Math.round(luaR*2*q);if(luaCv.width!==n){luaCv.width=n;luaCv.height=n}var c=luaCv.getContext('2d');if(!c)return;c.clearRect(0,0,n,n);c.drawImage(luaImg,0,0,n,n);luaEl.classList.add('pronto')}
var tela=sec.querySelector('.cosmos'),ceu=null;
function desenha(){if(!tela||!ceu)return;var r=Math.min(w.devicePixelRatio||1,2),W=sec.clientWidth,H=sec.clientHeight,iw=ceu.naturalWidth||ceu.width,ih=ceu.naturalHeight||ceu.height,k=Math.max(W/iw,H/ih);
 tela.width=Math.round(W*r);tela.height=Math.round(H*r);var c=tela.getContext('2d');if(!c)return;c.drawImage(ceu,Math.round((W-iw*k)/2*r),Math.round((H-ih*k)/2*r),Math.round(iw*k*r),Math.round(ih*k*r));tela.classList.add('pronto')}
function bitmap(src,f){if(w.createImageBitmap&&w.fetch)fetch(src).then(function(r){return r.blob()}).then(function(b){return createImageBitmap(b)}).then(f).catch(function(){});else{var im=new Image();im.decoding='async';im.onload=function(){f(im)};im.src=src}}
function acende(){sec.classList.add('viva');bitmap('img/ceu/lua-320.webp',function(b){luaImg=b;pintaLua()});var r=Math.min(w.devicePixelRatio||1,2),need=Math.max(sec.clientWidth,sec.clientHeight)*r;
 bitmap('img/ceu/cosmos-800.webp',function(b){ceu=b;desenha();if(need>800)['pointerdown','touchstart','keydown','scroll'].forEach(function(ev){w.addEventListener(ev,function(){bitmap(need>1800?'img/ceu/cosmos-2560.webp':'img/ceu/cosmos-1600.webp',function(b2){ceu=b2;desenha()})},{once:true,passive:true})})});
 function extraCenas(){cenas.forEach(carrega)}['pointerdown','touchstart','keydown','scroll'].forEach(function(ev){w.addEventListener(ev,extraCenas,{once:true,passive:true})})}
['pointerdown','touchstart','keydown','wheel','scroll'].forEach(function(t){w.addEventListener(t,function(){sec.classList.add('tocou')},{once:true,passive:true})});
var rt=0;w.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(mede,120)});
if('IntersectionObserver'in w)new IntersectionObserver(function(es){sec.classList.toggle('fora',!es[0].isIntersecting)}).observe(sec);
/* 14/12h: a home tem um fundo próprio e fixo (refúgio noturno); não volta mais à última cena, nem à do aeroporto. */
chega(false);astro();
function arranca(){mede();if(d.fonts&&d.fonts.ready)d.fonts.ready.then(mede)}
(w.requestIdleCallback||function(f){setTimeout(f,200)})(arranca,{timeout:800});
if(d.readyState==='complete')setTimeout(acende,300);else w.addEventListener('load',function(){(w.requestIdleCallback||function(f){setTimeout(f,300)})(acende)});
})();

(function(){
var d=document,w=window,reduce=w.matchMedia&&w.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* 14/12c: vida nos destaques. Brilho que segue o toque, microvibração e paralaxe leve (inclinação do aparelho ou dedo). */
(function(){
 var sec=d.getElementById('mapa');if(!sec)return;
 var dz=[].slice.call(sec.querySelectorAll('.destaque'));if(!dz.length)return;
 var suave=reduce;
 sec.addEventListener('pointerdown',function(e){var t=e.target.closest('.destaque,.lado,.umbral');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--tx',Math.round(e.clientX-r.left)+'px');t.style.setProperty('--ty',Math.round(e.clientY-r.top)+'px');t.classList.add('tocado');
  try{if(navigator.vibrate&&!suave)navigator.vibrate(10)}catch(x){}},{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){sec.addEventListener(ev,function(){dz.concat([].slice.call(sec.querySelectorAll('.tocado'))).forEach(function(t){t.classList.remove('tocado')})},{passive:true})});
 if(suave)return;
 var px=0,py=0,raf=0,orient=false;
 function ap(){raf=0;sec.style.setProperty('--plx',px.toFixed(3));sec.style.setProperty('--ply',py.toFixed(3))}
 function ag(){if(!raf)raf=requestAnimationFrame(ap)}
 w.addEventListener('deviceorientation',function(e){if(e.gamma==null)return;orient=true;px=Math.max(-1,Math.min(1,e.gamma/25));py=Math.max(-1,Math.min(1,((e.beta||45)-45)/25));ag()},{passive:true});
 sec.addEventListener('pointermove',function(e){if(orient)return;var r=sec.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*2;py=((e.clientY-r.top)/r.height-.5)*2;ag()},{passive:true});
})();
})();
/* /#provas abre direto o Organizador de provas. Os destaques levam a origem na URL. */
(function(){
 var GU=new URL('/assets/home/gaveta.js?v=20261214e',location.href).href;
 function abre(){if(location.hash!=='#provas'||document.querySelector('.gv-maleta'))return;setTimeout(function(){import(GU).then(function(m){if(!document.querySelector('.gv-maleta'))return m.maleta('prot')}).catch(function(){})},60)}
 abre();window.addEventListener('hashchange',abre);
})();

/* Chama do botão-lamparina: cresce e brilha ao toque, com vibração curta. */
(function(){var b=document.querySelector('.mapa .umbral');if(!b)return;var calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
 function on(){b.classList.add('acesa');try{if(navigator.vibrate&&!calmo)navigator.vibrate(10)}catch(e){}}
 function off(){b.classList.remove('acesa')}
 b.addEventListener('pointerdown',on,{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){b.addEventListener(ev,off,{passive:true})});
})();
