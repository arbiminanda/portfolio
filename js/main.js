const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[c]));

const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;

const gallery = (items) => `<div class="gallery">${items.map((g) => `
  <figure>
    <img src="${esc(g.src)}" alt="${esc(g.caption)}" loading="lazy" data-zoom>
    <figcaption>${esc(g.caption)}</figcaption>
  </figure>`).join("")}</div>`;

const figures = (stats) => stats.map((s) =>
  `<p class="figure"><strong>${esc(s.value)}</strong>${esc(s.label)}</p>`).join("");

function renderRows() {
  const list = document.getElementById("project-list");
  list.innerHTML = PROJECTS.map((p) => `
    <article class="row" data-id="${esc(p.id)}" tabindex="0" style="--accent:${esc(p.accent)}">
      <div class="row-main">
        <h3>${esc(p.title)}</h3>
        <p class="meta">${esc(p.category)} · ${esc(p.period)}</p>
        <p class="summary">${esc(p.summary)}</p>
        <p class="stack">${p.stack.slice(0, 6).map(esc).join(", ")}</p>
      </div>
      <div class="row-side">
        ${figures(p.stats)}
        <span class="open">Buka detail</span>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("#project-list .row").forEach((row) => {
    row.addEventListener("click", () => openModal(row.dataset.id));
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(row.dataset.id);
      }
    });
  });
}

function projectDetail(p) {
  const challenges = p.challenges.map((c) => `
    <div class="challenge">
      <h4>${esc(c.title)}</h4>
      <p><strong>Masalah.</strong> ${esc(c.problem)}</p>
      <p><strong>Solusi.</strong> ${esc(c.solution)}</p>
    </div>`).join("");

  const hardware = p.hardware ? `
    <h3>Desain hardware</h3>
    <p>${esc(p.hardware.summary)}</p>
    ${p.hardwareGallery ? gallery(p.hardwareGallery) : ""}
    ${list(p.hardware.items)}` : "";

  const links = p.links.length ? `
    <p class="links">${p.links.map((l) =>
      `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("  ")}</p>` : "";

  return `
    <p class="tag-line">${esc(p.category)} · ${esc(p.period)}</p>
    <h2 id="modal-title">${esc(p.title)}</h2>
    <p class="tag-line">${esc(p.role)}</p>
    <p style="margin-top:18px">${esc(p.summary)}</p>

    ${p.gallery ? gallery(p.gallery) : ""}

    <h3>Latar belakang</h3>
    <p>${esc(p.problem)}</p>

    <h3>Peran saya</h3>
    ${list(p.contributions)}

    <h3>Tantangan dan solusi</h3>
    ${challenges}

    ${hardware}

    <h3>Tech stack</h3>
    <p class="stack">${p.stack.map(esc).join(", ")}</p>

    <h3>Angka</h3>
    ${figures(p.stats)}
    ${links}`;
}

const modal = document.getElementById("modal");
const modalBox = modal.querySelector(".modal-box");

function openModal(id) {
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) return;
  modalBox.style.borderTopColor = project.accent;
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
  if (e.key !== "Escape") return;
  if (!lightbox.hidden) closeLightbox();
  else if (!modal.hidden) closeModal();
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightboxImg.classList.remove("natural");
  lightbox.hidden = false;
  lightbox.scrollTop = 0;
  lightbox.querySelector(".lb-close").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImg.src = "";
}

document.addEventListener("click", (e) => {
  const img = e.target.closest("img[data-zoom]");
  if (img) openLightbox(img.src, img.alt);
});

lightboxImg.addEventListener("click", (e) => {
  e.stopPropagation();
  lightboxImg.classList.toggle("natural");
});
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lb-close")) closeLightbox();
});

document.getElementById("year").textContent = new Date().getFullYear();
function renderMini() {
  const ul = document.getElementById("mini-list");
  ul.innerHTML = MINI_PROJECTS.map((m) => `
    <li class="mini-item">
      <div>
        <h4>${esc(m.title)}</h4>
        <p class="meta">${[m.category, m.period].filter(Boolean).map(esc).join(" · ")}</p>
        <p class="summary">${esc(m.summary)}</p>
        ${m.stack.length ? `<p class="stack">${m.stack.map(esc).join(", ")}</p>` : ""}
      </div>
      <a class="mini-link" href="${esc(m.url)}" target="_blank" rel="noopener">Buka website</a>
    </li>`).join("");
}

function renderTesting() {
  const el = document.getElementById("testing-list");
  el.innerHTML = TESTING_TOOLS.map((t) => `
    <article class="tool">
      <h3>${esc(t.name)}</h3>
      <p class="summary">${esc(t.summary)}</p>
      <p class="stack">${t.stack.map(esc).join(", ")}</p>
      ${gallery(t.gallery)}
      ${t.links.length ? `<p class="links">${t.links.map((l) =>
        `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join("  ")}</p>` : ""}
    </article>`).join("");
}

renderRows();
renderMini();
renderTesting();
