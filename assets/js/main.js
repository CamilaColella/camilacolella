/* Portfolio — JavaScript progresivo.
   Todo el contenido existe en el HTML; este archivo solo agrega:
   1) menú compacto en mobile, 2) secuencias con controles, 3) filtros de casos,
   4) índice con sección activa, 5) simulador de derivación de feedback. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var lang = doc.lang === "en" ? "en" : "es";
  var T = {
    es: { prev: "Paso anterior", next: "Paso siguiente", play: "Reproducir", pause: "Pausar", restart: "Reiniciar", step: "Paso", of: "de", all: "Ver todos los pasos", one: "Ver de a un paso", one_case: "1 caso visible", many: "__N__ casos visibles", none: "No hay casos para esa combinación.", goto: "Ir al paso" },
    en: { prev: "Previous step", next: "Next step", play: "Play", pause: "Pause", restart: "Restart", step: "Step", of: "of", all: "Show all steps", one: "Show one step at a time", one_case: "1 case shown", many: "__N__ cases shown", none: "No cases match that combination.", goto: "Go to step" }
  }[lang];
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var ICON = {
    prev: '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M10.5 2.5L5 8l5.5 5.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    next: '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M5.5 2.5L11 8l-5.5 5.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
    play: '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M4 2.5l9 5.5-9 5.5z" fill="currentColor"/></svg>',
    pause: '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/></svg>',
    restart: '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M3 8a5 5 0 1 0 1.6-3.7M3 2v3.5h3.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>'
  };

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs) { if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]); }
    if (html != null) n.innerHTML = html;
    return n;
  }

  /* 1. Menú compacto */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); toggle.focus();
      }
    });
  }

  /* 2. Secuencias: nunca se reproducen solas; controles reales; alternativa estática */
  Array.prototype.forEach.call(document.querySelectorAll("[data-seq]"), function (seq, si) {
    var steps = seq.querySelectorAll(".seq__step");
    if (steps.length < 2) return;
    var interval = parseInt(seq.getAttribute("data-interval") || "4500", 10);
    var label = seq.getAttribute("data-label") || "";
    var i = 0, timer = null;
    var id = seq.id || ("seq-" + si);
    seq.id = id;

    var bar = el("div", { "class": "seq__bar", role: "group", "aria-label": label });
    var bRestart = el("button", { type: "button", "class": "seq__btn", "aria-label": T.restart }, ICON.restart);
    var bPrev = el("button", { type: "button", "class": "seq__btn", "aria-label": T.prev }, ICON.prev);
    var bPlay = el("button", { type: "button", "class": "seq__btn seq__btn--play" }, ICON.play + "<span>" + T.play + "</span>");
    var bNext = el("button", { type: "button", "class": "seq__btn", "aria-label": T.next }, ICON.next);
    var dots = el("div", { "class": "seq__dots" });
    var dotBtns = [];
    Array.prototype.forEach.call(steps, function (s, k) {
      var title = (s.getAttribute("data-title") || "").trim();
      var d = el("button", { type: "button", "class": "seq__dot", "aria-label": T.goto + " " + (k + 1) + (title ? ": " + title : "") });
      d.addEventListener("click", function () { stop(); go(k, true); });
      dots.appendChild(d); dotBtns.push(d);
    });
    var count = el("p", { "class": "seq__count", "aria-live": "polite", "aria-atomic": "true" });
    var bAll = el("button", { type: "button", "class": "seq__btn seq__toggle", "aria-pressed": "false" }, T.all);
    bar.appendChild(bRestart); bar.appendChild(bPrev); bar.appendChild(bPlay); bar.appendChild(bNext);
    bar.appendChild(dots); bar.appendChild(count); bar.appendChild(bAll);
    seq.insertBefore(bar, seq.firstChild);
    seq.classList.add("is-enhanced");

    function render(announce) {
      Array.prototype.forEach.call(steps, function (s, k) {
        s.classList.toggle("is-current", k === i);
      });
      dotBtns.forEach(function (d, k) { if (k === i) d.setAttribute("aria-current", "step"); else d.removeAttribute("aria-current"); });
      bPrev.disabled = i === 0;
      bNext.disabled = i === steps.length - 1;
      var title = (steps[i].getAttribute("data-title") || "").trim();
      var txt = T.step + " " + (i + 1) + " " + T.of + " " + steps.length + (title ? " · " + title : "");
      if (announce !== false) count.textContent = txt; else count.textContent = txt;
    }
    function go(k, user) {
      i = Math.max(0, Math.min(steps.length - 1, k));
      render(user);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      bPlay.innerHTML = ICON.play + "<span>" + T.play + "</span>";
      bPlay.setAttribute("aria-pressed", "false");
    }
    function play() {
      if (seq.classList.contains("is-all")) setAll(false);
      if (i === steps.length - 1) go(0);
      bPlay.innerHTML = ICON.pause + "<span>" + T.pause + "</span>";
      bPlay.setAttribute("aria-pressed", "true");
      timer = setInterval(function () {
        if (i >= steps.length - 1) { stop(); return; }
        go(i + 1);
      }, reduceMotion ? Math.max(interval, 6000) : interval);
    }
    function setAll(on) {
      seq.classList.toggle("is-all", on);
      bAll.setAttribute("aria-pressed", String(on));
      bAll.textContent = on ? T.one : T.all;
      [bPrev, bNext, bPlay, bRestart].forEach(function (b) { b.hidden = on; });
      dots.hidden = on; count.hidden = on;
      if (!on) render();
    }
    bPlay.setAttribute("aria-pressed", "false");
    bPlay.addEventListener("click", function () { if (timer) stop(); else play(); });
    bPrev.addEventListener("click", function () { stop(); go(i - 1, true); });
    bNext.addEventListener("click", function () { stop(); go(i + 1, true); });
    bRestart.addEventListener("click", function () { stop(); go(0, true); });
    bAll.addEventListener("click", function () { stop(); setAll(!seq.classList.contains("is-all")); });
    seq.addEventListener("keydown", function (e) {
      if (e.target.closest && e.target.closest(".seq__bar")) {
        if (e.key === "ArrowRight") { stop(); go(i + 1, true); }
        if (e.key === "ArrowLeft") { stop(); go(i - 1, true); }
      }
    });
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); });
    render(false);
  });

  /* 3. Filtros de casos (OR entre capacidades), sincronizados con la URL */
  var form = document.querySelector("[data-filters]");
  if (form) {
    var items = document.querySelectorAll("[data-case-list] > li");
    var boxes = form.querySelectorAll("input[type=checkbox]");
    var status = document.querySelector("[data-filter-status]");
    var empty = document.querySelector("[data-filter-empty]");
    var clear = document.querySelector("[data-filter-clear]");
    function selected() { return Array.prototype.filter.call(boxes, function (b) { return b.checked; }).map(function (b) { return b.value; }); }
    function apply(push) {
      var sel = selected(), n = 0;
      Array.prototype.forEach.call(items, function (li) {
        var caps = (li.getAttribute("data-caps") || "").split(" ");
        var show = !sel.length || sel.some(function (s) { return caps.indexOf(s) > -1; });
        li.hidden = !show; if (show) n++;
      });
      status.textContent = n === 1 ? T.one_case : T.many.replace("__N__", n);
      if (empty) empty.hidden = n !== 0;
      if (clear) clear.hidden = !sel.length;
      if (push) {
        var url = new URL(window.location.href);
        if (sel.length) url.searchParams.set("cap", sel.join(",")); else url.searchParams.delete("cap");
        history.replaceState(null, "", url.toString());
      }
    }
    function fromUrl() {
      var p = new URL(window.location.href).searchParams.get("cap");
      var sel = p ? p.split(",") : [];
      Array.prototype.forEach.call(boxes, function (b) { b.checked = sel.indexOf(b.value) > -1; });
      apply(false);
    }
    form.addEventListener("change", function () { apply(true); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    if (clear) clear.addEventListener("click", function () { Array.prototype.forEach.call(boxes, function (b) { b.checked = false; }); apply(true); boxes[0].focus(); });
    window.addEventListener("popstate", fromUrl);
    fromUrl();
  }

  /* 4. Índice del caso: marca la sección visible */
  var tocLinks = document.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length && "IntersectionObserver" in window) {
    var map = {};
    Array.prototype.forEach.call(tocLinks, function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          Array.prototype.forEach.call(tocLinks, function (a) { a.removeAttribute("aria-current"); });
          var a = map[en.target.id]; if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
    if (window.matchMedia("(max-width: 63.99em)").matches) {
      var det = document.querySelector(".toc details"); if (det) det.removeAttribute("open");
    }
  }

  /* 5. Simulador de derivación (sistema de escucha) */
  Array.prototype.forEach.call(document.querySelectorAll("[data-router]"), function (r) {
    var out = r.querySelector("[data-router-out]");
    var rows = r.querySelectorAll("tr[data-signal]");
    function upd() {
      var c = r.querySelector("input[type=radio]:checked");
      if (!c) return;
      var v = c.value, row = null;
      Array.prototype.forEach.call(rows, function (tr) {
        var on = tr.getAttribute("data-signal") === v;
        tr.classList.toggle("is-active", on); tr.classList.toggle("is-dim", !on);
        if (on) row = tr;
      });
      var tpl = r.querySelector("template[data-for='" + v + "']");
      if (out && tpl) out.innerHTML = tpl.innerHTML;
      if (out) out.hidden = false;
    }
    r.addEventListener("change", upd);
    upd();
  });
})();
