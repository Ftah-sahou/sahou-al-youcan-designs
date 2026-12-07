
/*!
 * SAHOU-AL | Open Source YouCan Loader
 * Loads hocine4 CSS and JavaScript automatically.
 * No store domain configuration required.
 * License: MIT
 */

(function () {
  "use strict";

  var VERSION = "1.0.0";
  var DESIGN = "hocine4";

  // Prevent loading the same design more than once.
  if (window.__SAHOU_AL_LOADER__) {
    console.info("[SAHOU-AL] Loader already initialized.");
    return;
  }

  window.__SAHOU_AL_LOADER__ = true;

  function log(message, error) {
    if (error) {
      console.error("[SAHOU-AL] " + message, error);
    } else {
      console.info("[SAHOU-AL] " + message);
    }
  }

  // Detect the URL of this loader automatically.
  var loaderScript = document.currentScript;

  if (!loaderScript || !loaderScript.src) {
    var scripts = document.getElementsByTagName("script");

    for (var i = scripts.length - 1; i >= 0; i--) {
      if (scripts[i].src && /loader\.js(?:\?|$)/i.test(scripts[i].src)) {
        loaderScript = scripts[i];
        break;
      }
    }
  }

  if (!loaderScript || !loaderScript.src) {
    log("Cannot detect loader URL.");
    return;
  }

  // Build asset URLs from the loader's own hosting location.
  var baseURL;

  try {
    baseURL = new URL(DESIGN + "/", loaderScript.src).href;
  } catch (error) {
    log("Invalid hosting URL.", error);
    return;
  }

  var cssURL = baseURL + "style.css";
  var jsURL = baseURL + "script.js";

  log("Starting " + DESIGN + " | Version " + VERSION);

  // Load CSS without blocking the store.
  function loadCSS() {
    return new Promise(function (resolve) {
      var existing = document.getElementById("sahou-al-hocine4-css");

      if (existing) {
        log("CSS already exists.");
        resolve();
        return;
      }

      var link = document.createElement("link");

      link.id = "sahou-al-hocine4-css";
      link.rel = "stylesheet";
      link.href = cssURL;

      link.onload = function () {
        log("CSS loaded successfully.");
        resolve();
      };

      link.onerror = function (error) {
        log("CSS could not be loaded. Continuing anyway.", error);
        resolve();
      };

      (document.head || document.documentElement).appendChild(link);
    });
  }

  // Load JavaScript even if CSS loading fails.
  function loadJS() {
    return new Promise(function (resolve) {
      var existing = document.getElementById("sahou-al-hocine4-js");

      if (existing) {
        log("JavaScript already exists.");
        resolve();
        return;
      }

      var script = document.createElement("script");

      script.id = "sahou-al-hocine4-js";
      script.src = jsURL;
      script.async = true;

      script.onload = function () {
        log("JavaScript loaded successfully.");
        resolve();
      };

      script.onerror = function (error) {
        log("JavaScript could not be loaded.", error);
        resolve();
      };

      (document.head || document.documentElement).appendChild(script);
    });
  }

  // Run both loading steps safely.
  loadCSS()
    .then(function () {
      return loadJS();
    })
    .then(function () {
      log("Loader process completed.");
    })
    .catch(function (error) {
      log("Unexpected loader error.", error);
    });

})();
