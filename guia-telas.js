/* Guia de telas: busca, filtro por situação, abrir/fechar fichas e índice lateral. Sem dependências e sem gravar nada no navegador. */
(function () {
  'use strict';
  var itens = Array.prototype.slice.call(document.querySelectorAll('.gt-item'));
  var telas = Array.prototype.slice.call(document.querySelectorAll('.gt-tela[data-situacao]:not([data-situacao=""])'));
  var areas = Array.prototype.slice.call(document.querySelectorAll('.gt-area'));
  var busca = document.getElementById('gt-busca');
  var situacao = document.getElementById('gt-situacao');
  var status = document.getElementById('gt-status');
  var vazio = document.getElementById('gt-vazio');
  var indice = document.getElementById('gt-indice');

  function normalizar(t) { return String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim(); }

  function filtrar() {
    var q = normalizar(busca.value);
    var palavras = q ? q.split(/\s+/) : [];
    var sit = situacao.value;
    var visiveis = 0;

    itens.forEach(function (el) {
      var alvo = normalizar(el.getAttribute('data-busca') || '');
      var okBusca = palavras.every(function (p) { return alvo.indexOf(p) !== -1; });
      var temSituacao = el.hasAttribute('data-situacao') && el.getAttribute('data-situacao') !== '';
      var okSituacao = !sit || (temSituacao && el.getAttribute('data-situacao') === sit);
      var mostrar = okBusca && okSituacao;
      el.hidden = !mostrar;
      if (el.classList.contains('gt-tela')) {
        if (mostrar && q && !el.open) { el.open = true; el.setAttribute('data-auto', ''); }
        if ((!q || !mostrar) && el.hasAttribute('data-auto')) { el.open = false; el.removeAttribute('data-auto'); }
        if (mostrar && temSituacao) visiveis += 1;
      }
      var link = indice.querySelector('a[href="#' + el.id + '"]');
      if (link) link.parentNode.hidden = !mostrar;
    });

    areas.forEach(function (a) { a.hidden = !a.querySelector('.gt-tela:not([hidden])'); });
    vazio.hidden = visiveis > 0 || !!document.querySelector('.gt-geral:not([hidden])');
    status.textContent = (q || sit) ? visiveis + ' de ' + telas.length + ' telas.' : telas.length + ' telas.';
  }

  function abrirAlvo() {
    var id = decodeURIComponent(location.hash.slice(1));
    var el = id && document.getElementById(id);
    if (!el) return;
    if (el.hidden) { busca.value = ''; situacao.value = ''; filtrar(); }
    if (el.tagName === 'DETAILS') el.open = true;
    el.scrollIntoView({ block: 'start' });
  }

  function marcarAtivo() {
    var topo = window.innerHeight * 0.3; var atual = null;
    itens.concat(areas).forEach(function (el) {
      if (el.hidden) return;
      var r = el.getBoundingClientRect();
      if (r.top <= topo && r.bottom > topo) atual = el;
    });
    Array.prototype.forEach.call(indice.querySelectorAll('a.ativo'), function (a) { a.classList.remove('ativo'); });
    if (atual && atual.id) { var a = indice.querySelector('a[href="#' + atual.id + '"]'); if (a) a.classList.add('ativo'); }
  }

  busca.addEventListener('input', filtrar);
  situacao.addEventListener('change', filtrar);
  document.getElementById('gt-abrir').addEventListener('click', function () { telas.forEach(function (t) { if (!t.hidden) t.open = true; }); });
  document.getElementById('gt-fechar').addEventListener('click', function () { telas.forEach(function (t) { t.open = false; t.removeAttribute('data-auto'); }); });
  window.addEventListener('hashchange', abrirAlvo);
  window.addEventListener('scroll', marcarAtivo, { passive: true });
  window.addEventListener('beforeprint', function () { telas.forEach(function (t) { t.open = true; }); });
  filtrar();
  abrirAlvo();
  marcarAtivo();
})();
