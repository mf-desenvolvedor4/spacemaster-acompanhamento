(function () {
  'use strict';
  var CHAVE = 'spacemaster.qa.v1';
  var CHAVE_AMBIENTE = 'spacemaster.qa.ambiente';
  var todas = (window.QA_TELAS || []).slice();
  var AMBIENTES = {
    web: 'Roteiro do site (navegador), com as contas e os dados do ambiente local.',
    mobile: 'Roteiro do app no aparelho (Android e iOS). Prepare o ambiente como em docs/roteiro-teste-app.md.'
  };
  var ambiente = lerAmbiente();
  var telas = todas.filter(doAmbiente);
  function doAmbiente(t) { return (t.ambiente || 'web') === ambiente; }
  function lerAmbiente() {
    var q = /[?&]ambiente=(web|mobile)/.exec(location.search);
    if (q) return q[1];
    try { var v = localStorage.getItem(CHAVE_AMBIENTE); if (v === 'web' || v === 'mobile') return v; } catch (_) {}
    return 'web';
  }
  function trocarAmbiente(novo) {
    ambiente = novo;
    try { localStorage.setItem(CHAVE_AMBIENTE, novo); } catch (_) {}
    telas = todas.filter(doAmbiente);
    renderizar();
  }
  var estado = carregar();

  function carregar() {
    try {
      var e = JSON.parse(localStorage.getItem(CHAVE) || '{}');
      return { marcas: e.marcas || {}, notas: e.notas || {} };
    } catch (_) { return { marcas: {}, notas: {} }; }
  }
  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (_) { status('Não foi possível salvar neste navegador.'); }
  }
  function el(tag, attrs, filhos) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'texto') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (filhos || []).forEach(function (f) { if (f) n.appendChild(f); });
    return n;
  }
  function status(t) { document.getElementById('qa-status').textContent = t || ''; }

  var SECOES = [
    ['casos', 'Casos de teste', 'c'],
    ['criterios', 'Critérios de aceite', 'a'],
    ['regras', 'Regras de negócio', 'r']
  ];

  function itensDe(t) {
    var lista = [];
    SECOES.forEach(function (s) {
      (t[s[0]] || []).forEach(function (it, i) {
        lista.push({ chave: t.id + '.' + (it.id || s[2] + (i + 1)), secao: s[0], item: it });
      });
    });
    return lista;
  }
  function contar(lista) {
    var f = 0;
    lista.forEach(function (x) { if (estado.marcas[x.chave]) f++; });
    return { feitos: f, total: lista.length };
  }
  function pct(c) { return c.total ? Math.round(c.feitos * 100 / c.total) : 0; }

  function filtros() {
    return {
      busca: document.getElementById('qa-busca').value.trim().toLowerCase(),
      etapa: document.getElementById('qa-etapa').value,
      situacao: document.getElementById('qa-situacao').value,
      itens: document.getElementById('qa-itens').value
    };
  }
  function textoTela(t) {
    return [t.titulo, t.caminho, t.area, (t.tarefas || []).join(' '), t.objetivo,
      itensDe(t).map(function (x) { return [x.item.titulo, x.item.texto, x.item.esperado].join(' '); }).join(' ')].join(' ').toLowerCase();
  }
  function passa(t, f) {
    if (f.etapa && String(t.etapa) !== f.etapa) return false;
    if (f.situacao && t.situacao !== f.situacao) return false;
    if (f.busca && textoTela(t).indexOf(f.busca) < 0) return false;
    if (f.itens) {
      var c = contar(itensDe(t));
      if (f.itens === 'pendentes' && c.feitos === c.total) return false;
      if (f.itens === 'marcados' && c.feitos === 0) return false;
    }
    return true;
  }

  function itemEl(x) {
    var it = x.item;
    var cb = el('input', { type: 'checkbox', 'data-chave': x.chave });
    cb.checked = !!estado.marcas[x.chave];
    var titulo = el('span', { class: 'titulo', texto: it.titulo || it.texto || '' });
    var corpo = el('span', {}, [titulo, it.tarefa ? el('span', { class: 'tarefa', texto: it.tarefa }) : null]);
    var li = el('li', { class: 'qa-item' + (cb.checked ? ' feito' : '') });
    li.appendChild(el('label', {}, [cb, corpo]));
    if (x.secao === 'casos') {
      var d = el('div', { class: 'qa-detalhe' });
      if (it.conta) d.appendChild(el('div', {}, [el('b', { texto: 'Conta: ' }), document.createTextNode(it.conta)]));
      if (it.passos && it.passos.length) {
        var ol = el('ol');
        it.passos.forEach(function (p) { ol.appendChild(el('li', { texto: p })); });
        d.appendChild(el('div', {}, [el('b', { texto: 'Passos' }), ol]));
      }
      if (it.esperado) d.appendChild(el('div', {}, [el('b', { texto: 'Esperado: ' }), document.createTextNode(it.esperado)]));
      li.appendChild(d);
    }
    var ta = el('textarea', { 'aria-label': 'Observação do QA', placeholder: 'Observação (opcional)', 'data-nota': x.chave });
    ta.value = estado.notas[x.chave] || '';
    li.appendChild(ta);
    return li;
  }

  function telaEl(t, f) {
    var lista = itensDe(t);
    var c = contar(lista);
    var det = el('details', { class: 'qa-tela', id: 'tela-' + t.id });
    var sum = el('summary', {}, [
      el('h3', { texto: t.titulo }),
      t.caminho ? el('code', { class: 'qa-caminho', texto: t.caminho }) : null,
      el('span', { class: 'qa-selo', 'data-s': t.situacao, texto: t.situacao === 'parcial' ? 'Parcial' : 'Validada' }),
      el('span', { class: 'qa-selo', texto: 'Etapa ' + t.etapa }),
      el('span', { class: 'pct', 'data-pct-tela': t.id, texto: c.feitos + '/' + c.total })
    ]);
    det.appendChild(sum);
    var corpo = el('div', { class: 'qa-corpo' });
    var meta = el('div', { class: 'qa-meta' });
    if (t.tarefas && t.tarefas.length) meta.appendChild(el('div', {}, [el('b', { texto: 'Tarefas: ' }), document.createTextNode(t.tarefas.join(', '))]));
    if (t.contas) meta.appendChild(el('div', {}, [el('b', { texto: 'Contas: ' }), document.createTextNode(t.contas)]));
    if (t.objetivo) meta.appendChild(el('div', {}, [el('b', { texto: 'Objetivo: ' }), document.createTextNode(t.objetivo)]));
    corpo.appendChild(meta);
    if (t.limites) corpo.appendChild(el('div', { class: 'qa-limites' }, [el('b', { texto: 'Limites conhecidos: ' }), document.createTextNode(t.limites)]));
    SECOES.forEach(function (s) {
      var xs = lista.filter(function (x) { return x.secao === s[0]; });
      if (f.itens === 'pendentes') xs = xs.filter(function (x) { return !estado.marcas[x.chave]; });
      if (f.itens === 'marcados') xs = xs.filter(function (x) { return estado.marcas[x.chave]; });
      if (!xs.length) return;
      var ul = el('ul');
      xs.forEach(function (x) { ul.appendChild(itemEl(x)); });
      corpo.appendChild(el('section', { class: 'qa-secao' }, [el('h4', { texto: s[1] }), ul]));
    });
    det.appendChild(corpo);
    return det;
  }

  function renderizar() {
    var f = filtros();
    var visiveis = telas.filter(function (t) { return passa(t, f); });
    var alvo = document.getElementById('qa-telas');
    alvo.textContent = '';
    var areas = [];
    visiveis.forEach(function (t) { if (areas.indexOf(t.area) < 0) areas.push(t.area); });
    areas.forEach(function (a, i) {
      alvo.appendChild(el('h2', { class: 'qa-area-titulo', id: 'area-' + i, texto: a }));
      visiveis.filter(function (t) { return t.area === a; }).forEach(function (t) {
        var d = telaEl(t, f);
        if (f.busca || visiveis.length <= 3) d.open = true;
        alvo.appendChild(d);
      });
    });
    if (!visiveis.length) alvo.appendChild(el('p', { class: 'qa-vazio', texto: telas.length ? 'Nenhuma tela para os filtros escolhidos.' : 'Nenhum dado de teste carregado.' }));
    indice(visiveis, areas);
    progresso();
    botoesAmbiente();
  }

  function indice(visiveis, areas) {
    var nav = document.getElementById('qa-indice');
    nav.textContent = '';
    areas.forEach(function (a) {
      nav.appendChild(el('h2', { texto: a }));
      var ul = el('ul');
      visiveis.filter(function (t) { return t.area === a; }).forEach(function (t) {
        var c = contar(itensDe(t));
        var link = el('a', { href: '#tela-' + t.id, 'data-ind': t.id }, [
          el('span', { texto: t.titulo }), el('span', { class: 'pct', 'data-ind-pct': t.id, texto: pct(c) + '%' })]);
        link.addEventListener('click', function () {
          var d = document.getElementById('tela-' + t.id); if (d) d.open = true;
        });
        ul.appendChild(el('li', {}, [link]));
      });
      nav.appendChild(ul);
    });
  }

  function botoesAmbiente() {
    ['web', 'mobile'].forEach(function (a) {
      var itens = [];
      todas.filter(function (t) { return (t.ambiente || 'web') === a; }).forEach(function (t) { itens = itens.concat(itensDe(t)); });
      document.getElementById('qa-amb-' + a).textContent = pct(contar(itens)) + '%';
      document.querySelector('[data-ambiente="' + a + '"]').setAttribute('aria-pressed', String(a === ambiente));
    });
    document.getElementById('qa-amb-texto').textContent = AMBIENTES[ambiente];
  }

  function progresso() {
    var todos = [];
    telas.forEach(function (t) { todos = todos.concat(itensDe(t)); });
    var c = contar(todos);
    document.getElementById('qa-pct').textContent = pct(c) + '%';
    document.getElementById('qa-pct-txt').textContent = c.feitos + ' de ' + c.total + ' itens marcados em ' + telas.length + ' telas (' + (ambiente === 'mobile' ? 'mobile' : 'web') + ')';
    document.getElementById('qa-barra-geral').style.width = pct(c) + '%';
    telas.forEach(function (t) {
      var ct = contar(itensDe(t));
      var a = document.querySelector('[data-pct-tela="' + t.id + '"]'); if (a) a.textContent = ct.feitos + '/' + ct.total;
      var b = document.querySelector('[data-ind-pct="' + t.id + '"]'); if (b) b.textContent = pct(ct) + '%';
    });
    botoesAmbiente();
  }

  document.querySelectorAll('[data-ambiente]').forEach(function (b) {
    b.addEventListener('click', function () { trocarAmbiente(b.dataset.ambiente); });
  });
  document.addEventListener('change', function (e) {
    var cb = e.target.closest && e.target.closest('input[data-chave]');
    if (!cb) return;
    if (cb.checked) estado.marcas[cb.dataset.chave] = new Date().toISOString().slice(0, 10);
    else delete estado.marcas[cb.dataset.chave];
    cb.closest('.qa-item').classList.toggle('feito', cb.checked);
    salvar(); progresso();
  });
  document.addEventListener('input', function (e) {
    var ta = e.target.closest && e.target.closest('textarea[data-nota]');
    if (!ta) return;
    if (ta.value.trim()) estado.notas[ta.dataset.nota] = ta.value; else delete estado.notas[ta.dataset.nota];
    salvar();
  });
  ['qa-busca', 'qa-etapa', 'qa-situacao', 'qa-itens'].forEach(function (id) {
    document.getElementById(id).addEventListener('input', renderizar);
  });

  document.getElementById('qa-exportar').addEventListener('click', function () {
    var blob = new Blob([JSON.stringify({ versao: 1, exportadoEm: new Date().toISOString(), marcas: estado.marcas, notas: estado.notas }, null, 2)], { type: 'application/json' });
    var a = el('a', { href: URL.createObjectURL(blob), download: 'qa-spacemaster-' + new Date().toISOString().slice(0, 10) + '.json' });
    document.body.appendChild(a); a.click(); a.remove();
    status('Backup exportado.');
  });
  document.getElementById('qa-importar').addEventListener('click', function () { document.getElementById('qa-arquivo').click(); });
  document.getElementById('qa-arquivo').addEventListener('change', function (e) {
    var arq = e.target.files[0]; if (!arq) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var d = JSON.parse(r.result);
        if (!d || typeof d.marcas !== 'object') throw new Error('formato');
        estado = { marcas: d.marcas || {}, notas: d.notas || {} };
        salvar(); renderizar(); status('Marcações importadas.');
      } catch (_) { status('Arquivo inválido: use um backup exportado por esta página.'); }
    };
    r.readAsText(arq); e.target.value = '';
  });
  document.getElementById('qa-limpar').addEventListener('click', function () {
    if (!window.confirm('Apagar todas as marcações e observações deste navegador? Exporte antes se quiser guardá-las.')) return;
    estado = { marcas: {}, notas: {} }; salvar(); renderizar(); status('Marcações apagadas.');
  });

  renderizar();
})();
