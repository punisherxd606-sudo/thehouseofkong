(function(){'use strict';
var host=location.hostname;
if(host!=='emdexter.blogspot.com'&&host!=='projectdlab.blogspot.com'&&host!=='danceknightprime.blogspot.com')return;
if(document.getElementById('hok-tier-doors'))return;
var BASE='https://punisherxd606-sudo.github.io/thehouseofkong/tier-doors/';
var KOFI='https://ko-fi.com/houseofkong/tiers';
var css='#hok-tier-doors{position:relative;z-index:5;clear:both;max-width:980px;margin:18px auto;padding:0 12px;font-family:Georgia,serif;box-sizing:border-box}'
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
+'.hok-td-btn{display:inline-block;background:#d4af37;color:#1a1200!important;font-weight:bold;padding:12px 20px;border-radius:999px;font-size:16px}'
+'#hok-nft{position:relative;z-index:5;clear:both;margin-top:14px;background:linear-gradient(180deg,#f6ecd2,#ecd9ae);border:3px solid #d4af37;border-radius:18px;padding:20px;color:#111!important;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
+'#hok-nft *{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;opacity:1!important}'
+'#hok-nft .nft-head{text-align:center}#hok-nft img{width:96px;height:96px;border-radius:50%;border:4px solid #d4af37;object-fit:cover}'
+'#hok-nft h3{font-size:24px;letter-spacing:1px;margin:8px 0}#hok-nft p{font-size:15px;line-height:1.5}'
+'#hok-nft .nft-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media(max-width:640px){#hok-nft .nft-grid{grid-template-columns:1fr}}'
+'#hok-nft label{display:block;font-weight:bold;margin:10px 0 4px;font-size:14px}#hok-nft input,#hok-nft select,#hok-nft textarea{width:100%;padding:11px;border:2px solid #8a6d1f;border-radius:10px;background:#fff;font-size:15px}'
+'#hok-nft .nft-btn{display:inline-block;background:#111;color:#f5d67b!important;-webkit-text-fill-color:#f5d67b!important;font-weight:bold;padding:12px 18px;border-radius:999px;text-decoration:none;border:0;cursor:pointer;margin:6px 4px 6px 0}'
+'#hok-nft details{margin-top:12px;background:rgba(255,255,255,.55);padding:12px;border-radius:12px}#hok-nft .small{font-size:13px}'
;
var html='<div class="hok-td-head"><img src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong crest"><h2>HOUSE OF KONG</h2><p>By Neal Lloyd · The Free House stays open forever</p></div>'
+'<div class="hok-td-grid">'
+'<a class="hok-td-card hok-td-inner" href="'+KOFI+'" target="_blank" rel="noopener"><video muted loop playsinline preload="metadata" poster="'+BASE+'animations/inner-corridor-poster.jpg" src="'+BASE+'animations/inner-corridor-ios.mp4"></video><div class="hok-td-body" style="color:#111!important"><h3 style="color:#111!important;-webkit-text-fill-color:#111!important">👑 THE INNER CIRCLE</h3><p style="color:#111!important;-webkit-text-fill-color:#111!important">48 applied labs · For Him + For Her flagship series updated weekly on Monday · Competitive Edge 25 PDFs · King + Queen Libraries · Choose 1 Mansion NFT mint</p><p class="hok-td-price" style="color:#111!important;-webkit-text-fill-color:#111!important">$19 / month</p><span class="hok-td-btn">ENTER THE INNER CIRCLE →</span></div></a>'
+'<a class="hok-td-card hok-td-moon" href="'+KOFI+'" target="_blank" rel="noopener"><video muted loop playsinline preload="metadata" poster="'+BASE+'animations/moon-pool-poster.jpg" src="'+BASE+'animations/moon-pool-ios.mp4"></video><div class="hok-td-body"><h3>🌙 ELITE TRILLIONAIRE MOON BASE</h3><p>12 Moon Missions · Moon Wealth · Crew defence · Everything in Inner Circle incl. For Him/Her weekly Monday · Choose 2 NFT mints: Mansion + Penthouse</p><p class="hok-td-price">$79 / month</p><span class="hok-td-btn">ENTER THE MOON BASE →</span></div></a>'
+'</div>'
+'<div id="hok-nft"><div class="nft-head"><img src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong logo"><h3>👑 HOUSE OF KONG NFT KEEPSAKE</h3><p><b>By Neal Lloyd</b> · Originals only · Collectible only, never investment or access.</p></div><div class="nft-grid"><div><h4>👑 Inner Circle — choose 1</h4><p>One original mint from the Mansion.</p></div><div><h4>🌙 Moon Base — choose 2</h4><p>One Mansion + one Penthouse original mint.</p></div></div><p><b>Members:</b> your NFT claim form is in your Ko-fi member welcome/message — not on the homepage. Join, then send your choice + wallet address there. Never send a seed phrase.</p><a class="nft-btn" target="_blank" rel="noopener" href="https://ko-fi.com/houseofkong/tiers">Join / member claim →</a></div>';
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
/* Aesthetic images approved Dee 2026-12-24: Forge, Money Madness, Subscription. WebP data assets lazy by room. Subscribe disabled until provider live. */
(function(){'use strict';var host=location.hostname;if(['emdexter.blogspot.com','projectdlab.blogspot.com','danceknightprime.blogspot.com'].indexOf(host)<0)return;
var BASE='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/aesthetic/';
var css='.hok-aes{background:linear-gradient(180deg,#f6ecd2,#ecd9ae);color:#111!important;border:3px solid #d4af37;border-radius:18px;padding:16px;margin:16px auto;max-width:980px;font-family:Georgia,serif;box-sizing:border-box}.hok-aes *{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;box-sizing:border-box}.hok-aes h2{margin:4px 0;text-align:center}.hok-aes>p{text-align:center}.hok-aes .logo{display:block;margin:10px auto}.hok-aes .hero{width:100%;max-height:520px;object-fit:cover;border-radius:14px;display:block}.hok-aes .strip{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.hok-aes .strip img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}.hok-aes .subcard{text-align:center}.hok-aes .logo{width:96px;height:96px;border-radius:50%;border:4px solid #d4af37;object-fit:cover}.hok-aes .free{font-size:42px;font-weight:bold}.hok-aes button{width:100%;padding:14px;border-radius:999px;border:0;background:#777;color:#fff!important;-webkit-text-fill-color:#fff!important;font-weight:bold;font-size:17px}@media(max-width:640px){.hok-aes{padding:12px}.hok-aes .free{font-size:36px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function load(room,cb){if(window.HOK_AESTHETIC&&window.HOK_AESTHETIC[room])return cb(window.HOK_AESTHETIC[room]);var s=document.createElement('script');s.src=BASE+room+'.js?v=20261224';s.onload=function(){cb((window.HOK_AESTHETIC||{})[room]||[]);};document.head.appendChild(s);}
function banner(room,title,sub){if(document.getElementById('hok-aes-'+room))return;load(room,function(a){if(!a.length||document.getElementById('hok-aes-'+room))return;var sec=document.createElement('section');sec.className='hok-aes';sec.id='hok-aes-'+room;var h='<h2>'+title+'</h2><p>'+sub+' By Neal Lloyd.</p><img class="hero" src="'+a[0]+'" alt="'+title+' hero artwork">';if(a.length>1){h+='<div class="strip">';for(var i=1;i<a.length;i++)h+='<img loading="lazy" src="'+a[i]+'" alt="'+title+' artwork '+(i+1)+'">';h+='</div>';}sec.innerHTML=h;var main=document.querySelector('.post-body,.entry-content,#main,.main,main')||document.body;main.insertBefore(sec,main.firstChild);});}
function subscription(){var wrap=document.getElementById('hok-tier-doors');if(!wrap||document.getElementById('hok-aes-subscriber'))return false;load('subscriber',function(a){if(!a.length||document.getElementById('hok-aes-subscriber'))return;var sec=document.createElement('section');sec.className='hok-aes';sec.id='hok-aes-subscriber';sec.innerHTML='<h2>👑 House of Kong Subscription</h2><p>Premium Monday House Letter. By Neal Lloyd.</p><img class="hero" src="'+a[0]+'" alt="House of Kong subscription artwork"><div class="strip"><img loading="lazy" src="'+a[1]+'" alt="Subscription artwork 2"><img loading="lazy" src="'+a[2]+'" alt="Subscription artwork 3"></div><div class="subcard"><img class="logo" src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong logo"><div class="free">$0 FREE</div><p><b>THE MONDAY HOUSE LETTER</b><br>Personalised coach letter · Thought of the Day · AI + Tech · Forge Body · Mind · Latest in the House</p><p>Hit Subscribe below — pay ZERO dollars. No card. No catch.</p><button onclick="var e=document.getElementById(&#39;hok-subscribe&#39;);if(e)e.scrollIntoView({behavior:&#39;smooth&#39;})">SUBSCRIBE — $0 FREE</button></div>';wrap.appendChild(sec);});return true;}
function run(){var txt=(location.pathname+' '+document.title+' '+(document.body?document.body.innerText.slice(0,4000):'')).toLowerCase();
 if(host==='projectdlab.blogspot.com'&&/forge|flagship|train-like/.test(txt))banner('forge','🔥 THE FORGE','Dee approved Forge artwork.');
 if(host==='emdexter.blogspot.com'&&/money-madness|money madness|financial independence|your-super|fortnight-lever|caps-carry/.test(txt))banner('money','💰 MONEY MADNESS','Dee approved Money Madness artwork.');
 subscription();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;if(subscription()||n>40)clearInterval(iv);},250);
})();
/* House of Kong — $0 FREE Monday House Letter subscribe widget (Dee approved live 24 Dec 2026)
   beehiiv form 3486a4c4-e7d6-4ade-a6c7-c1a24285fd98 (one-tap, double opt-in).
   Gmail 0houseofkong0@gmail.com receives beehiiv alerts; Muse reads via connected Gmail, register/welcome/digest. */
(function(){'use strict';
var host=location.hostname;
if(host!=='emdexter.blogspot.com'&&host!=='projectdlab.blogspot.com'&&host!=='danceknightprime.blogspot.com')return;
if(document.getElementById('hok-subscribe'))return;
var LOGO='https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg';
var HERO='https://raw.githubusercontent.com/punisherxd606-sudo/ADDIMAGES/main/ADDS%20IMAGES/SUBSCRIBER/IMG_6655.JPG';
var css='#hok-subscribe{max-width:980px;margin:18px auto;padding:0 12px;font-family:Georgia,serif;box-sizing:border-box}'
+'#hok-subscribe *{box-sizing:border-box}'
+'#hok-subscribe .hok-sub-card{background:linear-gradient(180deg,#f8efdb,#ecd9ae)!important;color:#111!important;border:3px solid #d4af37;border-radius:20px;overflow:hidden;box-shadow:0 12px 34px rgba(0,0,0,.5)}'
+'#hok-subscribe .hok-sub-hero{width:100%;max-height:340px;object-fit:cover;display:block}'
+'#hok-subscribe .hok-sub-body{padding:20px;color:#111!important;-webkit-text-fill-color:#111!important}'
+'#hok-subscribe h2,#hok-subscribe p,#hok-subscribe li,#hok-subscribe label{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important}'
+'#hok-subscribe .hok-sub-logo{width:76px;height:76px;border-radius:50%;border:3px solid #d4af37;object-fit:cover;display:block;margin:-58px auto 6px;position:relative;background:#111}'
+'#hok-subscribe h2{text-align:center;margin:4px 0;font-size:27px;letter-spacing:1px}'
+'#hok-subscribe .hok-sub-price{text-align:center;font-size:44px;font-weight:bold;margin:2px 0;color:#0a6b2d!important;-webkit-text-fill-color:#0a6b2d!important}'
+'#hok-subscribe .hok-sub-tag{text-align:center;font-size:16px;margin:0 0 12px}'
+'#hok-subscribe ul{margin:0 0 14px;padding-left:22px;font-size:15px;line-height:1.55}'
+'#hok-subscribe .hok-sub-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}'
+'@media(max-width:640px){#hok-subscribe .hok-sub-grid{grid-template-columns:1fr}}'
+'#hok-subscribe label{font-size:13px;font-weight:bold;display:block;margin:0 0 3px}'
+'#hok-subscribe input,#hok-subscribe select{width:100%;padding:12px;border:2px solid #b8912f;border-radius:10px;font-size:16px;background:#fff!important;color:#111!important;-webkit-text-fill-color:#111!important}'
+'#hok-subscribe .hok-sub-consent{display:flex;gap:10px;align-items:flex-start;margin:14px 0;font-size:14px}'
+'#hok-subscribe .hok-sub-consent input{width:22px;height:22px;flex:0 0 auto}'
+'#hok-subscribe .hok-sub-btn{display:block;width:100%;padding:17px;border:0;border-radius:14px;background:#0a6b2d!important;color:#fff!important;-webkit-text-fill-color:#fff!important;font-size:20px;font-weight:bold;cursor:pointer;text-align:center}'
+'#hok-subscribe .hok-sub-btn small{display:block;font-size:13px;font-weight:normal;margin-top:2px}'
+'#hok-subscribe .hok-sub-note{text-align:center;font-size:13px;margin:10px 0 0}'
+'#hok-subscribe .hok-sub-msg{text-align:center;font-weight:bold;margin:10px 0 0;min-height:20px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var s=document.createElement('section');s.id='hok-subscribe';
s.innerHTML='<div class="hok-sub-card">'
+'<img class="hok-sub-hero" src="'+HERO+'" alt="House of Kong subscription artwork by Neal Lloyd" loading="lazy">'
+'<div class="hok-sub-body">'
+'<img class="hok-sub-logo" src="'+LOGO+'" alt="House of Kong logo">'
+'<h2>THE MONDAY HOUSE LETTER</h2>'
+'<div class="hok-sub-price">$0 FREE</div>'
+'<p class="hok-sub-tag"><b>Hit Subscribe and pay ZERO dollars.</b> Free forever. No card. No catch. Unsubscribe anytime.</p>'
+'<ul><li>💌 Personalised positivity-coach letter + Thought of the Day</li>'
+'<li>🤖 Latest AI + Tech, sourced</li><li>🔥 Forge Body fitness protocol</li>'
+'<li>🧠 Self-improvement idea, quote + question</li>'
+'<li>👑 Latest in the House roundup with links + House News first</li>'
+'<li>📬 Every Monday. No daily flood.</li></ul>'
+'<label for="hok-sub-email-label" id="hok-sub-email-label" style="display:block;text-align:center;font-size:15px;margin:0 0 8px">Enter your email 👇</label><div id="hok-beehiiv-form"></div><p class="hok-sub-note"><a href="https://house-of-kong-monday-house-letter.beehiiv.com" target="_blank" rel="noopener" style="color:#0a6b2d!important;font-weight:bold">Trouble with the box? Open the secure subscribe page →</a></p>'
+'<p class="hok-sub-note">One tap, $0 FREE. Check your inbox to confirm — that protects you from spam sign-ups.</p>'
+'<p class="hok-sub-note">House of Kong · By Neal Lloyd · Free House open forever 👑</p>'
+'</div></div>';
function place(){
  var doors=document.getElementById('hok-tier-doors');
  if(doors&&doors.parentNode){doors.parentNode.insertBefore(s,doors.nextSibling);return;}
  document.body.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();
/*20261226g compact stacked: slim beehiiv layout (email+button only) direct iframe, no huge white regular embed (Dee screenshot email cutoff)*/
function mountBeehiiv(){var c=document.getElementById('hok-beehiiv-form');if(!c||c.dataset.mounted)return;c.dataset.mounted='1';
c.style.cssText='width:100%;max-width:100%;margin:0 auto;box-sizing:border-box';
var f=document.createElement('iframe');f.title='Subscribe to the Monday House Letter — $0 FREE';f.setAttribute('scrolling','no');f.setAttribute('frameborder','0');
f.src='https://subscribe-forms.beehiiv.com/v3/forms/3486a4c4-e7d6-4ade-a6c7-c1a24285fd98?layout=slim&referrer='+encodeURIComponent(location.href);
f.style.cssText='display:block;width:100%;max-width:100%;height:150px;border:0;border-radius:14px;background:#fff;box-sizing:border-box';
c.appendChild(f);
window.addEventListener('message',function(e){if(e.origin!=='https://subscribe-forms.beehiiv.com'||e.source!==f.contentWindow)return;var m=e.data||{};
if(m.type==='beehiiv:child-loaded'){try{f.contentWindow.postMessage({type:'beehiiv:parent-loaded',payload:{handlesRedirect:true}},'https://subscribe-forms.beehiiv.com');}catch(_){}}
if(m.type==='beehiiv:styles'&&m.payload&&m.payload.height){var h=parseFloat(m.payload.height);if(h>40)f.style.height=Math.min(Math.max(h,64),640)+'px';}
if(m.type==='beehiiv:redirect'&&m.url)location.href=m.url;});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountBeehiiv);else mountBeehiiv();setTimeout(mountBeehiiv,800);
})();
/* Premium offers polish Dee 2026-12-25 */
(function(){'use strict';if(['emdexter.blogspot.com','projectdlab.blogspot.com','danceknightprime.blogspot.com'].indexOf(location.hostname)<0)return;
var css='#hok-tier-doors,#hok-subscribe{font-family:Georgia,\'Times New Roman\',serif}'
+'#hok-tier-doors .hok-td-card{border-radius:22px;transition:transform .25s ease,box-shadow .25s ease}#hok-tier-doors .hok-td-card:hover{transform:translateY(-4px);box-shadow:0 22px 48px rgba(0,0,0,.6),0 0 0 2px rgba(212,175,55,.55)}'
+'#hok-tier-doors .hok-td-head h2{letter-spacing:4px;text-shadow:0 2px 14px rgba(212,175,55,.45)}#hok-tier-doors .hok-td-head img{box-shadow:0 0 0 4px rgba(212,175,55,.35),0 10px 28px rgba(0,0,0,.55)}'
+'#hok-nft,.hok-aes,#hok-subscribe .hok-sub-card{background:linear-gradient(180deg,#fbf3dd,#f3e3b8 55%,#ecd9ae)!important;border:2px solid #d4af37!important;outline:1px solid rgba(138,109,31,.55);outline-offset:-9px;border-radius:22px!important;box-shadow:0 24px 54px rgba(0,0,0,.55),inset 0 1px 0 #fff8e6}'
+'#hok-nft h3,.hok-aes h2,#hok-subscribe h2{text-align:center;letter-spacing:2px;text-transform:uppercase}'
+'#hok-nft .nft-head img,.hok-aes .logo,#hok-subscribe .hok-sub-logo{box-shadow:0 0 0 5px rgba(212,175,55,.35),0 12px 30px rgba(0,0,0,.45)}'
+'#hok-nft .nft-grid>div{background:rgba(255,252,240,.65);border:1px solid rgba(138,109,31,.45);border-radius:16px;padding:14px;text-align:center}'
+'#hok-nft .nft-btn,.hok-aes button{background:linear-gradient(180deg,#2a2110,#111)!important;color:#f5d67b!important;-webkit-text-fill-color:#f5d67b!important;border:1px solid #d4af37!important;letter-spacing:1px;box-shadow:0 10px 24px rgba(0,0,0,.35)}'
+'#hok-subscribe .hok-sub-price{text-shadow:0 2px 0 #fff8e6;letter-spacing:1px}#hok-subscribe .hok-sub-btn{background:linear-gradient(180deg,#0e8a3c,#0a6b2d)!important;box-shadow:0 14px 30px rgba(10,107,45,.4);letter-spacing:1px}'
+'@media(max-width:640px){#hok-nft,.hok-aes{outline-offset:-6px}#hok-nft h3,.hok-aes h2{font-size:20px;letter-spacing:1px}}';
var st=document.createElement('style');st.id='hok-premium-offers';st.textContent=css;document.head.appendChild(st);})();
/* 20261225 cache-bust: NFT form off mainpage; subscription title bold centred premium */
(function(){var css='#hok-aes-subscriber h2{font-family:Georgia,\'Playfair Display\',\'Times New Roman\',serif!important;font-weight:900!important;text-align:center!important;letter-spacing:2px!important;text-transform:uppercase!important;font-size:clamp(22px,4vw,32px)!important;color:#111!important;-webkit-text-fill-color:#111!important;margin:10px auto 4px!important}'
+'#hok-aes-subscriber>p{font-family:Georgia,\'Playfair Display\',\'Times New Roman\',serif!important;font-weight:800!important;text-align:center!important;letter-spacing:1px!important;font-size:clamp(15px,2.6vw,19px)!important;color:#111!important;-webkit-text-fill-color:#111!important;margin:2px auto 12px!important}'
+'#hok-subscribe h2{font-family:Georgia,\'Playfair Display\',\'Times New Roman\',serif!important;font-weight:900!important;text-align:center!important}';
var st=document.createElement('style');st.id='hok-20261225-premium-title';st.textContent=css;(document.head||document.documentElement).appendChild(st);})();



/* 20261225b approved: pinned parchment, sidebar+float subscribe, tiers link */
(function(){'use strict';var H=location.hostname;if(['emdexter.blogspot.com','projectdlab.blogspot.com','danceknightprime.blogspot.com'].indexOf(H)<0)return;if(document.getElementById('hok-pinned-forever'))return;
var LOGO='https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg';
var css='#hok-pinned-forever{position:relative;z-index:5;clear:both;max-width:980px;margin:22px auto;padding:26px 18px;background:repeating-linear-gradient(90deg,#2a1808 0 90px,#33200c 90px 180px);border:6px solid #8a6420;outline:2px solid #d4af37;border-radius:14px;font-family:Georgia,serif;box-shadow:0 24px 50px rgba(0,0,0,.6)}'
+'#hok-pinned-forever .pf-head{text-align:center;color:#f5d67b}#hok-pinned-forever .pf-head img{width:88px;height:88px;border-radius:50%;border:4px double #d4af37;object-fit:cover;box-shadow:0 0 24px rgba(212,175,55,.6)}'
+'#hok-pinned-forever h2{margin:8px 0 2px;letter-spacing:2px;font-size:26px}#hok-pinned-forever .pf-head p{color:#e8d9a8;margin:0 0 16px}'
+'#hok-pinned-forever .pf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}@media(max-width:700px){#hok-pinned-forever .pf-grid{grid-template-columns:1fr 1fr}}@media(max-width:460px){#hok-pinned-forever .pf-grid{grid-template-columns:1fr}}'
+'#hok-pinned-forever a.pf-note{position:relative;display:block;background:linear-gradient(165deg,#fff6d8,#ecd9ae);color:#111!important;-webkit-text-fill-color:#111!important;text-decoration:none;padding:24px 14px 16px;border-radius:3px;box-shadow:0 12px 22px rgba(0,0,0,.55);transform:rotate(-1.2deg)}'
+'#hok-pinned-forever a.pf-note:nth-child(even){transform:rotate(1.4deg)}#hok-pinned-forever a.pf-note:hover{transform:rotate(0) translateY(-5px)}'
+'#hok-pinned-forever a.pf-note:before{content:"";position:absolute;top:7px;left:50%;width:13px;height:13px;margin-left:-6px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a0,#b8860b 60%,#5c4303);box-shadow:0 3px 5px rgba(0,0,0,.6)}'
+'#hok-pinned-forever .pf-note b{display:block;font-size:17px;margin-bottom:5px}#hok-pinned-forever .pf-note span{font-size:14px;line-height:1.4}#hok-pinned-forever .pf-free{color:#0a6b2d!important;font-weight:bold}'
+'#hok-float-sub{position:fixed;left:0;top:42%;z-index:9998;background:#0a7a33;color:#fff!important;-webkit-text-fill-color:#fff!important;font-family:Georgia,serif;font-weight:bold;text-decoration:none;padding:14px 7px;border-radius:0 10px 10px 0;writing-mode:vertical-rl;letter-spacing:1px;box-shadow:2px 4px 14px rgba(0,0,0,.45);transition:transform .3s}'
+'#hok-float-sub.hok-hide{transform:translateX(-110%)}'
+'#hok-sidebar-sub{background:linear-gradient(165deg,#fff6d8,#ecd9ae);border:3px double #b8912f;border-radius:14px;padding:18px;text-align:center;font-family:Georgia,serif;color:#111!important;margin:14px 0}'
+'#hok-sidebar-sub *{color:#111!important;-webkit-text-fill-color:#111!important}#hok-sidebar-sub img{width:64px;height:64px;border-radius:50%;border:3px solid #d4af37;object-fit:cover}'
+'#hok-sidebar-sub .big{font-size:34px;font-weight:900}#hok-sidebar-sub a{display:block;background:#0a7a33;color:#fff!important;-webkit-text-fill-color:#fff!important;font-weight:bold;padding:12px;border-radius:999px;text-decoration:none;margin-top:10px}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function note(href,title,body){return '<a class="pf-note" href="'+href+'"><b>'+title+'</b><span>'+body+'</span></a>';}
var sec=document.createElement('section');sec.id='hok-pinned-forever';
sec.innerHTML='<div class="pf-head"><img src="'+LOGO+'" alt="House of Kong"><h2>📌 PINNED FOREVER</h2><p>Three pillars. <b>ALL FREE.</b> Start here — these never move.</p></div><div class="pf-grid">'
+'<a class="pf-note" data-lxi-pin="1" href="/p/lxi.html"><b>\u265F LXI \u2014 FREE</b><span>Picked last? Overlooked? You\u2019re not broken \u2014 you\u2019re LXI. League of Extraordinary Individuals, under the House of Kong umbrella. Society didn\u2019t write our rules. We did. You\u2019re invited \u2014 follow the link here.</span></a>'
+note('https://punisherxd606-sudo.github.io/thehouseofkong/','🏠 House of Kong','468 halls, 2 universities, 1 dance academy — <span class="pf-free">$0</span>')
+note('https://emdexter.blogspot.com/','🧠 EMDEXTER — FREE','The Study: business, AI, money, systems.')
+note('https://projectdlab.blogspot.com/','🔥 Project D Lab — FREE','The Forge: body, mind, relationships.')
+note('https://danceknightprime.blogspot.com/','🕺 DanceKnightPrime — FREE','The Stage: breaking, popping, locking, house, krump.')
+note('https://house-of-kong-monday-house-letter.beehiiv.com','💌 Monday Letter — $0','Personalised coach letter every Monday. Zero dollars.')
+note('https://punisherxd606-sudo.github.io/thehouseofkong/tiers.html','👑 Tiers Explained','Inner $19 · Moon $79 · NFT choice · pillars stay free.')
+note('https://punisherxd606-sudo.github.io/thehouseofkong/campuses/trillionaire-club-gallery.html','🎨 Trillionaire Gallery','Reel portals + King\u2019s Gallery.')
+note('https://projectdlab.blogspot.com/2026/12/train-like-batman-flagship-guide-1-of.html','🦇 Train Like Batman','Flagship Forge guide.')
+note('https://ko-fi.com/post/Trophy-Picks-Three-Original-House-Posts-Are-Li-F2B32D0HWK','🏆 Trophy Picks','Original House posts only.')
+'</div>';
var anchor=document.getElementById('hok-tier-doors');
if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(sec,anchor);}else{document.body.appendChild(sec);}
var tab=document.createElement('a');tab.id='hok-float-sub';tab.href='#hok-subscribe';tab.textContent='SUBSCRIBE $0 FREE';document.body.appendChild(tab);
var lastY=window.scrollY;window.addEventListener('scroll',function(){var y=window.scrollY;if(y>lastY+8&&y>300){tab.classList.add('hok-hide');}else if(y<lastY-8){tab.classList.remove('hok-hide');}lastY=y;},{passive:true});
var side=document.querySelector('aside,.sidebar,#sidebar,.sidebar-wrapper,[id*="sidebar"]');
if(side&&!document.getElementById('hok-sidebar-sub')){var w=document.createElement('div');w.id='hok-sidebar-sub';w.innerHTML='<img src="'+LOGO+'" alt=""><div class="big">$0 FREE</div><b>MONDAY HOUSE LETTER</b><p>Coach letter · AI/tech · Forge protocol. No card.</p><a href="https://house-of-kong-monday-house-letter.beehiiv.com">SUBSCRIBE — $0 FREE</a>';side.insertBefore(w,side.firstChild);}
})();

/* 20261225c Dee fix: Notice tab up clear of Kong Buddy; Express Lane mascot thumbs.
   Cause: Express Lane mascot is raw GitHub img, Blogger featuredImage empty -> nth.png grey camera. */
(function(){
var css=document.createElement('style');css.id='hok-20261225c-fix';
css.textContent='@media(min-width:701px){.hoknb-tab{top:10%!important;z-index:10001!important}.hoknb-overlay{z-index:10002!important}}';
document.head.appendChild(css);
var mascot=location.hostname.indexOf('danceknightprime')>-1?'https://cdn.jsdelivr.net/gh/punisherxd606-sudo/expresslane@main/DKNIGHTPRIME.jpeg':'https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg';
function fix(){
 document.querySelectorAll('img.post-thumb, .post-image-link img, .feat-big img, .grid-big img, .post-list img').forEach(function(img){
  var s=img.getAttribute('src')||'';
  if(s.indexOf('nth.png')>-1||s.indexOf('placehold.co')>-1){img.src=mascot;img.setAttribute('data-hok-mascot-thumb','1');}
 });
}
fix();document.addEventListener('DOMContentLoaded',fix);
[500,1500,3000].forEach(function(t){setTimeout(fix,t);});
/*20261226f: MutationObserver removed - iPhone crash*/
})();

/* 20261226e fix: pin baked into grid, notice observer 60s (d failed: space-padded src 404 EMDEXTER/DKP, timing PDL). Dee approved: LXI doors — Pinned Forever pin + Notice Board line */
(function(){'use strict';
var LXI='/p/lxi.html';
function add(){
 var grid=document.querySelector('#hok-pinned-forever .pf-grid');
 if(grid&&!grid.querySelector('[data-lxi-pin]')){
  var a=document.createElement('a');a.className='pf-note';a.setAttribute('data-lxi-pin','1');a.href=LXI;
  a.innerHTML='<b>\u265F LXI \u2014 FREE</b><span>Picked last? Overlooked? You\u2019re not broken \u2014 you\u2019re LXI. League of Extraordinary Individuals, under the House of Kong umbrella. Society didn\u2019t write our rules. We did. You\u2019re invited \u2014 follow the link here.</span>';
  grid.appendChild(a);
 }
 var notes=document.querySelector('.hoknb-notes');
 if(notes&&!notes.querySelector('[data-lxi-notice]')){
  var n=document.createElement('a');n.className='hoknb-note';n.setAttribute('data-lxi-notice','1');n.href=LXI;
  n.innerHTML='<i class="hoknb-pin gold"></i><div class="hoknb-kicker">LXI IS LIVE</div><h3>\u265F LXI is live</h3><p>League of Extraordinary Individuals. Society didn\u2019t write our rules. We did.</p><span class="hoknb-read">YOU\u2019RE INVITED \u2192</span>';
  notes.appendChild(n);
 }
}
add();var tries=0;var iv=setInterval(function(){add();if(document.querySelector('[data-lxi-notice]')||++tries>30)clearInterval(iv);},500);/*20261226f no observer, self-stopping*/
})();

/*20261226f Throne black ink on parchment (Dee screenshot) + crash fix*/
(function(){var st=document.createElement('style');st.id='hok-20261226f-throne-ink';st.textContent='.ts2-body,.ts2-body *,.hok4r-door,.hok4r-door *{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important}.ts2-body a,.hok4r-door a{color:#111!important}';(document.head||document.documentElement).appendChild(st);})();

/*20261226g compact subscribe card phone: no huge white, stacked full-width email box*/
(function(){var st=document.createElement('style');st.id='hok-20261226g-subscribe-compact';st.textContent=
'#hok-beehiiv-form{width:100%!important;max-width:100%!important;min-height:0!important;margin:0 auto!important}'
+'#hok-beehiiv-form iframe{width:100%!important;max-width:100%!important;display:block!important;border:0!important;border-radius:14px!important;background:#fff!important}'
+'@media(max-width:640px){#hok-subscribe{padding:0 8px!important}#hok-subscribe .hok-sub-hero{max-height:170px!important}#hok-subscribe .hok-sub-body{padding:16px 14px!important}#hok-subscribe .hok-sub-logo{width:60px!important;height:60px!important;margin-top:-42px!important}#hok-subscribe h2{font-size:22px!important}#hok-subscribe .hok-sub-price{font-size:36px!important}#hok-subscribe ul{font-size:14px!important;line-height:1.45!important;margin-bottom:12px!important}#hok-beehiiv-form iframe{height:150px}}';
(document.head||document.documentElement).appendChild(st);})();

/*20261226h DKP Express Lane truncation + thumbnails (Dee 2026-12-26 22:39).
  Cause: theme snippet operator length:87 and custom feed widgets slice(0,130/140/220)
  cut mid-word ("Chronotype Morni…"); Express posts with no Blogger featuredImage
  fall back to nth.png grey camera / placehold.co, and feed widgets render after
  loader g's last 3s check on slow phones, outside its narrow selectors.
  Fix DKP-only, display-only, post bodies untouched, NO MutationObserver (crash
  lesson 20261226f): timed checks to 15s; snippet/desc text ending in ellipsis is
  trimmed back to the last whole word; placeholder/empty/broken listing thumbs
  (never .post-body/.entry-content, never #hok-* widgets) become the DKP mascot,
  srcset cleared so the browser cannot keep the placeholder. */
(function(){'use strict';
if(location.hostname!=='danceknightprime.blogspot.com')return;
var MASCOT='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/expresslane@main/DKNIGHTPRIME.jpeg';
function wholeWords(t){
  t=(t||'').replace(/\s+/g,' ').trim();
  if(!/(…|\.\.\.)$/.test(t))return t;
  t=t.replace(/(…|\.\.\.)$/,'').trim();
  var sp=t.lastIndexOf(' ');
  if(sp>20)t=t.slice(0,sp);
  t=t.replace(/[\s,;:·\-–—]+$/,'');
  return t+'…';
}
function fixText(){
  var els=document.querySelectorAll('.post-snippet,.hok-s-summary,.bdesc,[class*="desc"],[class*="excerpt"],[class*="snippet"]');
  for(var i=0;i<els.length;i++){
    var el=els[i];
    if(el.children.length)continue;
    if(el.closest&&el.closest('.post-body,.entry-content'))continue;
    var before=el.textContent||'';
    if(before.length<40)continue;
    var after=wholeWords(before);
    if(after!==before)el.textContent=after;
  }
}
function inBody(img){
  return !!(img.closest&&img.closest('.post-body,.entry-content,#hok-tier-doors,#hok-subscribe,#hok-pinned-forever,#hok-nft'));
}
function swap(img){
  if(img.getAttribute('data-hok-mascot-thumb')==='1')return;
  img.removeAttribute('srcset');img.removeAttribute('sizes');
  img.src=MASCOT;img.setAttribute('data-hok-mascot-thumb','1');
}
function fixThumbs(late){
  var imgs=document.querySelectorAll('img');
  for(var i=0;i<imgs.length;i++){
    var img=imgs[i];
    if(inBody(img))continue;
    var s=img.getAttribute('src')||'';
    var listing=img.classList.contains('post-thumb')||!!(img.closest&&img.closest('.post-image-link,.feat-big,.feat-list,.feat-col,.grid-big,.grid-small,.hot-posts,.post-list,.related-posts,.FeaturedPost,.index-post,.widget'));
    if(!listing)continue;
    if(!s||s.indexOf('nth.png')>-1||s.indexOf('placehold.co')>-1){swap(img);continue;}
    if(!img.getAttribute('data-hok-thumb-watch')){
      img.setAttribute('data-hok-thumb-watch','1');
      img.addEventListener('error',function(){swap(this);});
    }
    if(late&&img.complete&&img.naturalWidth===0)swap(img);
  }
}
function run(late){try{fixText();fixThumbs(late);}catch(e){}}
run(false);
document.addEventListener('DOMContentLoaded',function(){run(false);});
[500,1500,3000,6000,10000,15000].forEach(function(t){setTimeout(function(){run(t>=6000);},t);});
})();

/*20261227i Dee screenshots 27 Dec: black ink on dark cards + DKP mascot moved
  over NFT card. Causes: (1) parchment backgrounds on .hok-aes/.pf-note/#hok-nft
  lacked !important/high specificity, so blog theme dark section styles won on
  homepages while black #111 ink stayed -> unreadable. (2) DKP mascot/balloons
  are position:absolute with magic bottom:calc(100% + 3625px/2825px) offsets
  from #hok-slider-001; any content-height change (tier doors on post pages,
  new posts) lands the 770px mascot over other cards. Fix: force parchment
  background + black ink together (never one without the other), Moon stays
  cream-on-navy, Pinned head gold-on-brown; DKP mascot+balloons moved once
  into a reserved in-flow slot above the slider (or above tier doors if no
  slider), no magic offsets, no overlap. NO MutationObserver (crash lesson).
  Loader still attaches on post pages all 3 blogs (no page-type guard existed);
  this fix makes that attachment readable/non-overlapping. Homepage-only is a
  separate Dee decision, not assumed here.*/
(function(){'use strict';
if(['emdexter.blogspot.com','projectdlab.blogspot.com','danceknightprime.blogspot.com'].indexOf(location.hostname)<0)return;
var P='background-color:#f3e3b8!important;background-image:linear-gradient(180deg,#fbf3dd,#f3e3b8 55%,#ecd9ae)!important;color:#111!important;-webkit-text-fill-color:#111!important;opacity:1!important;filter:none!important;mix-blend-mode:normal!important;text-shadow:none!important';
var css=
'body #hok-tier-doors a.hok-td-inner,body #hok-tier-doors .hok-td-inner .hok-td-body,body #hok-nft,body .hok-aes,body #hok-aes-subscriber,body #hok-subscribe .hok-sub-card,body #hok-subscribe .hok-sub-body,body #hok-sidebar-sub,body #hok-pinned-forever a.pf-note{'+P+'}'
+'body #hok-tier-doors .hok-td-inner *,body #hok-nft *,body .hok-aes *,body #hok-subscribe .hok-sub-card *,body #hok-sidebar-sub *,body #hok-pinned-forever a.pf-note *{color:#111!important;-webkit-text-fill-color:#111!important;opacity:1!important;text-shadow:none!important}'
+'body #hok-tier-doors .hok-td-inner .hok-td-btn{background-color:#d4af37!important;background-image:none!important;color:#111!important;-webkit-text-fill-color:#111!important}'
+'body #hok-nft .nft-btn,body .hok-aes button{background-color:#111!important;background-image:linear-gradient(180deg,#2a2110,#111)!important;color:#f5d67b!important;-webkit-text-fill-color:#f5d67b!important}'
+'body .hok-aes .free,body #hok-subscribe .hok-sub-price{color:#0a6b2d!important;-webkit-text-fill-color:#0a6b2d!important}'
+'body #hok-tier-doors a.hok-td-moon,body #hok-tier-doors .hok-td-moon .hok-td-body{background-color:#141c38!important;background-image:linear-gradient(180deg,#0b1026,#1a2340)!important;color:#f3e9c8!important;-webkit-text-fill-color:#f3e9c8!important;opacity:1!important;filter:none!important}'
+'body #hok-tier-doors .hok-td-moon h3,body #hok-tier-doors .hok-td-moon p{color:#f3e9c8!important;-webkit-text-fill-color:#f3e9c8!important;text-shadow:none!important}'
+'body #hok-pinned-forever{background-color:#2a1808!important;background-image:repeating-linear-gradient(90deg,#2a1808 0 90px,#33200c 90px 180px)!important;opacity:1!important;filter:none!important}'
+'body #hok-pinned-forever .pf-head,body #hok-pinned-forever .pf-head h2{color:#f5d67b!important;-webkit-text-fill-color:#f5d67b!important;text-shadow:none!important}'
+'body #hok-pinned-forever .pf-head p,body #hok-pinned-forever .pf-head p b{color:#e8d9a8!important;-webkit-text-fill-color:#e8d9a8!important}'
+'body #hok-pinned-forever a.pf-note .pf-free{color:#0a6b2d!important;-webkit-text-fill-color:#0a6b2d!important}'
/* DKP mascot reserved slot: in flow, centred, capped, never over cards */
+'.hok-mascot-slot{position:relative!important;clear:both!important;width:100%!important;max-width:980px!important;margin:10px auto 0!important;height:min(520px,92vw)!important;overflow:visible!important;z-index:5!important}'
+'body #hok-slider-001 .hok-mascot-slot .hok-s-mascot,body .hok-mascot-slot .hok-s-mascot{position:relative!important;bottom:auto!important;top:auto!important;left:auto!important;right:auto!important;width:min(520px,92vw)!important;height:min(520px,92vw)!important;margin:0 auto!important;transform:none!important;animation:none!important;z-index:5!important}'
+'body .hok-mascot-slot .hok-balloon{position:absolute!important;left:50%!important;top:50%!important;bottom:auto!important;right:auto!important;z-index:6!important}'
+'@media(max-width:768px){.hok-mascot-slot{height:min(380px,92vw)!important}body .hok-mascot-slot .hok-s-mascot{width:min(380px,92vw)!important;height:min(380px,92vw)!important}}';
var st=document.createElement('style');st.id='hok-20261227i-ink-mascot';st.textContent=css;(document.head||document.documentElement).appendChild(st);
if(location.hostname!=='danceknightprime.blogspot.com')return;
function slotMascot(){
  var m=document.querySelector('#hok-slider-001 .hok-s-mascot,.hok-s-mascot');
  if(!m||m.closest('.hok-mascot-slot'))return !!m;
  var slider=document.getElementById('hok-slider-001');
  var doors=document.getElementById('hok-tier-doors');
  var anchor=(slider&&slider.parentNode)?slider:doors;
  if(!anchor||!anchor.parentNode)return false;
  var slot=document.createElement('div');slot.className='hok-mascot-slot';slot.setAttribute('data-hok-mascot-slot','1');
  anchor.parentNode.insertBefore(slot,anchor);
  slot.appendChild(m);
  document.querySelectorAll('#hok-slider-001 .hok-balloon,.hok-balloon').forEach(function(b){slot.appendChild(b);});
  return true;
}
slotMascot();document.addEventListener('DOMContentLoaded',slotMascot);
[500,1500,3000,6000].forEach(function(t){setTimeout(slotMascot,t);});
})();

/* loader l 20261229 scroll-fix: post pages content-first. No MutationObserver.
   Fixes vs k: DOMContentLoaded-safe build, early hide-until-moved (no black stack
   flash before title), repeated moves to 15s for async aesthetic banner,
   float-sub hidden on post pages (KONG bar replaces it), fallback unhide. */
(function(){
 var isPost=/\/\d{4}\/\d{2}\/[^\/]+\.html$/.test(location.pathname);
 if(!isPost)return;
 var css='#hok-kong-bar{position:fixed;left:0;right:0;bottom:0;z-index:99990;display:flex;gap:6px;justify-content:center;padding:8px;background:#111;border-top:2px solid #d4af37;font-family:Arial,sans-serif}'
 +'#hok-kong-bar a,#hok-kong-bar button{background:#000;color:#f5e6b8!important;border:1px solid #d4af37;border-radius:999px;padding:8px 12px;font-size:13px;font-weight:bold;text-decoration:none;cursor:pointer}'
 +'#hok-kong-drawer{display:none;position:fixed;left:8px;right:8px;bottom:58px;z-index:99991;background:#fff8e6;color:#111;border:2px solid #d4af37;border-radius:16px;padding:14px;font-family:Arial,sans-serif;box-shadow:0 8px 30px rgba(0,0,0,.35)}'
 +'#hok-kong-drawer.open{display:block}#hok-kong-drawer a{display:block;padding:10px;margin:6px 0;background:#111;color:#f5e6b8!important;border-radius:10px;text-decoration:none;font-weight:bold}'
 +'body{padding-bottom:64px!important}'
 +'#hok-float-sub{display:none!important}'
 +'html:not(.hok-l-moved) #hok-tier-doors,html:not(.hok-l-moved) #hok-pinned-forever,html:not(.hok-l-moved) #hok-subscribe,html:not(.hok-l-moved) .hok-aes{display:none!important}';
 var st=document.createElement('style');st.id='hok-20261229l-scroll-fix';st.textContent=css;(document.head||document.documentElement).appendChild(st);
 function build(){
  if(!document.body||document.getElementById('hok-kong-bar'))return;
  var bar=document.createElement('nav');bar.id='hok-kong-bar';
  bar.innerHTML='<button type="button" id="hok-kong-toggle">👑 KONG</button><a href="#hok-after-post">Doors</a><a href="https://house-of-kong-monday-house-letter.beehiiv.com">Subscribe $0</a>';
  var dr=document.createElement('div');dr.id='hok-kong-drawer';
  dr.innerHTML='<b>ALL FREE — walk in</b>'
   +'<a href="https://emdexter.blogspot.com/">EMDEXTER — Study · ALL FREE</a>'
   +'<a href="https://projectdlab.blogspot.com/">Project D Lab — Forge · ALL FREE</a>'
   +'<a href="https://danceknightprime.blogspot.com/">DanceKnightPrime — Stage · ALL FREE</a>'
   +'<a href="#hok-after-post">Notice Board + Pinned Forever ↓</a>'
   +'<a href="https://ko-fi.com/houseofkong/tiers">Inner Circle $19 · Moon Base $79 →</a>';
  document.body.appendChild(dr);document.body.appendChild(bar);
  var tg=document.getElementById('hok-kong-toggle');if(tg)tg.onclick=function(){dr.classList.toggle('open');};
 }
 function moveStack(){
  var body=document.querySelector('.post-body,.entry-content');
  if(!body||!body.parentNode)return false;
  var holder=document.getElementById('hok-after-post');
  if(!holder){holder=document.createElement('div');holder.id='hok-after-post';body.parentNode.insertBefore(holder,body.nextSibling);}
  ['hok-pinned-forever','hok-tier-doors','hok-subscribe'].forEach(function(id){
   var el=document.getElementById(id);
   if(el&&el.parentNode!==holder)holder.appendChild(el);
  });
  document.querySelectorAll('.hok-aes').forEach(function(el){
   if(el.parentNode!==holder)holder.appendChild(el);
  });
  if(document.getElementById('hok-tier-doors'))document.documentElement.classList.add('hok-l-moved');
  return true;
 }
 function run(){build();moveStack();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 [300,1000,2500,5000,9000,15000].forEach(function(t){setTimeout(run,t);});
 setTimeout(function(){document.documentElement.classList.add('hok-l-moved');},8000);
})();

/* loader m 20261229: post pages title first screen.
   Root cause l unchanged on phone: l only moved tier/pinned/subscribe/aesthetic
   stack inside #main. Theme gadgets BEFORE #content-wrapper still render on
   post pages: #nl-splicer (square, padding-bottom:100%), .mb-banner Mansion
   (min-height:140px), Penthouse banner, #pdl-slider-wrap, #pdl-hvault-root,
   #header-wrap/#mobile-header, #hok-slider-001 hero (min-height:360px),
   #hbw-cc Crooked Crown, .hok-vault, #header-menu. Reader scrolls screens
   before h1.post-title. m collapses those pre-main blocks on post pages only
   (display:none, DOM kept, homepage untouched), slim ALL FREE ribbon +
   existing KONG bar/drawer + after-post stack preserve every door.
   No MutationObserver. */
(function(){
 var isPost=/\/\d{4}\/\d{2}\/[^\/]+\.html$/.test(location.pathname);
 if(!isPost)return;
 var css='#nl-splicer,.mb-banner,a.banner,#pdl-slider-wrap,#pdl-hvault-root,#hok-slider-001,#hbw-cc,.hok-vault,#header-ads,.breadcrumb{display:none!important}'
 +'#top-bar{display:none!important}'
 +'#header-wrap{margin:0!important;padding:0!important}'
 +'#mobile-header{position:static!important}'
 +'#hok-slim-ribbon{display:block;background:#111;color:#f5e6b8;border-top:2px solid #d4af37;border-bottom:2px solid #d4af37;text-align:center;padding:9px 10px;font-family:Arial,sans-serif;font-size:13px;font-weight:bold;letter-spacing:.4px}'
 +'#hok-slim-ribbon a{color:#f5e6b8!important;text-decoration:none}'
 +'.post-title{margin-top:14px!important}';
 var st=document.createElement('style');st.id='hok-20261229m-post-first';st.textContent=css;(document.head||document.documentElement).appendChild(st);
 function ribbon(){
  if(!document.body||document.getElementById('hok-slim-ribbon'))return;
  var cw=document.getElementById('content-wrapper')||document.querySelector('#main-wrapper,#main,.main,main');
  if(!cw||!cw.parentNode)return;
  var r=document.createElement('div');r.id='hok-slim-ribbon';
  r.innerHTML='👑 HOUSE OF KONG · <a href="https://emdexter.blogspot.com/">Study</a> · <a href="https://projectdlab.blogspot.com/">Forge</a> · <a href="https://danceknightprime.blogspot.com/">Stage</a> — ALL FREE';
  cw.parentNode.insertBefore(r,cw);
 }
 function hideSpotify(){var b=document.querySelector('.kong-btn');if(!b)return;var el=b;for(var i=0;i<4&&el.parentNode;i++){el=el.parentNode;if(el.style&&el.style.maxWidth==='420px'){el.style.display='none';return;}}}
 function run(){ribbon();hideSpotify();}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 [300,1000,2500].forEach(function(t){setTimeout(run,t);});
})();
