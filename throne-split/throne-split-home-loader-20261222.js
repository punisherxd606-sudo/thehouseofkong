/* Throne Split homepage loader: first under the Notice Board.
   Posts keep throne-split-v2-loader-20261221d.js at the post top; Wealth untouched. */
(function(){
'use strict';
if(window.__HOK_TS2_HOME_LOADER__)return;window.__HOK_TS2_HOME_LOADER__=1;
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var SRC='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/throne-split/throne-split-preview-v2.html';
function pin(section){var tries=0;function step(){var nb=document.querySelector('#hoknb-wrap,.hoknb-wrap');if(nb&&nb.parentNode){if(nb.nextSibling!==section)nb.parentNode.insertBefore(section,nb.nextSibling);}else if(!section.parentNode){var a=document.querySelector('.post-outer,#Blog1,.blog-posts,#main');if(a&&a.parentNode)a.parentNode.insertBefore(section,a);else if(document.body)document.body.appendChild(section);}if(++tries<160)setTimeout(step,250);}step();}
function run(){if(document.querySelector('[data-hok-ts2-home]'))return;fetch(SRC,{credentials:'omit'}).then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var found=doc.querySelector('.ts2');if(!found||document.querySelector('[data-hok-ts2-home]'))return;var css='';doc.querySelectorAll('style').forEach(function(st){var t=st.textContent||'';var i=t.indexOf('.ts2{');if(i>-1)css+=t.slice(i);});css+='.ts2,.ts2 *{box-sizing:border-box}.ts2{margin:18px auto!important;max-width:980px}@media(max-width:640px){.ts2{margin:14px auto!important}}';var style=document.createElement('style');style.id='throne-split-v2-home-style';style.textContent=css;document.head.appendChild(style);var section=document.importNode(found,true);section.setAttribute('data-hok-ts2-home','1');pin(section);doc.querySelectorAll('script').forEach(function(old){var code=old.textContent||'';if(code.indexOf('feeds/posts')===-1)return;var s=document.createElement('script');s.textContent=code;document.body.appendChild(s);});}).catch(function(){});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
/* Keep one homepage Throne Split if another loader copy inserts one. */
(function(){
'use strict';
if(location.pathname!=='/'&&location.pathname!=='/index.html')return;
var tries=0;function step(){var marked=document.querySelector('[data-hok-ts2-home]');if(marked){document.querySelectorAll('.ts2').forEach(function(el){if(el!==marked&&!el.closest('.post-body,.post-outer'))el.remove();});}if(++tries<160)setTimeout(step,250);}step();
})();
/* Black ink fix: dark text !important on parchment; Wealth/crown untouched. */
(function(){'use strict';if(location.pathname!=='/'&&location.pathname!=='/index.html')return;var s=document.createElement('style');s.id='throne-split-black-ink-home';s.textContent='.ts2.ts2 .ts2-body{background:linear-gradient(180deg,#f6ecd2,#ecd9ae)!important;color:#241703!important;text-shadow:none!important}.ts2.ts2 .ts2-body h2,.ts2.ts2 .ts2-body h3,.ts2.ts2 .ts2-body h3 a,.ts2.ts2 .ts2-body p,.ts2.ts2 .ts2-body a,.ts2.ts2 .ts2-body li,.ts2.ts2 .ts2-body span,.ts2.ts2 .ts2-body div,.ts2.ts2 .ts2-body strong,.ts2.ts2 .ts2-body em,.ts2.ts2 .ts2-body time,.ts2.ts2 .ts2-body small{color:#241703!important;text-shadow:none!important}.ts2.ts2 .ts2-body .kick{color:#63480c!important}.ts2.ts2 .ts2-body .ts2-enter{color:#7a2d0c!important}';(document.head||document.documentElement).appendChild(s);})();
