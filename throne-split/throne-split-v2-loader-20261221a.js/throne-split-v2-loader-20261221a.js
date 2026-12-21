/* Throne Split v2 loader for Project D Lab.
   Individual posts in the five rooms only. Current room gets a
   YOU ARE HERE badge and glow. Preview toggle/mock are stripped:
   only the .ts2 section and .ts2 CSS are taken from the preview.
   The existing Wealth Creation hub further down is not touched. */
(function () {
  'use strict';
  var ROOMS = ['HIS WORLD', 'HER WORLD', 'HIS FITNESS', 'HER FITNESS', 'WEALTH CREATION'];
  var SRC = 'https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';

  function isPost() {
    return /^\/\d{4}\/\d{2}\/[^/]+\.html$/.test(location.pathname);
  }
  function norm(s) {
    return String(s || '').replace(/\s*\(\d+\)\s*$/, '').replace(/\s+/g, ' ').trim().toUpperCase();
  }
  function labelFromLink(a) {
    var href = a.getAttribute('href') || '';
    var m = href.match(/\/search\/label\/([^?#]+)/);
    if (m) { try { return norm(decodeURIComponent(m[1])); } catch (e) { return norm(m[1]); } }
    return norm(a.textContent);
  }
  function currentRooms() {
    var found = [];
    var sels = [
      '.post-labels a', '.post-tags a', '.post-footer a[rel="tag"]',
      'a[rel="tag"]', '.breadcrumb a', '.breadcrumbs a',
      'nav[aria-label="breadcrumb"] a', '[class*="breadcrumb"] a'
    ];
    sels.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (a) {
        var label = labelFromLink(a);
        if (ROOMS.indexOf(label) > -1 && found.indexOf(label) === -1) found.push(label);
      });
    });
    document.querySelectorAll('meta[property="article:tag"]').forEach(function (meta) {
      var label = norm(meta.getAttribute('content'));
      if (ROOMS.indexOf(label) > -1 && found.indexOf(label) === -1) found.push(label);
    });
    return found;
  }
  function mountPoint() {
    return document.querySelector('.post-body') ||
      document.querySelector('.entry-content') ||
      document.querySelector('article .post') ||
      document.querySelector('article');
  }
  function insert(section, host) {
    var wealth = host.querySelector('[id*="wealth" i], [class*="wealth" i]');
    if (wealth && wealth !== section) {
      var node = wealth;
      while (node.parentNode && node.parentNode !== host) node = node.parentNode;
      host.insertBefore(section, node);
    } else {
      host.appendChild(section);
    }
  }
  function markHere(section, rooms) {
    rooms.forEach(function (room) {
      var card = section.querySelector('[data-room="' + room + '"]');
      if (!card) return;
      card.classList.add('ts2-here');
      card.setAttribute('aria-current', 'true');
      var badge = document.createElement('div');
      badge.className = 'ts2-here-badge';
      badge.textContent = 'YOU ARE HERE';
      card.insertBefore(badge, card.firstChild);
    });
  }
  function run() {
    if (!isPost() || document.querySelector('.ts2')) return;
    var rooms = currentRooms();
    if (!rooms.length) return; /* non-room post: absent */
    var host = mountPoint();
    if (!host) return;
    fetch(SRC).then(function (r) { return r.text(); }).then(function (html) {
      if (document.querySelector('.ts2')) return;
      var doc = new DOMParser().parseFromString(html, 'text/html');
      var section = doc.querySelector('section.ts2');
      if (!section) return;
      var css = '';
      doc.querySelectorAll('style').forEach(function (st) {
        var text = st.textContent || '';
        var i = text.indexOf('.ts2{');
        if (i > -1) css += text.slice(i) + '\n';
      });
      css += '.ts2,.ts2 *{box-sizing:border-box}' +
        '.ts2 .ts2-card.ts2-here{position:relative;box-shadow:0 0 0 2px #f5c542,0 0 30px rgba(245,197,66,.9),0 18px 40px rgba(0,0,0,.45)!important}' +
        '.ts2 .ts2-here-badge{position:absolute;top:10px;right:10px;z-index:5;background:#f5c542;color:#111;' +
        'font:700 11px/1 Arial,sans-serif;letter-spacing:.14em;padding:7px 10px;border-radius:999px;' +
        'box-shadow:0 0 18px rgba(245,197,66,.95)}';
      var style = document.createElement('style');
      style.id = 'throne-split-v2-style';
      style.textContent = css;
      document.head.appendChild(style);
      var node = document.importNode(section, true);
      markHere(node, rooms);
      insert(node, host);
      doc.querySelectorAll('script').forEach(function (sc) {
        var code = sc.textContent || '';
        if (code.indexOf('feeds/posts') > -1) {
          var s = document.createElement('script');
          s.textContent = code;
          document.body.appendChild(s);
        }
      });
    }).catch(function () {});
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
