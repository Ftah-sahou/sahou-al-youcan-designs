
/* =========================================================
   SAHOU-AL | OFFICIAL YOUCAN DESIGNS LOADER
   Owner: Ftah-sahou
   Repository: sahou-al-youcan-designs
   ========================================================= */

(function () {
  "use strict";

  /* منع تشغيل نفس الـ loader مرتين */
  if (window.__SAHOU_AL_LOADER_STARTED__) return;
  window.__SAHOU_AL_LOADER_STARTED__ = true;

  /* إعدادات المتاجر والتصاميم */
  var CLIENTS = {
    "youma54.youcan.store": "hocine4"

    /*
      لإضافة متجر آخر مستقبلاً:
      "example.youcan.store": "hocine1"
    */
  };

  /* تحديد الدومين */
  var host = window.location.hostname
    .toLowerCase()
    .replace(/^www\./, "");

  var design = CLIENTS[host];

  /* لا تحمّل أي تصميم لمتجر غير مسجل */
  if (!design) {
    console.info("[SAHOU-AL] No design registered for:", host);
    return;
  }

  /* مستودع SAHOU-AL الرسمي */
  var REPOSITORY =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/";

  var DESIGN_PATH = REPOSITORY + design + "/";

  /* منع التكرار */
  if (document.querySelector('[data-sahou-al-loader="active"]')) {
    return;
  }

  /* تعريف حالة التحميل */
  window.__SAHOU_AL__ = {
    owner: "SAHOU-AL",
    repository: "Ftah-sahou/sahou-al-youcan-designs",
    domain: host,
    design: design,
    status: "loading"
  };

  /* تحميل CSS */
  var css = document.createElement("link");

  css.rel = "stylesheet";
  css.href = DESIGN_PATH + "style.css";
  css.setAttribute("data-sahou-al-loader", "active");

  css.onload = function () {
    console.info("[SAHOU-AL] CSS loaded successfully:", design);
  };

  css.onerror = function () {
    window.__SAHOU_AL__.status = "css-error";
    console.error("[SAHOU-AL] CSS loading error:", css.href);
  };

  (document.head || document.documentElement).appendChild(css);

  /* تحميل JavaScript */
  var js = document.createElement("script");

  js.src = DESIGN_PATH + "script.js";
  js.async = true;
  js.setAttribute("data-sahou-al-loader", "active");

  js.onload = function () {
    window.__SAHOU_AL__.status = "loaded";
    console.info("[SAHOU-AL] Design loaded successfully:", design);
  };

  js.onerror = function () {
    window.__SAHOU_AL__.status = "js-error";
    console.error("[SAHOU-AL] JavaScript loading error:", js.src);
  };

  (document.head || document.documentElement).appendChild(js);

})();
