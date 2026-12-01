/* ============================================================
   Lógica del sitio: menú, galería, proyecto, vitrina, idioma, zoom.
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
      <a class="logo" href="index.html" aria-label="${esc(SITE.short)}"><img src="${SITE.logo}" alt="${esc(SITE.short)}"></a>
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
      <a class="f-logo" href="index.html"><img src="${SITE.logo}" alt="${esc(SITE.short)}"></a>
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
  function marquee() {
    const words = [SITE.name, ...t("marquee")];
    const seq = words.map((w) => `<span>${esc(w)}</span><i>/</i>`).join("");
    const group = `<div class="mq-group" aria-hidden="true">${seq.repeat(3)}</div>`;
    return `<div class="marquee" role="presentation"><div class="mq-track">${group}${group}</div></div>`;
  }

  function home() {
    return `<main>${marquee()}<section class="gallery">${PROJECTS.map((p) => `
      <a class="item reveal" href="proyecto.html?p=${p.slug}" data-speed="${(Math.random() * 0.5 + 0.2).toFixed(2)}">
        ${label(p)}${mediaBlock(p)}
        <div class="sub">${esc(p.kind[lang])}</div>
      </a>`).join("")}</section></main>${cta()}`;
  }

  function projectPage() {
    const slug = new URLSearchParams(location.search).get("p");
    const p = PROJECTS.find((x) => x.slug === slug) || PROJECTS[0];
    document.title = `${p.title[lang]} · ${SITE.short}`;
    const others = PROJECTS.filter((x) => x.slug !== p.slug);

    return `<main>${marquee()}
      <section class="proj-head">
        <h1>${esc(p.title[lang])}</h1>
        <div class="meta">${p.num} · ${esc(p.kind[lang])}</div>
      </section>
      ${p.collection ? collectionBlock(p) : ""}
      <section class="${p.collection ? "collage-wrap" : p.shots ? "collage-wrap" + ((COLLECTIONS[p.shots.key] || []).length <= 6 ? " few" : "") : "images"}" id="images">${imagesFor(p)}</section>
      ${p.video ? `<section class="vid"><video src="${p.video.src}" poster="${p.video.poster}" controls playsinline preload="metadata"></video></section>` : ""}
      <section class="info">
        <dl class="facts reveal">
          <div><dt>${t("year")}</dt><dd>${esc(p.year[lang])}</dd></div>
          <div><dt>${t("role")}</dt><dd>${esc(p.role[lang])}</dd></div>
        </dl>
        <div class="desc reveal"><p>${esc(p.desc[lang])}</p></div>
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
      const ratios = COLLECTIONS[c.id] || [];
      const shots = ratios.map((r, i) => {
        const n = String(i + 1).padStart(2, "0");
        return `<li class="shot" style="--r:${r}"><img src="${c.folder}/${n}.jpg" alt="${esc(c.label[lang])} — ${i + 1}" loading="lazy" data-full="${c.folder}/${n}.jpg"></li>`;
      }).join("");
      return `<ul class="collage">${shots}</ul>`;
    }
    if (p.shots) {
      const shots = (COLLECTIONS[p.shots.key] || []).map((r, i) => {
        const n = String(i + 1).padStart(2, "0");
        return `<li class="shot" style="--r:${r}"><img src="${p.shots.folder}/${n}.jpg" alt="${esc(p.title[lang])} — ${i + 1}" loading="lazy" data-full="${p.shots.folder}/${n}.jpg"></li>`;
      }).join("");
      return `<ul class="collage">${shots}</ul>`;
    }
    return `<div class="ph ph-${p.ph}"><span>${t("placeholderNote")}</span></div>
            <div class="ph ph-${p.ph === "y" ? "b" : "y"} tall"><span>${t("placeholderNote")}</span></div>
            <div class="ph ph-g sq"><span>${t("placeholderNote")}</span></div>`;
  }

  function about() {
    document.title = `${t("aboutTitle")} · ${SITE.short}`;
    const rows = ABOUT_ROWS.map((r) => `
      <div class="a-row reveal">
        <div class="a-label">${esc(r.label[lang])}</div>
        <div class="a-items">${r.items.map((it) => `
          <div class="a-item">
            ${it.dots != null ? `<span class="a-name">${esc(it.title[lang])}</span><span class="dots" aria-label="${it.dots}/5">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= it.dots ? "on" : ""}"></i>`).join("")}</span>`
              : `<strong>${esc(it.title[lang])}</strong>${it.sub ? `<span class="sub-g">${esc(it.sub[lang])}</span>` : ""}${it.note ? `<span class="sub-g">${esc(it.note[lang])}</span>` : ""}`}
          </div>`).join("")}
        </div>
      </div>`).join("");
    return `<main>${marquee()}<section class="about">
      <h1 class="sr">${t("aboutTitle")}</h1>
      <div class="photo reveal"><img src="img/foto-intervenida.jpg" alt="${esc(SITE.name)}"></div>
      <div class="about-right">
        <div class="txt reveal">
          <p class="name">${esc(SITE.name)}</p>
          <p>${esc(UI[lang].aboutIntro)}</p>
          <p>${esc(UI[lang].aboutIntro2)}</p>
        </div>
        <div class="a-table">${rows}</div>
      </div>
    </section></main>${cta()}`;
  }

  function contact() {
    document.title = `${t("contact")} · ${SITE.short}`;
    const li = SITE.linkedin ? `<li><a href="${esc(SITE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></li>` : "";
    return `<main>${marquee()}<section class="contact">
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
      bindCollage();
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
    bindCollage();
    parallax();
  }

  /* collage de La Lengua: la página se agranda al pasar el cursor; clic = pantalla completa */
  function bindCollage() {
    const canHover = matchMedia("(hover: hover)").matches;
    const all = [...document.querySelectorAll(".collage .shot img")].map((im) => ({ src: im.dataset.full, alt: im.alt }));
    document.querySelectorAll(".collage .shot").forEach((li, idx) => {
      const img = li.querySelector("img");
      if (canHover) {
        li.addEventListener("mouseenter", () => {
          const r = li.getBoundingClientRect();
          const nw = img.naturalWidth || r.width * 2, nh = img.naturalHeight || r.height * 2;
          const maxH = (innerHeight - 110) * 0.96, maxW = innerWidth * 0.92;
          let z = Math.min(1.45, maxH / r.height, maxW / r.width, nh / r.height * 1.1);
          const w = r.width * z, h = r.height * z;
          const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          let dx = 0, dy = 0;
          if (cx - w / 2 < 12) dx = 12 - (cx - w / 2);
          if (cx + w / 2 > innerWidth - 12) dx = innerWidth - 12 - (cx + w / 2);
          const top = 96;
          if (cy - h / 2 < top) dy = top - (cy - h / 2);
          if (cy + h / 2 > innerHeight - 12) dy = innerHeight - 12 - (cy + h / 2);
          img.style.transform = `translate(${dx.toFixed(1)}px,${dy.toFixed(1)}px) scale(${z.toFixed(3)})`;
          li.classList.add("hot");
        });
        li.addEventListener("mouseleave", () => { img.style.transform = ""; li.classList.remove("hot"); });
      }
      li.addEventListener("click", () => openBox(all, idx));
    });
  }

  function openBox(list, start) {
    let i = start;
    const box = document.createElement("div");
    box.className = "lightbox";
    const ic = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
    box.innerHTML = `
      <button class="lb-btn lb-close" aria-label="${esc(t("close"))}">${ic("M5 5l14 14M19 5L5 19")}</button>
      <button class="lb-btn lb-prev" aria-label="${esc(t("prev"))}">${ic("M15 4l-8 8 8 8")}</button>
      <img alt="">
      <button class="lb-btn lb-next" aria-label="${esc(t("next"))}">${ic("M9 4l8 8-8 8")}</button>
      <div class="lb-count"></div>`;
    const img = box.querySelector("img"), cnt = box.querySelector(".lb-count");
    const show = (n) => {
      i = (n + list.length) % list.length;
      img.src = list[i].src; img.alt = list[i].alt;
      cnt.textContent = `${i + 1} / ${list.length}`;
      [list[(i + 1) % list.length], list[(i - 1 + list.length) % list.length]].forEach((x) => { new Image().src = x.src; });
    };
    const close = () => { box.remove(); document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") show(i + 1);
      else if (e.key === "ArrowLeft") show(i - 1);
    };
    box.querySelector(".lb-close").addEventListener("click", close);
    box.querySelector(".lb-prev").addEventListener("click", (e) => { e.stopPropagation(); show(i - 1); });
    box.querySelector(".lb-next").addEventListener("click", (e) => { e.stopPropagation(); show(i + 1); });
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    let sx = null;
    box.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    box.addEventListener("touchend", (e) => {
      if (sx == null) return;
      const dx = e.changedTouches[0].clientX - sx; sx = null;
      if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1));
    });
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    document.body.appendChild(box);
    show(i);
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
