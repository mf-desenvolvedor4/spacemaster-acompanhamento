(() => {
  "use strict";

  const storageKey = "spacemaster.acompanhamento.v1";
  const legacyKey = "spacemaster.roadmap.concluidas.v2";
  const itemKey = /^(?:etapa:[1-4]|tarefa:[A-Z]+-\d{2}|tabela:[a-z0-9_]+|consulta:[a-z0-9_]+|validacao:[a-z0-9-]+)$/;
  const labels = { open: "Em aberto", done: "Concluído", blocked: "Erro ou impedimento", future: "PRO FUTURO" };
  const statusLabel = status => status === "partial" ? "Em aberto · parcial" : labels[status];
  const maxNote = 4000;
  const maxBackupSize = 5_000_000;
  const listeners = new Set();
  let message = "Salvo neste navegador. Use o JSON para levar suas marcações a outro navegador.";
  let items = new Map();
  let unsaved = false;

  function decode(data) {
    if (!data || data.version !== 1 || !data.items || typeof data.items !== "object" || Array.isArray(data.items)) {
      throw new Error("Formato de acompanhamento inválido.");
    }

    const restored = new Map();
    for (const [key, entry] of Object.entries(data.items)) {
      if (!itemKey.test(key) || !entry || !Object.hasOwn(labels, entry.status) ||
          (Object.hasOwn(entry, "manual") && typeof entry.manual !== "boolean") ||
          typeof entry.note !== "string" || entry.note.length > maxNote) {
        throw new Error("Há uma marcação inválida no JSON.");
      }
      if (entry.status !== "open" || entry.note || entry.manual) {
        restored.set(key, { status: entry.status, note: entry.note, ...(entry.manual && { manual: true }) });
      }
    }
    return restored;
  }

  function encoded() {
    return JSON.stringify({ version: 1, items: Object.fromEntries(items) }, null, 2);
  }

  function persist() {
    try {
      localStorage.setItem(storageKey, encoded());
      unsaved = false;
      message = "Salvo neste navegador. Use o JSON para levar suas marcações a outro navegador.";
    } catch {
      unsaved = true;
      message = "O salvamento local falhou. Exporte o JSON antes de fechar a página.";
    }
  }

  try {
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) {
      items = decode(JSON.parse(stored));
    } else {
      const old = JSON.parse(localStorage.getItem(legacyKey) ?? "[]");
      if (Array.isArray(old)) {
        for (const id of old) {
          const key = "tarefa:" + id;
          if (typeof id === "string" && itemKey.test(key)) items.set(key, { status: "done", note: "" });
        }
      }
      persist();
    }
  } catch {
    message = "O progresso anterior não pôde ser lido. Você pode restaurar uma cópia em JSON.";
  }

  const subscribe = listener => listeners.add(listener);
  const notify = () => listeners.forEach(listener => listener());
  const entryOf = key => items.get(key) ?? { status: "open", note: "" };

  // O registro é o padrão publicado. Uma alteração pessoal explícita pode substituí-lo neste navegador.
  // O campo opcional manual distingue essa escolha das antigas marcações que ficavam sob o registro.
  // Cada item usa data-tarefa="CODIGO" e data-resultado="validada | parcial | impedimento | pro-futuro".
  const registroUrl = "entregas.html";
  const statusDoResultado = { validada: "done", parcial: "partial", impedimento: "blocked", "pro-futuro": "future" };
  const registro = new Map();

  function lerRegistro(raiz) {
    registro.clear();
    for (const item of raiz.querySelectorAll("#lista-entregas > li[data-tarefa]")) {
      const key = "tarefa:" + item.dataset.tarefa;
      const resultado = item.dataset.resultado;
      if (itemKey.test(key) && Object.hasOwn(statusDoResultado, resultado) && !registro.has(key)) {
        registro.set(key, { situacao: statusDoResultado[resultado], item });
      }
    }
  }

  let consultandoRegistro = false;
  let registroPronto = Promise.resolve();
  if (document.querySelector("#lista-entregas")) {
    lerRegistro(document);
  } else {
    // Em file://, o navegador pode restringir a leitura do registro de outra página.
    consultandoRegistro = true;
    registroPronto = fetch(new URL(registroUrl, location.href), { cache: "no-cache" })
      .then(resposta => (resposta.ok ? resposta.text() : Promise.reject(new Error("HTTP " + resposta.status))))
      .then(html => {
        lerRegistro(new DOMParser().parseFromString(html, "text/html"));
      })
      .catch(() => {
        // Sem o registro, a página mostra apenas as marcações pessoais.
      })
      .finally(() => {
        consultandoRegistro = false;
        notify();
      });
  }

  const status = key => {
    const entry = entryOf(key);
    return entry.manual ? entry.status : registro.get(key)?.situacao ?? entry.status;
  };
  const entrega = key => registro.get(key)?.item;
  const linkRegistro = key => {
    const codigo = key.slice("tarefa:".length);
    return registroUrl + "#entrega-" + codigo;
  };

  function update(key, changes) {
    try {
      const latest = localStorage.getItem(storageKey);
      if (!unsaved && latest !== null) items = decode(JSON.parse(latest));
    } catch {
      // Keep the session's changes when browser storage is unavailable.
    }
    const entry = { ...entryOf(key), ...changes };
    if (entry.status === "open" && !entry.note && !entry.manual) items.delete(key);
    else items.set(key, entry);
    persist();
    notify();
  }

  window.addEventListener("storage", event => {
    if (event.key !== storageKey || unsaved) return;
    try {
      items = event.newValue === null ? new Map() : decode(JSON.parse(event.newValue));
      notify();
    } catch {
      // Keep the current view if the other tab provided invalid data.
    }
  });

  function track(key, host, title, badgeHost) {
    const editor = document.createElement("div");
    editor.className = "check-editor";
    editor.innerHTML = [
      '<label class="check-select"><span>Situação</span><select></select></label>',
      '<label class="check-note" hidden>Motivo do impedimento',
      '<textarea rows="2" maxlength="' + maxNote + '" placeholder="Descreva o erro ou o que impede o avanço."></textarea></label>',
      '<p class="check-origem" hidden><span></span><a>registro de entregas</a>.</p>'
    ].join("");
    const select = editor.querySelector("select");
    const label = editor.querySelector(".check-select span");
    const note = editor.querySelector("textarea");
    const origem = editor.querySelector(".check-origem");
    origem.querySelector("a").href = linkRegistro(key);
    note.setAttribute("aria-label", "Motivo do impedimento de " + title);
    for (const [value, label] of Object.entries(labels)) select.add(new Option(label, value));
    const opcaoRegistro = new Option("", "registro");
    host.prepend(editor);

    const badge = document.createElement("span");
    badge.className = "check-badge";
    if (badgeHost) badgeHost.append(badge);

    const render = () => {
      const entry = entryOf(key);
      const situacao = status(key);
      const publicada = registro.get(key)?.situacao;
      label.textContent = publicada ? "Marcação pessoal" : "Situação";
      select.setAttribute("aria-label", label.textContent + " de " + title);
      if (publicada) {
        opcaoRegistro.textContent = "Usar registro · " + statusLabel(publicada);
        if (!opcaoRegistro.parentElement) select.prepend(opcaoRegistro);
      } else {
        opcaoRegistro.remove();
      }
      select.value = publicada && !entry.manual ? "registro" : entry.status;
      select.disabled = consultandoRegistro && key.startsWith("tarefa:");
      origem.hidden = !publicada;
      origem.querySelector("span").textContent = entry.manual
        ? (unsaved ? "Marcação pessoal nesta aba. " : "Marcação pessoal salva neste navegador. ") + "Situação publicada no "
        : "Situação definida pelo ";
      note.closest("label").hidden = select.value !== "blocked";
      if (note.value !== entry.note) note.value = entry.note;
      if (badgeHost) {
        badge.textContent = statusLabel(situacao);
        badge.dataset.status = situacao;
      }
    };
    select.addEventListener("change", () => {
      const next = select.value;
      if (next === "registro") {
        update(key, { status: "open", manual: false });
        return;
      }
      update(key, { status: next, manual: registro.has(key) });
      if (next === "blocked" && note.getClientRects().length) note.focus();
    });
    note.addEventListener("input", () => update(key, { note: note.value }));
    render();
    subscribe(render);
  }

  function meter(host, label, keys) {
    const row = document.createElement("div");
    row.className = "check-meter";
    row.innerHTML = '<div class="check-meter-title"><span></span><span></span></div><progress></progress><p class="check-totals"></p>';
    const [name, value] = row.querySelectorAll(".check-meter-title span");
    const bar = row.querySelector("progress");
    const counts = row.querySelector(".check-totals");
    name.textContent = label;
    bar.setAttribute("aria-label", label);
    bar.max = keys.length;
    host.append(row);

    const render = () => {
      const totals = { open: 0, partial: 0, done: 0, blocked: 0, future: 0 };
      for (const key of keys) totals[status(key)]++;
      const percent = Math.round(100 * totals.done / keys.length);
      bar.value = totals.done;
      value.textContent = totals.done + " / " + keys.length + " · " + percent + "%";
      const partes = [totals.open + " em aberto"];
      if (totals.partial) partes.push(totals.partial + " com entrega parcial");
      if (totals.future) partes.push(totals.future + " em PRO FUTURO");
      partes.push(totals.blocked + " com impedimento");
      counts.textContent = partes.join(" · ");
    };
    render();
    subscribe(render);
  }

  function backup(host) {
    const panel = document.createElement("div");
    panel.className = "check-backup";
    panel.innerHTML = [
      '<p class="check-storage"></p>',
      '<div class="check-actions"><button type="button" data-export>Exportar JSON</button>',
      '<button type="button" data-import>Restaurar JSON</button>',
      '<input type="file" accept=".json,application/json" hidden></div>',
      '<p class="check-feedback" role="status"></p>'
    ].join("");
    host.append(panel);
    const fileInput = panel.querySelector("input");
    const feedback = panel.querySelector(".check-feedback");
    const report = text => { feedback.textContent = text; };
    const render = () => { panel.querySelector(".check-storage").textContent = message; };
    render();
    subscribe(render);

    panel.querySelector("[data-export]").addEventListener("click", () => {
      const blob = new Blob([encoded() + "\n"], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "spacemaster-progresso.json";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
      report("Cópia em JSON gerada.");
    });
    panel.querySelector("[data-import]").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      const file = fileInput.files[0];
      fileInput.value = "";
      if (!file) return;
      try {
        if (file.size > maxBackupSize) throw new Error("Backup acima do limite de 5 MB.");
        const restored = decode(JSON.parse(await file.text()));
        if (items.size && !window.confirm("Substituir as marcações e observações deste navegador pelo conteúdo do JSON?")) {
          report("Restauração cancelada.");
          return;
        }
        items = restored;
        persist();
        notify();
        report("Marcações e observações restauradas do JSON.");
      } catch {
        report("Não foi possível restaurar o progresso. Escolha um JSON de acompanhamento da SpaceMaster.");
      }
    });
  }

  window.SpaceMasterChecklist = { status, track, meter, backup, subscribe, registroPronto, entrega };
})();
