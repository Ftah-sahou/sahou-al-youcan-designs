
/*!
 * SAHOU-AL
 * Open Source YouCan Design Loader
 * Design: hocine4
 * Version: 1.1.0
 * License: MIT
 */

(function () {
  "use strict";

  var VERSION = "1.1.0";
  var DESIGN = "hocine4";
  var PREFIX = "SAHOU-AL";

  // Prevent duplicate initialization
  if (window.__SAHOU_AL_LOADER__) {
    console.info("[" + PREFIX + "] Already initialized.");
    return;
  }

  window.__SAHOU_AL_LOADER__ = true;

  function log(message, error) {
    if (error) {
      console.error("[" + PREFIX + "] " + message, error);
    } else {
      console.info("[" + PREFIX + "] " + message);
    }
  }

  // Detect loader location
  var loader = document.currentScript;

  if (!loader || !loader.src) {
    var scripts = document.getElementsByTagName("script");

    for (var i = scripts.length - 1; i >= 0; i--) {
      if (/loader\.js(?:\?|$)/i.test(scripts[i].src)) {
        loader = scripts[i];
        break;
      }
    }
  }

  if (!loader || !loader.src) {
    log("Unable to detect loader URL.");
    return;
  }

  // Automatically build design file URLs
  var cssURL;
  var jsURL;

  try {
    cssURL = new URL(
      DESIGN + "/style.css?v=" + VERSION,
      loader.src
    ).href;

    jsURL = new URL(
      DESIGN + "/script.js?v=" + VERSION,
      loader.src
    ).href;
  } catch (error) {
    log("Unable to build asset URLs.", error);
    return;
  }

  log("Initializing version " + VERSION);
  log("Design: " + DESIGN);

  // Load CSS independently
  function loadCSS() {
    if (document.getElementById("sahou-al-hocine4-css")) {
      log("CSS already exists.");
      return;
    }

    var link = document.createElement("link");

    link.id = "sahou-al-hocine4-css";
    link.rel = "stylesheet";
    link.href = cssURL;

    link.onload = function () {
      log("CSS loaded successfully.");
    };

    link.onerror = function (error) {
      log("CSS loading failed. JavaScript will continue.", error);
    };

    (document.head || document.documentElement).appendChild(link);
  }

  // Load JavaScript independently
  function loadJS() {
    if (document.getElementById("sahou-al-hocine4-js")) {
      log("JavaScript already exists.");
      return;
    }

    var script = document.createElement("script");

    script.id = "sahou-al-hocine4-js";
    script.src = jsURL;
    script.async = false;

    script.onload = function () {
      log("JavaScript loaded successfully.");
    };

    script.onerror = function (error) {
      log("JavaScript loading failed.", error);
    };

    (document.head || document.documentElement).appendChild(script);
  }

  // Run both loaders independently
  try {
    loadCSS();
  } catch (error) {
    log("Unexpected CSS loader error.", error);
  }

  try {
    loadJS();
  } catch (error) {
    log("Unexpected JavaScript loader error.", error);
  }

  log("Loading requests started.");

})();

