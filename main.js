const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

function renderCards() {
  const grid = document.getElementById("project-grid");
  grid.innerHTML = PROJECTS.map((p) => `
    <article class="card" data-id="${esc(p.id)}" tabindex="0">
      ${p.image ? `<img src="${esc(p.image)}" alt="Tampilan ${esc(p.title)}" loading="lazy">` : ""}
      <p class="tag">${esc(p.category)}</p>
      <h3>${esc(p.title)}</h3>
      <p class="muted">${esc(p.period)} · ${esc(p.role)}</p>
      <p>${esc(p.summary)}</p>
      <ul class="chips">${p.stack.slice(0, 5).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <ul class="mini-stats">${p.stats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)}</li>`).join("")}</ul>
      <span class="more">Lihat detail →</span>
    </article>
  `).join("");

  grid.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.id);
      }
    });
  });
}

function projectDetail(p) {
  const challenges = p.challenges.map((c) => `
    <div class="challenge">
      <h4>${esc(c.title)}</h4>
      <p><strong>Masalah:</strong> ${esc(c.problem)}</p>
      <p><strong>Solusi:</strong> ${esc(c.solution)}</p>
    </div>`).join("");

  const hardware = p.hardware ? `
    <h3>Desain hardware</h3>
    <p>${esc(p.hardware.summary)}</p>
    ${list(p.hardware.items)}` : "";

  const links = p.links.length ? `
    <p class="links">${p.links.map((l) =>
      `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(" · ")}</p>` : "";

  return `
    ${p.image ? `<img class="detail-img" src="${esc(p.image)}" alt="Tampilan ${esc(p.title)}">` : ""}
    <p class="tag">${esc(p.category)}</p>
    <h2 id="modal-title">${esc(p.title)}</h2>
    <p class="muted">${esc(p.period)} · ${esc(p.role)}</p>
    <p>${esc(p.summary)}</p>
    <h3>Latar belakang</h3>
    <p>${esc(p.problem)}</p>
    <h3>Peran saya</h3>
    ${list(p.contributions)}
    <h3>Tantangan dan solusi</h3>
    ${challenges}
    ${hardware}
    <h3>Tech stack</h3>
    <ul class="chips">${p.stack.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <h3>Angka</h3>
    <ul class="mini-stats">${p.stats.map((s) => `<li><strong>${esc(s.value)}</strong> ${esc(s.label)}</li>`).join("")}</ul>
    ${links}`;
}

const modal = document.getElementById("modal");

function openModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;
  document.getElementById("modal-content").innerHTML = projectDetail(project);
  modal.hidden = false;
  document.body.classList.add("no-scroll");
  modal.querySelector(".close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.classList.remove("no-scroll");
}

modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.classList.contains("close")) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

document.getElementById("year").textContent = new Date().getFullYear();
renderCards();
