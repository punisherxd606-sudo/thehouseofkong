/* HOK NOTICE BOARD loader v3 - fetches exact approved snippet, injects style, board HTML and script. Homepage: watches for #hok-doors (built late on mobile) and moves board under doors; fallback above posts/footer. */
(function () {
  'use strict';
  if (window.__hokNoticeBoardLoader) return;
  window.__hokNoticeBoardLoader = true;
  var SNIPPET_URL = 'https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/notice-board/snippet.html?v=20261220b';
  function placeBoard(finalTry) {
    var wrap = document.getElementById('hoknb-wrap');
    if (!wrap) return false;
    var path = location.pathname;
    if (path !== '/' && path !== '') return true;
    var doors = document.getElementById('hok-doors');
    if (doors && doors.parentNode) {
      if (doors.nextSibling !== wrap) doors.parentNode.insertBefore(wrap, doors.nextSibling);
      wrap.style.display = 'block';
      return true;
    }
    if (finalTry) {
      var anchor = document.querySelector('.post-outer, #main, main, footer');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor);
      else if (wrap.parentNode !== document.body) document.body.appendChild(wrap);
      wrap.style.display = 'block';
      return true;
    }
    return false;
  }
  function watchDoors() {
    placeBoard(false);
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      placeBoard(tries >= 80);
      if (tries >= 80) clearInterval(timer);
    }, 250);
  }
  function load(attempt) {
    fetch(SNIPPET_URL)
      .then(function (r) { return r.text(); })
      .then(function (html) {
        if (document.getElementById('hoknb-wrap')) { watchDoors(); return; }
        var doc = new DOMParser().parseFromString(html, 'text/html');
        var style = doc.querySelector('style');
        if (style) document.head.appendChild(document.importNode(style, true));
        var script = doc.querySelector('script');
        var nodes = Array.prototype.slice.call(doc.body.childNodes);
        nodes.forEach(function (node) {
          if (node.nodeType === 1 && node.tagName !== 'SCRIPT' && node.tagName !== 'STYLE') {
            document.body.appendChild(document.importNode(node, true));
          }
        });
        if (script) {
          var s = document.createElement('script');
          s.textContent = script.textContent;
          document.body.appendChild(s);
        }
        watchDoors();
      })
      .catch(function () {
        if (attempt < 2) setTimeout(function () { load(attempt + 1); }, 2000);
      });
  }
  load(0);
})();
