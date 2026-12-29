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
    registrarMudanca('marcas', cb.dataset.chave, cb.checked ? estado.marcas[cb.dataset.chave] : null);
  });
  document.addEventListener('input', function (e) {
    var ta = e.target.closest && e.target.closest('textarea[data-nota]');
    if (!ta) return;
    if (ta.value.trim()) estado.notas[ta.dataset.nota] = ta.value; else delete estado.notas[ta.dataset.nota];
    salvar();
    registrarMudanca('notas', ta.dataset.nota, ta.value.trim() ? ta.value : null);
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
        salvar(); renderizar(); marcarSubstituicao(); status('Marcações importadas.');
      } catch (_) { status('Arquivo inválido: use um backup exportado por esta página.'); }
    };
    r.readAsText(arq); e.target.value = '';
  });

  // ===== Salvar no servidor (só na VM de homologação) =====
  // Um único registro compartilhado, sem nome nem login. A página tenta falar com ../qa-api/. Onde esse serviço não
  // existe (GitHub Pages, arquivo aberto do disco), nada disso liga e tudo continua só neste navegador.
  // Cada alteração segue como "patch" (só o item mexido): duas pessoas marcando itens diferentes não se apagam.
  var CHAVE_SINC = 'spacemaster.qa.sincronizado';
  var CHAVE_PEND = 'spacemaster.qa.pendencias';
  var API = '../qa-api/';
  var REGISTRO = 'registro/geral';
  var servidor = { ativo: false, ultimo: null, timer: null, enviando: false };
  var lote = null;
  var pend = lerPend();

  function lerLS(k) { try { return localStorage.getItem(k); } catch (_) { return null; } }
  function gravarLS(k, v) { try { if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (_) {} }
  function vazio() { return { substituir: false, marcas: {}, notas: {} }; }
  function lerPend() {
    try { var p = JSON.parse(lerLS(CHAVE_PEND) || 'null'); if (p && p.marcas && p.notas) return p; } catch (_) {}
    return vazio();
  }
  function unir(a, b) {
    return { substituir: !!(a && a.substituir) || b.substituir, marcas: Object.assign({}, a && a.marcas, b.marcas), notas: Object.assign({}, a && a.notas, b.notas) };
  }
  function temPend() { var p = unir(lote, pend); return p.substituir || Object.keys(p.marcas).length > 0 || Object.keys(p.notas).length > 0; }
  function gravarPend() { gravarLS(CHAVE_PEND, temPend() ? JSON.stringify(unir(lote, pend)) : null); }
  function temDados(e) { return Object.keys(e.marcas).length > 0 || Object.keys(e.notas).length > 0; }
  function hora() { return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); }
  function digitando() { var a = document.activeElement; return !!(a && a.tagName === 'TEXTAREA'); }
  function mesmoEstado(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function salvarLocal() {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch (_) { status('Não foi possível salvar neste navegador.'); }
  }
  function chamar(metodo, caminho, corpo) {
    return fetch(API + caminho, {
      method: metodo, cache: 'no-store',
      headers: corpo ? { 'Content-Type': 'application/json' } : undefined,
      body: corpo ? JSON.stringify(corpo) : undefined
    });
  }
  function adotar(remoto) {
    var novo = { marcas: remoto.marcas || {}, notas: remoto.notas || {} };
    servidor.ultimo = remoto.atualizadoEm || null;
    if (mesmoEstado(novo, estado)) return false;
    estado = novo; salvarLocal(); renderizar();
    return true;
  }

  // Chamados pelas ações da tela: registram o que mudou (valor, ou null para remover) e agendam o envio.
  function registrarMudanca(tipo, chave, valor) { pend[tipo][chave] = valor; gravarPend(); agendarEnvio(); }
  function marcarSubstituicao() { pend = { substituir: true, marcas: {}, notas: {} }; gravarPend(); agendarEnvio(); }
  function agendarEnvio() {
    if (!servidor.ativo) return;
    clearTimeout(servidor.timer);
    servidor.timer = setTimeout(enviar, 700);
  }
  function enviar() {
    if (!servidor.ativo || servidor.enviando || !temPend()) return Promise.resolve();
    servidor.enviando = true;
    lote = pend; pend = vazio();              // mudanças feitas durante o envio vão no próximo lote
    var req = lote.substituir
      ? chamar('PUT', REGISTRO, { marcas: estado.marcas, notas: estado.notas })
      : chamar('PATCH', REGISTRO, { marcas: lote.marcas, notas: lote.notas });
    return req.then(function (r) {
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json();
    }).then(function (reg) {
      lote = null; gravarPend(); gravarLS(CHAVE_SINC, '1');
      servidor.ultimo = reg.atualizadoEm;
      if (!temPend() && !digitando()) adotar(reg);   // traz o que a outra pessoa marcou ao mesmo tempo
      status('Salvo no servidor às ' + hora() + '.');
    }).catch(function () {
      pend = unir(lote, pend); lote = null; gravarPend();
      status('Sem conexão com o servidor: salvo só neste navegador. Tenta de novo na próxima alteração.');
    }).then(function () { servidor.enviando = false; if (temPend()) agendarEnvio(); });
  }

  // Ao abrir: se o servidor não tem nada e este navegador tem dados, envia; se este navegador está vazio, não faz nada.
  function sincronizar() {
    return chamar('GET', REGISTRO).then(function (r) {
      if (r.status === 404) {
        if (temDados(estado)) { marcarSubstituicao(); return enviar(); }
        status('Servidor pronto. O que for marcado aqui será salvo nele.');
        return null;
      }
      if (!r.ok) throw new Error('http ' + r.status);
      return r.json().then(function (remoto) {
        if (temPend()) return enviar();                                                // alterações feitas sem conexão
        if (!lerLS(CHAVE_SINC) && temDados(estado)) {                                  // primeira vez: junta, o servidor vence
          estado = { marcas: Object.assign({}, estado.marcas, remoto.marcas), notas: Object.assign({}, estado.notas, remoto.notas) };
          salvarLocal(); renderizar(); marcarSubstituicao(); return enviar();
        }
        adotar(remoto); gravarLS(CHAVE_SINC, '1');
        status('Carregado do servidor às ' + hora() + '.');
        return null;
      });
    }).catch(function () { status('Sem conexão com o servidor: salvo só neste navegador.'); });
  }

  // A outra pessoa marcou algo? A cada 10 s a tela se atualiza, sem mexer enquanto você digita uma nota.
  function consultarMudancas() {
    if (!servidor.ativo || servidor.enviando || temPend() || document.visibilityState !== 'visible' || digitando()) return;
    chamar('GET', REGISTRO).then(function (r) { return r.ok ? r.json() : null; }).then(function (remoto) {
      if (remoto && remoto.atualizadoEm !== servidor.ultimo && adotar(remoto)) status('Atualizado pelo servidor às ' + hora() + '.');
    }).catch(function () {});
  }

  function iniciarServidor() {
    if (typeof fetch !== 'function' || location.protocol === 'file:') return;
    chamar('GET', 'status').then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (!j || j.ok !== true) return;
      servidor.ativo = true;
      sincronizar();
      setInterval(consultarMudancas, 10000);
      document.addEventListener('visibilitychange', consultarMudancas);
    }).catch(function () {});
  }

  renderizar();
  iniciarServidor();
})();
