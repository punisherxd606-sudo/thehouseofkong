(function () {
  if (window.__hokNoticeBoardLoader) return;
  window.__hokNoticeBoardLoader = true;
  fetch('https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/notice-board/snippet.html?v=20261220c')
    .then(function (r) { return r.text(); })
    .then(function (html) {
      var tpl = document.createElement('template');
      tpl.innerHTML = html;
      var scripts = Array.prototype.slice.call(tpl.content.querySelectorAll('script'));
      scripts.forEach(function (s) { s.remove(); });
      document.body.appendChild(tpl.content);
      scripts.forEach(function (s) {
        var n = document.createElement('script');
        n.textContent = s.textContent;
        document.body.appendChild(n);
      });
    })
    .catch(function (e) { console.warn('HOK notice board failed to load', e); });
})();
