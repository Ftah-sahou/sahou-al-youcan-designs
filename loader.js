
/* =========================================================
   SAHOU-AL | YOUCAN CENTRAL LOADER
   Independent client design loader
   Repository: Ftah-sahou/sahou-al-youcan-designs
   ========================================================= */

(function () {
  "use strict";

  /* 1. CLIENTS CONFIGURATION */
  var CLIENTS = {
    "youma54.youcan.store": "hocine4"
  };

  /* 2. DETECT STORE DOMAIN */
  var host = (window.location.hostname || "")
    .toLowerCase()
    .replace(/^www\./, "");

  var design = CLIENTS[host];

  if (!design) return;

  /* 3. YOUR OWN GITHUB CDN */
  var base =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/" +
    design + "/";

  /* 4. LOAD CLIENT CSS */
  var link = document.createElement("link");

  link.rel = "stylesheet";
  link.href = base + "style.css";

  link.onload = function () {
    window.__sahouDesignLoaded = true;
    console.info("[SAHOU-AL] CSS loaded:", design);
  };

  link.onerror = function () {
    console.error("[SAHOU-AL] CSS loading failed:", link.href);
  };

  var controller = document.getElementById(
    "custom-colors-controller"
  );

  if (controller && controller.parentNode) {
    controller.parentNode.insertBefore(link, controller);
  } else {
    (document.head || document.documentElement)
      .appendChild(link);
  }

  /* 5. CLIENT DESIGN IDENTIFICATION */
  window.__sahouDesign = design;

  /* 6. LOAD CLIENT JAVASCRIPT */
  var script = document.createElement("script");

  script.src = base + "script.js";
  script.async = true;

  script.onload = function () {
    console.info("[SAHOU-AL] JavaScript loaded:", design);
  };

  script.onerror = function () {
    console.error("[SAHOU-AL] JavaScript loading failed:", script.src);
  };

  (document.head || document.documentElement)
    .appendChild(script);

})();
