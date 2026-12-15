/* تسجيل ملف الخدمة من جذر المتجر، حتى عند فتح صفحة مخطوط مباشرة. */
(function () {
  const script = document.currentScript;
  if (!script || !("serviceWorker" in navigator)) return;
  const url = new URL("sw.js", script.src);
  if (!/^https?:$/.test(url.protocol) || url.origin !== location.origin) return;
  const register = () => navigator.serviceWorker.register(url.href).catch(() => {});
  if (document.readyState === "complete") register();
  else window.addEventListener("load", register, {once: true});
}());
