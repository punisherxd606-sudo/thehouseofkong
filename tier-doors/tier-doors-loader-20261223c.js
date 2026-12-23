(function(){'use strict';
var host=location.hostname;
if(host!=='emdexter.blogspot.com'&&host!=='projectdlab.blogspot.com'&&host!=='danceknightprime.blogspot.com')return;
if(document.getElementById('hok-tier-doors'))return;
var BASE='https://punisherxd606-sudo.github.io/thehouseofkong/tier-doors/';
var KOFI='https://ko-fi.com/houseofkong/tiers';
var css='#hok-tier-doors{max-width:980px;margin:18px auto;padding:0 12px;font-family:Georgia,serif;box-sizing:border-box}'
+'#hok-tier-doors *{box-sizing:border-box}'
+'.hok-td-head{text-align:center;color:#f5d67b;margin:0 0 12px}.hok-td-head img{width:72px;height:72px;border-radius:50%;border:3px solid #d4af37;object-fit:cover}'
+'.hok-td-head h2{margin:6px 0 2px;font-size:26px;letter-spacing:2px}.hok-td-head p{margin:0;color:#e8d9a8;font-size:14px}'
+'.hok-td-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}'
+'@media(max-width:640px){.hok-td-grid{grid-template-columns:1fr}}'
+'.hok-td-card{border-radius:18px;overflow:hidden;text-decoration:none;display:block;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
+'.hok-td-card video{width:100%;aspect-ratio:1/1;object-fit:cover;display:block;background:#111}'
+'.hok-td-inner{background:linear-gradient(180deg,#f6ecd2,#ecd9ae)!important;color:#111!important;border:2px solid #d4af37}'
+'#hok-tier-doors a.hok-td-inner,#hok-tier-doors .hok-td-inner *{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;opacity:1!important}'
+'#hok-tier-doors .hok-td-inner .hok-td-btn{color:#111!important;-webkit-text-fill-color:#111!important;background:#d4af37!important}'
+'.hok-td-moon{background:linear-gradient(180deg,#0b1026,#1a2340)!important;color:#f3e9c8!important;border:2px solid #8fa3ff}'
+'.hok-td-body{padding:16px}.hok-td-body h3{margin:0 0 6px;font-size:22px}#hok-tier-doors .hok-td-inner h3,#hok-tier-doors .hok-td-inner p{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important}'
+'.hok-td-moon h3,.hok-td-moon p{color:#f3e9c8!important;text-shadow:none!important}'
+'.hok-td-body p{margin:0 0 12px;font-size:15px;line-height:1.45}'
+'.hok-td-price{font-weight:bold;font-size:18px}'
+'.hok-td-btn{display:inline-block;background:#d4af37;color:#1a1200!important;font-weight:bold;padding:12px 20px;border-radius:999px;font-size:16px}';
var html='<div class="hok-td-head"><img src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong crest"><h2>HOUSE OF KONG</h2><p>By Neal Lloyd · The Free House stays open forever</p></div>'
+'<div class="hok-td-grid">'
+'<a class="hok-td-card hok-td-inner" href="'+KOFI+'" target="_blank" rel="noopener"><video muted loop playsinline preload="metadata" poster="'+BASE+'animations/inner-corridor-poster.jpg" src="'+BASE+'animations/inner-corridor-ios.mp4"></video><div class="hok-td-body" style="color:#111!important"><h3 style="color:#111!important;-webkit-text-fill-color:#111!important">👑 THE INNER CIRCLE</h3><p style="color:#111!important;-webkit-text-fill-color:#111!important">48 applied labs · For Him 50 · For Her 50 · Competitive Edge 25 PDFs · King + Queen Libraries</p><p class="hok-td-price" style="color:#111!important;-webkit-text-fill-color:#111!important">$19 / month</p><span class="hok-td-btn">ENTER THE INNER CIRCLE →</span></div></a>'
+'<a class="hok-td-card hok-td-moon" href="'+KOFI+'" target="_blank" rel="noopener"><video muted loop playsinline preload="metadata" poster="'+BASE+'animations/moon-pool-poster.jpg" src="'+BASE+'animations/moon-pool-ios.mp4"></video><div class="hok-td-body"><h3>🌙 ELITE TRILLIONAIRE MOON BASE</h3><p>12 Moon Missions · Moon Wealth · Crew defence · Founding NFT Gate + Room Keys</p><p class="hok-td-price">$79 / month</p><span class="hok-td-btn">ENTER THE MOON BASE →</span></div></a>'
+'</div>';
function insert(){
 if(document.getElementById('hok-tier-doors'))return true;
 var anchor=document.getElementById('hok-doors')||document.querySelector('.hok-notice-board,#hok-notice-board');
 var wrap=document.createElement('section');wrap.id='hok-tier-doors';wrap.innerHTML=html;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(wrap,anchor.nextSibling);}
 else{var main=document.querySelector('#main,.main,main')||document.body;main.insertBefore(wrap,main.firstChild);}
 var vids=wrap.querySelectorAll('video');
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.play().catch(function(){});}else{e.target.pause();}});},{threshold:.35});vids.forEach(function(v){io.observe(v);});}
 return true;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',insert);else insert();
var tries=0;var iv=setInterval(function(){tries++;var a=document.getElementById('hok-doors');var w=document.getElementById('hok-tier-doors');
 if(a&&w&&w.previousSibling!==a&&a.parentNode){a.parentNode.insertBefore(w,a.nextSibling);}
 if(tries>40||(a&&w))clearInterval(iv);},250);
})();
