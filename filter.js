/* فلاتر فهرس النسخ: الموضوع، المكتبة، اللغة.
   كل شي كيخدم من الرابط (?topic=&lib=&lang=) باش كل تركيبة تتشارك.
   بلا جافاسكريبت: الصفحة كتبان كاملة بلا فلترة، والروابط كتخدم. */
(function () {
  var params = new URLSearchParams(location.search);
  var keys = ["topic", "lib", "lang"];
  var items = Array.prototype.slice.call(document.querySelectorAll("li[data-topic]"));
  var status = document.getElementById("filter-status");
  if (!items.length) return;

  function active() {
    var a = {};
    keys.forEach(function (k) { if (params.get(k)) a[k] = params.get(k); });
    return a;
  }

  function query(obj) {
    var p = new URLSearchParams();
    keys.forEach(function (k) { if (obj[k]) p.set(k, obj[k]); });
    var s = p.toString();
    return "./archive.html" + (s ? "?" + s : "");
  }

  function apply() {
    var a = active();
    var seen = {};
    var shown = 0;
    items.forEach(function (li) {
      var ok = keys.every(function (k) { return !a[k] || li.getAttribute("data-" + k) === a[k]; });
      li.hidden = !ok;
      // نفس النسخة كتظهر فجوج لوائح (حسب المكتبة وحسب الموضوع) — كنعدوها مرة وحدة
      var link = li.querySelector("a");
      var id = link ? link.getAttribute("href") : "";
      if (ok && id && !seen[id]) { seen[id] = 1; shown++; }
    });

    // خبي العناوين (المكتبة/الموضوع) اللي ما بقاش فيها حتى شي نسخة
    Array.prototype.forEach.call(document.querySelectorAll(".archive__sub"), function (h) {
      var ul = h.nextElementSibling;
      if (!ul || ul.tagName !== "UL") return;
      var any = ul.querySelector("li:not([hidden])");
      h.hidden = !any;
      ul.hidden = !any;
    });
    Array.prototype.forEach.call(document.querySelectorAll(".zone"), function (z) {
      var any = z.querySelector("li:not([hidden])");
      if (any) z.hidden = false; else z.hidden = true;
    });

    // حدّث روابط الفلاتر باش تعطي التركيبة الكاملة
    Array.prototype.forEach.call(document.querySelectorAll(".chip-link"), function (a) {
      var k = a.getAttribute("data-k"), v = a.getAttribute("data-v") || "";
      var next = {}; keys.forEach(function (x) { if (a && active()[x]) next[x] = active()[x]; });
      if (v) next[k] = v; else delete next[k];
      a.href = query(next);
      var on = (v && active()[k] === v) || (!v && !active()[k]);
      a.classList.toggle("is-on", !!on);
    });

    if (status) {
      var parts = keys.filter(function (k) { return a[k]; }).map(function (k) { return a[k]; });
      status.textContent = shown + " نسخة" + (parts.length ? " · " + parts.join(" · ") : " (الكل)");
    }
  }

  apply();
})();
