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
/* Aesthetic images approved Dee 2026-12-24: Forge, Money Madness, Subscription. WebP data assets lazy by room. Subscribe disabled until provider live. */
(function(){'use strict';var host=location.hostname;if(['emdexter.blogspot.com','projectdlab.blogspot.com','danceknightprime.blogspot.com'].indexOf(host)<0)return;
var BASE='https://cdn.jsdelivr.net/gh/punisherxd606-sudo/thehouseofkong@main/aesthetic/';
var css='.hok-aes{background:linear-gradient(180deg,#f6ecd2,#ecd9ae);color:#111!important;border:3px solid #d4af37;border-radius:18px;padding:16px;margin:16px auto;max-width:980px;font-family:Georgia,serif;box-sizing:border-box}.hok-aes *{color:#111!important;-webkit-text-fill-color:#111!important;text-shadow:none!important;box-sizing:border-box}.hok-aes h2{margin:4px 0}.hok-aes .hero{width:100%;max-height:520px;object-fit:cover;border-radius:14px;display:block}.hok-aes .strip{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.hok-aes .strip img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}.hok-aes .subcard{text-align:center}.hok-aes .logo{width:96px;height:96px;border-radius:50%;border:4px solid #d4af37;object-fit:cover}.hok-aes .free{font-size:42px;font-weight:bold}.hok-aes button{width:100%;padding:14px;border-radius:999px;border:0;background:#777;color:#fff!important;-webkit-text-fill-color:#fff!important;font-weight:bold;font-size:17px}@media(max-width:640px){.hok-aes{padding:12px}.hok-aes .free{font-size:36px}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function load(room,cb){if(window.HOK_AESTHETIC&&window.HOK_AESTHETIC[room])return cb(window.HOK_AESTHETIC[room]);var s=document.createElement('script');s.src=BASE+room+'.js?v=20261224';s.onload=function(){cb((window.HOK_AESTHETIC||{})[room]||[]);};document.head.appendChild(s);}
function banner(room,title,sub){if(document.getElementById('hok-aes-'+room))return;load(room,function(a){if(!a.length||document.getElementById('hok-aes-'+room))return;var sec=document.createElement('section');sec.className='hok-aes';sec.id='hok-aes-'+room;var h='<h2>'+title+'</h2><p>'+sub+' By Neal Lloyd.</p><img class="hero" src="'+a[0]+'" alt="'+title+' hero artwork">';if(a.length>1){h+='<div class="strip">';for(var i=1;i<a.length;i++)h+='<img loading="lazy" src="'+a[i]+'" alt="'+title+' artwork '+(i+1)+'">';h+='</div>';}sec.innerHTML=h;var main=document.querySelector('.post-body,.entry-content,#main,.main,main')||document.body;main.insertBefore(sec,main.firstChild);});}
function subscription(){var wrap=document.getElementById('hok-tier-doors');if(!wrap||document.getElementById('hok-aes-subscriber'))return false;load('subscriber',function(a){if(!a.length||document.getElementById('hok-aes-subscriber'))return;var sec=document.createElement('section');sec.className='hok-aes';sec.id='hok-aes-subscriber';sec.innerHTML='<h2>👑 House of Kong Subscription</h2><p>Premium Monday House Letter. By Neal Lloyd.</p><img class="hero" src="'+a[0]+'" alt="House of Kong subscription artwork"><div class="strip"><img loading="lazy" src="'+a[1]+'" alt="Subscription artwork 2"><img loading="lazy" src="'+a[2]+'" alt="Subscription artwork 3"></div><div class="subcard"><img class="logo" src="https://punisherxd606-sudo.github.io/thehouseofkong/doors/logo.jpg" alt="House of Kong logo"><div class="free">$0 FREE</div><p><b>THE MONDAY HOUSE LETTER</b><br>Personalised coach letter · Thought of the Day · AI + Tech · Forge Body · Mind · Latest in the House</p><p>Subscribe opens soon — pay ZERO dollars when it does. No card. No catch.</p><button disabled aria-disabled="true">SUBSCRIBE — $0 FREE · OPENING SOON</button></div>';wrap.appendChild(sec);});return true;}
function run(){var txt=(location.pathname+' '+document.title+' '+(document.body?document.body.innerText.slice(0,4000):'')).toLowerCase();
 if(host==='projectdlab.blogspot.com'&&/forge|flagship|train-like/.test(txt))banner('forge','🔥 THE FORGE','Dee approved Forge artwork.');
 if(host==='emdexter.blogspot.com'&&/money-madness|money madness|financial independence|your-super|fortnight-lever|caps-carry/.test(txt))banner('money','💰 MONEY MADNESS','Dee approved Money Madness artwork.');
 subscription();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var n=0,iv=setInterval(function(){n++;if(subscription()||n>40)clearInterval(iv);},250);
})();
/* House of Kong — $0 FREE Monday House Letter subscribe widget (Dee approved live 24 Dec 2026)
   Operational fallback: reader's own email app sends subscribe request to House Gmail.
   Muse reads alerts via connected Gmail, adds to Subscriber Register, welcome reply.
   Upgrade path: beehiiv free form replaces mailto when account created (browser signup). */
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
+'<div class="hok-sub-grid">'
+'<div><label>Your name</label><input id="hok-sub-name" autocomplete="name" placeholder="First name"></div>'
+'<div><label>Your email *</label><input id="hok-sub-email" type="email" autocomplete="email" placeholder="you@email.com"></div>'
+'<div><label>Focus</label><select id="hok-sub-focus"><option>Whole human — all of it</option><option>AI + Tech</option><option>Fitness / Forge Body</option><option>Mind / Self Improvement</option><option>Business + Money</option><option>Dance / Stage</option></select></div>'
+'<div><label>Coach tone</label><select id="hok-sub-tone"><option>Gentle encouragement</option><option>Push me</option><option>Wisdom</option></select></div>'
+'<div><label>Your goal</label><input id="hok-sub-goal" placeholder="e.g. get fit, build income"></div>'
+'<div><label>Biggest challenge</label><input id="hok-sub-challenge" placeholder="e.g. consistency"></div>'
+'</div>'
+'<div class="hok-sub-consent"><input type="checkbox" id="hok-sub-consent"><label for="hok-sub-consent">Yes — subscribe me FREE ($0) to The Monday House Letter. I agree House of Kong may email me weekly and use my answers only to personalise my letter. Unsubscribe anytime.</label></div>'
+'<button class="hok-sub-btn" id="hok-sub-btn">SUBSCRIBE — $0 FREE<small>Zero dollars · No card required · Opens your email to confirm</small></button>'
+'<p class="hok-sub-msg" id="hok-sub-msg"></p>'
+'<p class="hok-sub-note">House of Kong · By Neal Lloyd · Free House open forever 👑</p>'
+'</div></div>';
function place(){
  var doors=document.getElementById('hok-tier-doors');
  if(doors&&doors.parentNode){doors.parentNode.insertBefore(s,doors.nextSibling);return;}
  document.body.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();
document.addEventListener('click',function(e){
  if(!e.target.closest||!e.target.closest('#hok-sub-btn'))return;
  var v=function(id){var el=document.getElementById(id);return el?el.value.trim():'';};
  var msg=document.getElementById('hok-sub-msg');
  var email=v('hok-sub-email');
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){msg.textContent='Please add a valid email so your letter can reach you.';return;}
  if(!document.getElementById('hok-sub-consent').checked){msg.textContent='Please tick the consent box — it is FREE ($0), promise.';return;}
  var body='SUBSCRIBE ME — $0 FREE to The Monday House Letter\n\n'
    +'Name: '+v('hok-sub-name')+'\nEmail: '+email+'\nFocus: '+v('hok-sub-focus')
    +'\nCoach tone: '+v('hok-sub-tone')+'\nGoal: '+v('hok-sub-goal')
    +'\nBiggest challenge: '+v('hok-sub-challenge')
    +'\nSource: '+location.hostname+'\nConsent: Yes, FREE ($0) weekly Monday House Letter, personalise my letter, unsubscribe anytime.';
  msg.textContent='Opening your email — just hit Send and you are in 👑 $0 FREE.';
  location.href='mailto:0houseofkong0@gmail.com?subject='+encodeURIComponent('SUBSCRIBE $0 FREE — Monday House Letter')+'&body='+encodeURIComponent(body);
});
})();
