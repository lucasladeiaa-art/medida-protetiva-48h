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
 v:{W:864,H:1152,lamps:[[464,459,52,1],[586,459,32,.7],[101,413,56,.9],[781,479,36,.7]],
  lit:[647,323,698,382],wins:[[307,297,374,362],[431,304,493,365],[543,313,602,374],[307,459,374,525]],
  door2:[545,466,598,533],sr:[551,528],sb:[592,529],carWin:[509,540,635,562],carDoor:[551,551,602],
  g0:600,g1:672,refl:[[543,645],[596,647]],can:[404,682,447],sky:230,catY:640,fogY:580,wall:[175,240,735,595],
  owl:[101,406],bueiro:[318,648],calcY:628,ruaY:668,longe:[796,905,577],guarda:[424,482,48,102,13,0],porta:[418,452,612,584]},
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
function semear(){gotas=[];for(var l=0;l<3;l++)for(var i=0;i<L[l][0]*1.9;i++)gotas.push({l:l,x:R(-40,P.W+40),y:R(0,P.H*.62)})}
var resp=[],aneis=[],pingos=[],ev=[],prox=R(9,14),ult='';
var sirOff=0,sirOn=1,flash=0,wob=0;
function sir(t){var p=(t*1.05)%1,f=function(a,b){return p>a&&p<b?Math.sin((p-a)/(b-a)*Math.PI):0};return [f(0,.09)+f(.14,.23),f(.5,.59)+f(.64,.73)]}
/* micro-eventos: so mudanca lenta e sobria */
var EV={
 janela:function(){var w=livre();if(!w)return null;w.oc=1;return{luz:1,d:function(t){var a=env(t,6,R2(this,120,240),5);if(a<0)return w.oc=0,0;if(this.kill!=null){var kk=1-(t-this.kill)/1.2;if(kk<=0)return w.oc=0,0;a*=kk}a*=API._pw||1;
   var f=t<.9?(Math.sin(t*41)>.2?1:.25):1;a*=f;var x=w[0],y=w[1],ww=w[2]-w[0],hh=w[3]-w[1];c.globalCompositeOperation='lighter';
   var lx=x+ww*(w.lx||(w.lx=R(.2,.8))),g=c.createRadialGradient(lx,y+hh*.3,0,lx,y+hh*.4,ww*.85);g.addColorStop(0,'rgba(255,206,130,'+(.4*a)+')');g.addColorStop(.6,'rgba(230,140,70,'+(.2*a)+')');g.addColorStop(1,'rgba(120,60,30,'+(.08*a)+')');c.fillStyle=g;c.fillRect(x+1,y+1,ww-2,hh-2);c.globalCompositeOperation='source-over';var cx2=w.lx>.5?x+1:x+ww*.72;c.fillStyle='rgba(40,20,12,'+(.35*a)+')';c.fillRect(cx2,y+1,ww*.27,hh-2);c.globalCompositeOperation='lighter';
   el(c,x+ww/2,w[3]+10,ww*.9,14,'255,170,90',.12*a);c.globalCompositeOperation='source-over';c.fillStyle='rgba(14,10,8,'+(.8*a)+')';
   for(var i=1;i<5;i++)c.fillRect(x+ww*i/5-.8,y,1.6,hh);c.fillRect(x,y+hh*.5-.8,ww,1.6);return 1}}},
 sombra:function(){var w=P.lit,dir=Math.random()<.5?1:-1;return{d:function(t){if(t>7)return 0;var ww=w[2]-w[0],hh=w[3]-w[1],q=sm(t/7),x=dir>0?w[0]-ww*.4+q*ww*1.8:w[2]+ww*.4-q*ww*1.8;
   c.save();c.beginPath();c.rect(w[0],w[1],ww,hh);c.clip();c.globalCompositeOperation='multiply';
   var k=hh*.33/60,bob=Math.abs(Math.sin(t*4.6))*.7,ty=w[1]+hh*.2-10*k+bob;if(window.Path2D){for(var o=-1;o<2;o++){c.globalAlpha=o?.4:.8;fig(PF,x-57*k*dir+o*.9,ty,k,dir,'rgba(40,26,18,.9)','rgba(52,34,24,.9)')}c.globalAlpha=1}else{c.fillStyle='rgba(40,26,18,.78)';c.beginPath();c.ellipse(x,w[1]+hh*.36,ww*.11,hh*.13,0,0,7);c.fill();c.beginPath();c.ellipse(x,w[1]+hh*.9,ww*.24,hh*.42,0,0,7);c.fill()}c.restore();return 1}}},
 persiana:function(){var w=P.lit,alvo=R(.45,.8);return{d:function(t){var a=env(t,5,R2(this,120,200),5);if(a<0)return 0;var ww=w[2]-w[0],hh=w[3]-w[1],ate=hh*alvo*a;
   c.save();c.beginPath();c.rect(w[0],w[1],ww,hh);c.clip();c.fillStyle='rgba(52,34,20,.5)';c.fillRect(w[0],w[1],ww,ate);c.fillStyle='rgba(20,12,8,.55)';
   for(var y=w[1]+2.6;y<w[1]+ate;y+=3.4)c.fillRect(w[0],y,ww,1);c.fillStyle='rgba(255,210,150,.35)';c.fillRect(w[0],w[1]+ate-1,ww,1.2);c.restore();return 1}}},
 vulto:function(){var d=P.door2;return{d:function(t){var luz=env(t,2.5,13,2.5);if(luz<0)return 0;var x0=d[0],y0=d[1],ww=d[2]-d[0],hh=d[3]-d[1];
   c.globalCompositeOperation='lighter';var g=c.createLinearGradient(0,y0,0,d[3]);g.addColorStop(0,'rgba(255,200,130,'+(.34*luz)+')');g.addColorStop(1,'rgba(255,160,90,'+(.12*luz)+')');c.fillStyle=g;c.fillRect(x0,y0,ww,hh);
   c.globalCompositeOperation='source-over';var a=env(t-3.2,1.6,7,1.4);if(a>0){var sx=x0+ww*(.48+(t>9.5?(t-9.5)*.22:0)+.03*Math.sin(t*.7));c.save();c.beginPath();c.rect(x0,y0,ww,hh);c.clip();
   var u=hh/62;if(window.Path2D){var vk=9.4*u/52,vx=sx-50*vk,vy=y0+hh*.1-32*vk,vr=-.025+.006*Math.sin(t*.5);c.globalCompositeOperation='lighter';rg(c,sx,vy+150*vk,95*vk,'255,205,145',.2*a);c.globalCompositeOperation='source-over';fig(PR,vx,vy,vk,1,'rgba(8,7,9,'+(.95*a)+')','rgba(18,13,12,'+(.95*a)+')','rgba(255,206,150,'+(.62*a)+')',0,null,vr,50,330);c.save();c.translate(vx,vy);c.scale(vk,vk);c.translate(50,330);c.rotate(vr);c.translate(-50,-330);if('filter' in c)c.filter='blur('+(DPR*.32).toFixed(2)+'px)';c.strokeStyle='rgba(255,206,150,'+(.16*a)+')';c.lineWidth=2.2;c.beginPath();c.moveTo(45,100);c.lineTo(51,128);c.lineTo(57,100);c.moveTo(51,128);c.quadraticCurveTo(52,190,51,250);c.stroke();var ph=.6+.4*Math.sin(t*1.7);c.globalCompositeOperation='lighter';rg(c,5,252,16,'170,200,255',.35*a*ph);c.fillStyle='rgba(200,222,255,'+(.75*a*ph)+')';c.fillRect(1.5,246,7,11);c.restore()}else{c.fillStyle='rgba(8,7,9,'+(.9*a)+')';c.beginPath();c.ellipse(sx,y0+hh*.2,4.2*u,5*u,0,0,7);c.fill();
   c.beginPath();c.moveTo(sx-10*u,d[3]);c.quadraticCurveTo(sx-11*u,y0+hh*.36,sx-3*u,y0+hh*.3);c.lineTo(sx+3*u,y0+hh*.3);c.quadraticCurveTo(sx+11*u,y0+hh*.36,sx+10*u,d[3]);c.fill()}c.restore()}return 1}}},
 tv:function(){var w=livre();if(!w)return null;w.oc=1;var sd=R(0,99);return{luz:1,d:function(t){var a=env(t,3,R2(this,90,180),2);if(a<0)return w.oc=0,0;if(this.kill!=null){var kk=1-(t-this.kill)/1.2;if(kk<=0)return w.oc=0,0;a*=kk}a*=API._pw||1;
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

 viatura2:function(){var L0=P.longe;if(!L0)return null;var tc=R(7,11),ch=4,sa=4,tot=ch+tc+sa,sd=R(0,9);return{d:function(t){if(t>tot)return 0;var x,y=L0[2],al=1,mov=0;
   if(t<ch){x=L0[1]+(L0[0]-L0[1])*sm(t/ch);mov=1}else if(t<ch+tc)x=L0[0];else{var q=(t-ch-tc)/sa;x=L0[0]-q*q*70;al=1-sm(q);mov=1}
   c.globalAlpha=al;c.globalCompositeOperation='lighter';rg(c,x-14,y-3,22,'255,240,210',.38);el(c,x-30,y+3,26,3,'255,235,200',.22);el(c,x-12,y+7,5,10,'255,230,190',.25);
   var p=(t*2.4+sd)%1,rr=p<.5?Math.sin(p*2*Math.PI):0,bb=p>=.5?Math.sin((p-.5)*2*Math.PI):0;rg(c,x-3,y-13,15,'255,40,50',.6*rr);rg(c,x+3,y-13,15,'60,110,255',.65*bb);el(c,x,y+8,4,9,'255,60,70',.3*rr);el(c,x+2,y+8,4,9,'80,120,255',.32*bb);
   c.globalCompositeOperation='source-over';c.fillStyle='rgba(10,11,16,.92)';c.beginPath();if(c.roundRect){c.roundRect(x-14,y-9,28,8,2);c.roundRect(x-7,y-13.5,14,5,2)}else{c.rect(x-14,y-9,28,8);c.rect(x-7,y-13.5,14,5)}c.fill();
   c.fillStyle='rgba(255,236,200,.9)';c.fillRect(x-14.5,y-6.5,1.6,1.6);c.fillStyle='rgba(255,50,40,.8)';c.fillRect(x+13,y-6.5,1.4,1.4);c.globalAlpha=1;return 1}}},
 guardachuva:function(){var y=P.calcY;if(!y)return null;var dir=Math.random()<.5?1:-1,v=R(26,32),x0=dir>0?-40:P.W+40,dur=(P.W+80)/v;return{d:function(t){if(t>dur)return 0;var x=x0+dir*v*t,ph=t*5.2,u=.95;
   for(var pass=0;pass<2;pass++){c.save();c.translate(x,y);if(pass){c.scale(1,-.5);c.globalAlpha=.22}c.scale(dir*u,u);c.fillStyle='rgb(8,8,12)';c.strokeStyle='rgb(8,8,12)';c.lineCap='round';
    c.lineWidth=4;var a=Math.sin(ph)*7;c.beginPath();c.moveTo(0,-30);c.lineTo(a,0);c.moveTo(0,-30);c.lineTo(-a,0);c.stroke();
    c.beginPath();c.moveTo(-6,-31);c.lineTo(-7.5,-58);c.quadraticCurveTo(0,-63,7.5,-58);c.lineTo(6.5,-31);c.closePath();c.fill();c.beginPath();c.arc(0,-64,4.6,0,7);c.fill();
    c.lineWidth=2.4;c.beginPath();c.moveTo(5,-52);c.lineTo(9,-60);c.lineTo(9,-80);c.stroke();c.lineWidth=1;c.beginPath();c.moveTo(9,-80);c.lineTo(9,-86);c.stroke();
    c.beginPath();c.moveTo(-15,-77);c.quadraticCurveTo(9,-101,33,-77);c.quadraticCurveTo(27,-79,21,-76);c.quadraticCurveTo(15,-79,9,-76);c.quadraticCurveTo(3,-79,-3,-76);c.quadraticCurveTo(-9,-79,-15,-77);c.fill();
    if(!pass){c.strokeStyle='rgba(190,200,230,.28)';c.lineWidth=1;c.beginPath();c.moveTo(-14,-78);c.quadraticCurveTo(9,-100,32,-78);c.stroke()}c.restore()}
   if(Math.random()<.5){c.fillStyle='rgba(200,214,240,.5)';c.fillRect(x+dir*R(-14,30),y-77-R(0,7),1/s,1/s)}if(Math.sin(ph)*Math.sin(ph-.2)<0)aneis.push({x:x,y:y+1,t:0});return 1}}},
 vento:function(){var sg=Math.random()<.5?1:-1;return{d:function(t){var a=env(t,1.3,R2(this,3,4.5),2);if(a<0)return API._wx=0,0;API._wx=sg*.38*a;return 1}}},
 energia:function(){var dur=R(1.6,2.4);return{d:function(t){if(t>dur)return API._pw=1,0;var q=t/dur;API._pw=q>.55&&q<.68?.12:Math.random()<.42?R(.15,.5):1;return 1}}},
 gatolua:function(){if(!lg||!lg.c)return null;var dir=API.gatoDir||(Math.random()<.5?1:-1),v=.2,para=API.gatoPara!=null?API.gatoPara:Math.random()<.6,tp=R(4.5,6.5),sd=R(0,9);var st={x:0,ph:0,pa:0,look:0,eye:0,done:0},parou=0,tpar=-1,last=0;
   return{d:function(t){var dt=Math.min(.05,Math.max(0,t-last));last=t;var W=lg.w,D=lg.D,cen=W/2;var walking=1;
    if(para&&!parou){var xx=dir>0?st.x*W:W-st.x*W;if(Math.abs(xx-cen)<D*.04){parou=1;tpar=t}}
    if(parou===1){var tt=t-tpar;walking=0;st.look=sm(Math.min(1,(tt-.6)/1.4))*(1-sm((tt-tp+1.2)/1.2));st.eye=sm((tt-1.2)/.9)*(1-sm((tt-tp+1.6)/1.3));if(tt>tp){parou=2}}
    var sp=walking?v:0;st.pa+=((walking?1:0)-st.pa)*Math.min(1,dt*3);st.x+=sp*dt*(D/W)*st.pa*(walking?1:0)+(walking&&st.pa<.05?.0005:0);st.ph+=dt*st.pa*v*D/(.28*D)*Math.PI;
    if(st.x>1.02){desenhaLG(null);return 0}desenhaLG({x:dir>0?st.x*W:W-st.x*W,dir:dir,ph:st.ph,pa:st.pa,look:st.look,eye:st.eye,t:t,sd:sd});return 1}}},
 espia:function(){if(!window.Path2D)return EV._espia0();var cs=[P.wins[0],P.wins[2]].filter(function(w){return w&&!w.oc});if(!cs.length)return null;var w=cs[(Math.random()*cs.length)|0];w.oc=1;
   var ww=w[2]-w[0],hh=w[3]-w[1],GW=ww*.7,gc=w[0]+ww*.5,gy=w[1]+hh*.4,kk=hh*.46/60,q=kk/.4;return{d:function(t){var a=env(t,2,R2(this,16,24),2.5);if(a<0)return w.oc=0,0;a*=API._pw||1;
   c.save();c.beginPath();c.rect(w[0]+1,w[1]+1,ww-2,hh-2);c.clip();c.fillStyle='rgba(64,42,24,'+(.6*a)+')';c.fillRect(w[0],w[1],ww,hh);c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,180,110,'+(.16*a)+')';c.fillRect(w[0],w[1],ww,hh);c.globalCompositeOperation='source-over';
   c.fillStyle='rgba(20,13,8,'+(.6*a)+')';for(var y=w[1]+2;y<w[3];y+=3.3)c.fillRect(w[0],y,ww,1.1);
   var g=t<4?0:t<5.2?sm((t-4)/1.2):t<10?1:t<11?1-sm((t-10)/1):0;if(g>0){var gh=hh*.3*g,y1=gy-gh/2,y2=gy+gh/2,fxp=gc-GW*.2,bw=2.2*q;
    c.globalCompositeOperation='lighter';var lg=c.createLinearGradient(gc-GW/2,0,gc+GW/2,0);lg.addColorStop(0,'rgba(255,186,116,'+(.55*a)+')');lg.addColorStop(.65,'rgba(255,218,158,'+(.95*a)+')');lg.addColorStop(1,'rgba(255,200,135,'+(.7*a)+')');c.fillStyle=lg;
    c.beginPath();c.moveTo(gc-GW/2,y1);c.quadraticCurveTo(gc,y1-2.5*q*g,gc+GW/2,y1);c.lineTo(gc+GW/2,y2);c.quadraticCurveTo(fxp,y2+4*q*g,gc-GW/2,y2);c.closePath();c.fill();c.globalCompositeOperation='source-over';
    c.save();c.clip();fig(PF,gc+GW*.3-86*kk-(1-g)*3,gy-46*kk,kk,1,'rgba(10,7,5,'+(.98*a)+')','rgba(28,18,11,'+(.98*a)+')','rgba(255,210,150,'+(.8*a)+')',.6);c.restore();
    c.fillStyle='rgba(26,17,10,'+(.95*a)+')';c.beginPath();c.moveTo(gc-GW/2-1,y1-bw);c.quadraticCurveTo(gc,y1-2.5*q*g-bw,gc+GW/2+1,y1-bw);c.lineTo(gc+GW/2+1,y1+.3);c.quadraticCurveTo(gc,y1-2.5*q*g+.3,gc-GW/2-1,y1+.3);c.fill();
    c.beginPath();c.moveTo(gc-GW/2-1,y2-.3);c.quadraticCurveTo(fxp,y2+4*q*g-.3,gc+GW/2+1,y2-.3);c.lineTo(gc+GW/2+1,y2+bw);c.quadraticCurveTo(fxp,y2+4*q*g+bw,gc-GW/2-1,y2+bw);c.fill();
    if('filter' in c)c.filter='blur('+(DPR*.3).toFixed(2)+'px)';var fb=y2+2*q*g;c.fillStyle='rgba(12,8,5,'+(.97*a)+')';[[-3.6,.2,-.4],[-.3,.05,0],[2.9,-.12,-.2]].forEach(function(f){c.beginPath();c.ellipse(fxp+f[0]*q,fb+f[2]*q,1.5*q,2.8*q,f[1],0,7);c.fill()});
    c.fillStyle='rgba(255,210,150,'+(.45*a)+')';[-3.6,-.3,2.9].forEach(function(f){c.fillRect(fxp+(f-1.1)*q,fb-2.9*q,2.1*q,.7)});c.filter='none'}
   c.fillStyle='rgba(14,10,8,'+(.85*a)+')';for(var i=1;i<5;i++)c.fillRect(w[0]+ww*i/5-.6,w[1],1.2,hh);c.fillRect(w[0],w[1]+hh*.5-.6,ww,1.2);c.restore();return 1}}},
 _espia0:function(){var w=P.lit,ww=w[2]-w[0],hh=w[3]-w[1],gy=w[1]+hh*R(.36,.46),gx=w[0]+ww*R(.4,.6);return{d:function(t){var a=env(t,1.6,R2(this,14,22),2);if(a<0)return 0;
   c.save();c.beginPath();c.rect(w[0],w[1],ww,hh);c.clip();c.fillStyle='rgba(58,38,22,'+(.62*a)+')';c.fillRect(w[0],w[1],ww,hh);c.fillStyle='rgba(18,12,8,'+(.55*a)+')';for(var y=w[1]+2;y<w[3];y+=3.2)c.fillRect(w[0],y,ww,1);
   var g=t<3.5?0:t<4.3?sm((t-3.5)/.8):t<7.3?1:t<8?1-sm((t-7.3)/.7):0;if(g>0){if(window.Path2D){var GW=30,gc=Math.min(Math.max(gx,w[0]+GW/2+1),w[2]-GW/2-1),gh=15*g,y1=gy-gh/2,y2=gy+gh/2,fxp=gc-7;
     c.globalCompositeOperation='lighter';var lg=c.createLinearGradient(gc-GW/2,0,gc+GW/2,0);lg.addColorStop(0,'rgba(255,190,120,'+(.5*a)+')');lg.addColorStop(.6,'rgba(255,214,150,'+(.85*a)+')');lg.addColorStop(1,'rgba(255,200,135,'+(.6*a)+')');c.fillStyle=lg;
     c.beginPath();c.moveTo(gc-GW/2,y1);c.quadraticCurveTo(gc,y1-2*g,gc+GW/2,y1);c.lineTo(gc+GW/2,y2);c.quadraticCurveTo(fxp,y2+3.2*g,gc-GW/2,y2);c.closePath();c.fill();c.globalCompositeOperation='source-over';
     c.save();c.clip();var kk=.4;fig(PF,gc+7-86*kk,gy-45*kk,kk,1,'rgba(12,8,6,'+(.97*a)+')','rgba(30,19,12,'+(.97*a)+')','rgba(255,205,145,'+(.75*a)+')',.5);c.restore();
     c.fillStyle='rgba(26,17,10,'+(.95*a)+')';c.beginPath();c.moveTo(gc-GW/2-1,y1-1.7);c.quadraticCurveTo(gc,y1-2*g-1.7,gc+GW/2+1,y1-1.7);c.lineTo(gc+GW/2+1,y1+.2);c.quadraticCurveTo(gc,y1-2*g+.2,gc-GW/2-1,y1+.2);c.fill();
     c.beginPath();c.moveTo(gc-GW/2-1,y2-.2);c.quadraticCurveTo(fxp,y2+3.2*g-.2,gc+GW/2+1,y2-.2);c.lineTo(gc+GW/2+1,y2+1.8);c.quadraticCurveTo(fxp,y2+3.2*g+1.8,gc-GW/2-1,y2+1.8);c.fill();
     if('filter' in c)c.filter='blur(.5px)';var fb=y2+1.6*g;c.fillStyle='rgba(14,9,6,'+(.96*a)+')';c.beginPath();c.ellipse(fxp-3.4,fb-.4,1.5,2.6,.2,0,7);c.fill();c.beginPath();c.ellipse(fxp-.3,fb,1.5,2.8,.05,0,7);c.fill();c.beginPath();c.ellipse(fxp+2.7,fb-.2,1.4,2.5,-.12,0,7);c.fill();
     c.fillStyle='rgba(255,205,145,'+(.4*a)+')';c.fillRect(fxp-4.6,fb-2.8,2.2,.6);c.fillRect(fxp-1.5,fb-2.6,2.2,.6);c.fillRect(fxp+1.6,fb-2.6,2,.6);c.filter='none';
     c.fillStyle='rgba(14,10,8,.9)';c.fillRect(gc-GW/2-3,y1-2,2.2,gh+5)}
    else{var gh=4.5*g;c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,200,130,'+(.45*a)+')';c.fillRect(gx-9,gy-gh/2,18,gh);c.globalCompositeOperation='source-over';c.fillStyle='rgba(20,12,8,'+(.85*a)+')';c.beginPath();c.ellipse(gx+1,gy+1.2,5,4.4,0,0,7);c.fill();c.fillStyle='rgba(14,10,8,.9)';c.fillRect(gx-11,gy-gh/2-1,4,gh+2)}}c.restore();return 1}}},
 carro:function(){var y=P.ruaY;if(!y)return null;var dir=Math.random()<.5?1:-1,v=R(240,300),x0=dir>0?-170:P.W+170,dur=(P.W+340)/v,spray=[];return{d:function(t){if(t>dur+1.2)return 0;var x=x0+dir*v*t;
   c.globalCompositeOperation='lighter';if(t<dur){el(c,x+dir*230,y-14,200,18,'255,236,205',.2);el(c,x+dir*120,y+8,170,10,'255,236,205',.14);rg(c,x+dir*108,y-31,34,'255,244,220',.55);el(c,x,y+16,115,12,'255,230,200',.08);el(c,x+dir*108,y+18,10,28,'255,236,205',.22);el(c,x-dir*108,y+16,7,20,'255,40,40',.22)}
   c.globalCompositeOperation='source-over';if(t<dur){c.save();c.translate(x,y);c.scale(dir*1.9,1.9);c.fillStyle='rgb(9,9,13)';c.beginPath();c.moveTo(-58,-6);c.lineTo(-56,-20);c.lineTo(-34,-22);c.lineTo(-20,-34);c.lineTo(18,-34);c.lineTo(34,-22);c.lineTo(56,-19);c.lineTo(59,-6);c.closePath();c.fill();
    c.fillStyle='rgba(120,130,160,.18)';c.beginPath();c.moveTo(-17,-31);c.lineTo(15,-31);c.lineTo(27,-22);c.lineTo(-29,-22);c.closePath();c.fill();c.fillStyle='rgb(4,4,6)';c.beginPath();c.arc(-36,-5,7.5,0,7);c.arc(38,-5,7.5,0,7);c.fill();
    c.fillStyle='rgba(255,246,225,.95)';c.fillRect(54,-17,4,3);c.fillStyle='rgba(255,40,40,.9)';c.fillRect(-58,-17,2.5,3);c.restore();
    if(Math.random()<.9)for(var k=0;k<4;k++)spray.push({x:x-dir*R(56,84),y:y-3,vx:-dir*R(40,120),vy:-R(60,130),t:0})}
   c.fillStyle='rgba(200,214,240,.5)';for(var i=spray.length-1;i>=0;i--){var p=spray[i];p.t+=1/60;p.vy+=260/60;p.x+=p.vx/60;p.y+=p.vy/60;if(p.t>.7||p.y>y+4){spray.splice(i,1);continue}c.fillRect(p.x,p.y,1.2/s,1.2/s)}
   if(t<dur&&Math.random()<.5)aneis.push({x:x-dir*R(20,40),y:y+R(0,4),t:0});return 1}}},
 coruja:function(){var o=P.owl;if(!o)return null;var sd=R(0,50);return{d:function(t){var a=env(t,2.5,R2(this,60,150),2.5);if(a<0)return 0;var hv=vn(t*.35+sd),hx=hv*1.6,fr=Math.abs(hv)<.15;
   c.save();c.globalAlpha=a;c.translate(o[0],o[1]);c.fillStyle='rgb(10,9,12)';c.beginPath();c.ellipse(0,-7,4.6,7,0,0,7);c.fill();c.beginPath();c.ellipse(hx,-15.5,4,3.6,0,0,7);c.fill();
   c.beginPath();c.moveTo(hx-3.6,-17.5);c.lineTo(hx-2.6,-21);c.lineTo(hx-1.2,-18.4);c.closePath();c.fill();c.beginPath();c.moveTo(hx+3.6,-17.5);c.lineTo(hx+2.6,-21);c.lineTo(hx+1.2,-18.4);c.closePath();c.fill();
   c.globalCompositeOperation='lighter';el(c,0,-1,5,3,'255,196,120',.25);if(fr){c.fillStyle='rgba(255,190,90,.75)';c.fillRect(hx-2,-16,1/s,1/s);c.fillRect(hx+1.2,-16,1/s,1/s)}c.restore();return 1}}},
 expediente:function(){var acesas=ev.filter(function(e){return e.luz&&e.kill==null}),dur=R(30,50);return{d:function(t){if(t>dur+3)return API._lo=0,0;
   for(var i=0;i<acesas.length;i++){var e=acesas[i];if(t>2+i*3.2&&e.kill==null)e.kill=TT-e.t0}var tl=2+acesas.length*3.2+1;API._lo=t<tl?0:t<tl+.3?sm((t-tl)/.3):t<dur?1:1-sm((t-dur)/3);
   if(t>dur*.6&&!this.re){this.re=1;disparar('janela');ult='expediente'}return 1}}},
 pancada:function(){return{d:function(t){var a=env(t,1.6,R2(this,4.5,7),3);if(a<0)return API._rain=1,0;API._rain=1+.9*a;return 1}}},
 bueiro:function(){var b=P.bueiro;if(!b)return null;var pf=[],ac=0;return{d:function(t){var a=env(t,3,R2(this,60,140),4);if(a<0)return 0;ac+=1/60;if(ac>.32){ac=0;pf.push({x:b[0]+R(-6,6),y:b[1]-2,t:0,r:R(5,8),sd:R(0,9)})}
   c.globalCompositeOperation='screen';for(var i=pf.length-1;i>=0;i--){var p=pf[i];p.t+=1/60;if(p.t>5.5){pf.splice(i,1);continue}var q=p.t/5.5,rr=p.r+q*30,yy=p.y-p.t*16,xx=p.x+fbm(p.t*.6+p.sd)*10+(API._wx||0)*p.t*80;el(c,xx,yy,rr,rr*.8,'170,176,198',.11*a*Math.sin(Math.PI*Math.min(1,q*1.3+.08)))}c.globalCompositeOperation='source-over';return 1}}},
 guarda:function(){var g=P.guarda;if(ev.some(function(e){return e.n==='aproxima'}))return null;if(!g||!atlas||!atlas.complete||!atlas.naturalWidth)return null;return{d:function(t){var a=env(t,2.8,R2(this,60,150),2.8);if(a<0)return 0;
   c.save();c.globalAlpha=a*(API._pw||1)+(1-(API._pw||1))*a;c.drawImage(atlas,0,0,g[2],g[3],g[0],g[1],g[2],g[3]);c.drawImage(atlas,g[2],0,g[2],g[3],g[0]+g[4],g[1]+g[5],g[2],g[3]);c.restore();return 1}}},
 aproxima:function(){var g=P.guarda;if(!g||!atlas||!atlas.complete||!atlas.naturalWidth||ev.some(function(e){return e.n==='guarda'||e.n==='aproxima'}))return null;var amp=Math.min(1,.65+.18*(API._apx||0));API._apx=(API._apx||0)+1;return{d:function(t){var a=env(t,9,R2(this,45,100),10);if(a<0)return 0;
   var k=1+.07*amp*a,dy=7*amp*a,fx=g[0]+g[2]/2,fy=g[1]+g[3];c.save();c.globalAlpha=sm(Math.min(1,a*3));c.drawImage(atlas,0,0,g[2],g[3],g[0],g[1],g[2],g[3]);c.globalAlpha=1;
   el(c,fx,fy+dy,15*k,2.6,'0,0,0',.45*a);c.translate(fx,fy+dy);c.scale(k,k);c.drawImage(atlas,g[2],0,g[2],g[3],-g[2]/2,-g[3],g[2],g[3]);c.restore();return 1}}},
 esquecido:function(){if(!P.guarda||ev.some(function(e){return e.n==='esquecido'}))return null;var gx=602,gy=568;return{d:function(t){var a=env(t,1.5,R2(this,70,140),4);if(a<0)return 0;
   c.save();c.globalAlpha=a*.6;el(c,gx,gy+.5,8,1.6,'0,0,0',.7);c.globalAlpha=a;gatoD(gx,gy,-1,t,t);c.restore();return 1}}},
 plantao:function(){var w=P.wins[3];if(!w||w.oc)return null;w.oc=1;var sd=R(0,40);return{luz:1,d:function(t){var a=env(t,4,R2(this,90,150),5);if(a<0)return w.oc=0,0;if(this.kill!=null){var kk=1-(t-this.kill)/1.2;if(kk<=0)return w.oc=0,0;a*=kk}a*=API._pw||1;
   var x=w[0],y=w[1],ww=w[2]-w[0],hh=w[3]-w[1],fl=.82+.18*vn(t*2.2+sd)+(vn(t*.7+sd)>.55?.1:0),mx=x+ww*.56,my=y+hh*.74;c.globalCompositeOperation='lighter';
   var g=c.createRadialGradient(mx,my,0,mx,my,ww*.8);g.addColorStop(0,'rgba(170,205,255,'+(.42*a*fl)+')');g.addColorStop(.55,'rgba(90,130,220,'+(.16*a*fl)+')');g.addColorStop(1,'rgba(40,60,120,'+(.05*a)+')');c.fillStyle=g;c.fillRect(x+1,y+1,ww-2,hh-2);
   el(c,x+ww/2,w[3]+8,ww*.8,10,'120,160,255',.08*a*fl);c.globalCompositeOperation='source-over';var k=hh*.245/60,fx=x+ww*.36-57*k,fy=y+hh*.33-10*k+Math.sin(t*1.25+sd)*.22,rot=.035*Math.sin(t*.31+sd)+.02*vn(t*.9+sd);c.save();c.beginPath();c.rect(x+1,y+1,ww-2,hh-2);c.clip();if(window.Path2D){c.globalCompositeOperation='lighter';var sx2=x+ww*.74,sy2=y+hh*.58;c.fillStyle='rgba(170,205,255,'+(.5*a*fl)+')';c.fillRect(sx2,sy2,ww*.035,hh*.2);el(c,sx2,sy2+hh*.1,ww*.14,hh*.16,'150,190,255',.18*a*fl);c.globalCompositeOperation='source-over';c.fillStyle='rgba(8,9,14,'+(.85*a)+')';c.fillRect(sx2+ww*.035,sy2+hh*.02,ww*.05,hh*.17);c.fillRect(sx2,sy2+hh*.2,ww*.12,hh*.02);c.globalCompositeOperation='lighter';rg(c,fx+60*k,fy+42*k,ww*.24,'150,190,255',.2*a*fl);c.globalCompositeOperation='source-over';fig(PF,fx,fy,k,1,'rgba(5,6,10,'+(.96*a)+')','rgba(17,21,36,'+(.96*a)+')','rgba(170,205,255,'+(.85*a*fl)+')',.5,PM,rot,60,86);c.save();c.translate(fx,fy);c.scale(k,k);c.translate(60,86);c.rotate(rot);c.translate(-60,-86);c.strokeStyle='rgba(120,150,210,'+(.22*a)+')';c.lineWidth=1.6;c.stroke(PO);c.restore()}else{c.fillStyle='rgba(10,10,16,'+(.88*a)+')';c.beginPath();c.ellipse(x+ww*.4,y+hh*.52,ww*.075,hh*.1,0,0,7);c.fill()}c.restore();c.fillStyle='rgba(14,10,8,'+(.8*a)+')';
   for(var i=1;i<5;i++)c.fillRect(x+ww*i/5-.8,y,1.6,hh);c.fillRect(x,y+hh*.5-.8,ww,1.6);return 1}}},
 aviao:function(){var dir=Math.random()<.5?1:-1,y=R(P.sky*.6,P.sky*.85),v=R(18,24),x0=dir>0?-30:P.W+30,dur=(P.W+60)/v;return{d:function(t){if(t>dur)return 0;var x=x0+dir*v*t,y2=y-t*.6,a=Math.min(1,t/3,(dur-t)/3);
   c.globalCompositeOperation='lighter';var pr=t%1.4,st=(pr<.06||(pr>.16&&pr<.22))?1:0,bk=(t%1.1)<.5?1:.25;rg(c,x,y2,3.2,'255,70,60',.7*a*bk);c.fillStyle='rgba(255,90,80,'+(.8*a*bk)+')';c.fillRect(x-.5/s,y2-.5/s,1/s,1/s);
   if(st){rg(c,x-dir*4,y2,7,'235,240,255',.9*a);c.fillStyle='rgba(255,255,255,'+a+')';c.fillRect(x-dir*4-.6/s,y2-.6/s,1.2/s,1.2/s)}c.globalCompositeOperation='source-over';return 1}}},
 estiagem:function(){if(ev.some(function(e){return e.n==='pancada'||e.n==='estiagem'}))return null;var lu=document.querySelector('.mapa .lua'),mx=-1;if(lu){var lr=lu.getBoundingClientRect(),cr=cv.getBoundingClientRect();mx=((lr.left+lr.width/2-cr.left)*(W/(cr.width||W))-ox)/s}
   var ok=mx>20&&mx<P.W-20,y0=(P.g0+P.g1)/2+6;return{d:function(t){var a=env(t,5,R2(this,14,22),6);if(a<0)return API._rain=1,0;API._rain=1-.88*a;if(!ok)return 1;var calma=sm((t-3)/6)*a;
   c.globalCompositeOperation='lighter';for(var k=0;k<9;k++){var yy=y0+k*5,amp=(1-calma)*5+.8,xx=mx+Math.sin(t*1.9+k*1.3)*amp+vn(t*1.2+k*2.1)*amp*.6;el(c,xx,yy,17-k*1.3,2.6,'220,226,252',.5*calma*(1-k*.09))}API._mx=mx;
   rg(c,mx,y0+10,26,'170,185,240',.07*calma);c.globalCompositeOperation='source-over';return 1}}},
 morse:function(){var C={S:'...',O:'---',R:'.-.',E:'.',D:'-..',L:'.-..',U:'..-',Z:'--..'},m=API.morseMsg||(Math.random()<.25?(Math.random()<.5?'REDE':'LUZ'):'SOS'),U=.22,iv=[],x=0;
   for(var rp=0;rp<2;rp++){if(rp)x+=7;for(var li=0;li<m.length;li++){if(li)x+=3;var cd=C[m.charAt(li)];for(var k=0;k<cd.length;k++){if(k)x+=1;var dd=cd.charAt(k)==='.'?1:3;iv.push([x*U,(x+dd)*U]);x+=dd}}}
   var tot=x*U,L0=1.3;API._mzMsg=m;return{d:function(t){var tm=t-L0;if(tm>tot+1.3){API._mz=null;return 0}var v=0;if(tm>=0)for(var i=0;i<iv.length;i++){var q=iv[i];if(tm<q[0]-.04)break;if(tm<q[1]+.04){v=sm((tm-q[0]+.04)/.08)*(1-sm((tm-q[1]+.04)/.08));break}}
   var lead=t<L0?1-sm(t/.5):0;var s0=t<L0?sir(t):[0,0];v*=.85;API._mz=[Math.max(v,s0[0]*lead),Math.max(v,s0[1]*lead)];return 1}}},
 gota:function(){var r=P.refl[(Math.random()*2)|0];return{d:function(t){if(t>3.2)return 0;if(t<.02){wob=1;}c.globalCompositeOperation='lighter';
   for(var i=0;i<3;i++){var tt=t-i*.28;if(tt<0)continue;var rr=4+tt*34,a=Math.max(0,.75-tt*.26);c.strokeStyle='rgba(225,230,255,'+a+')';c.lineWidth=.9/s;c.beginPath();c.ellipse(r[0],r[1]+2,rr,rr*.26,0,0,7);c.stroke()}
   c.globalCompositeOperation='source-over';return 1}}},
 lampada:function(){var qual=Math.random()<.6?'_df':'_pf',dur=R(1.6,3.2);return{d:function(t){if(t>dur)return API[qual]=1,0;API[qual]=Math.random()<.32?R(.08,.45):1;return 1}}}
};
function R2(o,a,b){return o._h||(o._h=R(a,b))}function R2b(o){return o._c||(o._c=R(2.5,6))}
function livre(){var l=P.wins.filter(function(w){return !w.oc});return l.length?l[(Math.random()*l.length)|0]:null}
var PF=null,PM=null,PO=null,PR=null;function pfig(){if(PF||!window.Path2D)return;
 PF=new Path2D('M22 190C21 140 24 108 34 96C38 92 40 86 40 79C35 74 31 66 30 56C29 44 32 31 39 22C45 14 53 10 62 10C70 10 77 14 80 21C82 25 82.5 29 81.5 33C81 36 80.5 38.5 81.5 41L85.5 48.5C86.5 50.5 85 52.5 82 52.5C83 55 82 57 81 58C82 60 81 62 80 63C80 66 79.5 68.5 76.5 70C72.5 72 66.5 72.5 63.5 74.5C63 79 63.5 84 65 88C70 90 76 92 82 98C90 106 95 130 97 190Z');
 PM=new Path2D('M64 73C68 69 76 69 79 73C82 77 81 82 77 84L104 150L104 190L90 190L90 156L66 87C62 83 61 77 64 73Z');
 PO=new Path2D('M55 41C51 40 49 43 49.5 47C50 51 51.5 54 55 54');
 PR=new Path2D('M43 93L43 88C38.5 85 35.5 79 34.5 72C32 72 31 69 31 66C31 63 32.5 61 34.5 62C33 46 37.5 35 45.5 33C49 32 54 32 57.5 33C65.5 35.5 69.5 46 68.5 62C70.5 61 72 63 72 66C72 69 71 72 68.5 72C68 75 67 78 65.5 81C64 84 62 86 59.5 87.5L59.5 93C64 99 76 101 85 104C94 107 101 113 103 124C106 140 106 160 106 180C106 190 104 198 101 204C94 218 88 230 84 232C84 240 85 248 86 256L83 258L80 330L84 420L63 420L54 290C52 282 48 282 46 290L41 420L19 420L18 330L19 258L16 256C17 246 19 236 19 222C18 200 17 170 16 146C13 160 11 180 11 205L11 252C12 258 12 266 8 267C3 268 0 262 -1 254C-3 240 -4 222 -4 200L-2 145C-1 132 0 122 3 116C7 108 16 105 27 102C33 100 38 97 43 93ZM87 148C91 168 95 186 97.5 200C93 210 89 219 85.5 227C86.5 200 86.5 174 87 148Z')}
function fig(p,x,y,k,fl,dark,lit,rim,ro,ex,rot,ox2,oy2){pfig();if(!p)return;c.save();if('filter' in c)c.filter='blur('+(DPR*.32).toFixed(2)+'px)';c.translate(x,y);c.scale(k*fl,k);if(rot){c.translate(ox2,oy2);c.rotate(rot);c.translate(-ox2,-oy2)}
 if(rim){if(ro){c.fillStyle=rim;c.fill(p,'evenodd');if(ex)c.fill(ex)}else{c.strokeStyle=rim;c.lineWidth=2.4;c.stroke(p)}}var g=c.createLinearGradient(25,0,88,0);g.addColorStop(0,dark);g.addColorStop(1,lit||dark);c.fillStyle=g;
 if(ro)c.translate(-ro/k,ro*.08/k);c.fill(p,'evenodd');if(ex)c.fill(ex);c.restore()}
var lg=null,GB=null,GH=null;
function luaGato(){var lu=document.querySelector('.mapa .lua');if(!lu)return;if(!lg){var e=document.createElement('canvas');e.className='lua-gato';e.setAttribute('aria-hidden','true');lu.appendChild(e);lg={e:e,c:e.getContext('2d')}}
 var D=lu.offsetWidth||50;lg.D=D;lg.w=D*4;lg.h=D*1.6;lg.e.width=Math.round(lg.w*DPR);lg.e.height=Math.round(lg.h*DPR);desenhaLG(null)}
function desenhaLG(s){if(!lg)return;var g=lg.c,D=lg.D,W=lg.w,H=lg.h,Rr=D*1.48;g.setTransform(DPR,0,0,DPR,0,0);g.clearRect(0,0,W,H);
 g.fillStyle='rgb(7,8,13)';g.beginPath();g.moveTo(0,Rr+1);g.lineTo(W*.3,Rr+1);g.lineTo(W*.3,Rr);g.lineTo(W*.78,Rr);g.lineTo(W*.78,Rr-D*.05);g.lineTo(W,Rr-D*.05);g.lineTo(W,H);g.lineTo(0,H);g.closePath();g.fill();
 g.fillRect(W*.16,Rr-D*.36,1,D*.36);g.fillRect(W*.16-D*.09,Rr-D*.3,D*.18,1);g.fillRect(W*.16-D*.06,Rr-D*.22,D*.12,1);
 g.fillStyle='rgba(255,226,160,.22)';g.fillRect(W*.3,Rr,W*.48,.6);
 if(s&&window.Path2D)gatoLua(g,s,D,Rr,W);
 g.globalCompositeOperation='destination-in';var m=g.createLinearGradient(0,0,W,0);m.addColorStop(0,'rgba(0,0,0,0)');m.addColorStop(.2,'#000');m.addColorStop(.8,'#000');m.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=m;g.fillRect(0,0,W,H);
 var q0=(Rr+1.5)/H,m2=g.createLinearGradient(0,0,0,H);m2.addColorStop(0,'#000');m2.addColorStop(q0,'#000');m2.addColorStop(q0+(1-q0)*.3,'rgba(0,0,0,.85)');m2.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=m2;g.fillRect(0,0,W,H);g.globalCompositeOperation='source-over'}
function gatoLua(g,s,D,Rr,W){if(!GB){GB=new Path2D('M6 -31C6 -40 14 -46 26 -45C40 -44 52 -42 62 -44C70 -46 78 -46 83 -41C88 -36 87 -27 82 -20C79 -16 74 -16 71 -19C64 -23 50 -24 38 -23C33 -18 28 -12 20 -13C11 -14 6 -22 6 -31Z');
  GH=new Path2D('M76 -38C75 -49 81 -56 89 -57L92 -66L97 -57.5C99.5 -57.5 101.5 -57 103 -56L107.5 -63.5L107.5 -53C110 -50.5 111 -47 110 -44L113 -41.5C113.5 -39 111 -37.5 108 -37.5C104 -34 94 -32.5 87 -34C81 -35 77.5 -36 76 -38Z')}
 var k=D*.5/115,ph=s.ph,pa=s.pa,bob=Math.sin(ph*2)*.6*pa,cen=W/2,ra=.42*Math.max(0,1-Math.abs(s.x-cen)/(D*.5));g.save();g.translate(s.x,Rr);g.scale(k*s.dir,k);g.translate(-60,0);
 var tsw=Math.sin(s.t*(1.1+.9*pa)+s.sd)*7,tsw2=Math.sin(s.t*(1.1+.9*pa)+s.sd-.8)*5,px=1/(k*DPR);
 function pernas(ex){var L=[[22,0,1],[28,Math.PI,1],[72,Math.PI*.5,0],[77,Math.PI*1.5,0]];for(var i=0;i<4;i++){var q=L[i][1]+ph,sw=Math.sin(q)*7*pa,lf=Math.max(0,Math.cos(q))*3.5*pa,x=L[i][0];g.lineWidth=(L[i][2]?4.4:3.8)+ex;g.beginPath();
   if(L[i][2]){g.moveTo(x,-20+bob);g.lineTo(x+4+sw*.4,-11-lf*.6);g.lineTo(x-3+sw*.8,-5-lf);g.lineTo(x-1+sw,-lf)}else{g.moveTo(x,-20+bob);g.lineTo(x+.5+sw*.5,-8-lf*.7);g.lineTo(x+1+sw,-lf)}g.stroke();
   g.beginPath();g.ellipse(x+sw+(L[i][2]?-.5:1.6),-lf-1,2.6+ex/2,1.6+ex/2,0,0,7);g.fill()}}
 function cauda(ex){g.lineWidth=4.2+ex;g.beginPath();g.moveTo(9,-34+bob);g.bezierCurveTo(-4+tsw*.3,-40,-11+tsw,-55,-6+tsw,-70);g.stroke();g.lineWidth=3.4+ex;g.beginPath();g.moveTo(-6+tsw,-70);g.quadraticCurveTo(-3+tsw2,-79,4+tsw2,-77);g.stroke()}
 function hd(){g.translate(80,-40+bob);g.rotate(.42*s.look);g.translate(-80,40-bob);g.translate(0,bob)}
 g.lineCap='round';g.lineJoin='round';
 if(ra>.01){g.strokeStyle=g.fillStyle='rgba(255,236,200,'+ra+')';var e2=1.3*px;pernas(e2);cauda(e2);g.lineWidth=e2;g.save();g.translate(0,bob);g.stroke(GB);g.restore();g.save();hd();g.stroke(GH);g.restore()}
 g.fillStyle=g.strokeStyle='rgb(6,7,11)';pernas(0);cauda(0);g.save();g.translate(0,bob);g.fill(GB);g.restore();g.save();hd();g.fill(GH);g.restore();
 if(s.eye>0.01){g.save();hd();g.globalCompositeOperation='lighter';var e=s.eye*(.88+.12*Math.sin(s.t*2.3));
  [[101.5,-47.5],[106.3,-46.8]].forEach(function(p,i){var r=(i?1.7:2.1)*px,gr=g.createRadialGradient(p[0],p[1],0,p[0],p[1],r*2.4);gr.addColorStop(0,'rgba(215,255,140,'+(.5*e)+')');gr.addColorStop(.4,'rgba(170,230,90,'+(.16*e)+')');gr.addColorStop(1,'rgba(120,200,60,0)');g.fillStyle=gr;g.fillRect(p[0]-r*2.4,p[1]-r*2.4,r*4.8,r*4.8);g.fillStyle='rgba(235,255,185,'+e+')';g.beginPath();g.ellipse(p[0],p[1],(i?.55:.7)*px,(i?.45:.55)*px,0,0,7);g.fill()});g.restore()}
 g.restore()}
function rg2(x,y,rx,ry,col,a){c.save();c.scale(rx/ry,1);rg(c,x,y,ry,col,a);c.restore()}
function disparar(n,adv){var f=EV[n];if(!f)return 0;var e=f();if(!e)return 0;e.n=n;e.t0=-1;e.adv=adv||0;ev.push(e);ult=n;return 1}var TT=0;
API.evento=disparar;API.eventos=Object.keys(EV).filter(function(n){return n!=='plantao'&&n!=='esquecido'&&n.charAt(0)!=='_'});
var tAp=R(150,240),tPl=R(200,280),plOk=0;function especiais(t){if(RM||API.auto===false)return;if(t>tAp){tAp=t+R(240,420);disparar('aproxima')}if(!plOk&&t>tPl){plOk=disparar('plantao');if(!plOk)tPl=t+30}}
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
 var lw=P.lit,br=(.5+.5*fbm(t*.23))*(1-(API._lo||0))*(API._pw||1);c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,180,100,'+(.05+.09*br)+')';c.fillRect(lw[0],lw[1],lw[2]-lw[0],lw[3]-lw[1]);
 el(c,(lw[0]+lw[2])/2,lw[3]+8,(lw[2]-lw[0])*.9,16,'255,170,90',.05+.05*br);
 /* luminarias */
 for(var i=0;i<P.lamps.length;i++){var lp=P.lamps[i],fl=1;if(i===2||(K==='h'&&i===1))fl=API._pf||1;if(i===0)fl=API._df||1;if(fl<1){c.globalCompositeOperation='multiply';rg(c,lp[0],lp[1],lp[2]*.7,'20,18,24',(1-fl)*.75);c.globalCompositeOperation='lighter'}var bz=.82+.18*vn(t*1.3+i*9);rg(c,lp[0],lp[1],lp[2],'255,196,120',.2*lp[3]*bz*fl)}
 c.globalCompositeOperation='source-over';
 /* sirene: pisca dupla, parede, chao e pocas em sincronia */
 var sp=API._mz||sir(t),on=1-sirOff;
 if(on>0){c.globalCompositeOperation='lighter';var r=sp[0]*on,b=sp[1]*on,w=P.wall;
  if(r>0){rg(c,P.sr[0],P.sr[1],30,'255,40,50',.55*r);el(c,P.sr[0]-60,(w[1]+w[3])/2+20,240,110,'255,30,50',.07*r);streak(P.refl[0],'255,50,60',.5*r,t)}
  if(b>0){rg(c,P.sb[0],P.sb[1],30,'60,110,255',.6*b);el(c,P.sb[0]+50,(w[1]+w[3])/2+20,240,110,'40,90,255',.08*b);streak(P.refl[1],'70,120,255',.55*b,t)}
  c.globalCompositeOperation='source-over'}
 wob*=Math.pow(.25,dt);
 /* neblina rasteira */
 c.globalCompositeOperation='screen';for(var k=0;k<3;k++){var fx=((t*(5+k*2.5)+k*260+(API._fo||0))%(P.W+500))-250;el(c,fx,P.fogY+k*9,230,26,'140,150,185',.07)}c.globalCompositeOperation='source-over';
 /* micro-eventos */
 TT=t;API._fo=(API._fo||0)+(API._wx||0)*900*dt;for(var e=ev.length-1;e>=0;e--){var E=ev[e];if(E.t0<0)E.t0=t-(E.adv||0);if(!E.d(t-E.t0))ev.splice(e,1)}
 var pw=API._pw||1,lo=API._lo||0;c.globalCompositeOperation='multiply';if(lo>0){c.fillStyle='rgba(30,24,22,'+(.86*lo)+')';c.fillRect(lw[0],lw[1],lw[2]-lw[0],lw[3]-lw[1]);el(c,(lw[0]+lw[2])/2,lw[3]+8,(lw[2]-lw[0])*.9,16,'40,34,40',.6*lo)}
 if(pw<1){var dk=1-pw,pr=P.porta||P.wall;c.fillStyle='rgba(26,22,26,'+(.8*dk)+')';c.fillRect(lw[0],lw[1],lw[2]-lw[0],lw[3]-lw[1]);c.fillRect(pr[0],pr[1],pr[2]-pr[0],pr[3]-pr[1]);var ww=P.wall;c.fillStyle='rgba(40,36,44,'+(.45*dk)+')';c.fillRect(ww[0],ww[1],ww[2]-ww[0],ww[3]-ww[1])}
 c.globalCompositeOperation='source-over';
 if(t>prox&&!RM&&API.auto!==false){var nomes=API.eventos.filter(function(n){return n!==ult}),ok=0;for(var tn=0;tn<5&&!ok;tn++){var pick=nomes[(Math.random()*nomes.length)|0];ok=disparar(pick)}if(Math.random()<.12){var cur=['vento','relampago','farol','carro','gatolua'].filter(function(n){return n!==ult});disparar(cur[(Math.random()*cur.length)|0])}prox=t+R(20,60)}
 especiais(t);
 if(API.debug){c.strokeStyle='#0f0';c.lineWidth=1;[[P.sr[0],P.sr[1]],[P.sb[0],P.sb[1]],[P.can[0],P.can[2]],[P.can[1],P.can[2]],[P.lit[0],P.lit[1]],[P.lit[2],P.lit[3]]].forEach(function(q){c.beginPath();c.moveTo(q[0]-8,q[1]);c.lineTo(q[0]+8,q[1]);c.moveTo(q[0],q[1]-8);c.lineTo(q[0],q[1]+8);c.stroke()})}
 if(P.bueiro){var bq=P.bueiro;el(c,bq[0],bq[1],15,4,'6,6,10',.7);c.strokeStyle='rgba(190,200,230,.16)';c.lineWidth=.8/s;c.beginPath();c.ellipse(bq[0],bq[1]-.6,12,3,0,Math.PI*1.05,Math.PI*1.95);c.stroke()}
 /* mariposa na lampada da porta */
 var ml=P.lamps[0],mx=ml[0]+Math.sin(t*1.7)*9+fbm(t*.9)*12,my=ml[1]+6+Math.cos(t*2.3)*5+fbm(t*1.1+5)*7;c.fillStyle='rgba(255,236,200,.85)';c.beginPath();c.arc(mx,my,(.9+.5*Math.abs(Math.sin(t*38)))/s,0,7);c.fill();
 /* pingos caindo do beiral */
 if(Math.random()<dt*1.4)pingos.push({x:R(P.can[0],P.can[1]),y:P.can[2],v:0});
 c.fillStyle='rgba(255,226,180,.55)';for(var j=pingos.length-1;j>=0;j--){var g=pingos[j];g.v+=900*dt;g.y+=g.v*dt;c.fillRect(g.x-.5/s,g.y-6,1/s,6);if(g.y>P.g0-4){resp.push({x:g.x,y:P.g0-4,t:0,w:1});pingos.splice(j,1)}}
 /* chuva */
 var wind=.06+.04*fbm(t*.1)+(API._wx||0),rm=API._rain||1,dens=(.5+.5*cl(fbm(t*.011+3)*.9+.55))*rm;API._dens=dens;for(var l=0;l<3;l++){var Ld=L[l];c.strokeStyle='rgba(200,214,240,'+Math.min(.3,Ld[3]*(1+.35*(rm-1)))+')';c.lineWidth=Ld[4]/s;c.beginPath();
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
var atlas=null;function iniciar(){medir();semear();pronto=true;if(P.guarda){luaGato();atlas=new Image();atlas.decoding='async';atlas.src='img/cenas/prot4-guarda.webp'}if(RM){frame(3,0);return}if(Math.random()<.5)setTimeout(function(){disparar(Math.random()<.5?'janela':'tv')},R(4000,9000));[['coruja',.3,4],['bueiro',.35,8],['guarda',.25,4],['persiana',.18,6],['janela',.35,8]].forEach(function(q){if(Math.random()<q[1])disparar(q[0],q[2]+R(0,20))});ult='';go(visivel);setTimeout(fazerNuvem,1500)}
vis(noite,function(v){visivel=v;if(pronto&&!RM)go(v)});
var oculto=0;document.addEventListener('visibilitychange',function(){if(document.hidden){oculto=performance.now();return}if(!oculto||!pronto||RM||API.auto===false)return;var fora=performance.now()-oculto;oculto=0;if(fora<12000)return;
 var a=ev.some(function(e){return e.n==='esquecido'}),b=ev.some(function(e){return e.n==='aproxima'||e.n==='guarda'});if(!a&&(b||Math.random()<.55))disparar('esquecido',2);else if(!b)disparar('aproxima',9);ult=''});
addEventListener('resize',function(){if(!pronto)return;medir();if(lg)luaGato();if(RM)frame(3,0)});
/* parallax leve: rolar e inclinar */
if(!RM){var ty=0,tx=0,pr=0;function par(){pr=0;var y=Math.min(scrollY,Hh);img.style.transform=cv.style.transform='translate3d('+tx.toFixed(2)+'px,'+(y*.18).toFixed(2)+'px,0)'}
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
var BX=128,BY=205;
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
 c.save();c.beginPath();if(c.roundRect)c.roundRect(74,134,108,78,10);else c.rect(74,134,108,78);c.clip();
 c.globalCompositeOperation='lighter';rg(c,BX,BY-26,76,'255,150,50',.34*I);
 /* distorcao de calor: linhas do vidro tremem acima da chama */
 c.strokeStyle='rgba(255,226,180,.07)';c.lineWidth=1.3;for(var q=0;q<2;q++){var bx=q?160:96;c.beginPath();for(var y=134;y<=212;y+=2){var f=y<166?Math.pow((166-y)/32,.7):0,ox=vn(y*.3-t*7+q*9)*2.8*f*I;if(y===134)c.moveTo(bx+ox,y);else c.lineTo(bx+ox,y)}c.stroke()}
 for(var hz=0;hz<3;hz++){var yy=152-((t*18+hz*7)%18);c.strokeStyle='rgba(255,220,170,'+(.06*I)+')';c.beginPath();c.moveTo(BX-8,yy);c.bezierCurveTo(BX-3,yy-2+vn(t*5+hz)*2,BX+3,yy+2,BX+8,yy);c.stroke()}
 var F=forma(t,72,21,1);
 /* camadas: halo, corpo ambar, nucleo, base azul */
 c.save();c.shadowColor='rgba(255,120,30,.9)';c.shadowBlur=5*k;c.fillStyle=lg(BY-F.h,BY,[[0,'rgba(255,70,20,0)'],[.22,'rgba(255,100,26,.8)'],[.7,'rgba(255,150,44,.95)'],[1,'rgba(255,130,50,.35)']]);c.fill(F.p);c.restore();
 var F2=forma(t+.035,59,15,.92);c.fillStyle=lg(BY-F2.h,BY,[[0,'rgba(255,190,70,0)'],[.25,'rgba(255,196,80,.85)'],[.75,'rgba(255,222,120,.95)'],[1,'rgba(255,180,90,.4)']]);c.fill(F2.p);
 var F3=forma(t+.06,38,8,.7);c.fillStyle=lg(BY-F3.h,BY,[[0,'rgba(255,250,225,0)'],[.4,'rgba(255,248,220,.95)'],[1,'rgba(255,240,200,.5)']]);c.fill(F3.p);
 c.save();c.translate(BX,BY-2);c.scale(1,.55);c.scale(1.6,1.6);var gb=c.createRadialGradient(0,0,0,0,0,9);gb.addColorStop(0,'rgba(70,120,255,.0)');gb.addColorStop(.5,'rgba(80,130,255,.55)');gb.addColorStop(1,'rgba(60,90,255,0)');c.fillStyle=gb;c.beginPath();c.arc(0,0,9,0,7);c.fill();c.restore();
 c.globalCompositeOperation='source-over';c.strokeStyle='rgba(30,18,12,.9)';c.lineWidth=2.4;c.beginPath();c.moveTo(BX,BY+7);c.lineTo(BX+.8,BY-2);c.stroke();rg(c,BX+.8,BY-2,3.4,'255,120,40',.9);
 /* reflexo da chama no vidro */
 c.globalCompositeOperation='lighter';c.save();c.translate(172,0);c.scale(.2,1);c.translate(-BX,0);c.globalAlpha=.32*I;c.fillStyle='rgba(255,190,90,1)';c.fill(F2.p);c.restore();
 var g1=lg(134,212,[[0,'rgba(255,200,130,0)'],[.5,'rgba(255,200,130,'+(.28*I)+')'],[1,'rgba(255,200,130,0)']]);c.fillStyle=g1;c.fillRect(78,136,4,74);c.fillRect(176,138,2.6,70);
 c.restore();
 /* luz quente sob a tampa e no colar */
 c.globalCompositeOperation='lighter';el(c,128,135,50,5,'255,170,80',.4*I);el(c,128,212,52,4,'255,170,80',.28*I);
 /* faiscas raras que escapam pela tampa */
 if(t>proxF&&!RM){faiscas.push({x:BX+R(-6,6),y:50,vx:R(-4,4),vy:-R(14,22),t:0,v:R(1.6,2.4)});proxF=t+R(5,13)}
 for(var i=faiscas.length-1;i>=0;i--){var s=faiscas[i];s.t+=dt;if(s.t>s.v){faiscas.splice(i,1);continue}s.vx+=vn(t*3+i)*20*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;var a=1-s.t/s.v;
  rg(c,s.x,s.y,6,'255,150,50',.45*a);c.fillStyle='rgba(255,230,170,'+a+')';c.beginPath();c.arc(s.x,s.y,1.3,0,7);c.fill()}
 c.globalCompositeOperation='source-over';
 if(t-ultTxt>.06){ultTxt=t;var v=(I-.86)/.3;if(luz)luz.style.opacity=(.7+v*.6).toFixed(3);(link||box).style.setProperty('--fl',cl(.5+v*1.4).toFixed(3))}
}
API.faisca=function(){proxF=0};var go=loop(frame),pronto=false,visivel=false;
function iniciar(){if(RM)return;medir();box.classList.add('cm-viva');pronto=true;go(visivel)}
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
