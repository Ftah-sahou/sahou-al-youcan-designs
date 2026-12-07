
/* =========================================================
   SAHOU-AL | CENTRAL YOUCAN DESIGN LOADER
   Owner: Ftah-sahou
   Repository: sahou-al-youcan-designs
   Version: 3.0.0
   ========================================================= */

(function () {
  "use strict";

  /* Prevent duplicate loader execution */
  if (window.__SAHOU_AL_LOADER_V3__) {
    return;
  }

  window.__SAHOU_AL_LOADER_V3__ = true;

  /* =====================================================
     1. CLIENTS AND DESIGN CONFIGURATION
     ===================================================== */

  var CLIENTS = {

    "youma54.youcan.store": "hocine4",

    "zahwastore.youcan.store": "hocine1",
    "zaidishoop.youcan.store": "hocine2",
    "kartistore.youcan.store": "hocine3",
    "taghaossa.youcan.store": "hocine4",
    "daaykalestore.youcan.store": "hocine4",
    "nbeauty1.youcan.store": "hocine4",
    "riadboutique.store": "hocine4",
    "zerodix1.youcan.store": "hocine3"

  };

  /* =====================================================
     2. STORE DETECTION
     ===================================================== */

  var hostname = (window.location.hostname || "")
    .toLowerCase()
    .replace(/^www\./, "");

  if (!Object.prototype.hasOwnProperty.call(CLIENTS, hostname)) {
    console.info("[SAHOU-AL] No registered design for:", hostname);
    return;
  }

  var design = CLIENTS[hostname];

  /* Validate design folder */
  var allowedDesigns = [
    "hocine1",
    "hocine2",
    "hocine3",
    "hocine4"
  ];

  if (allowedDesigns.indexOf(design) === -1) {
    console.error("[SAHOU-AL] Invalid design:", design);
    return;
  }

  /* =====================================================
     3. GITHUB CDN CONFIGURATION
     ===================================================== */

  var REPOSITORY =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/";

  var VERSION = "3.0.0";

  var DESIGN_URL = REPOSITORY + design + "/";

  /* =====================================================
     4. GLOBAL STATUS
     ===================================================== */

  window.SAHOU_AL = {
    owner: "SAHOU-AL",
    version: VERSION,
    repository: "Ftah-sahou/sahou-al-youcan-designs",
    domain: hostname,
    design: design,
    status: "loading"
  };

  console.info("[SAHOU-AL] Initializing design:", design);

  /* =====================================================
     5. LOAD CSS
     ===================================================== */

  function loadCSS() {

    return new Promise(function (resolve, reject) {

      var existing = document.getElementById(
        "sahou-al-design-styles"
      );

      if (existing) {
        resolve();
        return;
      }

      var css = document.createElement("link");

      css.id = "sahou-al-design-styles";
      css.rel = "stylesheet";
      css.type = "text/css";
      css.href = DESIGN_URL + "style.css?v=" + VERSION;

      css.onload = function () {
        console.info("[SAHOU-AL] CSS loaded:", design);
        resolve();
      };

      css.onerror = function () {
        reject(new Error("CSS loading failed: " + css.href));
      };

      (document.head || document.documentElement)
        .appendChild(css);

    });

  }

  /* =====================================================
     6. LOAD JAVASCRIPT
     ===================================================== */

  function loadJS() {

    return new Promise(function (resolve, reject) {

      var existing = document.getElementById(
        "sahou-al-design-script"
      );

      if (existing) {
        resolve();
        return;
      }

      var script = document.createElement("script");

      script.id = "sahou-al-design-script";
      script.type = "text/javascript";
      script.src = DESIGN_URL + "script.js?v=" + VERSION;
      script.async = false;

      script.onload = function () {
        console.info("[SAHOU-AL] JavaScript loaded:", design);
        resolve();
      };

      script.onerror = function () {
        reject(new Error("JavaScript loading failed: " + script.src));
      };

      (document.head || document.documentElement)
        .appendChild(script);

    });

  }

  /* =====================================================
     7. START DESIGN LOADING
     ===================================================== */

  loadCSS()

    .then(function () {
      return loadJS();
    })

    .then(function () {

      window.SAHOU_AL.status = "loaded";

      console.info(
        "[SAHOU-AL] Design activated successfully:",
        design
      );

    })

    .catch(function (error) {

      window.SAHOU_AL.status = "error";

      console.error(
        "[SAHOU-AL] Design loading error:",
        error
      );

    });

})();
