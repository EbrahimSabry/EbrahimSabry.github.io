(() => {
  const D = window.TEAM_DATA || {};
  const L = document.documentElement.lang === "ar" ? "ar" : "en";
  const t = v => (v && typeof v === "object" ? v[L] : v) ?? "";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = v => String(v ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const BASE = document.documentElement.dataset.base || "";
  const U = p => /^(https?:)?\//.test(p) ? p : BASE + p;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const T = {
    en: { proof: "View real dashboard", shots: "screenshots", organic: "Organic · 0 ads", paid: "Paid ads", eg: "Egypt", sa: "KSA",
          cat: { design: "Design", video: "Video", web: "Website", ads: "Ads", sales: "Sales" }, more: "Show all work", less: "Show less" },
    ar: { proof: "شوف الداشبورد الحقيقي", shots: "صور", organic: "أورجانيك · بدون إعلانات", paid: "إعلانات ممولة", eg: "مصر", sa: "السعودية",
          cat: { design: "تصميم", video: "فيديو", web: "موقع", ads: "إعلانات", sales: "مبيعات" }, more: "اعرض كل الشغل", less: "اعرض أقل" }
  }[L];

  /* ---------- Lightbox ---------- */
  const lb = $("#lb"), lbImg = $("#lb img"), lbCap = $("#lb figcaption");
  let set = [], idx = 0;
  const show = i => { idx = (i + set.length) % set.length; lbImg.src = set[idx].src; lbImg.alt = set[idx].cap; lbCap.textContent = `${set[idx].cap}  ·  ${idx + 1} / ${set.length}`; };
  const open = (items, i) => { set = items; show(i); lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $(".lb__close").focus(); };
  const close = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; };
  $(".lb__close").onclick = close;
  $(".lb__prev").onclick = () => show(idx - 1);
  $(".lb__next").onclick = () => show(idx + 1);
  lb.addEventListener("click", e => { if (e.target === lb) close(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("is-open")) return;
    const back = L === "ar" ? "ArrowRight" : "ArrowLeft";
    if (e.key === "Escape") close();
    else if (e.key === back) show(idx - 1);
    else if (e.key === "ArrowLeft" || e.key === "ArrowRight") show(idx + 1);
  });

  /* ---------- Results ---------- */
  const rgrid = $("#rgrid");
  if (rgrid) {
    (D.results || []).forEach(r => {
      const shots = (r.shots || []).map(src => ({ src: U(src), cap: `${t(r.brand)} · ${r.platform} · ${t(r.period)}` }));
      const h = r.hero || {};
      const el = document.createElement("article");
      el.className = "rcard reveal";
      el.dataset.type = r.type;
      el.innerHTML = `
        ${shots.length ? `<button type="button" class="rcard__cover" aria-label="${esc(T.proof)}: ${esc(t(r.brand))}">
          <img src="${esc(shots[0].src)}" alt="${esc(t(r.brand))} dashboard" loading="lazy">
          <span class="rcard__proof">${esc(T.proof)}${shots.length > 1 ? ` · ${shots.length} ${T.shots}` : ""} ↗</span></button>` : ""}
        <div class="rcard__body">
          <div class="rcard__top">
            <span class="chip ${r.type === "paid" ? "chip--paid" : "chip--type"}">${r.type === "paid" ? T.paid : T.organic}</span>
            <span class="chip">${esc(r.platform)}</span><span class="chip">${esc(t(r.period))}</span>
          </div>
          <h3>${esc(t(r.brand))}</h3>
          <p class="rcard__sector">${esc(t(r.sector))}</p>
          <div class="rcard__hero"><b data-count="${h.value}" data-decimals="${h.decimals || 0}" data-prefix="${esc(h.prefix || "")}" data-suffix="${esc(h.suffix || "")}">0</b><span>${esc(t(h.label))}</span></div>
          <ul class="rcard__metrics">${(r.metrics || []).map(m => `<li><b>${esc(m.v)}</b><span>${esc(t(m.l))}</span></li>`).join("")}</ul>
          ${r.note ? `<p class="rcard__note">${esc(t(r.note))}</p>` : ""}
        </div>`;
      const cover = $(".rcard__cover", el);
      if (cover) cover.onclick = () => open(shots, 0);
      rgrid.appendChild(el);
    });
    $$(".tab").forEach(b => b.addEventListener("click", () => {
      $$(".tab").forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
      const f = b.dataset.f;
      $$(".rcard", rgrid).forEach(c => { c.hidden = f !== "all" && c.dataset.type !== f; if (!c.hidden) c.classList.add("is-in"); });
      const rec = $("#record"); if (rec) rec.hidden = f === "paid";
    }));
  }

  /* ---------- Work gallery ---------- */
  const mgrid = $("#mgrid");
  if (mgrid) {
    const items = (D.work || []).map(w => ({ ...w, src: U(`assets/work/${w.img}.webp`), cap: `${t(w.c)} · ${T.cat[w.cat]} · ${T[w.m]}` }));
    const LIMIT = 9;
    let filter = "all", expanded = false;
    items.forEach((w, i) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "mitem"; b.dataset.cat = w.cat; b.dataset.i = i;
      b.innerHTML = `<img src="${esc(U(`assets/work/${w.img}-sm.webp`))}" alt="${esc(w.cap)}" loading="lazy"><span class="mitem__cap"><b>${esc(t(w.c))}</b><span>${esc(T.cat[w.cat])} · ${esc(T[w.m])}</span></span>`;
      mgrid.appendChild(b);
    });
    const counts = items.reduce((a, w) => (a[w.cat] = (a[w.cat] || 0) + 1, a), { all: items.length });
    $$(".filter").forEach(f => { const n = counts[f.dataset.f]; if (n) f.insertAdjacentHTML("beforeend", ` <i>${n}</i>`); });
    const moreBtn = $("#more");
    const visible = () => $$(".mitem", mgrid).filter(b => filter === "all" || b.dataset.cat === filter);
    const render = () => {
      $$(".mitem", mgrid).forEach(b => b.hidden = true);
      const v = visible();
      v.forEach((b, i) => b.hidden = !expanded && i >= LIMIT);
      moreBtn.hidden = v.length <= LIMIT;
      moreBtn.firstChild.textContent = expanded ? T.less + " " : T.more + " ";
    };
    $$(".filter").forEach(f => f.addEventListener("click", () => {
      filter = f.dataset.f; expanded = false;
      $$(".filter").forEach(x => x.classList.toggle("is-active", x === f));
      render();
    }));
    moreBtn.addEventListener("click", () => { expanded = !expanded; render(); if (!expanded) mgrid.scrollIntoView({ behavior: "smooth", block: "start" }); });
    mgrid.addEventListener("click", e => {
      const b = e.target.closest(".mitem"); if (!b) return;
      const list = visible().map(x => items[+x.dataset.i]);
      open(list, list.indexOf(items[+b.dataset.i]));
    });
    render();
  }

  /* ---------- Client logo slides ---------- */
  $$(".cbox__logos").forEach(b => b.addEventListener("click", () => open([{ src: U(b.dataset.src), cap: b.dataset.cap }], 0)));

  /* ---------- Clients chips ---------- */
  Object.entries(D.clients || {}).forEach(([m, list]) => {
    const box = $(`#clients-${m}`);
    if (box) box.innerHTML = list.map(n => `<span>${esc(L === "ar" ? n[1] : n[0])}</span>`).join("");
  });

  /* ---------- Count-up ---------- */
  const fmt = (n, dec) => dec ? n.toFixed(dec) : Math.round(n).toLocaleString("en-US");
  const countUp = el => {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = parseFloat(el.dataset.count), dec = +el.dataset.decimals || 0, pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
    if (isNaN(end)) return;
    if (reduce) { el.textContent = pre + fmt(end, dec) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const tick = now => { const p = Math.min((now - t0) / dur, 1), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + fmt(end * e, dec) + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("is-in");
    if (e.target.matches("[data-count]")) countUp(e.target);
    $$("[data-count]", e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal, [data-count]").forEach(el => io.observe(el));

  /* ---------- Nav ---------- */
  const nav = $(".nav"); let lastY = 0;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 20);
    nav.classList.toggle("is-hidden", y > lastY && y > 400 && !document.body.classList.contains("menu-open"));
    lastY = y;
  }, { passive: true });
  const burger = $(".burger"), menu = $(".mobile-menu");
  const toggle = o => { document.body.classList.toggle("menu-open", o); burger.setAttribute("aria-expanded", o); menu.setAttribute("aria-hidden", !o); document.body.style.overflow = o ? "hidden" : ""; };
  burger.addEventListener("click", () => toggle(!document.body.classList.contains("menu-open")));
  $$("a", menu).forEach(a => a.addEventListener("click", () => toggle(false)));

  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
