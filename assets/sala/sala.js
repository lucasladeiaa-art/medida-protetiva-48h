/* Salas da Rede: ferramentas de prova por área. Tudo roda no aparelho; nenhum arquivo é enviado. */
var reduz=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var d=document,w=window;
var GV=null;function gv(){if(!GV)GV=import(new URL('/assets/home/gaveta.js?v=20261214d',location.href).href).catch(function(e){GV=null;throw e});return GV}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function dois(n){return String(n).padStart(2,'0')}
function dataBR(dt){return dois(dt.getDate())+'/'+dois(dt.getMonth()+1)+'/'+dt.getFullYear()+' '+dois(dt.getHours())+':'+dois(dt.getMinutes())}
function hoje(){var t=new Date();return t.getFullYear()+'-'+dois(t.getMonth()+1)+'-'+dois(t.getDate())}
function inApp(){var ua=navigator.userAgent||'';if(/Instagram/i.test(ua))return 'Instagram';if(/FBAN|FBAV|FB_IAB/i.test(ua))return 'Facebook';return ''}
var urls=[];
/* Saída igual em todas as ferramentas: compartilhar (quando o aparelho deixa), baixar e abrir. */
function salva(bl,nome,tipo,saida,st){
 urls.forEach(function(u){URL.revokeObjectURL(u)});urls=[];var url=URL.createObjectURL(bl);urls.push(url);setTimeout(function(){URL.revokeObjectURL(url)},60000);
 var file=null;try{file=new File([bl],nome,{type:tipo,lastModified:Date.now()})}catch(e){}
 var pode=false;try{pode=!!(file&&navigator.canShare&&navigator.canShare({files:[file]}))}catch(e){}
 var app=inApp(),h='';
 if(app)h+='<p class="aviso-ig">No navegador do '+app+' o download pode não funcionar. Toque em ⋮ e escolha “Abrir no navegador”.</p>';
 h+='<div class="bt-row">'+(pode?'<button type="button" class="bt bt-pri" data-share>Compartilhar ou salvar</button>':'')+'<a class="bt '+(pode?'bt-sec':'bt-pri')+'" download="'+esc(nome)+'" href="'+url+'">Baixar</a><a class="bt bt-sec" href="'+url+'" target="_blank" rel="noopener">Abrir</a></div>';
 saida.innerHTML=h;saida.hidden=false;
 var sb=saida.querySelector('[data-share]');if(sb)sb.addEventListener('click',function(){navigator.share({files:[file],title:nome}).catch(function(e){if(e&&e.name!=='AbortError'&&st)st.textContent='Não deu para compartilhar. Tente baixar ou abrir.'})});
 saida.scrollIntoView({block:'nearest',behavior:'smooth'});
}
function latin(s){return String(s).replace(/[^\u0009\u000A\u0020-\u00FF\u2013\u2014\u2018\u2019\u201C\u201D\u2022\u2026]/g,'?')}
function pdfLib(){return gv().then(function(m){return m.carregaPdfLib()})}
/* Escreve linhas de texto num PDF A4, quebrando no limite da página. */
function pdfTexto(titulo,linhas){return pdfLib().then(function(L){return L.PDFDocument.create().then(function(doc){return Promise.all([doc.embedFont(L.StandardFonts.Helvetica),doc.embedFont(L.StandardFonts.HelveticaBold)]).then(function(f){
 var A4=[595.28,841.89],M=48,y=0,p=null,fn=f[0],fb=f[1];
 function nova(){p=doc.addPage(A4);y=A4[1]-M}
 function linha(t,sz,b,cor){var font=b?fb:fn,max=A4[0]-2*M,pal=latin(t).split(' '),at='';function sai(x){if(y<M+sz){nova()}p.drawText(x,{x:M,y:y-sz,size:sz,font:font,color:cor||L.rgb(.1,.1,.12)});y-=sz*1.45}
  pal.forEach(function(q){var t2=at?at+' '+q:q;if(font.widthOfTextAtSize(t2,sz)>max&&at){sai(at);at=q}else at=t2});sai(at)}
 nova();linha(titulo,16,true);y-=6;
 linhas.forEach(function(l){if(l===''){y-=8;return}if(typeof l==='string')linha(l,11.5,false);else linha(l.t,l.sz||11.5,l.b,l.c&&L.rgb(l.c[0],l.c[1],l.c[2]))});
 y-=10;linha('Gerado no próprio aparelho em lucasladeia.com.br em '+dataBR(new Date())+'. Nenhum dado foi enviado.',9,false,L.rgb(.4,.4,.45));
 doc.setTitle(titulo);doc.setProducer('lucasladeia.com.br, gerado no aparelho');return doc.save()})})}).then(function(b){return new Blob([b],{type:'application/pdf'})})}

/* 1. Prints e fotos num PDF: reaproveita a ferramenta já usada na página inicial. */
function fPdf(el){gv().then(function(m){return m.carregaCss().then(function(){m.ferramentaPdf(el)})}).catch(function(){var a=el.querySelector('[data-cx]');if(a)a.hidden=false})}

/* 2. Linha do tempo dos fatos */
function fLinha(el){
 var itens=[],lista=el.querySelector('.lt'),dt=el.querySelector('[name=data]'),hr=el.querySelector('[name=hora]'),tx=el.querySelector('[name=fato]'),pv=el.querySelector('[name=prova]'),st=el.querySelector('.st'),saida=el.querySelector('.saida'),bts=el.querySelector('[data-acoes]'),tit=el.getAttribute('data-titulo')||'Linha do tempo dos fatos';
 dt.value=hoje();
 [].forEach.call(el.querySelectorAll('.chips button'),function(b){b.addEventListener('click',function(){tx.value=b.textContent+': ';tx.focus();tx.setSelectionRange(tx.value.length,tx.value.length)})});
 function ordena(){itens.sort(function(a,b){return (a.d+a.h)<(b.d+b.h)?-1:1})}
 function fmt(i){var p=i.d.split('-');return p[2]+'/'+p[1]+'/'+p[0]+(i.h?' '+i.h:'')}
 function desenha(){ordena();lista.innerHTML=itens.map(function(i,k){return '<li><time>'+esc(fmt(i))+'</time><span>'+esc(i.t)+(i.p?'<br><small>Prova: '+esc(i.p)+'</small>':'')+'</span><button type="button" data-k="'+k+'" aria-label="Tirar este fato">✕</button></li>'}).join('');bts.hidden=!itens.length;saida.hidden=true;
  [].forEach.call(lista.querySelectorAll('button'),function(b){b.addEventListener('click',function(){itens.splice(+b.dataset.k,1);desenha()})})}
 el.querySelector('[data-add]').addEventListener('click',function(){if(!dt.value||!tx.value.trim()){st.textContent='Preencha a data e o que aconteceu.';return}itens.push({d:dt.value,h:hr.value,t:tx.value.trim(),p:pv.value.trim()});tx.value='';pv.value='';hr.value='';st.textContent=itens.length+(itens.length>1?' fatos na linha do tempo.':' fato na linha do tempo.');desenha()});
 function texto(){return itens.map(function(i){return fmt(i)+' · '+i.t+(i.p?' (prova: '+i.p+')':'')})}
 el.querySelector('[data-pdf]').addEventListener('click',function(e){var b=e.currentTarget;b.disabled=true;st.textContent='Montando o PDF no seu aparelho…';
  var ls=[];itens.forEach(function(i){ls.push({t:fmt(i),b:true,sz:11.5});ls.push(i.t);if(i.p)ls.push({t:'Prova: '+i.p,sz:10.5,c:[.35,.35,.4]});ls.push('')});
  pdfTexto(tit,ls).then(function(bl){st.textContent='Pronto.';salva(bl,'linha-do-tempo-'+hoje()+'.pdf','application/pdf',saida,st)}).catch(function(){st.textContent='Não deu certo agora. Use “Copiar o texto”.'}).then(function(){b.disabled=false})});
 el.querySelector('[data-copia]').addEventListener('click',function(e){var b=e.currentTarget,t=tit+'\n\n'+texto().join('\n');(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){b.textContent='Texto copiado';setTimeout(function(){b.textContent='Copiar o texto'},2200)}).catch(function(){st.textContent='Não deu para copiar neste navegador.'})});
}

/* 3. Impressão digital (hash SHA-256) do arquivo */
function fHash(el){
 var inp=el.querySelector('input[type=file]'),out=el.querySelector('.res'),st=el.querySelector('.st'),saida=el.querySelector('.saida');
 inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];if(!f)return;out.hidden=true;saida.hidden=true;
  if(!(w.crypto&&crypto.subtle)){st.textContent='Este navegador não calcula o hash. Abra a página no Chrome ou no Safari.';return}
  if(f.size>524288000){st.textContent='Arquivo acima de 500 MB: use o computador.';return}
  st.textContent='Calculando no seu aparelho…';
  f.arrayBuffer().then(function(b){return crypto.subtle.digest('SHA-256',b)}).then(function(h){var hex=[].map.call(new Uint8Array(h),function(x){return x.toString(16).padStart(2,'0')}).join(''),agora=new Date(),mod=f.lastModified?new Date(f.lastModified):null;
   out.innerHTML='<p><b>'+esc(f.name)+'</b><br>'+(f.size/1048576).toLocaleString('pt-BR',{maximumFractionDigits:2})+' MB</p><code class="hash">'+hex+'</code>';out.hidden=false;st.textContent='Pronto. Guarde o arquivo original sem editar e este relatório junto.';
   var rel=['Relatório de integridade (SHA-256)','','Arquivo: '+f.name,'Tamanho: '+f.size+' bytes',(mod?'Última modificação registrada no aparelho: '+dataBR(mod):''),'Hash SHA-256: '+hex,'Calculado em: '+dataBR(agora),'','Calculado no próprio aparelho em lucasladeia.com.br. O arquivo não foi enviado.','Se o arquivo mudar um único bit, o hash muda por inteiro.'].filter(function(x,i){return x!==''||i>0}).join('\n');
   salva(new Blob([rel],{type:'text/plain;charset=utf-8'}),'hash-'+f.name.replace(/[^\w.-]+/g,'_')+'.txt','text/plain',saida,st)}).catch(function(){st.textContent='Não deu para ler este arquivo aqui. Tente no computador.'})})
}

/* 4. Foto com data e hora visíveis (painel, balcão, comprovante) */
function fFoto(el){
 var inp=el.querySelector('input[type=file]'),st=el.querySelector('.st'),saida=el.querySelector('.saida'),prev=el.querySelector('.prev');
 inp.addEventListener('change',function(){var f=inp.files&&inp.files[0];if(!f)return;st.textContent='Preparando a foto…';saida.hidden=true;
  var url=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,2200/Math.max(im.naturalWidth,im.naturalHeight)),W=Math.round(im.naturalWidth*k),H=Math.round(im.naturalHeight*k),barra=Math.max(64,Math.round(W*.075)),c=d.createElement('canvas');c.width=W;c.height=H+barra;var x=c.getContext('2d');
   x.drawImage(im,0,0,W,H);x.fillStyle='#0B0B0C';x.fillRect(0,H,W,barra);x.fillStyle='#FFC23D';x.fillRect(0,H,W,Math.max(3,barra*.05));
   var quando=f.lastModified?new Date(f.lastModified):new Date(),fs=Math.round(barra*.34);x.font='700 '+fs+'px ui-monospace,Menlo,Consolas,monospace';x.fillStyle='#FFFFFF';x.textBaseline='middle';
   x.fillText('FOTO: '+dataBR(quando),Math.round(barra*.3),H+barra*.4);x.font='500 '+Math.round(fs*.62)+'px system-ui,sans-serif';x.fillStyle='rgba(255,255,255,.75)';x.fillText('Hora registrada pelo aparelho · marcado em lucasladeia.com.br',Math.round(barra*.3),H+barra*.76);
   URL.revokeObjectURL(url);
   c.toBlob(function(bl){if(!bl){st.textContent='Não deu certo com esta foto.';return}prev.innerHTML='';var pi=new Image();pi.alt='Foto com a data e a hora na faixa de baixo';pi.src=URL.createObjectURL(bl);prev.appendChild(pi);prev.hidden=false;
    st.textContent='Pronto. Guarde também a foto original: é ela que traz a hora gravada pela câmera.';salva(bl,'foto-com-hora-'+hoje()+'.jpg','image/jpeg',saida,st)},'image/jpeg',.88)};
  im.onerror=function(){st.textContent='Não deu para abrir esta imagem aqui.'};im.src=url})
}

var MAP={pdf:fPdf,linha:fLinha,hash:fHash,foto:fFoto};
[].forEach.call(d.querySelectorAll('[data-tool]'),function(el){var det=el.closest('details'),f=MAP[el.dataset.tool],ok=false;function liga(){if(ok)return;ok=true;f(el)}
 if(det&&!det.open)det.addEventListener('toggle',function(){if(det.open)liga()});else liga()});
/* Falar com o advogado: 3 perguntas e depois o WhatsApp */
[].forEach.call(d.querySelectorAll('[data-falar]'),function(b){b.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();var h=b.getAttribute('href');gv().then(function(m){return m.triagem()}).catch(function(){if(h)location.href=h})})});
['touchstart','pointerdown','scroll'].forEach(function(ev){w.addEventListener(ev,function(){gv().catch(function(){})},{once:true,passive:true})});
/* topo sólido, trilha que acompanha a leitura, revelar ao rolar */
var topo=d.querySelector('.s-top');function t(){if(topo)topo.classList.toggle('solido',w.scrollY>40)}w.addEventListener('scroll',t,{passive:true});t();
if('IntersectionObserver' in w){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('vista');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});[].forEach.call(d.querySelectorAll('.revela'),function(n){io.observe(n)});
 var tl=[].slice.call(d.querySelectorAll('.s-trilha a'));var io2=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){tl.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id?'true':'false')})}})},{rootMargin:'-45% 0px -50% 0px'});tl.forEach(function(a){var s=d.querySelector(a.getAttribute('href'));if(s)io2.observe(s)})}
else[].forEach.call(d.querySelectorAll('.revela'),function(n){n.classList.add('vista')});


/* Botão do topo: um toque abre a escolha de arquivos (prints e fotos viram PDF). */
[].forEach.call(d.querySelectorAll('[data-abre-arquivos]'),function(b){b.addEventListener('click',function(e){var inp=d.getElementById('gv-img');if(!inp)return;e.preventDefault();var det=inp.closest('details');if(det&&!det.open){det.open=true}
 try{inp.click()}catch(x){}var alvo=det||inp;setTimeout(function(){alvo.scrollIntoView({block:'start',behavior:'smooth'})},250)})});
/* Círculos de urgência: sequência curta em tela cheia, com a cena da área ao fundo. Cada sequência tem link direto: #slug ou ?s=slug (os parâmetros UTM são preservados). */
var HJ=d.getElementById('historias'),HS=[];try{HS=HJ?JSON.parse(HJ.textContent):[]}catch(e){HS=[]}
var VK='rp-sala-vistos',vistos=[];try{vistos=JSON.parse(localStorage.getItem(VK)||'[]')}catch(e){}
function marca(id){if(vistos.indexOf(id)<0){vistos.push(id);try{localStorage.setItem(VK,JSON.stringify(vistos))}catch(e){}}}
var area=(d.body.className.match(/sala-(\w+)/)||[])[1]||'';
var CENA={prot:'prot2',crim:'crim2',fam:'fam',ter:'term'}[area]||area;
var ABERTO=null;
function vibra(ms){try{if(navigator.vibrate&&!reduz)navigator.vibrate(ms||10)}catch(e){}}
function slugDe(t){return String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
HS.forEach(function(h){if(!h.id)h.id=slugDe(h.r)});
function achaHist(s){if(!s)return -1;s=slugDe(s);for(var k=0;k<HS.length;k++){if(HS[k].id===s)return k}return -1}
function pedido(){var q='';try{q=new URLSearchParams(location.search).get('s')||''}catch(e){}if(!q&&location.hash.length>1){try{q=decodeURIComponent(location.hash.slice(1))}catch(e){q=location.hash.slice(1)}}return q}
function comOrigem(href,tipo,slug){try{var u=new URL(href,location.href);if(u.origin!==location.origin&&u.hostname!=='consumidor.lucasladeia.com.br')return href;var atual=new URLSearchParams(location.search);atual.forEach(function(v,k){if(/^utm_/i.test(k)&&!u.searchParams.has(k))u.searchParams.set(k,v)});u.searchParams.set('o',(area||'rede')+'-'+tipo+(slug?'-'+slug:''));if(u.origin===location.origin)return u.pathname+u.search+u.hash;return u.href}catch(e){return href}}
function linkDireto(id){return location.pathname+location.search+'#'+id}
[].forEach.call(d.querySelectorAll('[data-hist]'),function(b){var n=+b.dataset.hist,h=HS[n];if(!h)return;var id=area+n;if(vistos.indexOf(id)>=0)b.classList.add('visto');
 var a=d.createElement('a');a.href=location.pathname+(location.search?location.search+'&':'?')+'o='+area+'-circulo-'+h.id+'#'+h.id;a.dataset.o=area+'-circulo-'+h.id;a.className=b.className;for(var k=0;k<b.attributes.length;k++){var at=b.attributes[k];if(at.name!=='class')a.setAttribute(at.name,at.value)}while(b.firstChild)a.appendChild(b.firstChild);b.parentNode.replaceChild(a,b);
 a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();vibra(10);abreHist(n,a,true)})});
var aero=d.querySelector('[data-aeroporto]');if(aero)aero.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;var n=achaHist('voo-atrasado');if(n<0)return;e.preventDefault();vibra(10);abreHist(n,aero,true)});
[].forEach.call(d.querySelectorAll('.s-lado a[href*="#"]'),function(a){a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey)return;var n=achaHist(a.getAttribute('href').split('#')[1]);if(n<0)return;e.preventDefault();vibra(10);var b=d.querySelector('.s-circ a[data-hist="'+n+'"]');abreHist(n,b||a,true)})});

function leiInfo(p,f){var arts=[],re=/\barts?\.\s*(\d[\d\.]*[º°]?(?:-[A-Z])?)/g,m;while((m=re.exec(p))){var extra=p.slice(m.index+m[0].length).match(/^(,\s*(?:[IVXLC]+|§\s*\d+º?|inciso\s+[IVXLC]+))+/);arts.push(m[0]+(extra?extra[0]:''))}
 var nomes=((f||[]).map(function(x){return x[0]}).join(' ')+' '+p),lei='';
 if(/Maria da Penha|11\.340/.test(nomes))lei='Lei Maria da Penha';
 else if(/Constitui/.test(nomes)&&/Processo Penal/.test(nomes))lei='Constituição Federal e Código de Processo Penal';
 else if(/Processo Penal/.test(nomes))lei='Código de Processo Penal';
 else if(/ANAC/.test(nomes))lei='Resolução ANAC nº 400/2016';
 else if(/C[óo]digo Civil/.test(nomes))lei='Código Civil';
 else if(f&&f.length)lei=f[0][0];
 return {arts:arts,lei:lei}}
function quem(){return '<div class="s-quem"><img src="/assets/sala/av-'+area+'.webp" width="44" height="44" alt=""><span><b>Lucas Brito Ladeia</b><small>Advogado · OAB/MA 16.091</small></span></div>'}

function abreHist(n,origem,mudaUrl){if(ABERTO)ABERTO(true);var h=HS[n];if(!h)return;var i=0,tm=0,volta=origem,antes=location.href,ov=d.createElement('div');ov.className='s-hist';ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label',h.r);
 ov.innerHTML='<div class="s-hbg" aria-hidden="true" style="background-image:url(/img/cenas/'+CENA+'-v.webp)"></div><div class="s-hb">'+h.s.map(function(){return '<i><b></b></i>'}).join('')+'</div><div class="s-hh"><p>'+esc(h.r)+'</p><button class="s-hx" type="button" aria-label="Fechar">✕</button></div><button class="s-hn ant" type="button" aria-label="Anterior"></button><button class="s-hn prox" type="button" aria-label="Próximo"></button><div class="s-hc" aria-live="polite"></div><p class="s-toque" aria-hidden="true"><span>Toque para avançar</span><i>›</i></p>';
 d.body.appendChild(ov);d.body.classList.add('s-hist-aberta');d.documentElement.style.overflow='hidden';requestAnimationFrame(function(){ov.classList.add('vivo')});
 if(mudaUrl){try{history.replaceState(history.state,'',linkDireto(h.id))}catch(e){}}
 var c=ov.querySelector('.s-hc'),bars=[].slice.call(ov.querySelectorAll('.s-hb i')),dica=ov.querySelector('.s-toque');
 function fonte(f){return f&&f.length?'<p class="s-fontes">Fonte: '+f.map(function(x){return '<a href="'+x[1]+'" target="_blank" rel="noopener">'+esc(x[0])+'</a>'}).join(' · ')+'</p>':''}
 function mostra(dir){clearTimeout(tm);var s=h.s[i],x='';
  if(i===0&&!s.fim)x+=quem();
  x+='<p class="k">'+esc(s.k)+'</p>';
  if(s.q)x+='<h2>'+esc(s.q)+'</h2>';
  if(s.lei&&s.lei.length){x+='<div class="s-leis">'+s.lei.map(function(t){var L=leiInfo(t,s.f);return '<div class="s-lei"><div class="s-lei-topo">'+(L.arts.length?'<b class="s-lei-n">'+L.arts.map(esc).join(' · ')+'</b>':'')+'</div><p class="t">'+esc(t)+'</p></div>'}).join('')+'</div>';var LF=leiInfo(s.lei.join(' '),s.f);if(LF.lei)x+='<p class="s-lei-nome">'+esc(LF.lei)+'</p>'}
  else if(s.p&&s.k==='O que diz a lei'){var L=leiInfo(s.p,s.f);
   x+='<div class="s-lei"><div class="s-lei-topo">'+(L.arts.length?'<b class="s-lei-n">'+L.arts.map(esc).join(' · ')+'</b>':'')+(L.lei?'<span class="s-lei-l">'+esc(L.lei)+'</span>':'')+'</div><p class="t">'+esc(s.p)+'</p></div>'}
  else if(s.p)x+='<p class="t">'+esc(s.p)+'</p>';
  if(s.l)x+='<ol class="s-pz">'+s.l.map(function(t,k){return '<li style="--k:'+k+'"><b>'+(k+1)+'</b><span>'+esc(t)+'</span></li>'}).join('')+'</ol>';
  if(s.tel)x+='<div class="s-tel"><a href="tel:190">Ligar 190</a><a href="tel:180">Ligar 180</a></div>';
  if(s.f)x+=fonte(s.f);
  if(s.fim)x+='<h2>'+esc(s.t)+'</h2><div class="s-fimbt"><a class="bt bt-pri" href="/#provas" data-h-provas><b>Organizar minhas provas</b><small>Prints de WhatsApp, fotos e vídeos</small></a><a class="bt bt-sec" href="'+comOrigem(s.href,'story',h.id)+'">Ler o artigo completo</a></div>';
  c.innerHTML=x;c.classList.remove('av','vt');void c.offsetWidth;if(dir)c.classList.add(dir<0?'vt':'av');
  dica.hidden=!!s.fim;
  bars.forEach(function(b,k){b.className=k<i?'on':(k===i&&!s.fim&&!reduz?'agora':(k===i?'on':''))});
  if(!s.fim&&!reduz)tm=setTimeout(function(){prox()},9000);
  var hf=c.querySelector('[data-h-falar]');if(hf)hf.addEventListener('click',function(){fecha();gv().then(function(m){m.triagem()}).catch(function(){location.href='/#contato'})});
  var hp=c.querySelector('[data-h-provas]');if(hp)hp.addEventListener('click',function(){fecha()});
  if(s.fim)marca(area+n),volta&&volta.classList&&volta.classList.add('visto')}
 function prox(){if(i<h.s.length-1){i++;mostra(1)}}
 function ant(){if(i>0){i--;mostra(-1)}}
 function voltaUrl(){if(!mudaUrl)return;try{history.replaceState(history.state,'',antes.replace(location.origin,''))}catch(e){}}
 function fecha(semUrl){clearTimeout(tm);d.removeEventListener('keydown',tecla);w.removeEventListener('popstate',voltou);ov.classList.remove('vivo');ov.classList.add('saindo');d.body.classList.remove('s-hist-aberta');d.documentElement.style.overflow='';ABERTO=null;if(!semUrl)voltaUrl();setTimeout(function(){ov.remove();if(volta&&volta.focus)volta.focus({preventScroll:true})},reduz?0:260)}
 function voltou(){fecha(true)}
 function tecla(e){if(e.key==='Escape')fecha();else if(e.key==='ArrowRight')prox();else if(e.key==='ArrowLeft')ant()}
 ABERTO=fecha;
 d.addEventListener('keydown',tecla);w.addEventListener('popstate',voltou);ov.querySelector('.s-hx').addEventListener('click',function(){fecha()});ov.querySelector('.s-hn.prox').addEventListener('click',function(){vibra(8);prox()});ov.querySelector('.s-hn.ant').addEventListener('click',function(){vibra(8);ant()});
 var x0=null;ov.addEventListener('touchstart',function(e){x0=e.touches[0].clientY},{passive:true});ov.addEventListener('touchend',function(e){if(x0!=null&&e.changedTouches[0].clientY-x0>90)fecha();x0=null},{passive:true});
 mostra();ov.querySelector('.s-hx').focus({preventScroll:true})}
function destaca(n){[].forEach.call(d.querySelectorAll('.s-circ a'),function(a){a.classList.remove('s-destacado');a.removeAttribute('aria-current')});var b=d.querySelector('.s-circ a[data-hist="'+n+'"]');if(!b)return;b.classList.add('s-destacado');b.setAttribute('aria-current','true');try{b.scrollIntoView({inline:'center',block:'nearest',behavior:reduz?'auto':'smooth'})}catch(e){}}
var SO_DESTACA=false;try{SO_DESTACA=!!new URLSearchParams(location.search).get('s')&&location.hash.length<2}catch(e){}
function abrePedido(){var n=achaHist(pedido());if(n<0)return;destaca(n);if(SO_DESTACA){SO_DESTACA=false;return}var b=d.querySelector('.s-circ a[data-hist="'+n+'"]');abreHist(n,b,false)}
abrePedido();
(function(){var c=d.querySelector('.s-circ');if(!c)return;function cue(){var mais=c.scrollWidth-c.clientWidth-c.scrollLeft>6;c.classList.toggle('s-rola',mais)}c.addEventListener('scroll',cue,{passive:true});w.addEventListener('resize',cue);if(d.fonts&&d.fonts.ready)d.fonts.ready.then(cue);cue()})();
/* Origem do toque: cada círculo, botão e card leva sala + tipo + situação, sem apagar UTM. */
(function(){
 function marcaLinks(){
  [].forEach.call(d.querySelectorAll('.s-acoes a,.s-lado a,.s-aero'),function(a){var tipo=a.matches('.s-aero')?'atalho':(a.matches('.s-lado a')?'entrada':'botao');var slug=a.matches('.s-lado a,.s-aero')?slugDe((a.getAttribute('href').split('#')[1]||a.textContent)):'';a.href=comOrigem(a.getAttribute('href'),tipo,slug)});
  [].forEach.call(d.querySelectorAll('a.s-card'),function(a){var slug=slugDe((a.getAttribute('href').split('/').pop()||'').replace(/\.html$/,''));a.href=comOrigem(a.getAttribute('href'),'card',slug)})}
 marcaLinks();
})();
/* Selos dos cards: artigo completo, diferente do círculo de urgência. */
(function(){
 var LEI={prot:'Lei Maria da Penha',crim:'Processo penal',fam:'Família',ter:'Consumidor'};
 [].forEach.call(d.querySelectorAll('a.s-card'),function(a){
  if(a.querySelector('.s-selo-card'))return;
  var meta=a.querySelector('.s-cm'),selo=d.createElement('span');selo.className='s-selo-card';
  var dt=a.getAttribute('data-data');selo.innerHTML='<b>Artigo completo</b><span>'+(LEI[area]||'Artigo')+'</span>'+(dt?'<span>'+esc(dt)+'</span>':'')+(meta?'<span>'+esc(meta.textContent)+'</span>':'');
  a.insertBefore(selo,a.firstChild);if(meta)meta.hidden=true});
})();
w.addEventListener('hashchange',function(){if(!ABERTO)abrePedido()});

/* Vida e profundidade: brilho que acompanha o toque, microvibração e paralaxe leve. */
(function(){
 var alvos='.s-card,.s-acao,.s-anel,.destaque,.porta';
 d.addEventListener('pointerdown',function(e){var t=e.target.closest&&e.target.closest(alvos);if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--tx',Math.round(e.clientX-r.left)+'px');t.style.setProperty('--ty',Math.round(e.clientY-r.top)+'px');t.classList.add('tocado');if(!t.closest('.s-circ'))vibra(9)},{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){d.addEventListener(ev,function(e){[].forEach.call(d.querySelectorAll('.tocado'),function(t){if(ev!=='pointerleave'||t===e.target||t.contains(e.target))t.classList.remove('tocado')})},{passive:true})});
 if(reduz)return;
 var raiz=d.documentElement,px=0,py=0,raf=0;
 function aplica(){raf=0;raiz.style.setProperty('--plx',px.toFixed(3));raiz.style.setProperty('--ply',py.toFixed(3))}
 function agenda(){if(!raf)raf=requestAnimationFrame(aplica)}
 var teveOrient=false;
 w.addEventListener('deviceorientation',function(e){if(e.gamma==null)return;teveOrient=true;px=Math.max(-1,Math.min(1,e.gamma/25));py=Math.max(-1,Math.min(1,((e.beta||45)-45)/25));agenda()},{passive:true});
 w.addEventListener('pointermove',function(e){if(teveOrient)return;px=(e.clientX/w.innerWidth-.5)*2;py=(e.clientY/w.innerHeight-.5)*2;agenda()},{passive:true});
 var els=[].slice.call(d.querySelectorAll('.s-card,.destaque'));
 function rolagem(){var vh=w.innerHeight;els.forEach(function(el){var r=el.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var k=((r.top+r.height/2)-vh/2)/vh;el.style.setProperty('--sy',k.toFixed(3))})}
 w.addEventListener('scroll',function(){requestAnimationFrame(rolagem)},{passive:true});rolagem();
})();

/* Lamparina do botão "Entender o meu caso": cresce e brilha ao toque, com vibração curta. */
(function(){var b=d.querySelector('.s-acao-lamp');if(!b)return;
 function on(){b.classList.add('acesa');vibra(10)}
 function off(){b.classList.remove('acesa')}
 b.addEventListener('pointerdown',on,{passive:true});
 ['pointerup','pointercancel','pointerleave'].forEach(function(ev){b.addEventListener(ev,off,{passive:true})});
})();
