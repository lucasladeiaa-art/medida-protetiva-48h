/* Cena viva da home: delegacia na chuva, chama da lamparina e ampulheta. Sem dependencias. */
(function(){
'use strict';
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
var DPR=Math.min(window.devicePixelRatio||1,2);
var SPD=1,m=/[?&]cvx=(\d+)/.exec(location.search);if(m)SPD=+m[1];
function H(i){i|=0;i=Math.imul(i^(i>>>16),0x45d9f3b);i=Math.imul(i^(i>>>16),0x45d9f3b);i^=i>>>16;return (i>>>0)/2147483648-1}
function vn(x){var i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return H(i)*(1-u)+H(i+1)*u}
function fbm(x){return vn(x)*.58+vn(x*2.07+19.3)*.28+vn(x*4.31+71.7)*.14}
function R(a,b){return a+Math.random()*(b-a)}
function cl(x){return x<0?0:x>1?1:x}
function sm(x){x=cl(x);return x*x*(3-2*x)}
function env(t,a,h,b){if(t<0)return 0;if(t<a)return sm(t/a);if(t<a+h)return 1;if(t<a+h+b)return 1-sm((t-a-h)/b);return -1}
function rg(c,x,y,r,col,a){var g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function el(c,x,y,rx,ry,col,a){c.save();c.translate(x,y);c.scale(1,ry/rx);rg(c,0,0,rx,col,a);c.restore()}
function vis(node,cb){if(!('IntersectionObserver' in window)){cb(true);return}new IntersectionObserver(function(e){cb(e[0].isIntersecting)},{rootMargin:'60px 0px'}).observe(node)}
function loop(fn){var on=false,raf=0,last=0,T=0;function f(now){raf=0;if(!on||document.hidden)return;var dt=last?Math.min(.05,(now-last)/1000):.016;last=now;T+=dt*SPD;fn(T,dt*SPD);raf=requestAnimationFrame(f)}
 function go(v){on=v;if(on&&!raf){last=0;raf=requestAnimationFrame(f)}}document.addEventListener('visibilitychange',function(){go(on)});return go}
var API=window.cenaViva={};

/* ================= 1. DELEGACIA ================= */
function cena(){
var noite=document.querySelector('.mapa .noite');if(!noite)return;
var img=noite.querySelector('img');if(!img)return;
var S={
 v:{W:720,H:1280,lamps:[[378,467,46,1],[502,468,28,.7],[37,471,40,.9],[697,488,30,.7]],
  lit:[566,327,620,385],wins:[[221,298,285,368],[346,308,407,376],[462,318,518,380],[220,466,285,532]],
  door2:[466,476,520,541],sr:[468,537],sb:[506,540],carWin:[446,549,548,569],carDoor:[473,558,606],
  g0:612,g1:664,refl:[[466,656],[511,657]],can:[312,600,452],sky:260,catY:657,fogY:596,wall:[70,230,665,610]},
 h:{W:1280,H:720,lamps:[[772,326,40,1],[652,322,22,.5],[884,322,22,.5]],
  lit:[642,326,690,372],wins:[[284,218,330,262],[404,218,450,262],[640,218,686,262],[750,218,797,262],[863,218,909,262],[985,323,1033,368]],
  door2:[783,334,803,411],sr:[472,352],sb:[513,352],carWin:[455,372,560,392],carDoor:[500,380,425],
  g0:418,g1:470,refl:[[456,457],[522,462]],can:[600,968,298],sky:150,catY:462,fogY:410,wall:[230,170,1050,420]}
};
var cv=document.createElement('canvas');cv.className='cv-vida';cv.setAttribute('aria-hidden','true');
img.parentNode.parentNode.insertBefore(cv,img.parentNode.nextSibling);
var c=cv.getContext('2d'),K,P,W=0,Hh=0,s=1,ox=0,oy=0;
function medir(){var key=/-h\.webp/.test(img.currentSrc||'')?'h':'v';K=key;P=S[key];
 var r=noite.getBoundingClientRect();W=r.width;Hh=r.height;var cs=getComputedStyle(img).objectPosition.split(' ');
 var px=parseFloat(cs[0])/100,py=parseFloat(cs[1]||'50%')/100;if(isNaN(px))px=.5;if(isNaN(py))py=.5;
 s=Math.max(W/P.W,Hh/P.H);ox=(W-P.W*s)*px;oy=(Hh-P.H*s)*py;cv.width=Math.round(W*DPR);cv.height=Math.round(Hh*DPR);}
function base(){c.setTransform(DPR*s,0,0,DPR*s,DPR*ox,DPR*oy)}
/* chuva em 3 profundidades */
var gotas=[],L=[[70,9,620,.08,.8],[46,17,1050,.11,1],[18,30,1650,.13,1.2]];
function semear(){gotas=[];for(var l=0;l<3;l++)for(var i=0;i<L[l][0];i++)gotas.push({l:l,x:R(-40,P.W+40),y:R(0,P.H*.62)})}
var resp=[],aneis=[],pingos=[],ev=[],prox=R(9,14),ult='';
var sirOff=0,sirOn=1,flash=0,wob=0;
function sir(t){var p=(t*1.05)%1,f=function(a,b){return p>a&&p<b?Math.sin((p-a)/(b-a)*Math.PI):0};return [f(0,.09)+f(.14,.23),f(.5,.59)+f(.64,.73)]}
/* micro-eventos: so mudanca lenta e sobria */
var EV={
 janela:function(){var w=livre();if(!w)return null;w.oc=1;return{fim:function(){w.oc=0},d:function(t){var a=env(t,6,R2(this,120,240),5);if(a<0)return w.oc=0,0;
   var f=t<.9?(Math.sin(t*41)>.2?1:.25):1;a*=f;var x=w[0],y=w[1],ww=w[2]-w[0],hh=w[3]-w[1];c.globalCompositeOperation='lighter';
   var lx=x+ww*(w.lx||(w.lx=R(.2,.8))),g=c.createRadialGradient(lx,y+hh*.3,0,lx,y+hh*.4,ww*.85);g.addColorStop(0,'rgba(255,206,130,'+(.4*a)+')');g.addColorStop(.6,'rgba(230,140,70,'+(.2*a)+')');g.addColorStop(1,'rgba(120,60,30,'+(.08*a)+')');c.fillStyle=g;c.fillRect(x+1,y+1,ww-2,hh-2);c.globalCompositeOperation='source-over';var cx2=w.lx>.5?x+1:x+ww*.72;c.fillStyle='rgba(40,20,12,'+(.35*a)+')';c.fillRect(cx2,y+1,ww*.27,hh-2);c.globalCompositeOperation='lighter';
   el(c,x+ww/2,w[3]+10,ww*.9,14,'255,170,90',.12*a);c.globalCompositeOperation='source-over';c.fillStyle='rgba(14,10,8,'+(.8*a)+')';
   for(var i=1;i<5;i++)c.fillRect(x+ww*i/5-.8,y,1.6,hh);c.fillRect(x,y+hh*.5-.8,ww,1.6);return 1}}},
 sombra:function(){var w=P.lit,dir=Math.random()<.5?1:-1;return{d:function(t){if(t>7)return 0;var ww=w[2]-w[0],hh=w[3]-w[1],q=sm(t/7),x=dir>0?w[0]-ww*.4+q*ww*1.8:w[2]+ww*.4-q*ww*1.8;
   c.save();c.beginPath();c.rect(w[0],w[1],ww,hh);c.clip();c.globalCompositeOperation='multiply';
   c.fillStyle='rgba(40,26,18,.78)';c.beginPath();c.ellipse(x,w[1]+hh*.36,ww*.11,hh*.13,0,0,7);c.fill();c.beginPath();c.ellipse(x,w[1]+hh*.9,ww*.24,hh*.42,0,0,7);c.fill();c.restore();return 1}}},
 persiana:function(){var w=P.lit,alvo=R(.45,.8);return{d:function(t){var a=env(t,5,R2(this,120,200),5);if(a<0)return 0;var ww=w[2]-w[0],hh=w[3]-w[1],ate=hh*alvo*a;
   c.save();c.beginPath();c.rect(w[0],w[1],ww,hh);c.clip();c.fillStyle='rgba(52,34,20,.5)';c.fillRect(w[0],w[1],ww,ate);c.fillStyle='rgba(20,12,8,.55)';
   for(var y=w[1]+2.6;y<w[1]+ate;y+=3.4)c.fillRect(w[0],y,ww,1);c.fillStyle='rgba(255,210,150,.35)';c.fillRect(w[0],w[1]+ate-1,ww,1.2);c.restore();return 1}}},
 vulto:function(){var d=P.door2;return{d:function(t){var luz=env(t,2.5,13,2.5);if(luz<0)return 0;var x0=d[0],y0=d[1],ww=d[2]-d[0],hh=d[3]-d[1];
   c.globalCompositeOperation='lighter';var g=c.createLinearGradient(0,y0,0,d[3]);g.addColorStop(0,'rgba(255,200,130,'+(.34*luz)+')');g.addColorStop(1,'rgba(255,160,90,'+(.12*luz)+')');c.fillStyle=g;c.fillRect(x0,y0,ww,hh);
   c.globalCompositeOperation='source-over';var a=env(t-3.2,1.6,7,1.4);if(a>0){var sx=x0+ww*(.48+(t>9.5?(t-9.5)*.22:0)+.03*Math.sin(t*.7));c.save();c.beginPath();c.rect(x0,y0,ww,hh);c.clip();
   c.fillStyle='rgba(8,7,9,'+(.9*a)+')';var u=hh/62;c.beginPath();c.ellipse(sx,y0+hh*.2,4.2*u,5*u,0,0,7);c.fill();
   c.beginPath();c.moveTo(sx-10*u,d[3]);c.quadraticCurveTo(sx-11*u,y0+hh*.36,sx-3*u,y0+hh*.3);c.lineTo(sx+3*u,y0+hh*.3);c.quadraticCurveTo(sx+11*u,y0+hh*.36,sx+10*u,d[3]);c.fill();c.restore()}return 1}}},
 tv:function(){var w=livre();if(!w)return null;w.oc=1;var sd=R(0,99);return{d:function(t){var a=env(t,3,R2(this,90,180),2);if(a<0)return w.oc=0,0;
   var x=w[0],y=w[1],ww=w[2]-w[0],hh=w[3]-w[1],cena=Math.floor(t/R2b(this)+vn(t*.3+sd)*.6),k=.55+.45*(vn(cena*1.7+sd)*.5+.5),fl=.85+.15*vn(t*14+sd);var i=a*k*fl;c.globalCompositeOperation='lighter';
   var g=c.createRadialGradient(x+ww*.35,y+hh*.85,0,x+ww*.4,y+hh*.8,ww*.95);g.addColorStop(0,'rgba(130,170,255,'+(.26*i)+')');g.addColorStop(.7,'rgba(80,110,230,'+(.1*i)+')');g.addColorStop(1,'rgba(40,60,160,'+(.03*i)+')');c.fillStyle=g;c.fillRect(x+1,y+1,ww-2,hh-2);
   el(c,x+ww/2,w[3]+8,ww*.8,12,'110,150,255',.07*i);c.globalCompositeOperation='source-over';c.fillStyle='rgba(12,12,18,'+(.8*a)+')';for(var j=1;j<5;j++)c.fillRect(x+ww*j/5-.8,y,1.6,hh);c.fillRect(x,y+hh*.5-.8,ww,1.6);return 1}}},
 farol:function(){var w=P.wall,dir=Math.random()<.5?1:-1,dur=R(3.2,4.4);return{d:function(t){if(t>dur)return 0;var q=t/dur,x=dir>0?w[0]-120+q*(w[2]-w[0]+240):w[2]+120-q*(w[2]-w[0]+240),a=Math.sin(q*Math.PI);
   c.save();c.beginPath();c.rect(w[0],w[1],w[2]-w[0],w[3]-w[1]);c.clip();c.globalCompositeOperation='lighter';c.translate(x,(w[1]+w[3])/2);c.transform(1,0,dir*-.35,1,0,0);rg2(0,0,95,150,'255,236,205',.13*a);c.restore();return 1}}},
 relampago:function(){var k=R(.7,1),x=R(.15,.85);return{d:function(t){if(t>2.2)return flash=0,0;var f=0;if(t<.07)f=1;else if(t<.16)f=.2;else if(t<.24)f=.85;else f=.85*Math.exp(-(t-.24)*4.5);flash=f*k;API._fx=x;return 1}}},
 viatura:function(){var cw=P.carWin,cd=P.carDoor;return{d:function(t){var a=env(t,1.2,R2(this,20,40),2.2);if(a<0)return 0;c.globalCompositeOperation='lighter';
   el(c,(cw[0]+cw[2])/2,(cw[1]+cw[3])/2,(cw[2]-cw[0])*.5,(cw[3]-cw[1])*.7,'255,214,160',.62*a);c.fillStyle='rgba(255,210,150,'+(.55*a)+')';c.fillRect(cd[0]-.7,cd[1],1.4*(.4+a*.6),cd[2]-cd[1]);
   el(c,cd[0]+4,cd[2]+8,26,5,'255,200,140',.16*a);c.globalCompositeOperation='source-over';return 1}}},
 gato:function(){var w=P.lit,ww=w[2]-w[0],dir=Math.random()<.5?1:-1,ent=dir>0?w[0]-14:w[2]+14,meio=w[0]+ww*R(.4,.6),v=9,t1=Math.abs(meio-ent)/v,t2=t1+R(7,10),t3=t2+(ww*.5+16)/v;return{d:function(t){if(t>t3)return 0;var x,sent=0;if(t<t1)x=ent+dir*v*t;else if(t<t2){x=meio;sent=t-t1+.01}else x=meio+dir*v*(t-t2);c.save();c.beginPath();c.rect(w[0]+1,w[1],ww-2,w[3]-w[1]-1.5);c.clip();gatoD(x,w[3]-2,dir,sent?0:t,sent);c.restore();return 1}}},
 gota:function(){var r=P.refl[(Math.random()*2)|0];return{d:function(t){if(t>3.2)return 0;if(t<.02){wob=1;}c.globalCompositeOperation='lighter';
   for(var i=0;i<3;i++){var tt=t-i*.28;if(tt<0)continue;var rr=4+tt*34,a=Math.max(0,.75-tt*.26);c.strokeStyle='rgba(225,230,255,'+a+')';c.lineWidth=.9/s;c.beginPath();c.ellipse(r[0],r[1]+2,rr,rr*.26,0,0,7);c.stroke()}
   c.globalCompositeOperation='source-over';return 1}}},
 lampada:function(){var qual=Math.random()<.6?'_df':'_pf',dur=R(1.6,3.2);return{d:function(t){if(t>dur)return API[qual]=1,0;API[qual]=Math.random()<.32?R(.08,.45):1;return 1}}}
};
function R2(o,a,b){return o._h||(o._h=R(a,b))}function R2b(o){return o._c||(o._c=R(2.5,6))}
function livre(){var l=P.wins.filter(function(w){return !w.oc});return l.length?l[(Math.random()*l.length)|0]:null}
function rg2(x,y,rx,ry,col,a){c.save();c.scale(rx/ry,1);rg(c,x,y,ry,col,a);c.restore()}
function disparar(n){var f=EV[n];if(!f)return;var e=f();if(!e)return;e.n=n;e.t0=-1;ev.push(e);ult=n}
API.evento=disparar;API.eventos=Object.keys(EV);
function gatoD(x,y,dir,t,sent){var u=K==='h'?1.1:.95,ga=c.globalAlpha;c.save();c.translate(x,y);c.scale(dir*u,u);var ph=t*7.5;if(sent){c.fillStyle='rgb(7,7,10)';c.beginPath();c.ellipse(0,-7,5.5,7,0,0,7);c.fill();c.beginPath();c.ellipse(3,-15.5,3.3,2.9,0,0,7);c.fill();c.beginPath();c.moveTo(1.6,-17.5);c.lineTo(2,-20.6);c.lineTo(3.7,-18);c.closePath();c.fill();c.beginPath();c.moveTo(4,-18);c.lineTo(5.2,-20.8);c.lineTo(5.7,-17.4);c.closePath();c.fill();c.strokeStyle='rgb(7,7,10)';c.lineWidth=1.5;c.lineCap='round';c.beginPath();c.moveTo(-4,-1);c.quadraticCurveTo(-11,0,-12+Math.sin(sent*1.3)*3,-6+Math.sin(sent*.9)*2);c.stroke();c.restore();return}
 for(var pass=0;pass<1;pass++){c.save();c.globalAlpha=ga;c.fillStyle='rgb(7,7,10)';
 c.beginPath();c.ellipse(0,-7,9.5,3.6,0,0,7);c.fill();c.beginPath();c.ellipse(10.5,-9.5,3.3,2.9,0,0,7);c.fill();
 c.beginPath();c.moveTo(9,-11.5);c.lineTo(9.6,-14.6);c.lineTo(11.3,-12);c.closePath();c.fill();c.beginPath();c.moveTo(11.6,-12);c.lineTo(12.8,-14.8);c.lineTo(13.3,-11.4);c.closePath();c.fill();
 c.strokeStyle='rgb(7,7,10)';c.lineCap='round';c.lineWidth=1.5;var L4=[[6.5,0],[4.5,Math.PI],[-6.5,Math.PI*.5],[-8,Math.PI*1.5]];
 for(var i=0;i<4;i++){var a=Math.sin(ph+L4[i][1])*2.6;c.beginPath();c.moveTo(L4[i][0],-5);c.lineTo(L4[i][0]+a,0);c.stroke()}
 c.lineWidth=1.6;c.beginPath();c.moveTo(-9,-8);c.quadraticCurveTo(-15,-9+Math.sin(ph*.35)*2,-16,-15+Math.sin(ph*.35)*1.5);c.stroke();c.restore()}
 c.restore()}
var nuv=null;
function fazerNuvem(){var w=256,h=64,o=document.createElement('canvas');o.width=w;o.height=h;var x=o.getContext('2d'),d=x.createImageData(w,h),p=d.data;
 for(var j=0;j<h;j++)for(var i=0;i<w;i++){var a=0,f=1,am=.5;for(var k=0;k<4;k++){a+=am*(vn(i/w*8*f+k*13.1+ (j/h)*3.3*f*1.7)*.5+vn(j/h*4*f+k*7.7+i/w*2*f)*.5);f*=2;am*=.5}
  var v=cl(a*1.4+.15)*Math.sin(j/h*Math.PI),q=(j*w+i)*4;p[q]=170;p[q+1]=182;p[q+2]=215;p[q+3]=v*255}
 x.putImageData(d,0,0);nuv=o}
function frame(T,dt){base();c.clearRect(-ox/s,-oy/s,W/s+2,Hh/s+2);var t=T;
 /* nuvens lentas no ceu */
 if(nuv){c.globalAlpha=.13;var nx=-(t*3)%P.W;c.drawImage(nuv,nx,10,P.W,P.sky*.8);c.drawImage(nuv,nx+P.W,10,P.W,P.sky*.8);c.globalAlpha=1}
 /* relampago distante: ilumina as nuvens da propria foto */
 if(flash>0){c.save();c.beginPath();c.rect(0,0,P.W,P.sky*1.05);c.clip();c.globalCompositeOperation='screen';c.globalAlpha=flash*.75;c.drawImage(img,0,0,P.W,P.H);
  if(nuv){c.globalAlpha=flash*.6;c.drawImage(nuv,-(t*3)%P.W,10,P.W,P.sky*.8)}c.globalAlpha=1;c.restore();c.globalCompositeOperation='screen';c.globalAlpha=flash*.16;c.drawImage(img,0,0,P.W,P.H);c.globalAlpha=1;
  el(c,P.W*(API._fx||.5),P.sky*.35,P.W*.55,P.sky*.5,'190,205,255',.22*flash);c.globalCompositeOperation='source-over'}
 /* janela acesa respirando: alguem la dentro */
 var lw=P.lit,br=.5+.5*fbm(t*.23);c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,180,100,'+(.05+.09*br)+')';c.fillRect(lw[0],lw[1],lw[2]-lw[0],lw[3]-lw[1]);
 el(c,(lw[0]+lw[2])/2,lw[3]+8,(lw[2]-lw[0])*.9,16,'255,170,90',.05+.05*br);
 /* luminarias */
 for(var i=0;i<P.lamps.length;i++){var lp=P.lamps[i],fl=1;if(i===2||(K==='h'&&i===1))fl=API._pf||1;if(i===0)fl=API._df||1;if(fl<1){c.globalCompositeOperation='multiply';rg(c,lp[0],lp[1],lp[2]*.7,'20,18,24',(1-fl)*.75);c.globalCompositeOperation='lighter'}var bz=.82+.18*vn(t*1.3+i*9);rg(c,lp[0],lp[1],lp[2],'255,196,120',.2*lp[3]*bz*fl)}
 c.globalCompositeOperation='source-over';
 /* sirene: pisca dupla, parede, chao e pocas em sincronia */
 var sp=sir(t),on=1-sirOff;
 if(on>0){c.globalCompositeOperation='lighter';var r=sp[0]*on,b=sp[1]*on,w=P.wall;
  if(r>0){rg(c,P.sr[0],P.sr[1],30,'255,40,50',.55*r);el(c,P.sr[0]-60,(w[1]+w[3])/2+20,240,110,'255,30,50',.07*r);streak(P.refl[0],'255,50,60',.5*r,t)}
  if(b>0){rg(c,P.sb[0],P.sb[1],30,'60,110,255',.6*b);el(c,P.sb[0]+50,(w[1]+w[3])/2+20,240,110,'40,90,255',.08*b);streak(P.refl[1],'70,120,255',.55*b,t)}
  c.globalCompositeOperation='source-over'}
 wob*=Math.pow(.25,dt);
 /* neblina rasteira */
 c.globalCompositeOperation='screen';for(var k=0;k<3;k++){var fx=((t*(5+k*2.5)+k*260)%(P.W+500))-250;el(c,fx,P.fogY+k*9,230,26,'140,150,185',.07)}c.globalCompositeOperation='source-over';
 /* micro-eventos */
 for(var e=ev.length-1;e>=0;e--){var E=ev[e];if(E.t0<0)E.t0=t;if(!E.d(t-E.t0))ev.splice(e,1)}
 c.globalCompositeOperation='source-over';
 if(t>prox&&!RM&&API.auto!==false){var nomes=API.eventos.filter(function(n){return n!==ult}),pick=nomes[(Math.random()*nomes.length)|0];if(pick==='gota'&&Math.random()<.5)pick='relampago';disparar(pick);prox=t+R(20,60)}
 if(API.debug){c.strokeStyle='#0f0';c.lineWidth=1;[[P.sr[0],P.sr[1]],[P.sb[0],P.sb[1]],[P.can[0],P.can[2]],[P.can[1],P.can[2]],[P.lit[0],P.lit[1]],[P.lit[2],P.lit[3]]].forEach(function(q){c.beginPath();c.moveTo(q[0]-8,q[1]);c.lineTo(q[0]+8,q[1]);c.moveTo(q[0],q[1]-8);c.lineTo(q[0],q[1]+8);c.stroke()})}
 /* mariposa na lampada da porta */
 var ml=P.lamps[0],mx=ml[0]+Math.sin(t*1.7)*9+fbm(t*.9)*12,my=ml[1]+6+Math.cos(t*2.3)*5+fbm(t*1.1+5)*7;c.fillStyle='rgba(255,236,200,.85)';c.beginPath();c.arc(mx,my,(.9+.5*Math.abs(Math.sin(t*38)))/s,0,7);c.fill();
 /* pingos caindo do beiral */
 if(Math.random()<dt*1.4)pingos.push({x:R(P.can[0],P.can[1]),y:P.can[2],v:0});
 c.fillStyle='rgba(255,226,180,.55)';for(var j=pingos.length-1;j>=0;j--){var g=pingos[j];g.v+=900*dt;g.y+=g.v*dt;c.fillRect(g.x-.5/s,g.y-6,1/s,6);if(g.y>P.g0-4){resp.push({x:g.x,y:P.g0-4,t:0,w:1});pingos.splice(j,1)}}
 /* chuva */
 var wind=.06+.04*fbm(t*.1),dens=.5+.5*cl(fbm(t*.011+3)*.9+.55);API._dens=dens;for(var l=0;l<3;l++){var Ld=L[l];c.strokeStyle='rgba(200,214,240,'+Ld[3]+')';c.lineWidth=Ld[4]/s;c.beginPath();
  for(var q=0,n=0;q<gotas.length;q++){var d=gotas[q];if(d.l!==l)continue;if(++n>Ld[0]*dens)continue;d.y+=Ld[2]*dt;d.x+=Ld[2]*wind*dt;if(d.y>(l===2?P.g1:P.g1-20)){if(l>0&&Math.random()<.5)resp.push({x:d.x,y:R(P.g0,P.g1),t:0,w:0});d.y=R(-60,0);d.x=R(-40,P.W)}
   c.moveTo(d.x,d.y);c.lineTo(d.x-Ld[1]*wind,d.y-Ld[1])}c.stroke()}
 /* respingos e aneis no chao molhado */
 c.globalCompositeOperation='lighter';
 for(var z=resp.length-1;z>=0;z--){var rp=resp[z];rp.t+=dt;if(rp.t>.32){if(Math.random()<.3)aneis.push({x:rp.x,y:rp.y,t:0});resp.splice(z,1);continue}var a2=(.32-rp.t)*1.2,hh=rp.t*30-rp.t*rp.t*70;
  c.fillStyle=rp.w?'rgba(255,220,170,'+a2+')':'rgba(200,214,240,'+a2*.8+')';c.fillRect(rp.x-1.6-rp.t*8,rp.y-hh,1/s,1/s);c.fillRect(rp.x+1.6+rp.t*8,rp.y-hh,1/s,1/s)}
 for(var y2=aneis.length-1;y2>=0;y2--){var an=aneis[y2];an.t+=dt;if(an.t>.9){aneis.splice(y2,1);continue}c.strokeStyle='rgba(200,210,240,'+(.22*(1-an.t/.9))+')';c.lineWidth=.7/s;c.beginPath();c.ellipse(an.x,an.y,1+an.t*7,(1+an.t*7)*.25,0,0,7);c.stroke()}
 c.globalCompositeOperation='source-over';
 if(resp.length>140)resp.splice(0,resp.length-140);if(aneis.length>80)aneis.splice(0,aneis.length-80);
}
function el2(x,y,rx,ry,col,a){el(c,x,y,rx,ry,col,a)}
function streak(p,col,a,t){var amp=1.2+wob*6;for(var k=0;k<5;k++){var yy=p[1]-6+k*5,xx=p[0]+Math.sin(t*3.1+k*1.7)*amp+vn(t*2+k)*amp;el(c,xx,yy,7-k*.6,3.4,col,a*(1-k*.15))}}
var go=loop(frame),visivel=false,pronto=false;
function iniciar(){medir();semear();pronto=true;if(RM){frame(3,0);return}if(Math.random()<.5)setTimeout(function(){disparar(Math.random()<.5?'janela':'tv')},R(4000,9000));go(visivel);setTimeout(fazerNuvem,1500)}
vis(noite,function(v){visivel=v;if(pronto&&!RM)go(v)});
addEventListener('resize',function(){if(!pronto)return;medir();if(RM)frame(3,0)});
/* parallax leve: rolar e inclinar */
if(!RM){var ty=0,tx=0,pr=0;function par(){pr=0;var y=Math.min(scrollY,Hh);img.style.transform=cv.style.transform='translate3d('+tx.toFixed(2)+'px,'+(y*.18).toFixed(2)+'px,0) scale(1.06)'}
 addEventListener('scroll',function(){if(!pr&&scrollY<Hh*1.2)pr=requestAnimationFrame(par)},{passive:true});
 addEventListener('deviceorientation',function(e){if(e.gamma==null)return;var n=Math.max(-6,Math.min(6,e.gamma/5));if(Math.abs(n-tx)>.3){tx=n;if(!pr)pr=requestAnimationFrame(par)}},{passive:true});par()}
if(img.complete)iniciar();else img.addEventListener('load',iniciar,{once:true});
}

/* ================= 2. CHAMA DA LAMPARINA ================= */
function chama(){
var box=document.querySelector('.mapa .umbral .um-lamp');if(!box)return;var link=box.closest('.umbral');
var cv=document.createElement('canvas');cv.className='cm-chama';cv.setAttribute('aria-hidden','true');box.appendChild(cv);
var c=cv.getContext('2d'),k=1,faiscas=[],proxF=R(4,9),seed=R(0,99),gust=0,proxG=R(6,14);
var luz=box.querySelector('.lamp-luz'),txt=link&&link.querySelector('.placa b');
function medir(){var r=box.getBoundingClientRect(),sz=Math.round(r.width*DPR);cv.width=cv.height=sz;k=sz/256}
var BX=128,BY=177;
function forma(t,H0,W0,sh){var N=22,Lp=[],Rp=[],Hf=H0*(1+.08*fbm(t*2.1+seed)+.035*vn(t*9.3+seed)+gust*.12);
 for(var i=0;i<=N;i++){var v=i/N,w=v<.3?W0*Math.sqrt(1-Math.pow((.3-v)/.3,2)):W0*Math.pow((1-v)/.7,1.8);
  var dx=(fbm(t*1.7-v*1.9+seed)*.9+vn(t*7.1-v*4.2+seed*3)*.22+gust*Math.sin(t*9-v*5)*.5)*W0*1.15*Math.pow(v,1.6)*sh;
  var y=BY-v*Hf,x=BX+dx;Lp.push([x-w,y]);Rp.push([x+w,y])}
 var p=new Path2D();p.moveTo(BX,BY+W0*.12);var pts=Lp.concat(Rp.reverse());for(var j=0;j<pts.length-1;j++){var mx=(pts[j][0]+pts[j+1][0])/2,my=(pts[j][1]+pts[j+1][1])/2;p.quadraticCurveTo(pts[j][0],pts[j][1],mx,my)}p.closePath();return{p:p,h:Hf,tip:Lp[N]}}
function lg(y0,y1,st){var g=c.createLinearGradient(0,y0,0,y1);for(var i=0;i<st.length;i++)g.addColorStop(st[i][0],st[i][1]);return g}
var ultTxt=0;
function frame(t,dt){c.setTransform(k,0,0,k,0,0);c.clearRect(0,0,256,256);
 var aces=link&&(link.classList.contains('acesa')||link.matches(':active'))?1:0;
 if(t>proxG){gust=1;proxG=t+R(7,18)}gust*=Math.pow(.2,dt);
 var I=.86+.09*fbm(t*3.1+seed)+.05*vn(t*11+seed)+aces*.2;
 /* vidro: brilho interno */
 c.save();c.beginPath();c.moveTo(90,128);c.quadraticCurveTo(88,155,90,180);c.lineTo(166,180);c.quadraticCurveTo(168,155,166,128);c.closePath();c.clip();
 c.globalCompositeOperation='lighter';rg(c,BX,BY-16,62,'255,150,50',.32*I);
 /* distorcao de calor: linhas do vidro tremem acima da chama */
 c.strokeStyle='rgba(255,226,180,.16)';c.lineWidth=1.3;for(var q=0;q<2;q++){var bx=q?150:106;c.beginPath();for(var y=128;y<=180;y+=2){var f=y<150?Math.pow((150-y)/22,.7):0,ox=vn(y*.35-t*7+q*9)*2.4*f*I;if(y===128)c.moveTo(bx+ox,y);else c.lineTo(bx+ox,y)}c.stroke()}
 for(var hz=0;hz<3;hz++){var yy=BY-50-((t*22+hz*9)%22);c.strokeStyle='rgba(255,220,170,'+(.06*I)+')';c.beginPath();c.moveTo(BX-8,yy);c.bezierCurveTo(BX-3,yy-2+vn(t*5+hz)*2,BX+3,yy+2,BX+8,yy);c.stroke()}
 var F=forma(t,50,9.6,1);
 /* camadas: halo, corpo ambar, nucleo, base azul */
 c.save();c.shadowColor='rgba(255,120,30,.9)';c.shadowBlur=5*k;c.fillStyle=lg(BY-F.h,BY,[[0,'rgba(255,70,20,0)'],[.22,'rgba(255,100,26,.8)'],[.7,'rgba(255,150,44,.95)'],[1,'rgba(255,130,50,.35)']]);c.fill(F.p);c.restore();
 var F2=forma(t+.035,41,6.9,.92);c.fillStyle=lg(BY-F2.h,BY,[[0,'rgba(255,190,70,0)'],[.25,'rgba(255,196,80,.85)'],[.75,'rgba(255,222,120,.95)'],[1,'rgba(255,180,90,.4)']]);c.fill(F2.p);
 var F3=forma(t+.06,27,3.7,.7);c.fillStyle=lg(BY-F3.h,BY,[[0,'rgba(255,250,225,0)'],[.4,'rgba(255,248,220,.95)'],[1,'rgba(255,240,200,.5)']]);c.fill(F3.p);
 c.save();c.translate(BX,BY-1);c.scale(1,.55);var gb=c.createRadialGradient(0,0,0,0,0,9);gb.addColorStop(0,'rgba(70,120,255,.0)');gb.addColorStop(.5,'rgba(80,130,255,.55)');gb.addColorStop(1,'rgba(60,90,255,0)');c.fillStyle=gb;c.beginPath();c.arc(0,0,9,0,7);c.fill();c.restore();
 c.globalCompositeOperation='source-over';c.strokeStyle='rgba(30,18,12,.9)';c.lineWidth=1.6;c.beginPath();c.moveTo(BX,BY+4);c.lineTo(BX+.6,BY-1.5);c.stroke();rg(c,BX+.6,BY-1.6,2.2,'255,120,40',.9);
 /* reflexo da chama no vidro */
 c.globalCompositeOperation='lighter';c.save();c.translate(160,0);c.scale(.22,1);c.translate(-BX,0);c.globalAlpha=.32*I;c.fillStyle='rgba(255,190,90,1)';c.fill(F2.p);c.restore();
 var g1=lg(128,180,[[0,'rgba(255,200,130,0)'],[.5,'rgba(255,200,130,'+(.28*I)+')'],[1,'rgba(255,200,130,0)']]);c.fillStyle=g1;c.fillRect(92,128,4,52);c.fillRect(161,130,2.6,48);
 c.restore();
 /* luz quente sob a tampa e no colar */
 c.globalCompositeOperation='lighter';el(c,128,127,40,5,'255,170,80',.45*I);el(c,128,183,44,4,'255,170,80',.3*I);
 /* faiscas raras que escapam pela tampa */
 if(t>proxF&&!RM){faiscas.push({x:BX+R(-8,8),y:98,vx:R(-4,4),vy:-R(18,30),t:0,v:R(1.8,3)});proxF=t+R(5,13)}
 for(var i=faiscas.length-1;i>=0;i--){var s=faiscas[i];s.t+=dt;if(s.t>s.v){faiscas.splice(i,1);continue}s.vx+=vn(t*3+i)*20*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var a=1-s.t/s.v;
  rg(c,s.x,s.y,6,'255,150,50',.45*a);c.fillStyle='rgba(255,230,170,'+a+')';c.beginPath();c.arc(s.x,s.y,1.3,0,7);c.fill()}
 c.globalCompositeOperation='source-over';
 if(t-ultTxt>.06){ultTxt=t;var v=(I-.86)/.3;if(luz)luz.style.opacity=(.7+v*.6).toFixed(3);(link||box).style.setProperty('--fl',cl(.5+v*1.4).toFixed(3))}
}
API.faisca=function(){proxF=0};var go=loop(frame),pronto=false,visivel=false;
function iniciar(){medir();box.classList.add('cm-viva');pronto=true;if(RM){frame(1.3,0);return}go(visivel)}
vis(box,function(v){visivel=v;if(pronto&&!RM)go(v)});addEventListener('resize',function(){if(pronto){medir();if(RM)frame(1.3,0)}});iniciar();
}

/* ================= 3. AMPULHETA: pingos no vidro e relampago ================= */
function ampulheta(){
var sec=document.querySelector('.tempo-calmo');if(!sec)return;var cena=sec.querySelector('.tc-cena');if(!cena)return;
var cv=document.createElement('canvas');cv.className='tc-vida';cv.setAttribute('aria-hidden','true');cena.appendChild(cv);
var c=cv.getContext('2d'),W=0,Hh=0,trilhas=[],flash=0,ft=-9,proxR=R(14,26),proxP=R(3,7),fx=.5;
function medir(){var r=cena.getBoundingClientRect();W=r.width;Hh=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(Hh*DPR)}
function zona(){return W>Hh?{x0:.605,x1:.705,y0:.16,y1:.7,fx:.66,fy:.3}:{x0:.7,x1:.95,y0:.17,y1:.6,fx:.82,fy:.3}}
function novaTrilha(){var Z=zona(),x=W*R(Z.x0,Z.x1);trilhas.push({y1:Hh*Z.y1,x0:x,x:x,y:Hh*R(Z.y0,Z.y0+.18),v:R(9,16),r:R(1.6,2.6)*Math.max(1,W/400),pts:[],t:0,pausa:0,seed:R(0,99)})}
API.ampPingo=function(){novaTrilha()};API.ampRaio=function(){ft=T0;fx=R(.2,.8)};var T0=0;
function frame(t,dt){T0=t;c.setTransform(DPR,0,0,DPR,0,0);c.clearRect(0,0,W,Hh);
 if(t>proxR&&!RM){ft=t;fx=R(.2,.8);proxR=t+R(24,55)}var e=t-ft,f=0;if(e>=0&&e<2.4){f=e<.06?1:e<.15?.25:e<.22?.8:.8*Math.exp(-(e-.22)*4)}
 if(f>0){var Z=zona(),cx=W*(Z.fx+(fx-.5)*.12),cy=Hh*Z.fy;c.globalCompositeOperation='screen';var g=c.createRadialGradient(cx,cy,0,cx,cy,Math.max(W,Hh)*.55);g.addColorStop(0,'rgba(200,214,255,'+(.42*f)+')');g.addColorStop(.5,'rgba(150,170,240,'+(.16*f)+')');g.addColorStop(1,'rgba(120,140,220,0)');c.fillStyle=g;c.fillRect(0,0,W,Hh);c.globalCompositeOperation='source-over'}
 if(t>proxP&&!RM&&trilhas.length<3){novaTrilha();proxP=t+R(6,16)}
 for(var i=trilhas.length-1;i>=0;i--){var d=trilhas[i];d.t+=dt;
  if(d.pausa>0)d.pausa-=dt;else{d.y+=d.v*dt*(.6+.8*Math.max(0,vn(d.t*1.3+d.seed)));d.x=d.x0+fbm(d.y*.02+d.seed)*10;if(Math.random()<dt*.4)d.pausa=R(.4,1.6)}
  if(!d.pts.length||Math.abs(d.pts[d.pts.length-1][1]-d.y)>2)d.pts.push([d.x,d.y]);
  if(d.y>d.y1){d.y=d.y1;d.pausa=99;d.t=Math.max(d.t,18)}var vida=d.t>18?1-(d.t-18)/4:1;if(vida<=0){trilhas.splice(i,1);continue}
  c.lineCap='round';c.strokeStyle='rgba(210,225,255,'+(.10*vida)+')';c.lineWidth=d.r*1.1;c.beginPath();for(var j=0;j<d.pts.length;j++){var p=d.pts[j];j?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])}c.stroke();
  c.strokeStyle='rgba(255,255,255,'+(.06*vida)+')';c.lineWidth=d.r*.35;c.stroke();
  for(var j2=0;j2<d.pts.length;j2+=7){var p2=d.pts[j2];c.fillStyle='rgba(220,232,255,'+(.16*vida)+')';c.beginPath();c.arc(p2[0]+1,p2[1],d.r*.45,0,7);c.fill()}
  var gr=c.createRadialGradient(d.x-d.r*.3,d.y-d.r*.4,0,d.x,d.y,d.r*1.6);gr.addColorStop(0,'rgba(255,255,255,'+(.75*vida)+')');gr.addColorStop(.35,'rgba(190,210,255,'+(.35*vida)+')');gr.addColorStop(1,'rgba(150,170,230,0)');
  c.fillStyle=gr;c.beginPath();c.ellipse(d.x,d.y,d.r*1.15,d.r*1.45,0,0,7);c.fill();if(f>0){c.fillStyle='rgba(255,255,255,'+(.6*f*vida)+')';c.beginPath();c.arc(d.x-d.r*.3,d.y-d.r*.4,d.r*.35,0,7);c.fill()}}
}
var go=loop(frame),pronto=false,visivel=false;
function iniciar(){medir();pronto=true;if(!RM)go(visivel)}
vis(cena,function(v){visivel=v;if(!pronto&&v)iniciar();else if(pronto&&!RM)go(v)});addEventListener('resize',function(){if(pronto)medir()});
}

function start(){cena();chama();ampulheta()}
if(document.readyState==='complete')setTimeout(start,60);else addEventListener('load',function(){setTimeout(start,60)},{once:true});
})();
