/*! House of Kong · Sources & Disclaimers widget · v1.3
 *
 * Usage on any Blogger page (put where the panel should appear):
 *   <div data-hok-sources="WHAT HAPPENS NEXT"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/USER/REPO@main/hok-sources.js" defer></script>
 *
 * The value of data-hok-sources is the Blogger label. The widget reads the label's
 * public feed, finds the "Where These Numbers Come From" list in each post, and builds
 * a collapsible panel. Nothing is invented: only sources that are in the posts are shown.
 *
 * Optional attributes on the div:
 *   data-author="Neal Lloyd"      credit line
 *   data-headings="sources|references"   extra section headings to look for (| separated)
 *   data-coverage="off"           hide the "issues covered" figure
 */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ config */
  var CFG = {
    headings: ['where these numbers come from'],        // matched at the start of a heading
    exactHeadings: ['sources', 'references', 'sources and references', 'sources & references', 'further reading', 'sources & further reading'],
    // Not evidence: the blog itself, share buttons and the network's own storefronts/channels.
    skipHosts: ['blogspot.com', 'blogger.com', 'googleusercontent.com', 'bp.blogspot.com', 'google.com',
      'facebook.com', 'fb.com', 'twitter.com', 'x.com', 'instagram.com', 'pinterest.com', 'whatsapp.com', 'wa.me',
      't.me', 'reddit.com', 'tiktok.com', 'twitch.tv', 'opensea.io', 'spotify.com', 'youtube.com', 'youtu.be',
      'buymeacoffee.com', 'ko-fi.com', 'patreon.com', 'linkedin.com'],
    chunk: 25,                // posts per feed request
    pageSize: 8,              // rows shown before "show more"
    ttl: 6 * 3600 * 1000,     // cache lifetime in the reader's browser
    cachePrefix: 'hoks3:'
  };

  var GRADES = {
    A: { name: 'Primary record', desc: 'A primary record the author opened.' },
    B: { name: 'Corroborated', desc: 'Two or more reputable sources that agree.' },
    C: { name: 'Own analysis or single source', desc: "The author's own arithmetic, or a single secondary source." }
  };

  var DISCLAIMERS = [
    ['ℹ️', 'Informational only.', 'Content is for education and commentary. It is not financial, legal or professional advice.'],
    ['🕒', 'Accuracy.', 'Figures were checked at the time of publishing. Prices, filings and availability can change.'],
    ['™', 'Trademarks.', 'Brand names and logos belong to their respective owners and are used for commentary and identification.']
  ];

  /* ------------------------------------------------------------------ helpers */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function norm(s) { return String(s || '').replace(/\s+/g, ' ').trim(); }
  function safeUrl(u) { return /^https?:\/\//i.test(u) ? u : '#'; }
  function hostOf(u) {
    try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; }
  }
  var GENERIC_LABEL = /^(read it|read|read more|click here|click|tap here|tap|here|link|source|sources|more|learn more|view|open|this|article|see here|check it out|full story)$/i;
  function goodLabel(lab, url, title) {
    lab = norm(lab); title = norm(title);
    if ((!lab || lab.length < 3 || GENERIC_LABEL.test(lab)) && title && title.length >= 3 && !GENERIC_LABEL.test(title)) lab = title;
    if (!lab || lab.length < 3 || GENERIC_LABEL.test(lab)) lab = hostOf(url);
    return lab;
  }
  function lsGet(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }

  /* ------------------------------------------------------------------ parser */
  // Returns an array of entries for one post's HTML, or null if the post has no sources section.
  function parsePost(html, extraHeadings) {
    var doc;
    try { doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'); }
    catch (e) { return null; }
    var body = doc.body;
    var all = [].slice.call(body.querySelectorAll('*'));
    var startsWith = CFG.headings.concat(extraHeadings || []);
    var exact = CFG.exactHeadings;

    var anchorIdx = -1, graded = false;
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      if (!/^(H[1-6]|P|DIV|STRONG|B|SPAN)$/.test(el.tagName)) continue;
      var t = norm(el.textContent).toLowerCase().replace(/^[^a-z]+/, '');
      if (!t || t.length > 60) continue;
      var hit = false, i2;
      for (i2 = 0; i2 < startsWith.length; i2++) if (t.indexOf(startsWith[i2]) === 0) { hit = true; graded = i2 === 0; break; }
      if (!hit) for (i2 = 0; i2 < exact.length; i2++) if (t === exact[i2]) { hit = true; break; }
      if (hit) { anchorIdx = i; break; }
    }
    if (anchorIdx < 0) return null;

    var anchor = all[anchorIdx], entries = [];
    for (var j = anchorIdx + 1; j < all.length; j++) {
      var n = all[j];
      if (anchor.contains(n)) continue;
      if (/^H[1-6]$/.test(n.tagName)) break;                       // next section
      if (/^(P|DIV)$/.test(n.tagName) && /^◆/.test(norm(n.textContent))) break; // series footer marker
      if (/^(P|DIV|H[1-6]|STRONG|B)$/.test(n.tagName) && /^related reading\b/i.test(norm(n.textContent))) break;
      if (n.tagName === 'UL' || n.tagName === 'OL') {
        for (var c = 0; c < n.children.length; c++) {
          var li = n.children[c];
          if (li.tagName !== 'LI') continue;
          if (/^related reading\b/i.test(norm(li.textContent))) break;
          var e = parseEntry(li, graded); if (e) entries.push(e);
        }
        // skip over this list's descendants
        while (j + 1 < all.length && n.contains(all[j + 1])) j++;
      }
    }
    if (!entries.length && /^(STRONG|B|SPAN)$/.test(anchor.tagName)) {
      // "SOURCES  a · b · c" style: links live in the same paragraph, or the one right after it
      var blocks = [anchor.closest('p,div,li') || anchor.parentNode];
      var nx = blocks[0] && blocks[0].nextElementSibling;
      if (nx && /^(P|DIV)$/.test(nx.tagName)) blocks.push(nx);
      var seenU = {};
      blocks.forEach(function (b) {
        if (!b) return;
        [].forEach.call(b.querySelectorAll('a[href]'), function (a) {
          var u = a.getAttribute('href');
          if (!/^https?:\/\//i.test(u) || seenU[u]) return;
          seenU[u] = 1;
          var lab = goodLabel(a.textContent, u, a.getAttribute('title'));
          entries.push({ g: '', k: 'sec', t: lab, l: [{ label: lab, url: u, host: hostOf(u) }] });
        });
      });
    }
    return entries.length ? entries : null;
  }

  function skipHost(h) {
    if (!h) return true;
    var own = location.hostname.replace(/^www\./, '');
    if (h === own) return true;
    return CFG.skipHosts.some(function (x) { return h === x || h.slice(-x.length - 1) === '.' + x; });
  }

  // Split on semicolons that sit outside parentheses (dates/figures inside (...) keep together).
  function splitSemicolons(s) {
    var parts = [], depth = 0, cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s[i];
      if (ch === '(') depth++;
      if (ch === ')') depth = Math.max(0, depth - 1);
      if (ch === ';' && depth === 0) { parts.push(cur); cur = ''; }
      else cur += ch;
    }
    if (cur) parts.push(cur);
    return parts;
  }
  // First sentence of a clause, protecting abbreviations and initials ("U.S.", "et al.", "W.").
  function firstSentence(s) {
    var re = /\.\s+(?=[A-Z"“‘(])/g, m;
    while ((m = re.exec(s))) {
      var before = s.slice(Math.max(0, m.index - 12), m.index);
      if (/(^|\s)([A-Z]|al|U\.S|vs|Dr|Mr|Mrs|Ms|St|No|approx|e\.g|i\.e)$/.test(before)) continue;
      return s.slice(0, m.index + 1);
    }
    return s;
  }
  function cleanRow(s) {
    s = norm(s).replace(/^and\s+/i, '').replace(/[.\s]+$/, '');
    return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
  }

  // "Sources: a; b; and c. <caveats/disclaimers>" notes (e.g. Her Fitness .source-note).
  // Rows are named sources with no external link in the article.
  function parseSourceNote(html) {
    var doc;
    try { doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'); }
    catch (e) { return null; }
    var out = [];
    [].forEach.call(doc.body.querySelectorAll('.source-note'), function (n) {
      var t = norm(n.textContent).replace(/^sources?\s*:\s*/i, '');
      splitSemicolons(t).forEach(function (part) {
        var row = cleanRow(firstSentence(norm(part)));
        if (!row || row.length < 8) return;
        if (/^(general education|helpline|not medical|please|check)\b/i.test(row)) return;
        out.push({ g: '', k: 'sec', t: row, l: [] });
      });
    });
    return out.length ? out : null;
  }

  // "Sources and last reviewed" heading + prose paragraph (e.g. Her World).
  // The source clause is the first sentence after the review date; caveats,
  // disclaimers and "no studies retrieved" honesty notes are not sources.
  function parseReviewedPara(html) {
    var doc;
    try { doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'); }
    catch (e) { return null; }
    var head = null;
    var all = doc.body.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      if (/^sources and last reviewed$/i.test(norm(all[i].textContent))) { head = all[i]; break; }
    }
    if (!head) return null;
    var p = head.nextElementSibling;
    if (!p || !/^(P|DIV)$/.test(p.tagName)) return null;
    var t = norm(p.textContent).replace(/^last reviewed[^.]*\.\s*/i, '');
    if (/no studies were retrieved|not able to retrieve the studies|did not retrieve the studies/i.test(t)) return null;
    var clause = firstSentence(t)
      .replace(/^(retrieved|sources?|research referenced)\s*:\s*/i, '')
      .replace(/^evidence cited[^:]*:\s*/i, '')
      .replace(/^(figures[^.]{0,70}?|research summarised|the \w+ chronology is drawn)\s+from\s+/i, '');
    var out = [];
    splitSemicolons(clause).forEach(function (part) {
      var row = cleanRow(part);
      if (row && row.length >= 8) out.push({ g: '', k: 'sec', t: row, l: [] });
    });
    var legal = t.match(/legal references\s*:\s*([^.]+\.)/i);
    if (legal) {
      var lrow = cleanRow(legal[1]);
      if (lrow) out.push({ g: '', k: 'sec', t: lrow, l: [] });
    }
    return out.length ? out : null;
  }

  // Fallback for posts with no sources section: the outbound links the author put in the article.
  function parseBodyLinks(html) {
    var doc;
    try { doc = new DOMParser().parseFromString('<body>' + html + '</body>', 'text/html'); }
    catch (e) { return null; }
    var out = [], seen = {};
    [].forEach.call(doc.body.querySelectorAll('a[href]'), function (a) {
      var u = a.getAttribute('href') || '';
      if (!/^https?:\/\//i.test(u)) return;
      var h = hostOf(u);
      if (skipHost(h) || seen[u]) return;
      var lab = norm(a.textContent);
      if (!lab || a.querySelector('img') && lab.length < 2) return;   // image-only links are not citations
      lab = goodLabel(lab, u, a.getAttribute('title'));
      seen[u] = 1;
      out.push({ g: '', k: 'link', t: lab, l: [{ label: lab, url: u, host: h }] });
    });
    return out.length ? out : null;
  }

  // Everything a post can offer, in order of trust: its sources section, else its linked references.
  function parseAny(html, extraHeadings) {
    return parsePost(html, extraHeadings) || parseSourceNote(html) || parseReviewedPara(html) || parseBodyLinks(html);
  }

  function parseEntry(li, graded) {
    var grade = '';
    var first = li.firstElementChild;
    var text = norm(li.textContent);
    if (/^related reading\b/i.test(text)) return null;
    if (graded) {
      if (first && /^[ABC]$/.test(norm(first.textContent)) && first.tagName !== 'A') {
        grade = norm(first.textContent);
        text = norm(text.slice(1));
      } else {
        var m = text.match(/^([ABC])(?=[A-Z"“‘'(\[\d])/);          // letter run into the text: "ALucid…"
        if (!m) m = text.match(/^([ABC])\s*[.:)\-–—·]\s*(?=\S)/);  // "A. Lucid…", "A — Lucid…"
        if (m) { grade = m[1]; text = norm(text.slice(m[0].length)); }
      }
    }
    var links = [], seen = {};
    [].forEach.call(li.querySelectorAll('a[href]'), function (a) {
      var u = a.getAttribute('href');
      if (!/^https?:\/\//i.test(u) || seen[u]) return;
      seen[u] = 1;
      links.push({ label: goodLabel(a.textContent, u, a.getAttribute('title')), url: u, host: hostOf(u) });
    });
    // tidy: drop trailing link labels from the sentence ("… facility terms. Release copy")
    var guard = 0, changed = true;
    while (changed && guard++ < 6) {
      changed = false;
      for (var k = 0; k < links.length; k++) {
        var lab = links[k].label;
        if (lab && text.length > lab.length + 10 && text.slice(-lab.length) === lab) {
          text = norm(text.slice(0, -lab.length).replace(/[·|,;:\-–—\s]+$/, ''));
          changed = true;
        }
      }
    }
    text = text.replace(/^[·\-–—\s]+/, '');
    if (!text && !links.length) return null;
    return { g: grade, k: 'sec', t: text, l: links };
  }

  /* ------------------------------------------------------------------ data */
  function feedUrl(label, start, max) {
    return '/feeds/posts/default/-/' + encodeURIComponent(label) + '?alt=json&max-results=' + max + '&start-index=' + start;
  }
  function getJSON(url) {
    return fetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function postFromEntry(e, extraHeadings) {
    var link = '';
    (e.link || []).forEach(function (l) { if (l.rel === 'alternate') link = l.href; });
    var html = e.content && e.content.$t;
    var entries = html ? parseAny(html, extraHeadings) : null;
    return {
      title: (e.title && e.title.$t) || 'Untitled',
      url: link,
      date: (e.published && e.published.$t || '').slice(0, 10),
      noContent: !html,
      entries: entries
    };
  }

  /* ------------------------------------------------------------------ styles */
  var CSS = [
    '.hoks{--g:#d4af37;--g2:#f5e7a1;--ink:#0d0d12;--card:#15151c;--line:#2a2a33;--txt:#ece9e2;--mute:#9d998f;--ca:#d4af37;--cb:#6aa7ff;--cc:#7bd3a8;',
    'position:relative;margin:40px auto;max-width:960px;border-radius:20px;padding:2px;font:14px/1.5 Inter,system-ui,-apple-system,Segoe UI,sans-serif;color:var(--txt);text-align:left;',
    'background:linear-gradient(120deg,var(--g),#6b5410 30%,var(--g2) 50%,#6b5410 70%,var(--g));background-size:300% 100%;animation:hoksShine 8s linear infinite;box-shadow:0 20px 60px -24px rgba(212,175,55,.4)}',
    '.hoks *{box-sizing:border-box}',
    '.hoks button,.hoks input{text-transform:none;letter-spacing:normal;font-family:inherit}',
    '.hoks button:focus-visible,.hoks input:focus-visible,.hoks a:focus-visible{outline:2px solid var(--g);outline-offset:2px}',
    '@keyframes hoksShine{to{background-position:300% 0}}@keyframes hoksSpin{to{transform:rotate(360deg)}}@keyframes hoksIn{from{opacity:0;transform:translateY(-6px)}}@keyframes hoksPulse{50%{opacity:.45}}',
    '.hoks details{background:radial-gradient(circle at 100% 0,#1d1a10 0,var(--ink) 55%);border-radius:18px;overflow:hidden}',
    '.hoks summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:16px;padding:20px 22px;-webkit-tap-highlight-color:transparent}',
    '.hoks summary::-webkit-details-marker{display:none}',
    '.hoks-seal{flex:none;width:52px;height:52px;border-radius:50%;position:relative;background:conic-gradient(from 0deg,var(--g),var(--g2),var(--g),#8a6d1c,var(--g));animation:hoksSpin 14s linear infinite}',
    '.hoks-seal:after{content:"✓";position:absolute;inset:5px;border-radius:50%;background:var(--ink);display:grid;place-items:center;color:var(--g);font-weight:800;font-size:19px;animation:hoksSpin 14s linear infinite reverse}',
    '.hoks-head{flex:1;min-width:0}',
    '.hoks-kick{font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--g)}',
    '.hoks-title{font:800 clamp(20px,4.5vw,26px)/1.2 "Playfair Display",Georgia,serif;margin:2px 0;color:var(--txt)}',
    '.hoks-sub{font-size:13px;color:var(--mute)}',
    '.hoks-tog{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);display:grid;place-items:center;color:var(--g);font-size:20px;transition:transform .35s,background .3s}',
    '.hoks details[open] .hoks-tog{transform:rotate(45deg);background:rgba(212,175,55,.12)}',
    '.hoks-body{padding:0 22px 22px;animation:hoksIn .4s ease}',
    '.hoks-h{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:var(--g);margin:22px 0 10px;display:flex;align-items:center;gap:10px}',
    '.hoks-h:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,var(--line),transparent)}',
    '.hoks-scale{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
    '.hoks-sc{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px;display:flex;gap:10px;align-items:flex-start}',
    '.hoks-sc b{display:block;font-size:13px;color:var(--txt)}.hoks-sc span.d{font-size:12px;color:var(--mute)}',
    '.hoks-g{flex:none;width:26px;height:26px;border-radius:8px;display:grid;place-items:center;font:800 13px/1 Inter,sans-serif;color:#0d0d12}',
    '.hoks-gA{background:var(--ca)}.hoks-gB{background:var(--cb)}.hoks-gC{background:var(--cc)}.hoks-g0{background:#555;color:#eee}',
    '.hoks-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:6px}',
    '.hoks-stat{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 8px;text-align:center;min-width:0}',
    '.hoks-stat b{display:block;font:800 22px/1.2 "Playfair Display",Georgia,serif;color:var(--g2)}',
    '.hoks-stat span{font-size:11px;color:var(--mute);text-transform:uppercase;letter-spacing:.1em}',
    '.hoks-bar{display:flex;height:12px;border-radius:99px;overflow:hidden;background:var(--line);margin-top:14px}',
    '.hoks-bar i{display:block;height:100%}.hoks-bar .A{background:var(--ca)}.hoks-bar .B{background:var(--cb)}.hoks-bar .C{background:var(--cc)}.hoks-bar .Z{background:#555}',
    '.hoks-leg{display:flex;flex-wrap:wrap;gap:6px 16px;margin-top:8px;font-size:12px;color:var(--mute)}',
    '.hoks-leg b{color:var(--txt)}',
    '.hoks-pubs{display:flex;flex-wrap:wrap;gap:8px}',
    '.hoks-pub,.hoks-chip,.hoks-more,.hoks-note{font:inherit;cursor:pointer}',
    '.hoks-pub{display:inline-flex;gap:8px;align-items:center;min-height:44px;padding:10px 14px;border:1px solid var(--line);border-radius:99px;background:var(--card);color:var(--txt);font-size:13px;font-weight:600;transition:.2s}',
    '.hoks-pub em{font-style:normal;font-size:11px;background:var(--g);color:var(--ink);border-radius:99px;padding:1px 7px;font-weight:800}',
    '.hoks-pub:hover,.hoks-pub[aria-pressed=true]{border-color:var(--g);background:#1d1a10;color:var(--g2)}',
    '.hoks-tools{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px}',
    '.hoks-q{flex:1;min-width:150px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:10px 12px;color:var(--txt);font:16px Inter,sans-serif;outline:none;min-height:44px;text-transform:none;letter-spacing:normal}',
    '.hoks-q:focus{border-color:var(--g)}',
    '.hoks-chip{background:transparent;border:1px solid var(--line);color:var(--mute);border-radius:99px;padding:10px 14px;min-height:44px;font-size:12px;font-weight:700}',
    '.hoks-chip[aria-pressed=true]{border-color:var(--g);color:var(--g2);background:rgba(212,175,55,.1)}',
    '.hoks-list{list-style:none;margin:0;padding:0}',
    '.hoks-row{display:flex;gap:12px;align-items:flex-start;padding:12px 14px;margin:0 0 8px;background:var(--card);border:1px solid var(--line);border-radius:12px;transition:border-color .25s}',
    '.hoks-row:hover{border-color:var(--g)}',
    '.hoks-main{flex:1;min-width:0}',
    '.hoks-txt{margin:0;color:var(--txt);overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.hoks-row.open .hoks-txt{display:block}',
    '.hoks-note{background:none;border:0;color:var(--g2);padding:8px 0;min-height:44px;display:inline-flex;align-items:center;font-size:12px;font-weight:600}',
    '.hoks-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}',
    '.hoks-links a{font-size:12px;font-weight:600;color:var(--g2);text-decoration:none;border:1px solid var(--line);border-radius:99px;padding:8px 12px;min-height:44px;display:inline-flex;align-items:center}',
    '.hoks-links a:hover{border-color:var(--g)}',
    '.hoks-own{font-size:12px;color:var(--mute);margin-top:6px}',
    '.hoks-meta{font-size:12px;color:var(--mute);margin-top:6px}',
    '.hoks-meta a{color:var(--mute)}.hoks-meta a:hover{color:var(--g2)}',
    '.hoks-more{width:100%;background:transparent;border:1px dashed var(--g);color:var(--g2);border-radius:12px;padding:14px;min-height:44px;font-size:13px;font-weight:700}',
    '.hoks-more:hover{background:rgba(212,175,55,.08)}',
    '.hoks-msg{color:var(--mute);font-size:13px;padding:10px 2px}',
    '.hoks-msg a{color:var(--g2)}',
    '.hoks-skel{height:58px;border-radius:12px;background:var(--card);border:1px solid var(--line);margin-bottom:8px;animation:hoksPulse 1.4s ease-in-out infinite}',
    '.hoks-disc{display:grid;gap:8px}',
    '.hoks-disc div{display:flex;gap:12px;padding:11px 14px;border-left:2px solid var(--g);background:linear-gradient(90deg,rgba(212,175,55,.07),transparent);border-radius:0 10px 10px 0;font-size:13px;line-height:1.55;color:#cfccc4}',
    '.hoks-disc i{font-style:normal;font-size:16px}',
    '.hoks-foot{margin-top:20px;padding-top:14px;border-top:1px solid var(--line);display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;font-size:12px;color:var(--mute)}',
    '.hoks-foot b{color:var(--g)}',
    '@media(max-width:560px){.hoks-scale{grid-template-columns:1fr}.hoks-stat b{font-size:18px}.hoks-seal{width:44px;height:44px}.hoks summary{padding:16px}.hoks-body{padding:0 16px 18px}}',
    '@media(prefers-reduced-motion:reduce){.hoks,.hoks-seal,.hoks-seal:after,.hoks-skel{animation:none}}'
  ].join('');

  function injectCss() {
    if (document.getElementById('hoks-css')) return;
    var s = document.createElement('style');
    s.id = 'hoks-css';
    s.appendChild(document.createTextNode(CSS));
    document.head.appendChild(s);
  }

  /* ------------------------------------------------------------------ widget */
  function mount(el) {
    if (el.getAttribute('data-hoks-ready')) return;
    el.setAttribute('data-hoks-ready', '1');
    var label = norm(el.getAttribute('data-hok-sources') || el.getAttribute('data-label'));
    if (!label) return;
    var author = el.getAttribute('data-author') || 'Neal Lloyd';
    var extra = (el.getAttribute('data-headings') || '').split('|').map(function (s) { return norm(s).toLowerCase(); }).filter(Boolean);
    var showCoverage = el.getAttribute('data-coverage') !== 'off';

    var state = { rows: [], issues: 0, total: 0, q: '', grade: '', pub: '', shown: CFG.pageSize, loaded: false, loading: false, needsFullFeed: false };

    var scale = Object.keys(GRADES).map(function (k) {
      return '<div class="hoks-sc"><span class="hoks-g hoks-g' + k + '">' + k + '</span><div><b>' + esc(GRADES[k].name) + '</b><span class="d">' + esc(GRADES[k].desc) + '</span></div></div>';
    }).join('');
    var disc = DISCLAIMERS.map(function (d) {
      return '<div><i>' + d[0] + '</i><span><b>' + esc(d[1]) + '</b> ' + esc(d[2]) + '</span></div>';
    }).join('');

    el.innerHTML =
      '<section class="hoks" aria-label="Sources and disclaimers"><details>' +
      '<summary><div class="hoks-seal" aria-hidden="true"></div><div class="hoks-head">' +
      '<div class="hoks-kick">Editorial standards</div><div class="hoks-title">Sources &amp; Disclaimers</div>' +
      '<div class="hoks-sub">Where the facts in this series come from. Tap to see the sources.</div></div>' +
      '<div class="hoks-tog" aria-hidden="true">+</div></summary>' +
      '<div class="hoks-body">' +
      '<div class="hoks-gradekey" hidden><div class="hoks-h">How we grade sources</div><div class="hoks-scale">' + scale + '</div></div>' +
      '<div class="hoks-h">The record</div><div class="hoks-summary"></div>' +
      '<div class="hoks-h">All sources</div><div class="hoks-tools" hidden>' +
      '<input class="hoks-q" type="search" placeholder="Search sources…" aria-label="Search sources">' +
      '<button class="hoks-chip" data-g="" aria-pressed="true">All</button>' +
      '<button class="hoks-chip" data-g="A" aria-pressed="false">A</button>' +
      '<button class="hoks-chip" data-g="B" aria-pressed="false">B</button>' +
      '<button class="hoks-chip" data-g="C" aria-pressed="false">C</button></div>' +
      '<div class="hoks-list-wrap"></div>' +
      '<div class="hoks-h">Disclaimers</div><div class="hoks-disc">' + disc + '</div>' +
      '<div class="hoks-foot"><span>Written by <b>' + esc(author) + '</b> · House of Kong</span><span class="hoks-asof"></span></div>' +
      '</div></details></section>';

    var root = el.firstChild, details = root.querySelector('details');
    var sum = root.querySelector('.hoks-summary'), wrap = root.querySelector('.hoks-list-wrap');
    var tools = root.querySelector('.hoks-tools'), sub = root.querySelector('.hoks-sub'), asof = root.querySelector('.hoks-asof');

    function skeleton(msg) {
      sum.innerHTML = '<div class="hoks-skel"></div>';
      wrap.innerHTML = '<div class="hoks-skel"></div><div class="hoks-skel"></div><div class="hoks-skel"></div><div class="hoks-msg" role="status">' + esc(msg || 'Reading the series…') + '</div>';
    }

    function render() {
      if (state.needsFullFeed) {
        sum.innerHTML = ''; tools.hidden = true;
        wrap.innerHTML = '<div class="hoks-msg">The blog feed is set to <b>Short</b>, so the posts cannot be read. In Blogger go to <b>Settings → Site feed → Allow blog feed → Full</b>, then reload.</div>';
        return;
      }
      var rows = state.rows, n = rows.length;
      if (!n) {
        sum.innerHTML = '';
        tools.hidden = true;
        wrap.innerHTML = '';
        if (state.loaded) { el.style.display = 'none'; el.setAttribute('aria-hidden', 'true'); }
        return;
      }
      el.style.display = ''; el.removeAttribute('aria-hidden');
      // summary
      var cnt = { A: 0, B: 0, C: 0, Z: 0 }, hosts = {};
      rows.forEach(function (r) {
        cnt[r.g || 'Z']++;
        r.l.forEach(function (l) { if (l.host) hosts[l.host] = (hosts[l.host] || 0) + 1; });
      });
      var graded = cnt.A + cnt.B + cnt.C > 0;
      var hostList = Object.keys(hosts).sort(function (a, b) { return hosts[b] - hosts[a]; });
      var tiles = '<div class="hoks-stat"><b>' + n + '</b><span>Sources</span></div>' +
        (showCoverage ? '<div class="hoks-stat"><b>' + state.issues + '</b><span>Issues with sources' + (state.total ? ' · of ' + state.total : '') + '</span></div>' : '<div class="hoks-stat"><b>' + state.issues + '</b><span>Issues</span></div>') +
        (hostList.length ? '<div class="hoks-stat"><b>' + hostList.length + '</b><span>Publishers</span></div>' : '<div class="hoks-stat"><b>' + n + '</b><span>Named sources</span></div>');
      var bar = !graded ? '' : '<div class="hoks-bar" role="img" aria-label="Grade split: ' + cnt.A + ' A, ' + cnt.B + ' B, ' + cnt.C + ' C">' +
        ['A', 'B', 'C', 'Z'].map(function (k) { return cnt[k] ? '<i class="' + k + '" style="width:' + (cnt[k] / n * 100) + '%"></i>' : ''; }).join('') + '</div>' +
        '<div class="hoks-leg"><span><b>' + cnt.A + '</b> A · primary</span><span><b>' + cnt.B + '</b> B · corroborated</span><span><b>' + cnt.C + '</b> C · own / single source</span>' + (cnt.Z ? '<span><b>' + cnt.Z + '</b> ungraded</span>' : '') + '</div>';
      var pubs = hostList.slice(0, 6).map(function (h) {
        return '<button class="hoks-pub" data-pub="' + esc(h) + '" aria-pressed="' + (state.pub === h) + '">' + esc(h) + '<em>' + hosts[h] + '</em></button>';
      }).join('');
      sum.innerHTML = '<div class="hoks-stats">' + tiles + '</div>' + bar +
        (pubs ? '<div class="hoks-h" style="margin-top:18px">Most-cited publishers</div><div class="hoks-pubs">' + pubs + '</div>' : '');
      tools.hidden = false;
      state.graded = graded;
      root.querySelector('.hoks-gradekey').hidden = !graded;
      [].forEach.call(root.querySelectorAll('.hoks-chip'), function (c) { c.hidden = !graded; });
      var gradedCount = cnt.A + cnt.B + cnt.C;
      sub.textContent = graded
        ? gradedCount + ' graded source' + (gradedCount === 1 ? '' : 's') + (cnt.Z ? ' + ' + cnt.Z + ' ungraded' : '') + ' across ' + state.issues + ' issue' + (state.issues === 1 ? '' : 's')
        : n + ' source' + (n === 1 ? '' : 's') + ' across ' + state.issues + ' issue' + (state.issues === 1 ? '' : 's');
      paintList();
    }

    function paintList() {
      var q = state.q.toLowerCase();
      var f = state.rows.filter(function (r) {
        if (state.grade && r.g !== state.grade) return false;
        if (state.pub && !r.l.some(function (l) { return l.host === state.pub; })) return false;
        if (q && (r.t + ' ' + r.l.map(function (l) { return l.label + ' ' + l.host; }).join(' ') + ' ' + r.p.map(function (p) { return p.title; }).join(' ')).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
      if (!f.length) { wrap.innerHTML = '<div class="hoks-msg">No sources match your filter.</div>'; return; }
      var out = '<ol class="hoks-list">';
      f.slice(0, state.shown).forEach(function (r, i) {
        var g = r.g || '0';
        var long = r.t.length > 190;
        out += '<li class="hoks-row"><span class="hoks-g hoks-g' + g + '" title="' + esc(r.g ? 'Grade ' + r.g + ': ' + GRADES[r.g].name : (r.l.length ? 'Linked reference' : 'Named source')) + '">' + (r.g || '↗') + '</span><div class="hoks-main">' +
          '<p class="hoks-txt">' + esc(r.t) + '</p>' + (long ? '<button class="hoks-note" data-i="' + i + '">Read full note</button>' : '') +
          (r.l.length
            ? '<div class="hoks-links">' + r.l.map(function (l) { return '<a href="' + esc(safeUrl(l.url)) + '" target="_blank" rel="noopener nofollow">↗ ' + esc(l.label.length > 38 ? l.host : l.label) + '</a>'; }).join('') + '</div>'
            : '<div class="hoks-own">' + (r.g ? 'No external link — the author\'s own analysis.' : 'Named source — no external link in the article.') + '</div>') +
          '<div class="hoks-meta">Cited in ' + r.p.slice(0, 2).map(function (p) { return '<a href="' + esc(safeUrl(p.url)) + '">' + esc(p.title) + '</a>'; }).join(', ') + (r.p.length > 2 ? ' and ' + (r.p.length - 2) + ' more' : '') + '</div>' +
          '</div></li>';
      });
      out += '</ol>';
      if (f.length > state.shown) out += '<button class="hoks-more">Show ' + Math.min(10, f.length - state.shown) + ' more · ' + (f.length - state.shown) + ' remaining</button>';
      wrap.innerHTML = out;
    }

    // merge one post's entries into the row list (de-duplicated by grade + first link)
    var index = {};
    function addPost(p) {
      if (!p.entries) return;
      state.issues++;
      p.entries.forEach(function (e) {
        var key = e.g + '|' + (e.l[0] ? e.l[0].url : e.t.slice(0, 80));
        var ref = { title: p.title, url: p.url };
        if (index[key]) { index[key].p.push(ref); return; }
        var row = { g: e.g, t: e.t, l: e.l, p: [ref] };
        index[key] = row;
        state.rows.push(row);
      });
    }

    function finish(posts, total) {
      state.loading = false; state.loaded = true;
      render();
      asof.textContent = 'Read from ' + total + ' published issue' + (total === 1 ? '' : 's') + ' of this series';
    }

    function load() {
      if (state.loaded || state.loading) return;
      state.loading = true;
      skeleton('Reading the series…');

      var ck = CFG.cachePrefix + label;
      var cached = lsGet(ck);
      var fresh = cached && cached.v === 1 && Date.now() - cached.t < CFG.ttl;

      function useCache() {
        state.total = cached.total;
        cached.posts.forEach(addPost);
        finish(cached.posts, cached.total);
      }

      function fetchAll() {
        var posts = [], total = 0, start = 1, noContent = 0, seen = 0;
        function next() {
          getJSON(feedUrl(label, start, CFG.chunk)).then(function (j) {
            var feed = j.feed || {};
            total = parseInt(feed.openSearch$totalResults && feed.openSearch$totalResults.$t, 10) || total;
            state.total = total;
            var es = feed.entry || [];
            es.forEach(function (e) {
              var p = postFromEntry(e, extra);
              seen++; if (p.noContent) noContent++;
              if (p.entries) { posts.push(p); addPost(p); }
            });
            start += es.length; // Blogger may return a short chunk; never skip posts
            if (es.length && start <= total) {
              wrap.querySelector('.hoks-msg') && (wrap.querySelector('.hoks-msg').textContent = 'Reading issue ' + Math.min(start, total) + ' of ' + total + '…');
              render(); // progressive
              next();
            } else {
              if (seen && noContent === seen) state.needsFullFeed = true;
              if (!state.needsFullFeed) lsSet(ck, { v: 1, t: Date.now(), total: total, posts: posts });
              finish(posts, total);
            }
          }).catch(function () {
            state.loading = false; state.loaded = false;
            if (cached) { useCache(); return; }
            sum.innerHTML = '';
            wrap.innerHTML = '<div class="hoks-msg">The sources could not be loaded just now. You can read them inside each article, or <a href="/search/label/' + encodeURIComponent(label) + '">browse the series</a>.</div>';
          });
        }
        next();
      }

      if (fresh) {
        // cheap freshness check: has the number of posts changed?
        getJSON(feedUrl(label, 1, 0)).then(function (j) {
          var t = parseInt(j.feed && j.feed.openSearch$totalResults && j.feed.openSearch$totalResults.$t, 10);
          if (t && t !== cached.total) fetchAll(); else useCache();
        }).catch(useCache);
      } else fetchAll();
    }

    details.addEventListener('toggle', function () { if (details.open) load(); });

    root.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('hoks-more')) { state.shown += 10; paintList(); return; }
      if (b.classList.contains('hoks-note')) { var row = b.closest('.hoks-row'); row.classList.toggle('open'); b.textContent = row.classList.contains('open') ? 'Show less' : 'Read full note'; return; }
      if (b.hasAttribute('data-g')) {
        state.grade = b.getAttribute('data-g'); state.shown = CFG.pageSize;
        [].forEach.call(root.querySelectorAll('.hoks-chip'), function (c) { c.setAttribute('aria-pressed', c === b); });
        paintList(); return;
      }
      if (b.hasAttribute('data-pub')) {
        var h = b.getAttribute('data-pub');
        state.pub = state.pub === h ? '' : h; state.shown = CFG.pageSize;
        [].forEach.call(root.querySelectorAll('.hoks-pub'), function (c) { c.setAttribute('aria-pressed', c.getAttribute('data-pub') === state.pub); });
        paintList();
      }
    });
    root.querySelector('.hoks-q').addEventListener('input', function (e) { state.q = e.target.value; state.shown = CFG.pageSize; paintList(); });

    // expose for testing
    el.__hoks = { load: load, state: state };
  }

  function boot() {
    injectCss();
    [].forEach.call(document.querySelectorAll('[data-hok-sources],#hok-sources[data-label]'), mount);
  }
  window.HOKSources = { parsePost: parsePost, parseAny: parseAny, parseBodyLinks: parseBodyLinks, parseSourceNote: parseSourceNote, parseReviewedPara: parseReviewedPara, mount: mount, boot: boot };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
