/* Throne Split v2 loader for Project D Lab. Individual posts in the five rooms only. Current room gets YOU ARE HERE badge and glow on its card. Preview toggle/mock stripped: only .ts2 section and .ts2 CSS are taken. Existing Wealth Creation hub further down untouched. */
(function(){'use strict';
var ROOMS=['HIS WORLD','HER WORLD','HIS FITNESS','HER FITNESS','WEALTH CREATION'];
var SRC='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';
function isPost(){return /^\/\d{4}\/\d{2}\/[^/]+\.html$/.test(location.pathname);}
function norm(s){return String(s||'').replace(/\s*\(\d+\)\s*$/,'').replace(/\s+/g,' ').trim().toUpperCase();}
function labelFromLink(a){var m=(a.getAttribute('href')||'').match(/\/search\/label\/([^?#]+)/);if(m){try{return norm(decodeURIComponent(m[1]));}catch(e){return norm(m[1]);}}return norm(a.textContent);}
function currentRooms(){var found=[];['.post-labels a','.post-tags a','.post-footer a[rel="tag"]','a[rel="tag"]','.breadcrumb a','.breadcrumbs a','nav[aria-label="breadcrumb"] a','[class*="breadcrumb"] a'].forEach(function(sel){document.querySelectorAll(sel).forEach(function(a){var l=labelFromLink(a);if(ROOMS.indexOf(l)>-1&&found.indexOf(l)===-1)found.push(l);});});document.querySelectorAll('meta[property="article:tag"]').forEach(function(m){var l=norm(m.getAttribute('content'));if(ROOMS.indexOf(l)>-1&&found.indexOf(l)===-1)found.push(l);});return found;}
function mount(){return document.querySelector('.post-body')||document.querySelector('.entry-content')||document.querySelector('article .post')||document.querySelector('article');}
function insert(section,host){var nb=host.querySelector('.hoknb-wrap,.hoknb-board,[class*="notice-board" i]');if(nb){var n=nb;while(n.parentNode&&n.parentNode!==host)n=n.parentNode;host.insertBefore(section,n.nextSibling);}else host.insertBefore(section,host.firstChild);}
function mark(section,rooms){rooms.forEach(function(room){var box=section.querySelector('[data-room="'+room+'"]');if(!box)return;var card=box.parentElement||box;card.classList.add('ts2-here');card.setAttribute('aria-current','true');var b=document.createElement('div');b.className='ts2-here-badge';b.textContent='YOU ARE HERE';card.insertBefore(b,card.firstChild);});}
function run(){if(!isPost()||document.querySelector('.ts2'))return;var rooms=currentRooms();if(!rooms.length)return;var host=mount();if(!host)return;
fetch(SRC).then(function(r){return r.text();}).then(function(html){if(document.querySelector('.ts2'))return;var doc=new DOMParser().parseFromString(html,'text/html');var section=doc.querySelector('section.ts2');if(!section)return;var css='';doc.querySelectorAll('style').forEach(function(st){var t=st.textContent||'';var i=t.indexOf('.ts2{');if(i>-1)css+=t.slice(i)+'\n';});
css+='.ts2,.ts2 *{box-sizing:border-box}.ts2 .ts2-here{position:relative;box-shadow:0 0 0 2px #f5c542,0 0 30px rgba(245,197,66,.9),0 18px 40px rgba(0,0,0,.45)!important}.ts2 .ts2-here-badge{position:absolute;top:10px;right:10px;z-index:5;background:#f5c542;color:#111;font:700 11px/1 Arial,sans-serif;letter-spacing:.14em;padding:7px 10px;border-radius:999px;box-shadow:0 0 18px rgba(245,197,66,.95)}';
var style=document.createElement('style');style.id='throne-split-v2-style';style.textContent=css;document.head.appendChild(style);
var node=document.importNode(section,true);mark(node,rooms);insert(node,host);
doc.querySelectorAll('script').forEach(function(sc){var code=sc.textContent||'';if(code.indexOf('feeds/posts')>-1){var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);}});
}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();})();
/* Homepage: first under the Notice Board. Posts keep the placement above; Wealth untouched. */
(function(){
'use strict';
if(window.__HOK_TS2_HOME__)return;window.__HOK_TS2_HOME__=1;
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var SRC='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';
function pin(section){var tries=0;function step(){var nb=document.querySelector('#hoknb-wrap,.hoknb-wrap');if(nb&&nb.parentNode){if(nb.nextSibling!==section)nb.parentNode.insertBefore(section,nb.nextSibling);}else if(!section.parentNode){var a=document.querySelector('.post-outer,#Blog1,.blog-posts,#main');if(a&&a.parentNode)a.parentNode.insertBefore(section,a);else if(document.body)document.body.appendChild(section);}if(++tries<120)setTimeout(step,250);}step();}
function run(){if(document.querySelector('.ts2'))return;fetch(SRC,{credentials:'omit'}).then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var found=doc.querySelector('.ts2');if(!found||document.querySelector('.ts2'))return;if(!document.getElementById('throne-split-v2-style')){var style=document.createElement('style');style.id='throne-split-v2-style';style.textContent='.ts2{margin:18px auto!important;max-width:980px}@media(max-width:640px){.ts2{margin:14px auto!important}}';document.head.appendChild(style);}var section=document.importNode(found,true);pin(section);doc.querySelectorAll('script').forEach(function(old){var code=old.textContent||'';if(code.indexOf('/feeds/posts/')===-1)return;var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);});}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* Homepage styles: same extracted .ts2 CSS the post loader uses. */
(function(){
'use strict';
if(window.__HOK_TS2_HOME_STYLE__)return;window.__HOK_TS2_HOME_STYLE__=1;
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var SRC='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';
function run(){fetch(SRC,{credentials:'omit'}).then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var css='';doc.querySelectorAll('style').forEach(function(st){var t=st.textContent||'';var i=t.indexOf('.ts2{');if(i>-1)css+=t.slice(i);});css+='.ts2,.ts2 *{box-sizing:border-box}.ts2{margin:18px auto!important;max-width:980px}@media(max-width:640px){.ts2{margin:14px auto!important}}';var style=document.createElement('style');style.id='throne-split-v2-home-style';style.textContent=css;document.head.appendChild(style);doc.querySelectorAll('script').forEach(function(old){var code=old.textContent||'';if(code.indexOf('feeds/posts')===-1)return;var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);});}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* Homepage insertion by marker, so a .ts2 inside a post snippet cannot block it. */
(function(){
'use strict';
if(window.__HOK_TS2_HOME_PIN__)return;window.__HOK_TS2_HOME_PIN__=1;
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var SRC='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';
function pin(section){var tries=0;function step(){var nb=document.querySelector('#hoknb-wrap,.hoknb-wrap');if(nb&&nb.parentNode){if(nb.nextSibling!==section)nb.parentNode.insertBefore(section,nb.nextSibling);}else if(!section.parentNode){var a=document.querySelector('.post-outer,#Blog1,.blog-posts,#main');if(a&&a.parentNode)a.parentNode.insertBefore(section,a);else if(document.body)document.body.appendChild(section);}if(++tries<160)setTimeout(step,250);}step();}
function run(){if(document.querySelector('[data-hok-ts2-home]'))return;fetch(SRC,{credentials:'omit'}).then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var found=doc.querySelector('.ts2');if(!found||document.querySelector('[data-hok-ts2-home]'))return;var section=document.importNode(found,true);section.setAttribute('data-hok-ts2-home','1');pin(section);doc.querySelectorAll('script').forEach(function(old){var code=old.textContent||'';if(code.indexOf('feeds/posts')===-1)return;var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);});}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* Black ink fix: dark text !important on parchment; Wealth/crown untouched. */
(function(){'use strict';if(!/^\/\d{4}\/\d{2}\//.test(location.pathname))return;var s=document.createElement('style');s.id='throne-split-black-ink-post';s.textContent='.ts2.ts2 .ts2-body{background:linear-gradient(180deg,#f6ecd2,#ecd9ae)!important;color:#241703!important;text-shadow:none!important}.ts2.ts2 .ts2-body h2,.ts2.ts2 .ts2-body h3,.ts2.ts2 .ts2-body h3 a,.ts2.ts2 .ts2-body p,.ts2.ts2 .ts2-body a,.ts2.ts2 .ts2-body li,.ts2.ts2 .ts2-body span,.ts2.ts2 .ts2-body div,.ts2.ts2 .ts2-body strong,.ts2.ts2 .ts2-body em,.ts2.ts2 .ts2-body time,.ts2.ts2 .ts2-body small{color:#241703!important;text-shadow:none!important}.ts2.ts2 .ts2-body .kick{color:#63480c!important}.ts2.ts2 .ts2-body .ts2-enter{color:#7a2d0c!important}';(document.head||document.documentElement).appendChild(s);})();
/* Black ink paint: inline !important parchment + dark text; Wealth/crown untouched. */
(function(){'use strict';if(!/^\/\d{4}\/\d{2}\//.test(location.pathname))return;function paint(){document.querySelectorAll('.ts2 .ts2-body').forEach(function(b){if(b.closest('.ts2-crown'))return;b.style.setProperty('background','linear-gradient(180deg,#f6ecd2,#ecd9ae)','important');b.style.setProperty('color','#241703','important');b.querySelectorAll('h2,h3,p,a,li,span,div,strong,em,time,small').forEach(function(n){var c=n.classList.contains('kick')?'#63480c':(n.classList.contains('ts2-enter')?'#7a2d0c':'#241703');n.style.setProperty('color',c,'important');n.style.setProperty('text-shadow','none','important');if(/^(DIV|LI|A)$/.test(n.tagName))n.style.setProperty('background-color','transparent','important');});});}paint();document.addEventListener('DOMContentLoaded',paint);[400,1200,2500,5000].forEach(function(t){setTimeout(paint,t);});})();
