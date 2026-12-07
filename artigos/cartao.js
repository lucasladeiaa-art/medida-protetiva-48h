(function () {
  'use strict';
  var box = document.getElementById('cartao');
  if (!box) return;
  var btn = box.querySelector('[data-aba-share]');
  if (!btn) return;
  btn.hidden = false;
  function texto() {
    var t = [];
    box.querySelectorAll('.aba-celular-title, .aba-celular-sub, li, .aba-celular-prazo').forEach(function (n, i) {
      t.push(n.tagName === 'LI' ? '• ' + n.textContent.trim() : n.textContent.trim());
    });
    return t.join('\n');
  }
  function url() {
    var l = document.querySelector('link[rel="canonical"]');
    return ((l && l.href) || location.href.split('#')[0]) + '#cartao';
  }
  btn.addEventListener('click', function () {
    var dados = { title: document.title, text: texto(), url: url() };
    if (navigator.share) { navigator.share(dados).catch(function () {}); return; }
    var conteudo = dados.text + '\n' + dados.url;
    var feito = function () { btn.textContent = 'Cartão copiado'; setTimeout(function () { btn.textContent = 'Salvar ou enviar este cartão'; }, 2500); };
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(conteudo).then(feito, function () {}); }
  });
})();
