
/* =====================================================
   SAHOU-AL | PROFESSIONAL YOUCAN DESIGN LOADER
   Repository: Ftah-sahou/sahou-al-youcan-designs
   Version: 2.0.0
   ===================================================== */

(function () {
  "use strict";

  /* Prevent duplicate execution */
  if (window.__SAHOU_AL_V2__) return;
  window.__SAHOU_AL_V2__ = true;

  /* Registered stores */
  var CLIENTS = {
    "youma54.youcan.store": "hocine4"
  };

  /* Detect current store */
  var hostname = window.location.hostname
    .toLowerCase()
    .replace(/^www\./, "");

  var design = CLIENTS[hostname];

  if (!design) {
    console.info("[SAHOU-AL] No registered design:", hostname);
    return;
  }

  /* GitHub CDN configuration */
  var CDN =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/";

  var VERSION = "2.0.0";
  var folder = CDN + design + "/";

  /* Loader status */
  window.SAHOU_AL = {
    brand: "SAHOU-AL",
    version: VERSION,
    store: hostname,
    design: design,
    status: "loading"
  };

  /* Load CSS */
  function loadCSS() {
    return new Promise(function (resolve, reject) {
      var existing = document.getElementById("sahou-al-design-css");

      if (existing) {
        resolve();
        return;
      }

      var link = document.createElement("link");
      link.id = "sahou-al-design-css";
      link.rel = "stylesheet";
      link.href = folder + "style.css?v=" + VERSION;

      link.onload = function () {
        console.info("[SAHOU-AL] CSS loaded successfully");
        resolve();
      };

      link.onerror = function () {
        reject(new Error("CSS could not be loaded: " + link.href));
      };

      (document.head || document.documentElement).appendChild(link);
    });
  }

  /* Load JavaScript */
  function loadJS() {
    return new Promise(function (resolve, reject) {
      var existing = document.getElementById("sahou-al-design-js");

      if (existing) {
        resolve();
        return;
      }

      var script = document.createElement("script");
      script.id = "sahou-al-design-js";
      script.src = folder + "script.js?v=" + VERSION;
      script.async = false;

      script.onload = function () {
        console.info("[SAHOU-AL] JavaScript loaded successfully");
        resolve();
      };

      script.onerror = function () {
        reject(new Error("JavaScript could not be loaded: " + script.src));
      };

      (document.head || document.documentElement).appendChild(script);
    });
  }

  /* Start loading */
  loadCSS()
    .then(function () {
      return loadJS();
    })
    .then(function () {
      window.SAHOU_AL.status = "loaded";
      console.info("[SAHOU-AL] Design successfully activated:", design);
    })
    .catch(function (error) {
      window.SAHOU_AL.status = "error";
      console.error("[SAHOU-AL] Loading error:", error);
    });

})();
