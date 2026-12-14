/* Maleta e Triagem: gavetas da home. Carregadas só ao tocar no botão. Nada sai do aparelho. */
var V='20261214d',d=document,w=window;
var calmo=w.matchMedia&&w.matchMedia('(prefers-reduced-motion: reduce)').matches;
function u(p){return new URL(p,import.meta.url).href}
function art(s){return u('../../artigos/'+s+'.html')}
var GUIA='https://consumidor.lucasladeia.com.br/';
function guia(s){return GUIA+'artigos/'+s+'.html'}
function css(){if(d.getElementById('gv-css'))return Promise.resolve();return new Promise(function(ok){var l=d.createElement('link');l.id='gv-css';l.rel='stylesheet';l.href=u('gaveta.css?v='+V);l.onload=ok;l.onerror=ok;d.head.appendChild(l)})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var F={
 lmp:['Lei nº 11.340/2006 (Lei Maria da Penha)','https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2006/lei/l11340.htm'],
 l180:['Ligue 180 · Ministério das Mulheres (gov.br)','https://www.gov.br/mulheres/pt-br/ligue180'],
 cf:['Constituição Federal','https://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm'],
 cpp:['Código de Processo Penal','https://www.planalto.gov.br/ccivil_03/decreto-lei/del3689.htm'],
 cpc:['Código de Processo Civil','https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2015/lei/l13105.htm'],
 cgov:['Consumidor.gov.br','https://www.consumidor.gov.br/pages/conteudo/publico/1'],
 anac:['ANAC · Resolução nº 813/2026, que altera a Resolução nº 400/2016','https://pergamum.anac.gov.br/pergamum/vinculos/RA2026-0813.pdf'],
 pje:['TJMA · Perguntas frequentes sobre o PJe','https://www.tjma.jus.br/midia/pje/pagina/hotsite/503693'],
 pjm:['TJMA · Manual do PJe Mídias para advogados','https://novogerenciador.tjma.jus.br/storage/arquivos/ascom_tjma/manual_do_pje_midias_acesso_desktop_externos_e_advogados_01v1_11_03_2026_12_24_02.pdf']
};
var NOME={prot:'Medida Protetiva',crim:'Criminal',fam:'Família',ter:'Consumidor'};
/* Primeiro passo por área: só o que foi conferido na fonte oficial citada. */
var PASSO={
 prot:{
  blocos:[
   ['Se você recebeu a medida',[
    'Cumpra todas as restrições a partir da intimação, inclusive a de não mandar recado por outra pessoa. Descumprir a decisão é crime (Lei 11.340/2006, art. 24-A).',
    'Guarde a decisão e anote o dia e a hora em que foi intimado.',
    'Não apague nada do celular. As mensagens anteriores podem ser a sua prova.'
   ],[['medida-protetiva-primeiras-48-horas','Recebi uma medida protetiva. O que fazer nas primeiras 48 horas?'],['como-contestar-medida-protetiva-prazo-para-defesa','Como contestar uma medida protetiva?']]],
   ['Se você precisa de proteção',[
    'Em perigo agora, ligue 190, da Polícia Militar.',
    'O Ligue 180 é gratuito e funciona 24 horas: orienta, informa onde fica a Delegacia da Mulher mais perto e registra denúncias.',
    'O pedido pode ser feito na delegacia. A polícia envia ao juiz em até 48 horas, e o juiz tem 48 horas para decidir (Lei 11.340/2006, arts. 12, III, e 18).'
   ],[['fui-ameacada-como-pedir-medida-protetiva','Fui ameaçada hoje: como pedir uma medida protetiva?']]]
  ],
  tel:true,fontes:['lmp','l180']},
 crim:{
  blocos:[['Intimado, acusado ou investigado',[
    'Você tem o direito de permanecer calado (Constituição, art. 5º, LXIII, e Código de Processo Penal, art. 186). Leia a intimação antes de falar.',
    'Se chegou uma citação, a resposta à acusação é por escrito, no prazo de 10 dias (Código de Processo Penal, art. 396).',
    'Não fale do caso com a outra parte nem nas redes. Anote fatos, datas e testemunhas na linha do tempo das provas.'
   ],[['intimado-depor-delegacia-direito-ao-silencio','Fui intimado para depor. Sou obrigado a ir?'],['fui-acusado-hoje-o-que-preservar-nas-primeiras-24-horas','Fui acusado hoje. O que preservar nas primeiras 24 horas?']]]],
  fontes:['cf','cpp']},
 fam:{
  blocos:[['Separação, filhos e pensão',[
    'Antes de sair de casa ou assinar qualquer acordo, entenda o que muda com a guarda e com o imóvel.',
    'Pensão se paga por transferência identificada. Guarde cada comprovante.',
    'Combine a convivência por escrito, em mensagens respeitosas: elas mostram quem facilita e quem impede.',
    'O divórcio em cartório exige consenso e advogado. Também é possível quando há filhos menores ou incapazes, desde que a guarda, a convivência e os alimentos deles já tenham sido resolvidos na Justiça (Resolução CNJ nº 571/2024).'
   ],[['sair-de-casa-antes-do-divorcio-abandono-de-lar','Sair de casa antes do divórcio é abandono de lar?'],['convivencia-com-o-filho-como-exigir','Não me deixam ver meu filho. Como exigir a convivência?']]]],
  fontes:['cpc']},
 ter:{
  blocos:[['Voo, banco, plano de saúde ou compra',[
    'Junte o comprovante de compra, o bilhete ou cartão de embarque, os protocolos de atendimento, os prints da oferta e fotos do problema.',
    'Reclame primeiro na empresa e anote o protocolo. Se não resolver, registre no Consumidor.gov.br: a empresa participante tem até 10 dias para responder.',
    'Voo atrasado ou cancelado: quando a espera passa de 2 horas, a companhia deve dar alimentação; quando passa de 4 horas e há pernoite, hospedagem e transporte (Resolução ANAC nº 400/2016, art. 27, com a redação da Resolução nº 813/2026).'
   ],[]]],
  guia:[['quais-sao-os-direitos-do-passageiro-em-atraso-ou-cancelamento-de-voo','Voo atrasado ou cancelado: quais são meus direitos?'],['como-reclamar-da-companhia-aerea-na-anac','Como reclamar da companhia aérea na ANAC']],
  ext:[['Abrir o Consumidor.gov.br','https://www.consumidor.gov.br/'],['Abrir o Guia do Consumidor',GUIA]],
  fontes:['cgov','anac']}
};
var ICO={
 x:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 seta:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>',
 tel:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>'
};
function fontes(ks){return '<p class="gv-fontes">Fontes: '+ks.map(function(k){return '<a href="'+F[k][1]+'" target="_blank" rel="noopener">'+esc(F[k][0])+'</a>'}).join(' · ')+'</p>'}
function aviso(){return '<p class="gv-aviso">Conteúdo informativo, que não substitui consulta jurídica e não constitui oferta de serviços. Lucas Brito Ladeia, advogado · OAB/MA 16.091.</p>'}
function zap(origem,area){var a=d.querySelector('[data-cta="whatsapp-header"]'),h=a?a.href:'';if(!h)return '';try{var x=new URL(h);x.searchParams.set('text','Vim pelo site da Rede de Proteção'+(area?' ('+area+')':'')+'. Quero falar sobre o meu caso.');h=x.href}catch(e){}return h}
function telBtns(){return '<div class="gv-tel"><a class="gv-bt gv-urg" href="tel:190">'+ICO.tel+'Ligar 190</a><a class="gv-bt gv-urg2" href="tel:180">'+ICO.tel+'Ligar 180</a></div>'}

/* ---------- moldura comum ---------- */
var aberta=null;
function gaveta(tipo,titulo,kick){
 var herda=false,volta=d.activeElement;if(aberta){herda=aberta.hist;volta=aberta.volta;aberta.fecha(true,true)}var el=d.createElement('div');
 el.className='gv gv-'+tipo;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-labelledby','gv-t');
 el.innerHTML='<div class="gv-veu"></div><section class="gv-folha"><header class="gv-topo"><p class="gv-kick">'+esc(kick)+'</p><h2 id="gv-t" class="gv-t">'+esc(titulo)+'</h2><button class="gv-x" type="button" aria-label="Fechar">'+ICO.x+'</button></header><div class="gv-corpo"></div></section>';
 d.body.appendChild(el);d.documentElement.classList.add('gv-aberto');
 var hist=herda;if(!hist){try{history.pushState({gv:1},'');hist=true}catch(e){}}
 function pop(){fecha(true)}
 w.addEventListener('popstate',pop);
 function fecha(porHist,troca){if(!el.isConnected)return;w.removeEventListener('popstate',pop);d.removeEventListener('keydown',tecla);
  if(hist&&!porHist){try{history.back()}catch(e){}}
  el.classList.remove('vivo');aberta=null;if(troca){el.remove();return}d.documentElement.classList.remove('gv-aberto');
  setTimeout(function(){el.remove();if(volta&&volta.focus)volta.focus({preventScroll:true})},calmo?0:320)}
 function tecla(e){if(e.key==='Escape')fecha();if(e.key==='Tab'){var f=[].filter.call(el.querySelectorAll('button,a[href],input,select,[tabindex="0"]'),function(n){return n.offsetParent!==null&&!n.disabled});if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&d.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&d.activeElement===z){e.preventDefault();a.focus()}}}
 d.addEventListener('keydown',tecla);
 el.querySelector('.gv-x').addEventListener('click',function(){fecha()});
 el.querySelector('.gv-veu').addEventListener('click',function(){fecha()});
 requestAnimationFrame(function(){requestAnimationFrame(function(){el.classList.add('vivo');el.querySelector('.gv-x').focus({preventScroll:true})})});
 aberta={el:el,fecha:fecha,hist:hist,volta:volta};
 return {el:el,corpo:el.querySelector('.gv-corpo'),fecha:fecha};
}

/* ---------- MALETA ---------- */
function areaPara(id){return PASSO[id]?id:null}
function htmlPasso(id){
 var p=PASSO[id],h='';
 p.blocos.forEach(function(b){
  h+='<h4 class="gv-h4">'+esc(b[0])+'</h4><ol class="gv-ol">'+b[1].map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ol>';
  if(b[2]&&b[2].length)h+='<ul class="gv-links">'+b[2].map(function(a){return '<li><a href="'+art(a[0])+'">'+esc(a[1])+ICO.seta+'</a></li>'}).join('')+'</ul>';
 });
 if(p.tel)h+=telBtns();
 if(p.guia)h+='<ul class="gv-links">'+p.guia.map(function(a){return '<li><a href="'+guia(a[0])+'">'+esc(a[1])+ICO.seta+'</a></li>'}).join('')+'</ul>';
 if(p.ext)h+='<div class="gv-ext">'+p.ext.map(function(a){return '<a class="gv-bt gv-sec" href="'+a[1]+'" target="_blank" rel="noopener">'+esc(a[0])+'</a>'}).join('')+'</div>';
 return h+fontes(p.fontes);
}
function sec(id,titulo,sub,corpo,aberto){return '<details class="gv-sec-d" id="'+id+'"'+(aberto?' open':'')+'><summary><span class="gv-st">'+esc(titulo)+'</span><span class="gv-ss">'+esc(sub)+'</span></summary><div class="gv-dc">'+corpo+'</div></details>'}
export function maleta(cenaId){
 return css().then(function(){
  var area=areaPara(cenaId),g=gaveta('maleta','Organizar minhas provas','Prints de WhatsApp, fotos e vídeos');
  var chips='<div class="gv-chips" role="group" aria-label="Escolha a área">'+['prot','crim','fam','ter'].map(function(k){return '<button type="button" data-a="'+k+'" aria-pressed="'+(k===area)+'">'+NOME[k]+'</button>'}).join('')+'</div>';
  var passo='<p class="gv-l">Se quiser, escolha a área. Aparece o primeiro passo, com a fonte de cada número.</p>'+chips+'<div class="gv-passo" aria-live="polite">'+(area?htmlPasso(area):'')+'</div>';
  var ICI='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.8"/><path d="M4 17l5-4.5 3.5 3 3-2.5 4.5 4"/></svg>',ICV='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="13" height="12" rx="2.5"/><path d="M16 10.5l5-3v9l-5-3z"/></svg>';
  var topo='<div class="gv-tiles"><label class="gv-tile gv-file">'+ICI+'<input type="file" accept="image/*" multiple id="gv-img" aria-label="Escolher prints ou fotos para montar um PDF"><b>Prints e fotos</b><span>Viram um PDF, na ordem que você escolher</span></label>'+
   '<a class="gv-tile" href="'+u('../../caixa-de-ferramentas/#f-video')+'">'+ICV+'<b>Vídeo</b><span>Vira MP4, o formato aceito no PJe</span></a></div>'+
   '<p class="gv-seg gv-seg-topo">Tudo acontece no seu aparelho. Nenhum arquivo é enviado.</p>';
  var pdf=
   '<ol class="gv-mini" id="gv-lista"></ol><div class="gv-row"><button type="button" class="gv-bt gv-pri" id="gv-pdf" disabled>Gerar PDF</button><button type="button" class="gv-bt gv-sec" id="gv-limpa" hidden>Limpar</button></div><p class="gv-st2" id="gv-st" aria-live="polite"></p><div class="gv-saida" id="gv-saida" hidden></div>'+
   '<p class="gv-nota">No PJe do Tribunal de Justiça do Maranhão, cada arquivo anexado vai até 10 MB, em PDF, PNG, MP3, OGG ou MP4. Cada tribunal define o seu limite.</p>'+fontes(['pje']);
  var vid='<ol class="gv-ol"><li>Guarde o vídeo original como está. Converta sempre uma cópia.</li><li>O formato aceito no PJe do TJMA é MP4, até 10 MB por anexo.</li><li>Vídeo curto: o conversor da Caixa de Ferramentas transforma em MP4 no próprio aparelho. Vídeo longo: use o computador.</li><li>Vídeo maior que o limite pode seguir pelo PJe Mídias, enviado pelo advogado do processo, também em MP4.</li></ol>'+
   '<a class="gv-bt gv-pri" href="'+u('../../caixa-de-ferramentas/#f-video')+'">Abrir o conversor de vídeo</a>'+fontes(['pje','pjm']);
  var prova='<ol class="gv-ol"><li>Não apague a mensagem, o áudio ou a foto, nem os que parecem contra você.</li><li>Faça o backup do celular e guarde uma cópia em outro lugar, como um computador ou um pendrive.</li><li>No print, deixe aparecer o nome ou o número do contato, a data e a hora.</li><li>Não edite o original. Gere a impressão digital (hash) do arquivo e guarde o relatório.</li><li>Ata notarial: o tabelião atesta o que está na tela, inclusive imagem e som (Código de Processo Civil, art. 384).</li></ol>'+
   '<ul class="gv-links"><li><a href="'+art('o-print-nao-basta-ata-notarial-e-codigo-hash')+'">O print não basta. Quando usar ata notarial e o código hash?'+ICO.seta+'</a></li></ul>'+fontes(['cpc']);
  var mais='<div class="gv-grade">'+[['f-integridade','Provar que o arquivo não mudou'],['f-pje','Deixar os arquivos no padrão do PJe'],['f-diminuir','Diminuir um PDF pesado'],['f-linha','Montar a linha do tempo dos fatos']].map(function(t){return '<a href="'+u('../../caixa-de-ferramentas/#'+t[0])+'">'+esc(t[1])+ICO.seta+'</a>'}).join('')+'</div>';
  g.corpo.innerHTML=topo+'<div class="gv-pdfbox">'+pdf+'</div>'+sec('gv-s4','Preservar a prova','Antes de qualquer passo',prova)+sec('gv-s3','Vídeo: o que saber','Original, cópia e limite do PJe',vid)+sec('gv-s1','Primeiro passo da sua área',area?NOME[area]+' · opcional':'Opcional',passo)+sec('gv-s5','Mais ferramentas','Hash, linha do tempo, PDF pesado',mais)+aviso();
  var box=g.corpo.querySelector('.gv-passo'),ss=g.corpo.querySelector('#gv-s1 .gv-ss');
  [].forEach.call(g.corpo.querySelectorAll('.gv-chips button'),function(b){b.addEventListener('click',function(){var k=b.dataset.a;[].forEach.call(b.parentNode.children,function(x){x.setAttribute('aria-pressed',String(x===b))});box.innerHTML=htmlPasso(k);ss.textContent=NOME[k]})});
  ferramentaPdf(g.corpo);
  return g;
 });
}

/* ---------- PDF de imagens, local ---------- */
var pdfLib=null;
function carregaPdfLib(){if(w.PDFLib)return Promise.resolve(w.PDFLib);if(pdfLib)return pdfLib;pdfLib=new Promise(function(ok,no){var s=d.createElement('script');s.src=u('../../caixa-de-ferramentas/vendor/pdf-lib.min.js');s.onload=function(){w.PDFLib?ok(w.PDFLib):no()};s.onerror=function(){pdfLib=null;no()};d.head.appendChild(s)});return pdfLib}
function jpeg(f,max){return new Promise(function(ok,no){var url=URL.createObjectURL(f),im=new Image();im.onload=function(){var k=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),cw=Math.round(im.naturalWidth*k),ch=Math.round(im.naturalHeight*k),c=d.createElement('canvas');c.width=cw;c.height=ch;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,cw,ch);x.drawImage(im,0,0,cw,ch);URL.revokeObjectURL(url);c.toBlob(function(b){if(!b)return no();b.arrayBuffer().then(function(a){ok({b:a,w:cw,h:ch})})},'image/jpeg',.82)};im.onerror=function(){URL.revokeObjectURL(url);no()};im.src=url})}
function mb(n){return (n/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MB'}
function inApp(){var ua=navigator.userAgent||'';if(/Instagram/i.test(ua))return 'instagram';if(/FBAN|FBAV|FB_IAB/i.test(ua))return 'facebook';return ''}
function podeCompartilhar(file){try{return !!(file&&navigator.canShare&&navigator.canShare({files:[file]}))}catch(e){return false}}
function copiarTexto(txt,btn,okTxt,voltaTxt){function ok(){btn.textContent=okTxt;setTimeout(function(){btn.textContent=voltaTxt},2200)}function falha(){var t=d.createElement('textarea');t.value=txt;t.setAttribute('readonly','');t.style.cssText='position:fixed;left:-9999px;top:0';d.body.appendChild(t);t.select();try{d.execCommand('copy');ok()}catch(e){btn.textContent='Não deu para copiar'}t.remove()}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(ok).catch(falha);else falha()}
function ferramentaPdf(r){
 var inp=r.querySelector('#gv-img'),lista=r.querySelector('#gv-lista'),go=r.querySelector('#gv-pdf'),lp=r.querySelector('#gv-limpa'),st=r.querySelector('#gv-st'),saida=r.querySelector('#gv-saida'),itens=[],blobUrl='',revT=0;
 function soltaUrl(){if(revT)clearTimeout(revT);revT=0;if(blobUrl){URL.revokeObjectURL(blobUrl);blobUrl=''}}
 function escondeSaida(){saida.hidden=true;saida.innerHTML='';soltaUrl()}
 function desenha(){lista.innerHTML='';itens.forEach(function(f,i){var li=d.createElement('li');li.innerHTML='<span class="gv-n">'+(i+1)+'</span><span class="gv-nm"></span><button type="button" aria-label="Subir">↑</button><button type="button" aria-label="Tirar">✕</button>';li.querySelector('.gv-nm').textContent=f.name;var bs=li.querySelectorAll('button');bs[0].disabled=i===0;bs[0].addEventListener('click',function(){itens.splice(i-1,0,itens.splice(i,1)[0]);desenha()});bs[1].addEventListener('click',function(){itens.splice(i,1);desenha()});lista.appendChild(li)});go.disabled=!itens.length;lp.hidden=!itens.length;if(!itens.length){st.textContent='';escondeSaida()}else{if(saida.hidden)st.textContent=itens.length+(itens.length>1?' imagens na ordem acima.':' imagem.');carregaPdfLib().catch(function(){})}}
 inp.addEventListener('change',function(){[].forEach.call(inp.files||[],function(f){if(/^image\//.test(f.type))itens.push(f)});inp.value='';escondeSaida();desenha()});
 lp.addEventListener('click',function(){itens=[];desenha()});
 function mostraSaida(bl,nome){
  soltaUrl();
  blobUrl=URL.createObjectURL(bl);
  var url=blobUrl;
  revT=setTimeout(function(){if(blobUrl===url){URL.revokeObjectURL(url);blobUrl='';revT=0}},60000);
  var file=null;try{file=new File([bl],nome,{type:'application/pdf',lastModified:Date.now()})}catch(e){}
  var compartilhavel=podeCompartilhar(file),app=inApp();
  st.textContent='Pronto: '+nome+', '+mb(bl.size)+'.'+(bl.size>10485760?' Passou de 10 MB: divida as imagens em dois PDFs.':'');
  var h='';
  if(app==='instagram')h+='<p class="gv-ig">No navegador do Instagram o download pode não funcionar. Toque em <b class="gv-kbd">⋮</b> e escolha “Abrir no navegador”.</p>';
  else if(app==='facebook')h+='<p class="gv-ig">No navegador do Facebook o download pode não funcionar. Toque em <b class="gv-kbd">⋮</b> e escolha “Abrir no navegador”.</p>';
  h+='<div class="gv-row gv-saida-bts">';
  if(compartilhavel)h+='<button type="button" class="gv-bt gv-pri" id="gv-share">Compartilhar / salvar PDF</button>';
  h+='<a class="gv-bt '+(compartilhavel?'gv-sec':'gv-pri')+'" id="gv-baixar" download="'+esc(nome)+'" href="'+url+'">Baixar PDF</a>';
  h+='<a class="gv-bt gv-sec" id="gv-abrir" href="'+url+'" target="_blank" rel="noopener">Abrir o PDF</a>';
  if(app)h+='<button type="button" class="gv-bt gv-sec" id="gv-copia">Copiar o link desta página</button>';
  h+='</div>';
  saida.innerHTML=h;saida.hidden=false;
  if(compartilhavel)saida.querySelector('#gv-share').addEventListener('click',function(){navigator.share({files:[file],title:nome}).catch(function(e){if(e&&e.name==='AbortError')return;st.textContent='Não deu para compartilhar. Tente baixar ou abrir o PDF.'})});
  if(app)saida.querySelector('#gv-copia').addEventListener('click',function(){copiarTexto(location.origin+location.pathname,saida.querySelector('#gv-copia'),'Link copiado','Copiar o link desta página')});
  saida.scrollIntoView({block:'nearest',behavior:calmo?'auto':'smooth'});
  if(!app){var a=saida.querySelector('#gv-baixar');try{a.click()}catch(e){}}
 }
 go.addEventListener('click',function(){if(!itens.length)return;go.disabled=true;escondeSaida();st.textContent='Montando o PDF no seu aparelho…';
  carregaPdfLib().then(function(L){return L.PDFDocument.create().then(function(doc){var A4=[595.28,841.89],M=28,ch=Promise.resolve();
   itens.forEach(function(f,i){ch=ch.then(function(){st.textContent='Imagem '+(i+1)+' de '+itens.length+'…';return jpeg(f,2000).then(function(j){return doc.embedJpg(j.b).then(function(im){var p=doc.addPage(A4),k=Math.min((A4[0]-2*M)/j.w,(A4[1]-2*M)/j.h),wd=j.w*k,ht=j.h*k;p.drawImage(im,{x:(A4[0]-wd)/2,y:(A4[1]-ht)/2,width:wd,height:ht})})})})});
   return ch.then(function(){doc.setTitle('Provas organizadas');doc.setProducer('lucasladeia.com.br, gerado no aparelho');return doc.save()})})}).then(function(bytes){
   var bl=new Blob([bytes],{type:'application/pdf'}),dt=new Date(),nome='provas-'+dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0')+'.pdf';
   mostraSaida(bl,nome);go.disabled=false})
  .catch(function(){st.textContent='Não deu certo com essas imagens. Tente menos imagens por vez ou use a Caixa de Ferramentas.';go.disabled=false})});
}


/* ---------- TRIAGEM ---------- */
var Q1=[
 ['prr','Recebi uma medida protetiva','prot'],
 ['prp','Preciso de proteção','prot'],
 ['cri','Fui intimado, acusado ou investigado','crim'],
 ['fam','Separação, filhos, pensão ou herança','fam'],
 ['con','Voo, banco, plano de saúde ou compra','ter']
];
var Q2={
 prr:['Em que ponto você está?',[
  ['Acabei de ser intimado','medida-protetiva-primeiras-48-horas'],
  ['Mandei mensagem ou encontrei a pessoa','recebi-intimacao-e-mandei-mensagem-medida-protetiva'],
  ['Quero contestar ou rever a medida','como-contestar-medida-protetiva-prazo-para-defesa'],
  ['Tenho filhos com a pessoa','posso-ver-meu-filho-com-medida-protetiva']]],
 prp:['O que está acontecendo?',[
  ['Quero pedir a medida','fui-ameacada-como-pedir-medida-protetiva'],
  ['Já tenho a medida e ele descumpriu','ele-descumpriu-a-medida-protetiva-o-que-fazer'],
  ['Tenho medo de voltar para casa','tenho-medo-de-voltar-para-casa-o-que-fazer']]],
 cri:['O que chegou até você?',[
  ['Intimação para depor','intimado-depor-delegacia-direito-ao-silencio'],
  ['Citação ou denúncia','citacao-criminal-o-que-acontece-prazo-para-defesa'],
  ['Uma acusação, hoje','fui-acusado-hoje-o-que-preservar-nas-primeiras-24-horas'],
  ['A polícia levou meu celular','policia-levou-meu-celular-pode-acessar-minhas-conversas']]],
 fam:['Qual é o centro do problema?',[
  ['A separação','quero-me-separar-mas-a-outra-pessoa-nao-aceita'],
  ['A pensão','a-pensao-e-30-por-cento-do-salario'],
  ['Ver meu filho','convivencia-com-o-filho-como-exigir'],
  ['Herança ou inventário','meu-pai-morreu-qual-o-prazo-para-abrir-o-inventario']]],
 con:['Com quem é o problema?',[
  ['Companhia aérea','g:quais-sao-os-direitos-do-passageiro-em-atraso-ou-cancelamento-de-voo'],
  ['Banco ou cartão','g:o-cartao-lancou-uma-compra-que-nao-fiz-o-que-fazer-e-quem-responde'],
  ['Plano de saúde','g:plano-de-saude-negou-tratamento-exame-ou-cirurgia-prescritos'],
  ['Loja ou serviço','g:paguei-pela-compra-online-e-o-produto-nao-chegou-posso-pedir-o-dinheiro-de-volta']]]
};
var TIT={};
var PORTA={prot:['Medida Protetiva','../../medida-protetiva/'],crim:['Direito Criminal','../../criminal/'],fam:['Casa da Família','../../familia/'],ter:['Guia do Consumidor',GUIA]};
function titulo(slug){if(TIT[slug])return Promise.resolve(TIT[slug]);if(slug.indexOf('g:')===0)return Promise.resolve(null);
 return fetch(u('../../artigos/artigos.json')).then(function(r){return r.json()}).then(function(l){l.forEach(function(a){TIT[a.slug]=a.title});return TIT[slug]||null}).catch(function(){return null})}
export function triagem(){
 return css().then(function(){
  var g=gaveta('triagem','Conte o seu caso','Em 3 perguntas'),c=g.corpo,r={};
  function passo(n,total){return '<p class="gv-prog" aria-label="Passo '+n+' de '+total+'">'+[1,2,3].map(function(i){return '<i class="'+(i<=n?'on':'')+'"></i>'}).join('')+'</p>'}
  function opcoes(lista){return '<div class="gv-opts">'+lista.map(function(o,i){return '<button type="button" data-i="'+i+'">'+esc(o)+ICO.seta+'</button>'}).join('')+'</div>'}
  var urg='<div class="gv-urgente"><p><b>Em perigo agora?</b> Ligue 190. Violência contra a mulher: Ligue 180, gratuito, 24 horas.</p>'+telBtns()+'</div>';
  function foco(){var h=c.querySelector('.gv-q');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}c.scrollTop=0;g.el.querySelector('.gv-folha').scrollTop=0}
  function q1(){c.innerHTML=passo(1)+'<h3 class="gv-q">O que trouxe você até aqui?</h3>'+opcoes(Q1.map(function(o){return o[1]}))+urg+'<p class="gv-seg">Nenhuma resposta sai do seu aparelho nem fica guardada.</p>'+aviso();
   [].forEach.call(c.querySelectorAll('.gv-opts button'),function(b){b.addEventListener('click',function(){r.q1=Q1[+b.dataset.i];q2()})})}
  function voltar(f){var b=d.createElement('button');b.type='button';b.className='gv-volta';b.textContent='← Voltar';b.addEventListener('click',f);c.insertBefore(b,c.firstChild)}
  function q2(){var q=Q2[r.q1[0]];c.innerHTML=passo(2)+'<h3 class="gv-q">'+esc(q[0])+'</h3>'+opcoes(q[1].map(function(o){return o[0]}))+(r.q1[0]==='prp'?urg:'');voltar(q1);foco();
   [].forEach.call(c.querySelectorAll('.gv-opts button'),function(b){b.addEventListener('click',function(){r.q2=q[1][+b.dataset.i];q3()})})}
  function q3(){c.innerHTML=passo(3)+'<h3 class="gv-q">Já existe um advogado cuidando deste caso?</h3>'+opcoes(['Sim, já tenho advogado','Ainda não']);voltar(q2);foco();
   [].forEach.call(c.querySelectorAll('.gv-opts button'),function(b){b.addEventListener('click',function(){r.adv=b.dataset.i==='0';fim()})})}
  function fim(){var area=r.q1[2],slug=r.q2[1],g2=slug.indexOf('g:')===0,href=g2?guia(slug.slice(2)):art(slug),porta=PORTA[area],ph=porta[1].indexOf('http')===0?porta[1]:u(porta[1]);
   c.innerHTML='<p class="gv-prog gv-ok" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i></p><h3 class="gv-q">Seu caminho</h3>'+
    '<p class="gv-porta">Porta: <a href="'+ph+'">'+esc(porta[0])+'</a></p>'+
    '<a class="gv-art" href="'+href+'"><span class="gv-k">Comece por este texto</span><span class="gv-at">'+esc(r.q2[0])+'</span>'+ICO.seta+'</a>'+
    (r.q1[0]==='prp'?urg:'')+
    '<button type="button" class="gv-bt gv-sec gv-abre-maleta">Organizar provas · '+esc(NOME[area])+'</button>'+
    (r.adv?'<p class="gv-l">Leve o texto e as provas organizadas ao seu advogado. É ele quem conhece o processo.</p>':'<p class="gv-l">Cada caso tem detalhes que um texto não alcança. Se quiser, fale com o advogado.</p>')+
    '<a class="gv-bt gv-zap" data-cta="whatsapp-triagem" href="'+zap('triagem',NOME[area])+'" rel="noopener">Falar com o advogado</a>'+
    '<button type="button" class="gv-volta gv-recomeca">Recomeçar</button>'+aviso();
   if(!g2)titulo(slug).then(function(t){var e=c.querySelector('.gv-at');if(t&&e)e.textContent=t});
   c.querySelector('.gv-recomeca').addEventListener('click',function(){r={};q1();foco()});
   c.querySelector('.gv-abre-maleta').addEventListener('click',function(){maleta(area)});
   var z=c.querySelector('.gv-zap');z.addEventListener('click',function(){if(w.dataLayer)w.dataLayer.push({event:'whatsapp_click',cta_id:'whatsapp-triagem'})});
   foco()}
  q1();
  return g;
 });
}

export {ferramentaPdf,carregaPdfLib,css as carregaCss};
