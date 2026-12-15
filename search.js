/* البحث: كيقرا الكلمة من الرابط (?q=) وكيقلب فالعنوان، المؤلف، المكتبة، والموضوع.
   بلا مكتبات برا، وبلا خدمة خارجية. الفهرس كامل فـsearch-index.js. */
(function () {
  var norm = function (s) {
    return (s || "")
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")   // التشكيل والتطويل
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/[ؤئ]/g, "ء")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  };

  var input = document.getElementById("q");
  var box = document.getElementById("search-results");
  var status = document.getElementById("search-status");
  if (!box || !window.SEARCH_INDEX) return;

  var data = window.SEARCH_INDEX.map(function (b) {
    return { b: b, hay: norm(b.t + " " + b.a + " " + b.l + " " + b.p) };
  });

  function card(b) {
    var price = b.s && b.pr ? '<span class="search__price">من ' + b.pr + " د.م</span>" : "";
    return (
      '<a class="search__item" href="' + b.u + '">' +
      '<span class="search__title">' + b.t + "</span>" +
      '<span class="search__meta">' + b.a + " · " + b.l + (b.p ? " · " + b.p : "") + "</span>" +
      price +
      "</a>"
    );
  }

  function run() {
    var q = norm(input ? input.value : "");
    var list = q
      ? data.filter(function (x) { return q.split(" ").every(function (w) { return x.hay.indexOf(w) !== -1; }); })
      : data;
    box.innerHTML = list.slice(0, 60).map(function (x) { return card(x.b); }).join("");
    if (status) {
      status.textContent = q
        ? list.length + " نتيجة" + (list.length > 60 ? " (كنوري أول 60)" : "")
        : "212 نسخة. كتب شي كلمة باش تضيّق البحث.";
    }
  }

  var params = new URLSearchParams(location.search);
  if (input && params.get("q")) input.value = params.get("q");
  run();
  if (input) input.addEventListener("input", run);
})();
