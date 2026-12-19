// House of Kong door autoplay v3 20261220
// Main doors preload auto; sidebar doors preload metadata.
// Autoplay (muted, loop, playsinline) only while on screen; pause off-screen.
(function () {
  "use strict";
  function isMain(v) { return !!(v.closest && v.closest(".hok-doors")); }
  function visible(v) {
    var r = v.getBoundingClientRect();
    return r.bottom > 0 && r.top < window.innerHeight && r.right > 0 && r.left < window.innerWidth;
  }
  function play(v) {
    try { var p = v.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function pause(v) { try { v.pause(); } catch (e) {} }
  function sync(v) {
    if (document.hidden || !visible(v)) pause(v); else play(v);
  }
  function prep(v) {
    v.muted = true; v.defaultMuted = true; v.loop = true; v.autoplay = true;
    v.setAttribute("muted", ""); v.setAttribute("loop", ""); v.setAttribute("autoplay", "");
    v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
    var want = isMain(v) ? "auto" : "metadata";
    if (v.getAttribute("preload") !== want) v.setAttribute("preload", want);
    if (v.preload !== want) v.preload = want;
  }
  var io = null;
  if ("IntersectionObserver" in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio > 0 && !document.hidden) play(e.target);
        else pause(e.target);
      });
    }, { threshold: [0, 0.1] });
  }
  function scan() {
    var vs = document.querySelectorAll("a[href*='/campuses/'] video");
    Array.prototype.forEach.call(vs, function (v) {
      prep(v);
      if (io && !v.dataset.hokDoorV3) { v.dataset.hokDoorV3 = "1"; io.observe(v); }
      sync(v);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan);
  else scan();
  window.addEventListener("load", scan);
  document.addEventListener("visibilitychange", scan);
  ["touchend", "click"].forEach(function (ev) {
    document.addEventListener(ev, scan, { passive: true });
  });
  setInterval(scan, 2000);
})();
