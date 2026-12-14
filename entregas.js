(() => {
  "use strict";

  const list = document.querySelector("#lista-entregas");
  const modal = document.querySelector("#demanda-modal");
  const code = document.querySelector("#demanda-codigo");
  const title = document.querySelector("#demanda-titulo");
  const feedback = document.querySelector("#demanda-status");
  const preview = document.querySelector("#demanda-ficha");
  const original = document.querySelector("#demanda-original");
  let roadmapRequest;
  let currentTask;

  function loadRoadmap() {
    roadmapRequest ??= fetch("index.html")
      .then(response => {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.text();
      })
      .then(html => new DOMParser().parseFromString(html, "text/html"))
      .catch(error => {
        roadmapRequest = undefined;
        throw error;
      });
    return roadmapRequest;
  }

  async function showDemand(link, id) {
    currentTask = id;
    code.textContent = id;
    title.textContent = "Demanda do roadmap";
    original.href = link.href;
    feedback.textContent = "Carregando detalhes da demanda…";
    preview.replaceChildren();
    modal.showModal();

    try {
      const roadmap = await loadRoadmap();
      const task = roadmap.getElementById(id);
      const content = task?.querySelector(".task-body");
      const heading = task?.querySelector(".task-title");
      if (!content || !heading) throw new Error("Demanda indisponível");

      if (modal.open && currentTask === id) {
        const details = document.importNode(content, true);
        for (const reference of details.querySelectorAll('a[href^="#"]')) {
          reference.href = "index.html" + reference.getAttribute("href");
        }
        code.textContent = "Etapa " + task.dataset.stage + " · " + id;
        title.textContent = heading.textContent.trim();
        preview.append(details);
        feedback.textContent = "";
      }
    } catch {
      if (modal.open && currentTask === id) {
        feedback.textContent = "Os detalhes estão indisponíveis aqui. Use o link para abrir a tarefa no roadmap.";
      }
    }
  }

  list.addEventListener("click", event => {
    const link = event.target.closest('a[href^="index.html#"]');
    const id = link?.hash.slice(1);
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey ||
        !id || !/^[A-Z]+-\d{2}$/.test(id) || typeof modal.showModal !== "function") return;
    event.preventDefault();
    showDemand(link, id);
  });

  function revealDelivery() {
    const id = location.hash.slice(1);
    const entry = document.getElementById(id)?.closest("li.entrega");
    if (!entry) return;
    entry.querySelector(".entrega-detalhes").open = true;
    entry.scrollIntoView({ behavior: "instant" });
  }

  window.addEventListener("hashchange", revealDelivery);
  revealDelivery();
})();
