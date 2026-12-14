(() => {
  "use strict";

  const checklist = window.SpaceMasterChecklist;
  const dialog = document.querySelector("#entrega-modal");
  const code = document.querySelector("#entrega-modal-codigo");
  const title = document.querySelector("#entrega-modal-titulo");
  const meta = document.querySelector("#entrega-modal-meta");
  const details = document.querySelector("#entrega-modal-detalhes");
  const registry = document.querySelector("#entrega-modal-original");

  function showDelivery(task, delivery, body) {
    code.textContent = task.id + " · Registro de entregas";
    title.textContent = task.querySelector(".task-title").textContent;
    const badges = delivery.querySelectorAll(".entrega-selo, .entrega-data");
    meta.replaceChildren(...Array.from(badges, item => document.importNode(item, true)));

    const summary = delivery.querySelector(".entrega-resumo");
    details.replaceChildren();
    if (summary) details.append(document.importNode(summary, true));
    details.append(document.importNode(body, true));
    for (const link of details.querySelectorAll('a[href^="index.html#"]')) {
      link.setAttribute("href", link.hash);
    }
    registry.href = "entregas.html#" + delivery.id;
    dialog.showModal();
    dialog.querySelector(".demanda-conteudo").scrollTop = 0;
  }

  dialog.addEventListener("click", event => {
    if (!event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey &&
        event.target.closest('a[href^="#"]')) dialog.close();
  });

  checklist.registroPronto.then(() => {
    for (const task of document.querySelectorAll(".task")) {
      const delivery = checklist.entrega("tarefa:" + task.id);
      const body = delivery?.querySelector(".entrega-detalhes .task-meta");
      if (!body) continue;
      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "painel-botao roadmap-entrega";
      trigger.textContent = "Ver entrega";
      trigger.setAttribute("aria-label", "Ver entrega " + task.id);
      trigger.setAttribute("aria-haspopup", "dialog");
      trigger.addEventListener("click", () => showDelivery(task, delivery, body));
      task.querySelector(".task-body .check-editor").after(trigger);
    }
  });
})();
