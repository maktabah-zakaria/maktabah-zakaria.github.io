/* تسجيل ملف الخدمة فالصفحات اللي ما كتحمّلش app.js
   (فهرس النسخ، المعاينة المجانية، وصفحات الكتب).
   هادشي كيخلي المتصفح يعرض «تثبيت التطبيق» حتى إلا دخل الزائر مباشرة لصفحة كتاب. */
if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("./sw.js").catch(function () {});
  });
}
