
/* SAHOU-AL - YOUCAN DESIGNS LOADER */

(function () {
  "use strict";

  var CLIENTS = {
    "youma54.youcan.store": "hocine4"
  };

  var host = window.location.hostname
    .toLowerCase()
    .replace(/^www\./, "");

  var design = CLIENTS[host];

  if (!design) return;

  var base =
    "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/" +
    design + "/";

  if (window.__SAHOU_AL_LOADED__) return;
  window.__SAHOU_AL_LOADED__ = true;

  window.__SAHOU_AL__ = {
    owner: "SAHOU-AL",
    design: design,
    domain: host
  };

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = base + "style.css";

  css.onerror = function () {
    console.error("[SAHOU-AL] CSS failed:", css.href);
  };

  document.head.appendChild(css);

  var js = document.createElement("script");
  js.src = base + "script.js";
  js.async = true;

  js.onerror = function () {
    console.error("[SAHOU-AL] JS failed:", js.src);
  };

  document.head.appendChild(js);

})();
