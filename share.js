/* زر «شارك البطاقة» فصفحات النسخ.
   إلا كان المتصفح كيقبل مشاركة الملفات (navigator.share + canShare)، كيشارك صورة البطاقة مباشرة.
   إلا لا: كيحل واتساب برابط الصفحة ونص قصير، وكيبين البطاقة باش تتحفظ بالضغط المطوّل. */
(function () {
  var SITE = "https://maktabah-zakaria-github-io.gziko893.workers.dev";

  function absolute(u) {
    try { return new URL(u, location.href).href; } catch (e) { return u; }
  }

  function panel(btn, card, text) {
    var box = document.getElementById("shareBox");
    if (!box) {
      box = document.createElement("div");
      box.id = "shareBox";
      box.className = "share-box";
      box.innerHTML =
        '<p class="share-box__note">اضغط مطوّلاً على الصورة لحفظها، أو أرسلها مباشرة:</p>' +
        '<img class="share-box__img" alt="بطاقة النسخة" />' +
        '<a class="button button--primary button--block share-box__wa" target="_blank" rel="noopener">أرسلها في واتساب</a>';
      btn.parentNode.parentNode.insertBefore(box, btn.parentNode.nextSibling);
    }
    box.querySelector(".share-box__img").src = card;
    box.querySelector(".share-box__wa").href = "https://wa.me/?text=" + encodeURIComponent(text);
    box.hidden = false;
    box.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  document.querySelectorAll("[data-share-card]").forEach(function (btn) {
    btn.addEventListener("click", function (ev) {
      if (navigator.share && window.fetch && window.File) ev.preventDefault();
      var card = absolute(btn.getAttribute("data-share-card"));
      var title = btn.getAttribute("data-share-title") || document.title;
      var url = btn.getAttribute("data-share-url") || location.href;
      var text = title + "\n" + url;

      if (!navigator.share || !window.fetch || !window.File) {
        panel(btn, card, text);
        return;
      }
      fetch(card)
        .then(function (r) { return r.blob(); })
        .then(function (blob) {
          var file = new File([blob], "maktabah-card.png", { type: "image/png" });
          if (navigator.canShare && navigator.canShare({ files: [file] })) {
            return navigator.share({ files: [file], text: text }).catch(function () {});
          }
          panel(btn, card, text);
        })
        .catch(function () { panel(btn, card, text); });
    });
  });
})();
