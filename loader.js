
/* =====================================================
   SAHOU-AL | SMART YOUCAN LOADER
   Store: youma54.youcan.store
   Repository: Ftah-sahou/sahou-al-youcan-designs
   Design: hocine4
   ===================================================== */

(function () {
  "use strict";

  var CONFIG = {
    store: "youma54.youcan.store",
    design: "hocine4",
    repository: "Ftah-sahou/sahou-al-youcan-designs",
    branch: "main",
    retries: 2,
    timeout: 12000
  };

  var host = location.hostname.toLowerCase().replace(/^www\./, "");

  if (host !== CONFIG.store) {
    return;
  }

  if (window.__SAHOU_AL_LOADER_STARTED__) {
    return;
  }

  window.__SAHOU_AL_LOADER_STARTED__ = true;

  var root =
    "https://cdn.jsdelivr.net/gh/" +
    CONFIG.repository +
    "@" + CONFIG.branch + "/" +
    CONFIG.design + "/";

  var cdnFallback =
    "https://fastly.jsdelivr.net/gh/" +
    CONFIG.repository +
    "@" + CONFIG.branch + "/" +
    CONFIG.design + "/";

  function log(message, error) {
    if (error) {
      console.error("[SAHOU-AL] " + message, error);
    } else {
      console.info("[SAHOU-AL] " + message);
    }
  }

  function loadResource(type, file, callback) {
    var urls = [root + file, cdnFallback + file];
    var attempt = 0;

    function tryLoad() {
      var url = urls[attempt > CONFIG.retries ? 1 : 0];

      if (attempt > CONFIG.retries + 1) {
        log(file + " could not be loaded.");
        callback(false);
        return;
      }

      var element;

      if (type === "css") {
        element = document.createElement("link");
        element.rel = "stylesheet";
        element.href = url + "?v=1.0.2";
      } else {
        element = document.createElement("script");
        element.src = url + "?v=1.0.2";
        element.async = false;
      }

      var finished = false;

      var timer = setTimeout(function () {
        finish(false);
      }, CONFIG.timeout);

      function finish(success) {
        if (finished) return;
        finished = true;
        clearTimeout(timer);

        if (success) {
          log(file + " loaded successfully.");
          callback(true);
        } else {
          if (element.parentNode) {
            element.parentNode.removeChild(element);
          }

          attempt++;

          log("Retrying " + file + " (" + attempt + ")");

          setTimeout(tryLoad, 500);
        }
      }

      element.onload = function () {
        finish(true);
      };

      element.onerror = function () {
        finish(false);
      };

      (document.head || document.documentElement)
        .appendChild(element);
    }

    tryLoad();
  }

  window.SAHOU_AL = {
    version: "1.0.2",
    design: CONFIG.design,
    status: "loading"
  };

  /* Load CSS first, then JavaScript */
  loadResource("css", "style.css", function (cssLoaded) {

    window.SAHOU_AL.cssLoaded = cssLoaded;

    loadResource("js", "script.js", function (jsLoaded) {

      window.SAHOU_AL.jsLoaded = jsLoaded;
      window.SAHOU_AL.status =
        cssLoaded && jsLoaded ? "loaded" : "partial";

      log("Loader finished: " + window.SAHOU_AL.status);

    });

  });

})();
