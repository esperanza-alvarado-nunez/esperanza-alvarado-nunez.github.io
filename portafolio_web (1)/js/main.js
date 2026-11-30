/* ============================================================
   Lógica del sitio: menú, galería, proyecto, vitrina, idioma.
   No necesitas editar este archivo para agregar proyectos.
   ============================================================ */
(function () {
  const page = document.body.dataset.page;
  let lang = "es";
  try { lang = localStorage.getItem("lang") || "es"; } catch (e) {}
  if (lang !== "es" && lang !== "en") lang = "es";

  const state = { issue: PROJECTS[0].collection[0].id };
  const $ = (s, el = document) => el.querySelector(s);
  const t = (k) => UI[lang][k];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* ---------- piezas reutilizables ---------- */
  function header() {
    const cur = (p) => (page === p ? ' aria-current="page"' : "");
    const li = SITE.linkedin ? `<a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : "";
    return `<header class="header">
      <a class="logo" href="index.html" aria-label="${esc(SITE.short)}"><img src="img/logo.jpg" alt="${esc(SITE.short)}"></a>
      <nav class="nav">
        <a href="index.html"${page === "home" || page === "project" ? ' aria-current="page"' : ""}>${t("projects")}</a>
        <a href="quien-soy.html"${cur("about")}>${t("about")}</a>
        <a href="contacto.html"${cur("contact")}>${t("contact")}</a>
      </nav>
      <div class="header-right">${li}</div>
    </header>`;
  }

  function cta() {
    return `<section class="cta">
      <a href="mailto:${SITE.email}">${t("workTogether")}</a>
      <small>${SITE.email}</small>
    </section>`;
  }

  function footer() {
    const li = SITE.linkedin ? `<a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` : "";
    return `<footer class="footer">
      <a class="f-logo" href="index.html"><img src="img/logo.jpg" alt="${esc(SITE.short)}"></a>
      <div class="f-col"><h4>${t("contact")}</h4><span>${t("location")}</span><a href="mailto:${SITE.email}">${SITE.email}</a>${li}</div>
      <div class="f-col"><h4>${t("downloads")}</h4><a href="${SITE.cv}" download>${t("downloadCv")}</a><a href="${SITE.portfolioPdf}" download>${t("downloadPdf")}</a></div>
      <div class="f-col"><h4>Idioma / Language</h4>
        <div class="lang">
          <button data-lang="es" aria-pressed="${lang === "es"}">ES</button>
          <button data-lang="en" aria-pressed="${lang === "en"}">EN</button>
        </div></div>
      <div class="legal"><span>© ${new Date().getFullYear()} ${esc(SITE.name)}</span><span>${t("rights")}</span></div>
    </footer>`;
  }

  function mediaBlock(p, cls = "") {
    const ratio = p.ratio || "4/5";
    if (p.cover) return `<div class="media ${cls}" style="aspect-ratio:${ratio}"><img src="${p.cover}" alt="${esc(p.title[lang])}" loading="lazy"></div>`;
    return `<div class="media ph ph-${p.ph || "g"} ${cls}" style="aspect-ratio:${ratio}"><span>${t("placeholderNote")}</span></div>`;
  }

  function label(p) {
    return `<div class="label"><span class="n">${p.num}.</span><span class="t">${esc(p.title[lang])}</span></div>`;
  }

  /* ---------- páginas ---------- */
  function home() {
    return `<main><section class="gallery">${PROJECTS.map((p) => `
      <a class="item reveal" href="proyecto.html?p=${p.slug}" data-speed="${(Math.random() * 0.5 + 0.2).toFixed(2)}">
        ${label(p)}${mediaBlock(p)}
        <div class="sub">${esc(p.kind[lang])}</div>
      </a>`).join("")}</section></main>${cta()}`;
  }

  function projectPage() {
    const slug = new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.slug === slug) || PROJECTS[0];
    document.title = `${p.title[lang]} · ${SITE.short}`;

    const facts = [
      ["client", p.client], ["year", p.year], ["role", p.role], ["team", p.team], ["result", p.result]
    ].filter((f) => f[1]).map((f) => `<div><dt>${t(f[0])}</dt><dd>${esc(f[1][lang])}</dd></div>`).join("");

    const story = p.caseStudy ? ["problem", "objective", "process", "decisions", "learnings"]
      .map((k) => `<div class="sec reveal"><h3>${t(k)}</h3><p>${esc(p[k][lang])}</p></div>`).join("") : "";

    const others = PROJECTS.filter((x) => x.slug !== p.slug);

    return `<main>
      <section class="proj-head">
        <h1>${esc(p.title[lang])}</h1>
        <div class="meta">${p.caseStudy ? `<span class="badge">${t("caseStudy")}</span><br>` : ""}${p.num} · ${esc(p.kind[lang])} · ${esc(p.year[lang])}</div>
      </section>
      ${p.collection ? collectionBlock(p) : ""}
      <section class="images" id="images">${imagesFor(p)}</section>
      <section class="info">
        <div class="facts reveal"><dl>${facts}</dl></div>
        <div class="story">${story}</div>
      </section>
      <section class="vit">
        <div class="vit-top"><h2>${t("keepExploring")}</h2><span class="hint">${t("drag")}</span></div>
        <div class="track" id="track">${others.map((o) => `
          <a class="vit-item" href="proyecto.html?p=${o.slug}" draggable="false">${label(o)}${mediaBlock(o)}</a>`).join("")}
        </div>
      </section>
    </main>${cta()}`;
  }

  function collectionBlock(p) {
    return `<section class="coll">
      <h2>${t("collection")}</h2>
      <div class="coll-strip">${p.collection.map((c) => `
        <button class="coll-btn" data-issue="${c.id}" aria-pressed="${state.issue === c.id}">
          <img src="${c.folder}/cover.jpg" alt="" loading="lazy"><span>${esc(c.label[lang])}</span>
        </button>`).join("")}</div>
    </section>`;
  }

  function imagesFor(p) {
    if (p.collection) {
      const c = p.collection.find((x) => x.id === state.issue) || p.collection[0];
      let out = "";
      for (let i = 1; i <= c.pages; i++) {
        const n = String(i).padStart(2, "0");
        out += `<img src="${c.folder}/${n}.jpg" alt="${esc(c.label[lang])} — ${i}" loading="lazy">`;
      }
      return out;
    }
    return `<div class="ph ph-${p.ph}"><span>${t("placeholderNote")}</span></div>
            <div class="ph ph-${p.ph === "y" ? "b" : "y"} tall"><span>${t("placeholderNote")}</span></div>
            <div class="ph ph-g sq"><span>${t("placeholderNote")}</span></div>`;
  }

  function about() {
    document.title = `${t("aboutTitle")} · ${SITE.short}`;
    const st = UI[lang].aboutStatement;
    return `<main><section class="about">
      <h1>${t("aboutTitle")}</h1>
      <div class="photo reveal"><img src="img/foto-intervenida.jpg" alt=""></div>
      <div class="txt reveal">
        <p class="statement"><mark>${esc(st)}</mark></p>
        ${UI[lang].aboutBody.map((x) => `<p>${esc(x)}</p>`).join("")}
      </div>
    </section></main>${cta()}`;
  }

  function contact() {
    document.title = `${t("contact")} · ${SITE.short}`;
    const li = SITE.linkedin ? `<li><a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>` : "";
    return `<main><section class="contact">
      <h1>${t("contact")}</h1>
      <p>${t("contactIntro")}</p>
      <a class="big" href="mailto:${SITE.email}">${SITE.email}</a>
      <ul>
        <li>${t("location")}</li>
        ${li}
        <li><a href="${SITE.cv}" download>${t("downloadCv")}</a></li>
        <li><a href="${SITE.portfolioPdf}" download>${t("downloadPdf")}</a></li>
      </ul>
    </section></main>`;
  }

  /* ---------- render + interacciones ---------- */
  function render() {
    document.documentElement.lang = lang;
    if (page === "home") document.title = `${SITE.name} · Diseño gráfico`;
    const body = page === "home" ? home() : page === "project" ? projectPage() : page === "about" ? about() : contact();
    $("#app").innerHTML = header() + body + footer();
    bind();
  }

  function bind() {
    // idioma
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) {}
      render();
    }));
    // colección (La Lengua)
    document.querySelectorAll(".coll-btn").forEach((b) => b.addEventListener("click", () => {
      state.issue = b.dataset.issue;
      document.querySelectorAll(".coll-btn").forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      const p = PROJECTS.find((x) => x.slug === new URLSearchParams(location.search).get("p"));
      $("#images").innerHTML = imagesFor(p);
      $("#images").scrollIntoView({ behavior: "smooth", block: "start" });
    }));
    // aparecer al hacer scroll
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    // vitrina: arrastrar con el mouse
    const tr = $("#track");
    if (tr) {
      let down = false, sx = 0, sl = 0, moved = false;
      tr.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add("drag"); });
      window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; tr.scrollLeft = sl - dx; });
      window.addEventListener("pointerup", () => { down = false; tr.classList.remove("drag"); });
      tr.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    }
    parallax();
  }

  // movimiento sutil de las obras de la galería
  let raf = null;
  function parallax() {
    const items = document.querySelectorAll(".item[data-speed]");
    if (!items.length || matchMedia("(prefers-reduced-motion: reduce)").matches || innerWidth < 820) return;
    const run = () => {
      raf = null;
      const mid = innerHeight / 2;
      items.forEach((el) => {
        const r = el.getBoundingClientRect();
        const off = (r.top + r.height / 2 - mid) * parseFloat(el.dataset.speed) * 0.06;
        el.style.setProperty("--py", off.toFixed(1) + "px");
        el.style.translate = `0 ${off.toFixed(1)}px`;
      });
    };
    if (!window.__pxBound) {
      window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
      window.__pxBound = true;
    }
    run();
  }

  render();
})();
