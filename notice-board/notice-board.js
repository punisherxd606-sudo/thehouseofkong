/* HOK NOTICE BOARD loader v1
   Fetches the exact approved snippet (notice-board/snippet.html)
   and injects its style + script into the page. */
(function () {
  'use strict';
  if (window.__hokNoticeBoardLoader) return;
  window.__hokNoticeBoardLoader = true;
  var SNIPPET_URL = 'https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/notice-board/snippet.html';
  fetch(SNIPPET_URL)
    .then(function (r) { return r.text(); })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var style = doc.querySelector('style');
      if (style && !document.getElementById('hok-notice-board-style')) {
        document.head.appendChild(document.importNode(style, true));
      }
      var script = doc.querySelector('script');
      if (script) {
        var s = document.createElement('script');
        s.textContent = script.textContent;
        document.body.appendChild(s);
      }
    })
    .catch(function () {});
})();
