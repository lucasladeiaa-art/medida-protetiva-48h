/* Caixa de Ferramentas · Rede de Proteção. Tudo roda no navegador; nenhum arquivo é enviado. */
(function(){
'use strict';
var d=document,W=window;
var BASE=new URL('vendor/',d.currentScript?d.currentScript.src:location.href).href;
function $(id){return d.getElementById(id)}

/* ---------- carregamento sob demanda ---------- */
var cache={};
function script(src){
  if(cache[src])return cache[src];
  cache[src]=new Promise(function(ok,falha){
    var s=d.createElement('script');s.src=src;s.async=true;
    s.onload=function(){ok()};s.onerror=function(){delete cache[src];falha(new Error('Não foi possível carregar a ferramenta. Confira a conexão e tente de novo.'))};
    d.head.appendChild(s);
  });
  return cache[src];
}
function pdfLib(){return script(BASE+'pdf-lib.min.js').then(function(){return W.PDFLib})}
function jsZip(){return script(BASE+'jszip.min.js').then(function(){return W.JSZip})}
function pdfJs(){return script(BASE+'pdfjs/pdf.min.js').then(function(){var p=W.pdfjsLib;p.GlobalWorkerOptions.workerSrc=BASE+'pdfjs/pdf.worker.min.js';return p})}

/* ---------- utilidades ---------- */
function tam(b){
  if(b<1024)return b+' bytes';
  var u=['KB','MB','GB'],i=-1;do{b/=1024;i++}while(b>=1024&&i<2);
  return b.toLocaleString('pt-BR',{maximumFractionDigits:b<10?2:1})+' '+u[i];
}
function p2(n){return(n<10?'0':'')+n}
function hojeISO(dt){dt=dt||new Date();return dt.getFullYear()+'-'+p2(dt.getMonth()+1)+'-'+p2(dt.getDate())}
function dataHora(dt){return dt.toLocaleString('pt-BR',{dateStyle:'short',timeStyle:'medium'})}
function fuso(){try{return Intl.DateTimeFormat().resolvedOptions().timeZone||''}catch(e){return''}}
function limpa(t){
  return String(t||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'').slice(0,40);
}
function ext(nome){var m=/\.([a-z0-9]{1,6})$/i.exec(nome||'');return m?m[1].toLowerCase():''}
function baixa(blob,nome){
  var u=URL.createObjectURL(blob),a=d.createElement('a');
  a.href=u;a.download=nome;a.rel='noopener';d.body.appendChild(a);a.click();a.remove();
  setTimeout(function(){URL.revokeObjectURL(u)},60000);
}
function st(el,txt,tipo){el.textContent=txt||'';el.className='estado'+(tipo?' '+tipo:'')}
function barra(el,f){if(f==null){el.classList.remove('on');return}el.classList.add('on');el.firstElementChild.style.width=Math.max(0,Math.min(100,f*100)).toFixed(1)+'%'}
function erroMsg(e){return(e&&e.message)?e.message:'Algo deu errado. Tente de novo.'}
function el(tag,cls,txt){var n=d.createElement(tag);if(cls)n.className=cls;if(txt!=null)n.textContent=txt;return n}
function botao(txt,rot,fn){var b=el('button',null,txt);b.type='button';b.setAttribute('aria-label',rot);b.addEventListener('click',fn);return b}
function moveItem(arr,i,dlt){var j=i+dlt;if(j<0||j>=arr.length)return false;var t=arr[i];arr[i]=arr[j];arr[j]=t;return true}
function intervalos(txt,max){
  txt=(txt||'').trim();if(!txt){var all=[];for(var i=0;i<max;i++)all.push(i);return all}
  var out=[],partes=txt.split(/[,;\s]+/);
  partes.forEach(function(p){
    if(!p)return;var m=/^(\d+)(?:-(\d+))?$/.exec(p);
    if(!m)throw new Error('Não entendi "'+p+'". Use números e intervalos, como 1-3, 5.');
    var a=+m[1],b=m[2]?+m[2]:a;
    if(a<1||b<1||a>max||b>max)throw new Error('A página '+(a>max?a:b)+' não existe. O documento tem '+max+' páginas.');
    var passo=a<=b?1:-1;for(var k=a;k!==b+passo;k+=passo)out.push(k-1);
  });
  return out;
}
/* texto seguro para as fontes padrão do PDF (WinAnsi) */
function winAnsi(t){
  return String(t).replace(/[\u2018\u2019]/g,"'").replace(/[\u201C\u201D]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/[\t\r]/g,' ')
    .replace(/[^\n\x20-\x7E\xA0-\xFF]/g,'?');
}
function quebra(txt,font,size,larg){
  var linhas=[];
  winAnsi(txt).split('\n').forEach(function(par){
    var pal=par.split(' '),l='';
    pal.forEach(function(w){
      var t=l?l+' '+w:w;
      if(font.widthOfTextAtSize(t,size)<=larg){l=t;return}
      if(l)linhas.push(l);
      while(font.widthOfTextAtSize(w,size)>larg){var k=w.length;while(k>1&&font.widthOfTextAtSize(w.slice(0,k),size)>larg)k--;linhas.push(w.slice(0,k));w=w.slice(k)}
      l=w;
    });
    linhas.push(l);
  });
  return linhas;
}
/* escritor simples de PDF de texto com paginação */
function Escritor(PL,doc,fontes){
  var A4=[595.28,841.89],M=56,pg,y;
  function nova(){pg=doc.addPage(A4);y=A4[1]-M}
  nova();
  return{
    larg:A4[0]-2*M,
    texto:function(t,o){o=o||{};var f=o.font||fontes.r,s=o.size||11,lh=s*1.4,cor=o.cor||PL.rgb(.1,.1,.14),x=M+(o.ind||0);
      quebra(t,f,s,this.larg-(o.ind||0)).forEach(function(l){if(y-lh<M){nova()}pg.drawText(l,{x:x,y:y-s,size:s,font:f,color:cor});y-=lh});
      y-=(o.depois==null?4:o.depois);},
    linha:function(){if(y-14<M)nova();pg.drawLine({start:{x:M,y:y-6},end:{x:A4[0]-M,y:y-6},thickness:.6,color:PL.rgb(.75,.76,.85)});y-=16},
    espaco:function(n){y-=n;if(y<M)nova()},
    rodape:function(txt){var ps=doc.getPages(),n=ps.length;ps.forEach(function(p,i){p.drawText(winAnsi(txt+'  ·  página '+(i+1)+' de '+n),{x:M,y:28,size:8,font:fontes.r,color:PL.rgb(.45,.46,.55)})})}
  };
}

/* ---------- abrir ferramentas pelos cartões ---------- */
function abre(id,rolar){var x=$(id);if(!x||x.tagName!=='DETAILS')return;x.open=true;if(rolar)x.scrollIntoView({behavior:W.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
[].forEach.call(d.querySelectorAll('[data-abre]'),function(a){a.addEventListener('click',function(e){e.preventDefault();var id=a.getAttribute('data-abre');abre(id,true);try{history.replaceState(null,'','#'+id)}catch(_){}})});
if(location.hash)abre(location.hash.slice(1),true);

/* arrastar e soltar nas áreas de escolha */
[].forEach.call(d.querySelectorAll('.drop'),function(z){
  var inp=z.querySelector('input');
  ['dragenter','dragover'].forEach(function(t){z.addEventListener(t,function(e){e.preventDefault();z.classList.add('sobre')})});
  ['dragleave','drop'].forEach(function(t){z.addEventListener(t,function(){z.classList.remove('sobre')})});
  z.addEventListener('drop',function(e){e.preventDefault();if(!e.dataTransfer||!e.dataTransfer.files.length)return;
    try{inp.files=e.dataTransfer.files}catch(_){}
    inp.dispatchEvent(new CustomEvent('arquivos',{detail:e.dataTransfer.files}));});
});
function aoEscolher(inp,fn){
  inp.addEventListener('change',function(){if(inp.files&&inp.files.length)fn([].slice.call(inp.files));inp.value=''});
  inp.addEventListener('arquivos',function(e){fn([].slice.call(e.detail));inp.value=''});
}

/* ======================================================
   1. Juntar prints e fotos num PDF
   ====================================================== */
(function(){
  var inp=$('p1-in'),lista=$('p1-lista'),go=$('p1-go'),sts=$('p1-st'),bar=$('p1-bar'),itens=[];
  function desenha(){
    lista.textContent='';
    itens.forEach(function(it,i){
      var li=el('li'),im=el('img','th');im.src=it.url;im.alt='';im.width=54;im.height=54;im.loading='lazy';
      var inf=el('div','info');inf.appendChild(el('b',null,(i+1)+'. '+it.f.name));inf.appendChild(el('span',null,tam(it.f.size)));
      var mi=el('div','mini');
      mi.appendChild(botao('↑','Subir '+it.f.name,function(){if(moveItem(itens,i,-1))desenha()}));
      mi.appendChild(botao('↓','Descer '+it.f.name,function(){if(moveItem(itens,i,1))desenha()}));
      mi.appendChild(botao('✕','Tirar '+it.f.name,function(){URL.revokeObjectURL(it.url);itens.splice(i,1);desenha()}));
      li.appendChild(im);li.appendChild(inf);li.appendChild(mi);lista.appendChild(li);
    });
    go.disabled=!itens.length;
    st(sts,itens.length?itens.length+(itens.length>1?' imagens na lista.':' imagem na lista.'):'');
  }
  aoEscolher(inp,function(fs){
    fs.forEach(function(f){if(/^image\//.test(f.type)||/\.(jpe?g|png|webp|gif|bmp|heic|heif|avif)$/i.test(f.name))itens.push({f:f,url:URL.createObjectURL(f)})});
    desenha();
  });
  $('p1-limpar').addEventListener('click',function(){itens.forEach(function(it){URL.revokeObjectURL(it.url)});itens=[];desenha();barra(bar,null)});
  function paraJpeg(it,max){
    return new Promise(function(ok,falha){
      var img=new Image();img.decoding='async';
      img.onload=function(){
        var w=img.naturalWidth,h=img.naturalHeight,s=Math.min(1,max/Math.max(w,h));w=Math.max(1,Math.round(w*s));h=Math.max(1,Math.round(h*s));
        var c=d.createElement('canvas');c.width=w;c.height=h;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);
        c.toBlob(function(b){c.width=c.height=0;if(!b)return falha(new Error('Falha ao preparar '+it.f.name));b.arrayBuffer().then(function(buf){ok({b:new Uint8Array(buf),w:w,h:h})})},'image/jpeg',.85);
      };
      img.onerror=function(){falha(new Error('Não consegui abrir "'+it.f.name+'". Este navegador não lê esse formato (fotos HEIC do iPhone, por exemplo). Tire um print da foto ou converta para JPG e tente de novo.'))};
      img.src=it.url;
    });
  }
  go.addEventListener('click',async function(){
    go.disabled=true;
    try{
      st(sts,'Carregando a ferramenta…');var PL=await pdfLib();
      var doc=await PL.PDFDocument.create(),modo=$('p1-pag').value;
      for(var i=0;i<itens.length;i++){
        st(sts,'Preparando imagem '+(i+1)+' de '+itens.length+'…');barra(bar,i/itens.length);
        var j=await paraJpeg(itens[i],2200),im=await doc.embedJpg(j.b);
        if(modo==='a4'){
          var pw=j.w>j.h?841.89:595.28,ph=j.w>j.h?595.28:841.89,m=28,s=Math.min((pw-2*m)/j.w,(ph-2*m)/j.h),w=j.w*s,h=j.h*s;
          doc.addPage([pw,ph]).drawImage(im,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h});
        }else{
          var k=(j.w>j.h?841.89:595.28)/j.w;var W2=j.w*k,H2=j.h*k;doc.addPage([W2,H2]).drawImage(im,{x:0,y:0,width:W2,height:H2});
        }
      }
      doc.setTitle(winAnsi($('p1-nome').value||'prints'));doc.setProducer('Caixa de Ferramentas · lucasladeia.com.br');
      var bytes=await doc.save();barra(bar,1);
      var nome=(limpa($('p1-nome').value)||'prints')+'_'+hojeISO()+'.pdf';
      baixa(new Blob([bytes],{type:'application/pdf'}),nome);
      st(sts,'Pronto: '+nome+' ('+tam(bytes.length)+') foi baixado.','ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
    go.disabled=!itens.length;
  });
})();

/* ======================================================
   2. Juntar, separar e girar PDFs
   ====================================================== */
(function(){
  var inp=$('p2-in'),lista=$('p2-lista'),go=$('p2-go'),sep=$('p2-sep'),sts=$('p2-st'),tot=$('p2-total'),bar=$('p2-bar'),itens=[];
  function total(){return itens.reduce(function(s,it){return s+(it.n||0)},0)}
  function desenha(){
    lista.textContent='';
    itens.forEach(function(it,i){
      var li=el('li'),inf=el('div','info');
      inf.appendChild(el('b',null,(i+1)+'. '+it.f.name));inf.appendChild(el('span',null,tam(it.f.size)+' · '+(it.n==null?'lendo…':it.n+(it.n===1?' página':' páginas'))));
      var mi=el('div','mini');
      mi.appendChild(botao('↑','Subir '+it.f.name,function(){if(moveItem(itens,i,-1))desenha()}));
      mi.appendChild(botao('↓','Descer '+it.f.name,function(){if(moveItem(itens,i,1))desenha()}));
      mi.appendChild(botao('✕','Tirar '+it.f.name,function(){itens.splice(i,1);desenha()}));
      li.appendChild(inf);li.appendChild(mi);lista.appendChild(li);
    });
    var ok=itens.length&&itens.every(function(it){return it.doc});
    go.disabled=sep.disabled=!ok;
    tot.textContent=itens.length?'Total: '+total()+' páginas, na ordem da lista.':'';
  }
  aoEscolher(inp,async function(fs){
    var PL;
    try{PL=await pdfLib()}catch(e){st(sts,erroMsg(e),'erro');return}
    for(var k=0;k<fs.length;k++){
      var f=fs[k],it={f:f,n:null,doc:null};itens.push(it);desenha();
      try{
        var buf=await f.arrayBuffer();
        it.doc=await PL.PDFDocument.load(buf,{ignoreEncryption:true});
        if(it.doc.isEncrypted){itens.splice(itens.indexOf(it),1);st(sts,'"'+f.name+'" está protegido por senha. Remova a proteção antes (abra e salve como PDF sem senha).','erro')}
        else it.n=it.doc.getPageCount();
      }catch(e){itens.splice(itens.indexOf(it),1);st(sts,'"'+f.name+'" não parece ser um PDF válido.','erro')}
      desenha();
    }
  });
  $('p2-limpar').addEventListener('click',function(){itens=[];desenha();st(sts,'');barra(bar,null)});
  async function monta(PL){
    var n=total(),manter=intervalos($('p2-manter').value,n),girar={},ang=+$('p2-ang').value;
    if($('p2-girar').value.trim())intervalos($('p2-girar').value,n).forEach(function(i){girar[i]=1});
    var out=await PL.PDFDocument.create(),todas=[];
    for(var i=0;i<itens.length;i++){var cp=await out.copyPages(itens[i].doc,itens[i].doc.getPageIndices());todas=todas.concat(cp)}
    var usadas={};
    manter.forEach(function(ix){
      var pg=todas[ix];
      if(usadas[ix]){pg=null}
      usadas[ix]=1;
      if(!pg)return;
      if(girar[ix])pg.setRotation(PL.degrees(((pg.getRotation().angle||0)+ang)%360));
      out.addPage(pg);
    });
    if(!out.getPageCount())throw new Error('Nenhuma página selecionada.');
    out.setProducer('Caixa de Ferramentas · lucasladeia.com.br');
    return out;
  }
  go.addEventListener('click',async function(){
    go.disabled=true;
    try{
      var PL=await pdfLib();st(sts,'Montando o PDF…');barra(bar,.3);
      var out=await monta(PL),bytes=await out.save();barra(bar,1);
      var nome=(limpa($('p2-nome').value)||'documentos')+'_'+hojeISO()+'.pdf';
      baixa(new Blob([bytes],{type:'application/pdf'}),nome);
      st(sts,'Pronto: '+nome+' ('+out.getPageCount()+' páginas, '+tam(bytes.length)+') foi baixado.','ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
    go.disabled=false;
  });
  sep.addEventListener('click',async function(){
    sep.disabled=true;
    try{
      var PL=await pdfLib(),Z=await jsZip();st(sts,'Separando as páginas…');
      var base=await monta(PL),n=base.getPageCount(),zip=new Z(),nb=limpa($('p2-nome').value)||'documentos';
      for(var i=0;i<n;i++){
        var um=await PL.PDFDocument.create(),cp=await um.copyPages(base,[i]);um.addPage(cp[0]);
        zip.file(nb+'_pagina_'+p2(i+1)+'.pdf',await um.save());barra(bar,(i+1)/n*.8);
      }
      var blob=await zip.generateAsync({type:'blob'},function(m){barra(bar,.8+m.percent/500)});
      var nome=nb+'_paginas_'+hojeISO()+'.zip';baixa(blob,nome);barra(bar,1);
      st(sts,'Pronto: '+n+' páginas separadas em '+nome+' ('+tam(blob.size)+').','ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
    sep.disabled=false;
  });
})();

/* ======================================================
   3. Diminuir um PDF pesado
   ====================================================== */
(function(){
  var inp=$('p3-in'),go=$('p3-go'),sts=$('p3-st'),info=$('p3-info'),bar=$('p3-bar'),arq=null;
  var NIV={l:{e:2,q:.8},m:{e:1.5,q:.68},f:{e:1.1,q:.5}};
  aoEscolher(inp,function(fs){arq=fs[0];info.textContent=arq.name+' · '+tam(arq.size);go.disabled=false;st(sts,'');barra(bar,null)});
  go.addEventListener('click',async function(){
    if(!arq)return;go.disabled=true;
    try{
      st(sts,'Carregando a ferramenta…');
      var r=await Promise.all([pdfJs(),pdfLib()]),pj=r[0],PL=r[1],nv=NIV[$('p3-nivel').value];
      var data=new Uint8Array(await arq.arrayBuffer());
      var src;
      try{src=await pj.getDocument({data:data,isEvalSupported:false}).promise}
      catch(e){throw new Error(e&&e.name==='PasswordException'?'Este PDF está protegido por senha. Remova a proteção antes.':'Não consegui abrir este PDF.')}
      var out=await PL.PDFDocument.create(),n=src.numPages;
      for(var i=1;i<=n;i++){
        st(sts,'Página '+i+' de '+n+'…');barra(bar,(i-1)/n);
        var pg=await src.getPage(i),v1=pg.getViewport({scale:1}),e=nv.e;
        if(Math.max(v1.width,v1.height)*e>2600)e=2600/Math.max(v1.width,v1.height);
        var vp=pg.getViewport({scale:e}),c=d.createElement('canvas');c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
        var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);
        await pg.render({canvasContext:x,viewport:vp}).promise;
        var b=await new Promise(function(ok){c.toBlob(ok,'image/jpeg',nv.q)});c.width=c.height=0;pg.cleanup();
        var im=await out.embedJpg(new Uint8Array(await b.arrayBuffer()));
        out.addPage([v1.width,v1.height]).drawImage(im,{x:0,y:0,width:v1.width,height:v1.height});
      }
      src.destroy();
      out.setProducer('Caixa de Ferramentas · lucasladeia.com.br');
      var bytes=await out.save();barra(bar,1);
      if(bytes.length>=arq.size){st(sts,'O arquivo já estava enxuto: a versão reduzida ficou com '+tam(bytes.length)+', maior ou igual ao original ('+tam(arq.size)+'). Use o original ou tente o nível Forte.','erro')}
      else{
        var nome=(limpa(arq.name.replace(/\.pdf$/i,''))||'documento')+'_reduzido.pdf';
        baixa(new Blob([bytes],{type:'application/pdf'}),nome);
        st(sts,'Pronto: de '+tam(arq.size)+' para '+tam(bytes.length)+' ('+Math.round((1-bytes.length/arq.size)*100)+'% menor). Baixado como '+nome+'.','ok');
      }
    }catch(e){st(sts,erroMsg(e),'erro')}
    go.disabled=false;
  });
})();

/* ======================================================
   4. Converter vídeo para MP4 (ffmpeg.wasm, sob demanda)
   ====================================================== */
(function(){
  var inp=$('p4-in'),go=$('p4-go'),parar=$('p4-parar'),sts=$('p4-st'),info=$('p4-info'),bar=$('p4-bar'),arq=null,ff=null,wasmURL=null,cancelado=false;
  var cel=(navigator.userAgentData&&navigator.userAgentData.mobile)||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  var LIM=cel?300*1048576:2000*1048576;
  if(cel)$('p4-celular').hidden=false;
  if(typeof WebAssembly!=='object'){st(sts,'Este navegador não consegue rodar o conversor. Use um navegador atualizado (Chrome, Edge, Firefox ou Safari).','erro');inp.disabled=true}
  aoEscolher(inp,function(fs){
    arq=fs[0];info.textContent=arq.name+' · '+tam(arq.size);barra(bar,null);
    if(arq.size>LIM){go.disabled=true;st(sts,cel?'Este vídeo tem '+tam(arq.size)+'. No celular, o limite aqui é 300 MB, porque o navegador costuma travar. Use um computador.':'Este vídeo passa de 2 GB, acima do que o navegador consegue converter.','erro');return}
    go.disabled=false;st(sts,cel&&arq.size>100*1048576?'Vídeo grande para o celular: a conversão pode demorar bastante e falhar por falta de memória.':'');
  });
  async function baixaWasm(){
    if(wasmURL)return wasmURL;
    var url=BASE+'ffmpeg/ffmpeg-core.wasm',TOTAL=32129114;
    var r=await fetch(url);if(!r.ok)throw new Error('Não foi possível baixar o conversor.');
    if(!r.body||!r.body.getReader){var bl=await r.blob();wasmURL=URL.createObjectURL(new Blob([bl],{type:'application/wasm'}));return wasmURL}
    var rd=r.body.getReader(),partes=[],rec=0;
    for(;;){var x=await rd.read();if(x.done)break;partes.push(x.value);rec+=x.value.length;barra(bar,Math.min(rec/TOTAL,1));st(sts,'Baixando o conversor: '+Math.min(100,Math.round(rec/TOTAL*100))+'% (só na primeira vez)')}
    wasmURL=URL.createObjectURL(new Blob(partes,{type:'application/wasm'}));return wasmURL;
  }
  async function carrega(){
    if(ff)return ff;
    await script(BASE+'ffmpeg/ffmpeg.js');
    var w=await baixaWasm();
    st(sts,'Preparando o conversor…');
    var f=new W.FFmpegWASM.FFmpeg();
    await f.load({coreURL:BASE+'ffmpeg/ffmpeg-core.js',wasmURL:w});
    f.on('progress',function(p){var v=+p.progress;if(v>=0&&v<=1){barra(bar,v);st(sts,'Convertendo: '+Math.round(v*100)+'%. Mantenha esta tela aberta.')}});
    ff=f;return f;
  }
  parar.addEventListener('click',function(){cancelado=true;if(ff){try{ff.terminate()}catch(e){}ff=null}parar.hidden=true;go.disabled=!arq;barra(bar,null);st(sts,'Conversão cancelada.','erro')});
  go.addEventListener('click',async function(){
    if(!arq)return;go.disabled=true;parar.hidden=false;cancelado=false;
    var e=ext(arq.name)||'mov',ent='entrada.'+e,sai='saida.mp4';
    try{
      st(sts,'Carregando o conversor…');barra(bar,0);
      var f=await carrega();
      st(sts,'Lendo o vídeo…');
      await f.writeFile(ent,new Uint8Array(await arq.arrayBuffer()));
      var cod=1;
      if($('p4-rapido').checked){
        st(sts,'Tentando o modo rápido…');
        cod=await f.exec(['-i',ent,'-map','0:v:0','-map','0:a?','-c','copy','-movflags','+faststart',sai]);
      }
      if(cod!==0){
        if(cancelado)return;
        try{await f.deleteFile(sai)}catch(_){}
        st(sts,'Convertendo… isso pode levar alguns minutos.');barra(bar,0);
        var a=['-i',ent,'-c:v','libx264','-preset','ultrafast','-crf','26','-pix_fmt','yuv420p'];
        if($('p4-720').checked)a=a.concat(['-vf',"scale=-2:'min(720,ih)'"]);
        a=a.concat(['-c:a','aac','-b:a','128k','-movflags','+faststart',sai]);
        cod=await f.exec(a);
        if(cod!==0)throw new Error('Não consegui converter este vídeo. O arquivo pode estar corrompido ou num formato não suportado.');
      }
      var dados=await f.readFile(sai);
      try{await f.deleteFile(ent);await f.deleteFile(sai)}catch(_){}
      var nome=(limpa(arq.name.replace(/\.[^.]+$/,''))||'video')+'.mp4';
      baixa(new Blob([dados],{type:'video/mp4'}),nome);barra(bar,1);
      st(sts,'Pronto: '+nome+' ('+tam(dados.length)+') foi baixado. Guarde também o vídeo original.','ok');
    }catch(err){
      if(!cancelado){st(sts,erroMsg(err)+(cel?' No celular, a falta de memória é a causa mais comum: tente num computador.':''),'erro');if(ff){try{ff.terminate()}catch(_){}ff=null}}
    }
    parar.hidden=true;go.disabled=!arq;
  });
})();

/* ======================================================
   5. Provar que o arquivo não foi alterado (SHA-256)
   ====================================================== */
var sha256=async function(f){
  if(!(W.crypto&&crypto.subtle))throw new Error('Este navegador não permite calcular o hash nesta página.');
  var h=await crypto.subtle.digest('SHA-256',await f.arrayBuffer());
  return[].map.call(new Uint8Array(h),function(b){return(b<16?'0':'')+b.toString(16)}).join('');
};
(function(){
  var inp=$('p5-in'),res=$('p5-res'),pdf=$('p5-pdf'),cop=$('p5-copiar'),sts=$('p5-st'),cola=$('p5-cola'),conf=$('p5-conf'),regs=[];
  function grupoHash(h){return h.match(/.{1,8}/g).join(' ')}
  function desenha(){
    res.textContent='';
    var vistos={};
    regs.forEach(function(r){(vistos[r.hash]=vistos[r.hash]||[]).push(r.nome)});
    regs.forEach(function(r){
      var c=el('div','res');c.appendChild(el('b',null,r.nome));
      if(vistos[r.hash].length>1){var t=el('span','tag ok','idêntico a outro arquivo da lista');c.appendChild(t)}
      c.appendChild(el('div','meta',tam(r.tam)+' · '+(r.tipo||'tipo não informado')+' · modificado no aparelho em '+dataHora(new Date(r.mod))));
      c.appendChild(el('div','meta','Hash gerado em '+dataHora(r.em)+' (hora do aparelho'+(fuso()?', '+fuso():'')+')'));
      var hh=el('div','hash','SHA-256: '+grupoHash(r.hash));c.appendChild(hh);
      res.appendChild(c);
    });
    pdf.disabled=cop.disabled=!regs.length;
    confere();
  }
  function confere(){
    var v=cola.value.trim().toLowerCase().replace(/[^0-9a-f]/g,'');
    if(!v){st(conf,'');return}
    if(v.length!==64){st(conf,'O hash SHA-256 tem 64 caracteres. Este tem '+v.length+'.','erro');return}
    if(!regs.length){st(conf,'Escolha acima o arquivo que você quer conferir.');return}
    var achou=regs.filter(function(r){return r.hash===v});
    if(achou.length)st(conf,'✓ Bate: o hash é igual ao de "'+achou[0].nome+'". É o mesmo arquivo, sem alteração.','ok');
    else st(conf,'✗ Não bate com nenhum dos arquivos escolhidos. Se for o arquivo certo, ele foi alterado ou é outra cópia.','erro');
  }
  cola.addEventListener('input',confere);
  aoEscolher(inp,async function(fs){
    for(var i=0;i<fs.length;i++){
      var f=fs[i];st(sts,'Calculando '+(i+1)+' de '+fs.length+': '+f.name+'…');
      try{var h=await sha256(f);regs.push({nome:f.name,tam:f.size,tipo:f.type,mod:f.lastModified,hash:h,em:new Date()})}
      catch(e){st(sts,'"'+f.name+'": '+(f.size>1500*1048576?'arquivo grande demais para o navegador calcular aqui.':erroMsg(e)),'erro');desenha();return}
    }
    desenha();st(sts,regs.length+(regs.length>1?' arquivos prontos.':' arquivo pronto.'),'ok');
  });
  cop.addEventListener('click',function(){
    var t=regs.map(function(r){return r.hash+'  '+r.nome}).join('\n');
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){st(sts,'Hashes copiados.','ok')},function(){st(sts,'Não consegui copiar. Use o relatório em PDF.','erro')});
  });
  pdf.addEventListener('click',async function(){
    pdf.disabled=true;
    try{
      st(sts,'Gerando o relatório…');
      var PL=await pdfLib(),doc=await PL.PDFDocument.create();
      var F={r:await doc.embedFont(PL.StandardFonts.Helvetica),b:await doc.embedFont(PL.StandardFonts.HelveticaBold),m:await doc.embedFont(PL.StandardFonts.Courier)};
      var E=Escritor(PL,doc,F),agora=new Date();
      E.texto('Relatório de integridade de arquivos (SHA-256)',{font:F.b,size:17,depois:8});
      E.texto('Gerado em '+dataHora(agora)+' (hora do aparelho'+(fuso()?', fuso '+fuso():'')+').',{size:10.5});
      E.texto('Ferramenta: Caixa de Ferramentas, lucasladeia.com.br/caixa-de-ferramentas/. O cálculo foi feito no próprio aparelho; nenhum arquivo foi enviado.',{size:10.5});
      E.texto('Arquivos: '+regs.length,{size:10.5});
      E.linha();
      regs.forEach(function(r,i){
        E.texto((i+1)+'. '+r.nome,{font:F.b,size:12});
        E.texto('Tamanho: '+r.tam.toLocaleString('pt-BR')+' bytes ('+tam(r.tam)+')',{size:10.5,depois:1});
        E.texto('Tipo: '+(r.tipo||'não informado'),{size:10.5,depois:1});
        E.texto('Última modificação registrada no aparelho: '+dataHora(new Date(r.mod)),{size:10.5,depois:1});
        E.texto('Hash calculado em: '+dataHora(r.em),{size:10.5,depois:3});
        E.texto('SHA-256:',{size:10.5,depois:1});
        E.texto(r.hash.slice(0,32)+'\n'+r.hash.slice(32),{font:F.m,size:11.5,ind:12,depois:8});
        E.linha();
      });
      E.espaco(6);
      E.texto('Como conferir: calcule de novo o SHA-256 do arquivo (nesta mesma página ou em qualquer programa que gere SHA-256). Se o resultado for idêntico ao deste relatório, o arquivo é o mesmo, sem nenhuma alteração.',{size:10});
      E.texto('Limites: o hash mostra que o arquivo não mudou desde o momento em que foi calculado. Não prova quem fez o arquivo, quando ele foi criado nem se o conteúdo é verdadeiro. Não substitui perícia, ata notarial ou carimbo do tempo, e não garante a aceitação da prova pelo juízo. A data e a hora acima vêm do relógio do aparelho.',{size:10});
      E.rodape('Relatório de integridade · lucasladeia.com.br/caixa-de-ferramentas');
      doc.setTitle('Relatório de integridade de arquivos (SHA-256)');doc.setProducer('Caixa de Ferramentas · lucasladeia.com.br');
      var b=await doc.save(),nome='relatorio_integridade_'+hojeISO()+'.pdf';
      baixa(new Blob([b],{type:'application/pdf'}),nome);st(sts,'Pronto: '+nome+' foi baixado. Guarde junto com os arquivos.','ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
    pdf.disabled=!regs.length;
  });
  /* comparar dois arquivos */
  var fa=$('p5-a'),fb=$('p5-b'),cmp=$('p5-cmp');
  async function compara(){
    var a=fa.files[0],b=fb.files[0];if(!a||!b){st(cmp,a||b?'Escolha o outro arquivo.':'');return}
    st(cmp,'Comparando…');
    try{
      var r=await Promise.all([sha256(a),sha256(b)]);
      if(r[0]===r[1])st(cmp,'✓ Idênticos: os dois arquivos têm o mesmo hash ('+r[0].slice(0,16)+'…). São o mesmo conteúdo, byte a byte.','ok');
      else st(cmp,'✗ Diferentes: os hashes não batem. Os arquivos não são iguais, mesmo que pareçam.','erro');
    }catch(e){st(cmp,erroMsg(e),'erro')}
  }
  fa.addEventListener('change',compara);fb.addEventListener('change',compara);
})();

/* ======================================================
   6. Deixar os arquivos no padrão do PJe
   ====================================================== */
(function(){
  var inp=$('p6-in'),lista=$('p6-lista'),zipB=$('p6-zip'),sts=$('p6-st'),bar=$('p6-bar'),itens=[];
  var MB=1048576,TIPOS=['documento','print','foto','conversa','audio','video','comprovante','laudo','contrato','arquivo'];
  function midia(f){return/^(audio|video)\//.test(f.type)||/\.(mp3|m4a|ogg|opus|wav|aac|mp4|mov|mkv|avi|3gp|webm|wmv)$/i.test(f.name)}
  function tipoInicial(f){
    if(/^audio\//.test(f.type)||/\.(mp3|m4a|ogg|opus|wav|aac)$/i.test(f.name))return'audio';
    if(/^video\//.test(f.type))return'video';
    if(/^image\//.test(f.type))return/screenshot|captura|print|screen/i.test(f.name)?'print':'foto';
    if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name))return'documento';
    return'arquivo';
  }
  function nomeNovo(it,i){
    var dt=hojeISO(new Date(it.f.lastModified||Date.now()));
    return p2(i+1)+'_'+it.tipo+(it.desc?'_'+limpa(it.desc):'')+'_'+dt+(ext(it.f.name)?'.'+ext(it.f.name):'');
  }
  function desenha(){
    lista.textContent='';var acima=0;
    itens.forEach(function(it,i){
      var lim=10*MB,ok=it.f.size<=lim;if(!ok)acima++;
      var box=el('div','pj'),l1=el('div','l1'),inf=el('div','info');
      var b=el('b',null,it.f.name);inf.appendChild(b);
      var s=el('span',null,tam(it.f.size)+' · limite de referência '+(lim/MB)+' MB');inf.appendChild(s);
      inf.appendChild(el('span','tag '+(ok?'ok':'mal'),ok?'dentro do limite':'acima do limite'));
      var mi=el('div','mini');
      mi.appendChild(botao('↑','Subir '+it.f.name,function(){if(moveItem(itens,i,-1))desenha()}));
      mi.appendChild(botao('↓','Descer '+it.f.name,function(){if(moveItem(itens,i,1))desenha()}));
      mi.appendChild(botao('✕','Tirar '+it.f.name,function(){itens.splice(i,1);desenha()}));
      l1.appendChild(inf);l1.appendChild(mi);box.appendChild(l1);
      var nv=el('div','novo','→ '+nomeNovo(it,i));box.appendChild(nv);
      var cs=el('div','campos');
      var lt=el('label','c','Tipo'),sel=el('select');TIPOS.forEach(function(t){var o=el('option',null,t);o.value=t;if(t===it.tipo)o.selected=true;sel.appendChild(o)});
      sel.addEventListener('change',function(){it.tipo=sel.value;nv.textContent='→ '+nomeNovo(it,i)});lt.appendChild(sel);cs.appendChild(lt);
      var ld=el('label','c','Descrição curta (opcional)'),ip=el('input');ip.type='text';ip.value=it.desc;ip.placeholder='Ex.: conversa com fulano';ip.autocomplete='off';
      ip.addEventListener('input',function(){it.desc=ip.value;nv.textContent='→ '+nomeNovo(it,i)});ld.appendChild(ip);cs.appendChild(ld);
      box.appendChild(cs);
      var ac=el('div','acoes');ac.style.margin='.2rem 0 0';
      var bb=el('button','btn','Baixar este arquivo renomeado');bb.type='button';bb.addEventListener('click',function(){baixa(it.f,nomeNovo(it,itens.indexOf(it)))});ac.appendChild(bb);
      box.appendChild(ac);
      if(!ok)box.appendChild(el('p','nota alerta',midia(it.f)?'Mídia acima de 10 MB, o limite por anexo no PJe do TJMA: reduza com a ferramenta 4 (720p) ou divida o vídeo. Vídeo maior pode seguir pelo PJe Mídias, enviado pelo advogado do processo.':'Documento acima de 10 MB: use a ferramenta 3 para diminuir o PDF, ou divida o arquivo em partes com a ferramenta 2.'));
      lista.appendChild(box);
    });
    zipB.disabled=!itens.length;
    st(sts,itens.length?itens.length+(itens.length>1?' arquivos':' arquivo')+(acima?', '+acima+' acima do limite de referência.':', todos dentro do limite de referência.'):'',itens.length&&!acima?'ok':acima?'erro':'');
  }
  aoEscolher(inp,function(fs){fs.forEach(function(f){itens.push({f:f,tipo:tipoInicial(f),desc:''})});desenha()});
  $('p6-limpar').addEventListener('click',function(){itens=[];desenha();barra(bar,null)});
  zipB.addEventListener('click',async function(){
    zipB.disabled=true;
    try{
      st(sts,'Carregando a ferramenta…');var Z=await jsZip(),z=new Z();
      itens.forEach(function(it,i){z.file(nomeNovo(it,i),it.f,{binary:true,date:new Date(it.f.lastModified||Date.now())})});
      var blob=await z.generateAsync({type:'blob',compression:'STORE'},function(m){barra(bar,m.percent/100);st(sts,'Montando o ZIP: '+Math.round(m.percent)+'%')});
      var nome='arquivos_organizados_'+hojeISO()+'.zip';baixa(blob,nome);
      st(sts,'Pronto: '+nome+' ('+tam(blob.size)+') foi baixado.','ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
    zipB.disabled=!itens.length;
  });
})();

/* ======================================================
   7. Linha do tempo dos fatos
   ====================================================== */
(function(){
  var box=$('p7-fatos'),sts=$('p7-st');
  function linha(){
    var r=el('div','fato');
    var dd=el('input');dd.type='date';dd.setAttribute('aria-label','Data');
    var hh=el('input');hh.type='time';hh.setAttribute('aria-label','Hora (opcional)');
    var tx=el('textarea');tx.placeholder='O que aconteceu';tx.setAttribute('aria-label','O que aconteceu');
    var x=el('div','mini');x.appendChild(botao('✕','Tirar este fato',function(){r.remove();if(!box.children.length)linha()}));
    r.appendChild(dd);r.appendChild(hh);r.appendChild(tx);r.appendChild(x);box.appendChild(r);return r;
  }
  linha();linha();
  $('p7-mais').addEventListener('click',function(){linha().querySelector('input').focus()});
  $('p7-go').addEventListener('click',async function(){
    var fatos=[].map.call(box.children,function(r){var i=r.querySelectorAll('input');return{d:i[0].value,h:i[1].value,t:r.querySelector('textarea').value.trim()}}).filter(function(f){return f.t});
    if(!fatos.length){st(sts,'Escreva pelo menos um fato.','erro');return}
    fatos.sort(function(a,b){if(!a.d&&!b.d)return 0;if(!a.d)return 1;if(!b.d)return-1;return(a.d+(a.h||'99')).localeCompare(b.d+(b.h||'99'))});
    try{
      st(sts,'Gerando o PDF…');
      var PL=await pdfLib(),doc=await PL.PDFDocument.create();
      var F={r:await doc.embedFont(PL.StandardFonts.Helvetica),b:await doc.embedFont(PL.StandardFonts.HelveticaBold)},E=Escritor(PL,doc,F);
      E.texto($('p7-tit').value.trim()||'Linha do tempo dos fatos',{font:F.b,size:17,depois:6});
      E.texto('Montada em '+dataHora(new Date())+'. Relato pessoal, em ordem cronológica.',{size:10,cor:PL.rgb(.35,.36,.45)});
      E.linha();
      fatos.forEach(function(f){
        var q=f.d?f.d.split('-').reverse().join('/'):'Sem data';if(f.h)q+=', '+f.h;
        E.texto(q,{font:F.b,size:12,depois:1});E.texto(f.t,{size:11.5,ind:12,depois:10});
      });
      E.rodape('Linha do tempo · lucasladeia.com.br/caixa-de-ferramentas');
      doc.setProducer('Caixa de Ferramentas · lucasladeia.com.br');
      var b=await doc.save(),nome='linha_do_tempo_'+hojeISO()+'.pdf';baixa(new Blob([b],{type:'application/pdf'}),nome);
      st(sts,'Pronto: '+nome+' foi baixado, com '+fatos.length+(fatos.length>1?' fatos.':' fato.'),'ok');
    }catch(e){st(sts,erroMsg(e),'erro')}
  });
})();
})();
