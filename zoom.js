/* زوم على صفحة المخطوط: OpenSeadragon محلي (vendor/)، بلا خدمة خارجية.
   الصور كتجي مباشرة من IIIF ديال المكتبة الحافظة. */
(function () {
  "use strict";
  var viewer = null;

  function init(box, infoUrl, title) {
    if (viewer) { return viewer; }
    viewer = OpenSeadragon({
      id: box.id,
      prefixUrl: "",
      tileSources: infoUrl,
      showNavigationControl: false,
      showNavigator: false,
      showRotationControl: false,
      gestureSettingsTouch: { pinchRotate: false },
      maxZoomPixelRatio: 2,
      visibilityRatio: 0.6,
      constrainDuringPan: true,
      loadTilesWithAjax: false,
      crossOriginPolicy: false,
      ajaxHeaders: {},
      placeholderFillStyle: "#E9DEC8"
    });
    box.setAttribute("aria-label", "زوم على صفحة من " + title);
    return viewer;
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-iiif]");
    if (!btn) { return; }
    var box = document.getElementById("osd");
    if (!box) { return; }
    var open = box.hidden === false;
    if (open) {
      box.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      return;
    }
    box.hidden = false;
    // أبعاد صريحة باش العارض ياخد بلاصة حتى إلا ما تطبّقش CSS
    box.style.height = box.style.height || "62vh";
    box.style.minHeight = "320px";
    box.style.width = "100%";
    btn.setAttribute("aria-expanded", "true");
    var v = init(box, btn.getAttribute("data-iiif"), btn.getAttribute("data-title") || "");
    if (v) { v.viewport.goHome(true); }
  });
})();
