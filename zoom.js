/* عارض صفحات المخطوط: زوم عميق وتقليب، OpenSeadragon محلي (vendor/).
   الصور كتجي مباشرة من IIIF ديال المكتبة الحافظة؛ وإلا ما كانش IIIF، كنعرضو
   الصورة كاملة بنفس التحكم (زوم بالإصبع، جرّ، دوبل تابات). */
(function () {
  "use strict";

  var viewer = null;          // نسخة OpenSeadragon
  var pages = [];             // [{u, t, l}]
  var idx = 0;
  var box = null, bar = null, counter = null, prevBtn = null, nextBtn = null;
  var title = "";

  var osdLoading = false, osdQueue = [];
  function loadOSD(cb) {
    if (typeof window.OpenSeadragon === "function") { cb(); return; }
    osdQueue.push(cb);
    if (osdLoading) { return; }
    osdLoading = true;
    var s = document.createElement("script");
    s.src = "../vendor/openseadragon.min.js";
    s.onload = function () {
      osdLoading = false;
      osdQueue.forEach(function (f) { f(); });
      osdQueue = [];
    };
    s.onerror = function () { osdLoading = false; osdQueue = []; };
    document.head.appendChild(s);
  }

  function source(p) {
    // IIIF: info.json مباشرة. غير IIIF: صورة واحدة بنفس أدوات التحكم.
    if (p.t === "iiif") { return p.u; }
    return { type: "image", url: p.u, crossOriginPolicy: false };
  }

  function show(i, animate) {
    if (!viewer || !pages.length) { return; }
    idx = (i + pages.length) % pages.length;
    viewer.open(source(pages[idx]));
    if (counter) { counter.textContent = (idx + 1) + " / " + pages.length; }
    if (prevBtn) { prevBtn.disabled = pages.length < 2; }
    if (nextBtn) { nextBtn.disabled = pages.length < 2; }
  }

  function init() {
    if (viewer) { return viewer; }
    viewer = OpenSeadragon({
      id: box.id,
      prefixUrl: "",
      tileSources: [],
      showNavigationControl: false,
      showNavigator: false,
      showRotationControl: false,
      gestureSettingsTouch: { pinchToZoom: true, flickEnabled: true, pinchRotate: false },
      gestureSettingsMouse: { clickToZoom: false, dblClickToZoom: true, flickEnabled: true },
      maxZoomPixelRatio: 3,
      minZoomImageRatio: 0.8,
      visibilityRatio: 0.5,
      constrainDuringPan: true,
      animationTime: 0.5,
      loadTilesWithAjax: false,
      crossOriginPolicy: false,
      placeholderFillStyle: "#E9DEC8"
    });
    viewer.addHandler("open", function () {
      if (counter) { counter.textContent = (idx + 1) + " / " + pages.length; }
    });
    viewer.addHandler("open-failed", function () {
      // إلا حجب المكتبة طلبات IIIF من المتصفح، كنعرضو صورة الصفحة بنفس التحكم
      var p = pages[idx];
      if (!p) { return; }
      p._fb = p._fb || 0;
      var alt = [p.f, p.f2][p._fb];
      if (alt) {
        p._fb++;
        viewer.open({ type: "image", url: alt });
        return;
      }
      if (counter) { counter.textContent = "ما قدرناش نحمّلو هاد الصفحة"; }
    });
    box.setAttribute("aria-label", "عارض صفحات " + title + ": زوم بالإصبع أو بعجلة الفأرة، وجرّ للتحريك");
    return viewer;
  }

  function buildBar(host) {
    if (bar) { return; }
    bar = document.createElement("div");
    bar.className = "zoom__bar";
    bar.innerHTML =
      '<button class="button button--ghost zoom__nav" type="button" data-zoom="prev" aria-label="الصفحة السابقة">‹ <span class="zoom__lbl">السابقة</span></button>' +
      '<span class="zoom__count" dir="ltr" aria-live="polite">1 / ' + pages.length + '</span>' +
      '<button class="button button--ghost zoom__nav" type="button" data-zoom="next" aria-label="الصفحة التالية"><span class="zoom__lbl">التالية</span> ›</button>' +
      '<button class="button button--ghost zoom__nav" type="button" data-zoom="in" aria-label="تكبير">+</button>' +
      '<button class="button button--ghost zoom__nav" type="button" data-zoom="out" aria-label="تصغير">−</button>' +
      '<button class="button button--ghost zoom__nav" type="button" data-zoom="reset" aria-label="إرجاع الزوم"><span class="zoom__lbl">إرجاع</span><span class="zoom__lbl-short">⟲</span></button>';
    host.appendChild(bar);
    counter = bar.querySelector(".zoom__count");
    prevBtn = bar.querySelector('[data-zoom="prev"]');
    nextBtn = bar.querySelector('[data-zoom="next"]');
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("[data-zoom]");
      if (!b || !viewer) { return; }
      var a = b.getAttribute("data-zoom");
      if (a === "prev") { show(idx - 1); }
      else if (a === "next") { show(idx + 1); }
      else if (a === "in") { viewer.viewport.zoomBy(1.6); viewer.viewport.applyConstraints(); }
      else if (a === "out") { viewer.viewport.zoomBy(0.625); viewer.viewport.applyConstraints(); }
      else if (a === "reset") { viewer.viewport.goHome(true); }
    });
  }

  function open(boxEl, list, ttl, btn) {
    box = boxEl; pages = list; title = ttl || "";
    var openNow = box.hidden === false;
    if (openNow) {
      box.hidden = true;
      if (bar) { bar.hidden = true; }
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    box.hidden = false;
    box.style.height = box.style.height || "62vh";
    box.style.minHeight = "320px";
    box.style.width = "100%";
    btn.setAttribute("aria-expanded", "true");
    loadOSD(function () {
      var first = !viewer;
      init();
      buildBar(box.parentNode);
      bar.hidden = false;
      show(first ? 0 : idx);
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-iiif]");
    if (!btn) { return; }
    var holder = btn.closest(".zoom");
    if (!holder) { return; }
    var boxEl = holder.querySelector(".zoom__viewer");
    if (!boxEl) { return; }
    var list = [];
    var dataEl = holder.querySelector(".zoom__data");
    if (dataEl) {
      try { list = JSON.parse(dataEl.textContent); } catch (err) { list = []; }
    }
    if (!list.length) {
      var u = btn.getAttribute("data-iiif");
      if (u) { list = [{ u: u, t: "iiif", l: "1" }]; }
    }
    if (!list.length) { return; }
    open(boxEl, list, btn.getAttribute("data-title") || "", btn);
  });

  document.addEventListener("keydown", function (e) {
    if (!viewer || !box || box.hidden) { return; }
    if (e.key === "ArrowRight") { show(idx - 1); }
    else if (e.key === "ArrowLeft") { show(idx + 1); }
  });
})();
