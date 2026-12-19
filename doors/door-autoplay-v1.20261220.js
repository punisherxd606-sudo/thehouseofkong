// House of Kong door videos: muted inline autoplay when visible (main + sidebar).
(function () {
  'use strict';
  var SELECTOR = "a[href*='/campuses/'] video";
  function prepare(v) {
    v.muted = true;
    v.defaultMuted = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('webkit-playsinline', '');
    v.preload = 'auto';
    v.loop = true;
  }
  function play(v) {
    prepare(v);
    var p;
    try { p = v.play(); } catch (e) {}
    if (p && p.catch) p.catch(function () {});
  }
  function init() {
    var videos = Array.prototype.slice.call(document.querySelectorAll(SELECTOR));
    if (!videos.length) return;
    videos.forEach(prepare);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting || en.intersectionRatio > 0) play(en.target);
          else if (!en.target.paused) en.target.pause();
        });
      }, { threshold: 0.15, rootMargin: '120px 0px' });
      videos.forEach(function (v) { io.observe(v); });
    } else {
      videos.forEach(play);
    }
    function retry() {
      videos.forEach(function (v) {
        var r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) play(v);
      });
    }
    document.addEventListener('click', retry, { passive: true });
    document.addEventListener('touchstart', retry, { passive: true });
    document.addEventListener('visibilitychange', function () { if (!document.hidden) retry(); });
    window.addEventListener('pageshow', retry);
    retry();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
