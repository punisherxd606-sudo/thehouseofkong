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

+'#hok-nft{margin-top:14px;background:linear-gradient(180deg,#f6ecd2,#ecd9ae);border:3px solid #d4af37;border-radius:18px;padding:20px;color:#111!important;box-shadow:0 10px 30px rgba(0,0,0,.45)}'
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
+'<div id="hok-nft"><div class="nft-head"><img src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong logo"><h3>👑 HOUSE OF KONG NFT KEEPSAKE</h3><p><b>By Neal Lloyd</b> · Originals only · Collectible only, never investment or access.</p></div>'
+'<div class="nft-grid"><div><h4>👑 Inner Circle — choose 1</h4><p>One original mint from the Mansion.</p><a class="nft-btn" target="_blank" rel="noopener" href="https://opensea.io/CHIMPmagnetTRILLIONAIREcLUb">Browse Mansion →</a></div>'
+'<div><h4>🌙 Moon Base — choose 2</h4><p>One Mansion + one Penthouse original mint.</p><a class="nft-btn" target="_blank" rel="noopener" href="https://opensea.io/0x21f71ff4f331b2ffd416b156e0ced487048d0083">Browse Penthouse →</a></div></div>'
+'<p><b>How to claim:</b> join on Ko-fi, browse OpenSea, fill this in, tap Prepare claim, then send the prepared text via your Ko-fi member welcome/message. Never send a seed phrase.</p>'
+'<label>Full name</label><input id="nft-name" autocomplete="name"><label>Ko-fi membership email</label><input id="nft-email" type="email" autocomplete="email">'
+'<label>Tier</label><select id="nft-tier"><option>Inner Circle</option><option>Moon Base</option></select>'
+'<label>Mansion choice — OpenSea item URL + name</label><input id="nft-mansion" placeholder="Paste exact OpenSea item link">'
+'<label>Penthouse choice (Moon only) — OpenSea item URL + name</label><input id="nft-penthouse" placeholder="Moon Base only">'
+'<label>Wallet receive address (Polygon, 0x…)</label><input id="nft-wallet" placeholder="0x..."><label>Confirm wallet address</label><input id="nft-wallet2" placeholder="Paste again">'
+'<label><input type="checkbox" id="nft-consent" style="width:auto"> I understand originals only, collectible not investment/access, address is correct and I control this wallet.</label>'
+'<button class="nft-btn" id="nft-prepare" type="button">Prepare my claim</button><p id="nft-msg" class="small"></p><textarea id="nft-out" rows="8" readonly placeholder="Your claim text appears here — send it via Ko-fi member message"></textarea>'
+'<details><summary><b>NFT Keepsake Terms</b></summary><p class="small">1. Inner Circle: 1 Mansion mint. Moon Base: 2 total, 1 Mansion + 1 Penthouse. 2. Original House of Kong art only; fan/franchise pieces display only. 3. One claim per member per tier while active, within 30 days of joining, same email as Ko-fi. 4. Correct Polygon wallet required; never seed phrase/private key; wrong-address transfers cannot be reversed. 5. Verified claims fulfilled 7–14 days; House covers Polygon gas; ineligible choice = choose again. 6. Collectible only, no value/profit promise, membership never wallet-gated. 7. Completed transfer final. 8. Tax on later sale is member responsibility.</p></details>'
+'<p class="small">Free House: <a href="https://punisherxd606-sudo.github.io/thehouseofkong/">House of Kong</a> · <a href="https://danceknightprime.blogspot.com/">DanceKnightPrime</a> · <a href="https://projectdlab.blogspot.com/">Project D Lab</a> · <a href="https://emdexter.blogspot.com/">EMDEXTER</a> · <a href="https://ko-fi.com/houseofkong/tiers">Join on Ko-fi</a></p></div>';
function insert(){
 if(document.getElementById('hok-tier-doors'))return true;
 var anchor=document.getElementById('hok-doors')||document.querySelector('.hok-notice-board,#hok-notice-board');
 var wrap=document.createElement('section');wrap.id='hok-tier-doors';wrap.innerHTML=html;
 var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
 if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(wrap,anchor.nextSibling);}
 else{var main=document.querySelector('#main,.main,main')||document.body;main.insertBefore(wrap,main.firstChild);}
 var vids=wrap.querySelectorAll('video');
 if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.play().catch(function(){});}else{e.target.pause();}});},{threshold:.35});vids.forEach(function(v){io.observe(v);});}

 var btn=wrap.querySelector('#nft-prepare');if(btn)btn.addEventListener('click',function(){var g=function(id){return wrap.querySelector(id).value.trim();};var w=g('#nft-wallet'),w2=g('#nft-wallet2'),msg=wrap.querySelector('#nft-msg');
 if(!/^0x[0-9a-fA-F]{40}$/.test(w)||w!==w2){msg.textContent='Check wallet: must be 0x + 40 characters and match both boxes.';return;}
 if(!wrap.querySelector('#nft-consent').checked){msg.textContent='Please tick the understanding box.';return;}
 if(!g('#nft-name')||!g('#nft-email')||!g('#nft-mansion')){msg.textContent='Name, Ko-fi email and Mansion choice are required.';return;}
 if(g('#nft-tier')==='Moon Base'&&!g('#nft-penthouse')){msg.textContent='Moon Base: add your Penthouse choice too.';return;}
 wrap.querySelector('#nft-out').value='HOUSE OF KONG NFT CLAIM\nName: '+g('#nft-name')+'\nKo-fi email: '+g('#nft-email')+'\nTier: '+g('#nft-tier')+'\nMansion choice: '+g('#nft-mansion')+'\nPenthouse choice: '+(g('#nft-penthouse')||'n/a')+'\nWallet: '+w+'\nI understand originals only, collectible not investment/access, and I control this wallet.';
 msg.textContent='Ready — copy this text and send it via your Ko-fi member welcome/message.';});
 return true;
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',insert);else insert();
var tries=0;var iv=setInterval(function(){tries++;var a=document.getElementById('hok-doors');var w=document.getElementById('hok-tier-doors');
 if(a&&w&&w.previousSibling!==a&&a.parentNode){a.parentNode.insertBefore(w,a.nextSibling);}
 if(tries>40||(a&&w))clearInterval(iv);},250);
})();
