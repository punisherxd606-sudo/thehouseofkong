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
+'<div id="hok-beehiiv-form" style="min-height:90px"></div>'
+'<p class="hok-sub-note">One tap, $0 FREE. Check your inbox to confirm — that protects you from spam sign-ups.</p>'
+'<p class="hok-sub-note">House of Kong · By Neal Lloyd · Free House open forever 👑</p>'
+'</div></div>';
function place(){
  var doors=document.getElementById('hok-tier-doors');
  if(doors&&doors.parentNode){doors.parentNode.insertBefore(s,doors.nextSibling);return;}
  document.body.appendChild(s);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();
var bf=document.createElement('script');bf.async=true;bf.src='https://subscribe-forms.beehiiv.com/v3/loader.js';bf.setAttribute('data-beehiiv-form','3486a4c4-e7d6-4ade-a6c7-c1a24285fd98');
function mountBeehiiv(){var c=document.getElementById('hok-beehiiv-form');if(c&&!c.dataset.mounted){c.dataset.mounted='1';c.appendChild(bf);}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountBeehiiv);else mountBeehiiv();setTimeout(mountBeehiiv,800);
})();
