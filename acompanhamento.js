(() => {
  "use strict";

  const storageKey = "spacemaster.acompanhamento.v1";
  const legacyKey = "spacemaster.roadmap.concluidas.v2";
  const itemKey = /^(?:etapa:[1-4]|tarefa:[A-Z]+-\d{2}|tabela:[a-z0-9_]+|consulta:[a-z0-9_]+|validacao:[a-z0-9-]+)$/;
  const labels = { open: "Em aberto", done: "Concluído", blocked: "Erro ou impedimento" };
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
          typeof entry.note !== "string" || entry.note.length > maxNote) {
        throw new Error("Há uma marcação inválida no JSON.");
      }
      if (entry.status !== "open" || entry.note) restored.set(key, { status: entry.status, note: entry.note });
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
  const status = key => entryOf(key).status;

  function update(key, changes) {
    try {
      const latest = localStorage.getItem(storageKey);
      if (!unsaved && latest !== null) items = decode(JSON.parse(latest));
    } catch {
      // Keep the session's changes when browser storage is unavailable.
    }
    const entry = { ...entryOf(key), ...changes };
    if (entry.status === "open" && !entry.note) items.delete(key);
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
      '<label class="check-select">Situação <select></select></label>',
      '<label class="check-note" hidden>Motivo do impedimento',
      '<textarea rows="2" maxlength="' + maxNote + '" placeholder="Descreva o erro ou o que impede o avanço."></textarea></label>'
    ].join("");
    const select = editor.querySelector("select");
    const note = editor.querySelector("textarea");
    select.setAttribute("aria-label", "Situação de " + title);
    note.setAttribute("aria-label", "Motivo do impedimento de " + title);
    for (const [value, label] of Object.entries(labels)) select.add(new Option(label, value));
    host.prepend(editor);

    const badge = document.createElement("span");
    badge.className = "check-badge";
    if (badgeHost) badgeHost.append(badge);

    const render = () => {
      const entry = entryOf(key);
      select.value = entry.status;
      note.closest("label").hidden = entry.status !== "blocked";
      if (note.value !== entry.note) note.value = entry.note;
      if (badgeHost) {
        badge.textContent = labels[entry.status];
        badge.dataset.status = entry.status;
      }
    };
    select.addEventListener("change", () => {
      const next = select.value;
      update(key, { status: next });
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
      const totals = { open: 0, done: 0, blocked: 0 };
      for (const key of keys) totals[status(key)]++;
      const percent = Math.round(100 * totals.done / keys.length);
      bar.value = totals.done;
      value.textContent = totals.done + " / " + keys.length + " · " + percent + "%";
      counts.textContent = totals.open + " em aberto · " + totals.blocked + " com impedimento";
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

  window.SpaceMasterChecklist = { status, track, meter, backup, subscribe };
})();