/* معاينة صفحات المخطوط: تقليب داخل الموقع بصور IIIF من المكتبة نفسها.
   ما كتحمّلش غير الصفحة الحالية، واللي بعدها كتتحمّل غير ملي توصل ليها. */
(function () {
  "use strict";

  function num(n) {
    return String(n);
  }

  function build(root) {
    var id = root.getAttribute("data-preview");
    var pages = (window.PREVIEWS || {})[id] || [];
    if (!pages || pages.length < 2) {
      root.parentNode && root.parentNode.removeChild(root);
      return;
    }

    var index = 0;
    var title = root.getAttribute("data-title") || "صفحة من المخطوط";

    root.innerHTML =
      '<div class="pv__head">' +
      '<h2 class="zone__label">معاينة الصفحات</h2>' +
      '<span class="pv__hint">اسحب أو استعمل الأسهم</span>' +
      "</div>" +
      '<div class="pv__stage" tabindex="0" role="group" aria-roledescription="معرض" aria-label="معاينة صفحات المخطوط">' +
      '<button class="pv__nav pv__nav--prev" type="button" aria-label="الصفحة السابقة" disabled>›</button>' +
      '<img class="pv__img" alt="' + title + ' — صفحة" loading="lazy" decoding="async" referrerpolicy="no-referrer" />' +
      '<button class="pv__nav pv__nav--next" type="button" aria-label="الصفحة التالية">‹</button>' +
      '<span class="pv__spin" aria-hidden="true"></span>' +
      "</div>" +
      '<div class="pv__bar">' +
      '<span class="pv__count" aria-live="polite">1 / ' + num(pages.length) + "</span>" +
      '<div class="pv__dots" role="tablist" aria-label="الصفحات"></div>' +
      '<button class="pv__zoom" type="button" aria-pressed="false">تكبير</button>' +
      "</div>";

    var stage = root.querySelector(".pv__stage");
    var img = root.querySelector(".pv__img");
    var prev = root.querySelector(".pv__nav--prev");
    var next = root.querySelector(".pv__nav--next");
    var count = root.querySelector(".pv__count");
    var dots = root.querySelector(".pv__dots");
    var zoom = root.querySelector(".pv__zoom");
    var spin = root.querySelector(".pv__spin");

    dots.innerHTML = pages
      .map(function (_, i) {
        return '<button class="pv__dot" type="button" role="tab" aria-label="الصفحة ' + (i + 1) + '" aria-selected="' + (i === 0) + '"></button>';
      })
      .join("");

    function show(i, immediate) {
      index = Math.max(0, Math.min(pages.length - 1, i));
      var url = pages[index];
      if (img.getAttribute("src") !== url) {
        spin.classList.add("is-on");
        img.classList.remove("is-ready");
        img.setAttribute("src", url);
      }
      count.textContent = num(index + 1) + " / " + num(pages.length);
      prev.disabled = index === 0;
      next.disabled = index === pages.length - 1;
      Array.prototype.forEach.call(dots.children, function (dot, k) {
        dot.setAttribute("aria-selected", String(k === index));
      });
      if (!immediate) {
        // تحميل الصفحة الموالية فالخلفية باش التقليب يكون سريع
        var ahead = new Image();
        ahead.src = pages[Math.min(index + 1, pages.length - 1)];
      }
    }

    img.addEventListener("load", function () {
      spin.classList.remove("is-on");
      img.classList.add("is-ready");
    });
    img.addEventListener("error", function () {
      spin.classList.remove("is-on");
      img.classList.add("is-broken");
      img.alt = "تعذّر تحميل هاد الصفحة من المكتبة";
    });

    prev.addEventListener("click", function () { show(index - 1); });
    next.addEventListener("click", function () { show(index + 1); });
    dots.addEventListener("click", function (e) {
      var dot = e.target.closest(".pv__dot");
      if (!dot) return;
      show(Array.prototype.indexOf.call(dots.children, dot));
    });

    zoom.addEventListener("click", function () {
      var on = zoom.getAttribute("aria-pressed") === "true";
      zoom.setAttribute("aria-pressed", String(!on));
      stage.classList.toggle("is-zoomed", !on);
      zoom.textContent = on ? "تكبير" : "تصغير";
    });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { show(index + 1); e.preventDefault(); }
      if (e.key === "ArrowRight") { show(index - 1); e.preventDefault(); }
    });

    var startX = 0;
    var startY = 0;
    var tracking = false;
    stage.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });
    stage.addEventListener("touchend", function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - startX;
      var dy = t.clientY - startY;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
      // RTL: السحب لليمين كيرجع للوراء
      show(dx > 0 ? index - 1 : index + 1);
    }, { passive: true });

    show(0, true);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-preview]"), build);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.ZKPreview = { init: init };
})();
