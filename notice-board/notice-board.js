/* HOK NOTICE BOARD loader v2
   Fetches the exact approved snippet (notice-board/snippet.html)
   and injects its style, board HTML and script into the page. */
(function () {
  'use strict';
  if (window.__hokNoticeBoardLoader) return;
  window.__hokNoticeBoardLoader = true;
  var SNIPPET_URL = 'https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/notice-board/snippet.html';
  fetch(SNIPPET_URL)
    .then(function (r) { return r.text(); })
    .then(function (html) {
      if (document.getElementById('hoknb-wrap')) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var style = doc.querySelector('style');
      if (style) {
        document.head.appendChild(document.importNode(style, true));
      }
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
    })
    .catch(function () {});
})();
