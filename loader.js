/* Central loader - youcan-designs
   Zid client jdid: zid ster wahed f CLIENTS b domain dyal store -> design (hocine1..hocine4),
   men be3d purge: https://purge.jsdelivr.net/gh/james1937castro-rgb/youcan-designs@main/loader.js */
  });
  /* DevTools detection ghi f PC: f hatif (touch) ma kaynach, bach ma tbanch risala ghalta l clients. */
  var isTouch = ("ontouchstart" in window) || (window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  if (!isTouch) {
    var hits = 0;
    setInterval(function () {
      var threshold = 160;
      var widthDiff = window.outerWidth - window.innerWidth;
      var heightDiff = window.outerHeight - window.innerHeight;
      if (widthDiff > threshold || heightDiff > threshold) { block(); return; }
      var start = Date.now();
      debugger;
      if (Date.now() - start > 250) { hits++; if (hits >= 3) { block(); } }
      else { hits = 0; }
    }, 1000);
  }
})();
(function () {
  var CLIENTS = {
    // "example.com": "hocine1",
    "zahwastore.youcan.store": "hocine1",
    "zaidishoop.youcan.store": "hocine2",
    "kartistore.youcan.store": "hocine3",
    "youma54.youcan.store": "hocine4",
    "daaykalestore.youcan.store": "hocine4",
    "nbeauty1.youcan.store": "hocine4", 
    "riadboutique.store": "hocine4",
    "zerodix1.youcan.store": "hocine3",
    

  };
  var host = (window.location.hostname || "").toLowerCase();
  var design = CLIENTS[host] || CLIENTS[host.replace(/^www\./, "")] || CLIENTS["www." + host];
  if (!design) return;
  var base = "https://cdn.jsdelivr.net/gh/Ftah-sahou/sahou-al-youcan-designs@main/" + design + "/";
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = base + "style.css";
  try { link.blocking = "render"; } catch (e) {}
  var ctrl = document.getElementById("custom-colors-controller");
  if (ctrl && ctrl.parentNode) { ctrl.parentNode.insertBefore(link, ctrl); }
  else { (document.head || document.documentElement).appendChild(link); }
  window.__hocineOk = design;
  var script = document.createElement("script");
  script.src = base + "script.js";
  script.async = true;
  (document.head || document.documentElement).appendChild(script);
})();
