/* Kong Buddy v8.2 hosted loader build - generated 2026-12-16 from kong-buddy-v8-widget.html */
(function(){
var s=document.createElement("style");s.textContent="\n  /* \u2500\u2500\u2500 Base \u2500\u2500\u2500 */\n  .emd-fab-wrap {\n    position: fixed;\n    bottom: 140px;\n    left: 24px;\n    z-index: 9999;\n    font-family: 'Segoe UI', system-ui, sans-serif;\n    display: flex;\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 12px;\n  }\n\n  /* v7.1: while the chat panel is open, Outer Realms drops below the Buddy (9998, below 9999). body.hok-buddy-open #outer-realms is more specific than #outer-realms alone, so it wins while the class is present; Outer Realms returns to the top when the panel closes. Harmless on pages without #outer-realms. */\n  body.hok-buddy-open #outer-realms { z-index: 9998 !important; }\n\n  /* \u2500\u2500\u2500 Main Gorilla Button (128px) \u2500\u2500\u2500 */\n  .emd-fab {\n    width: 96px;\n    height: 96px;\n    border-radius: 50%;\n    border: 3px solid #f59e0b;\n    background: linear-gradient(145deg, #1a1a2e, #0f0f1a);\n    cursor: pointer;\n    box-shadow: 0 4px 20px rgba(245, 158, 11, 0.4), 0 0 0 2px rgba(0, 212, 255, 0.1);\n    overflow: hidden;\n    padding: 0;\n    transition: transform 0.3s ease, box-shadow 0.3s ease;\n    position: relative;\n    z-index: 10001;\n    -webkit-tap-highlight-color: transparent;\n  }\n  .emd-fab img {\n    width: 100%;\n    height: 100%;\n    object-fit: cover;\n    border-radius: 50%;\n    transition: filter 0.3s ease;\n    pointer-events: none;\n  }\n  .emd-fab:hover,\n  .emd-fab:active,\n  .emd-fab.active {\n    transform: scale(1.12);\n    box-shadow:\n      0 6px 30px rgba(245, 158, 11, 0.6),\n      0 0 20px rgba(251, 191, 36, 0.4),\n      inset 0 0 12px rgba(245, 158, 11, 0.2);\n    animation: emd-wobble 0.6s ease-in-out;\n  }\n  .emd-fab:hover img,\n  .emd-fab:active img,\n  .emd-fab.active img {\n    filter: brightness(1.3) saturate(1.2);\n  }\n  @keyframes emd-wobble {\n    0%, 100% { transform: rotate(0deg) scale(1.12); }\n    15%  { transform: rotate(-8deg) scale(1.12); }\n    30%  { transform: rotate(6deg) scale(1.12); }\n    45%  { transform: rotate(-5deg) scale(1.12); }\n    60%  { transform: rotate(3deg) scale(1.12); }\n    75%  { transform: rotate(-2deg) scale(1.12); }\n    90%  { transform: rotate(1deg) scale(1.12); }\n  }\n\n  /* \u2500\u2500\u2500 Menu Panel \u2500\u2500\u2500 */\n  .emd-fab-menu {\n    position: absolute;\n    bottom: 110px;\n    left: 0;\n    background: #0a0e17;\n    border: 1px solid #1e293b;\n    border-radius: 16px;\n    padding: 10px;\n    display: none;\n    flex-direction: column;\n    gap: 6px;\n    box-shadow: 0 20px 60px rgba(0,0,0,0.5);\n    min-width: 190px;\n    z-index: 10000;\n    animation: emd-menuIn 0.25s ease both;\n  }\n  .emd-fab-menu.open { display: flex; }\n  @keyframes emd-menuIn {\n    from { opacity: 0; transform: translateY(12px) scale(0.95); }\n    to   { opacity: 1; transform: translateY(0) scale(1); }\n  }\n  .emd-menu-item {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    padding: 10px 14px;\n    border-radius: 10px;\n    background: #0f172a;\n    border: 1px solid #1e293b;\n    color: #e2e8f0;\n    font-size: 14px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.2s ease;\n    text-decoration: none;\n    width: 100%;\n    box-sizing: border-box;\n  }\n  .emd-menu-item:hover,\n  .emd-menu-item:active {\n    background: #1e293b;\n    border-color: #00d4ff;\n    color: #00d4ff;\n  }\n  .emd-menu-item svg {\n    width: 20px;\n    height: 20px;\n    flex-shrink: 0;\n    stroke: currentColor;\n    fill: none;\n    stroke-width: 2;\n    stroke-linecap: round;\n    stroke-linejoin: round;\n  }\n\n  /* \u2500\u2500\u2500 Chat Panel \u2500\u2500\u2500 */\n  .emd-chat-panel {\n    position: fixed;\n    bottom: 200px;\n    left: 24px;\n    width: 420px;\n    max-height: 650px;\n    background: #0a0e17;\n    border: 1px solid #1e293b;\n    border-radius: 16px;\n    overflow: hidden;\n    display: none;\n    flex-direction: column;\n    box-shadow: 0 20px 60px rgba(0,0,0,0.5);\n    z-index: 999999;\n  }\n  .emd-chat-panel.open { display: flex; }\n  .emd-chat-header {\n    background: linear-gradient(90deg, #0f172a, #1e293b);\n    padding: 16px 20px;\n    border-bottom: 1px solid #1e293b;\n    display: flex;\n    align-items: flex-start;\n    justify-content: space-between;\n    gap: 12px;\n  }\n  .emd-chat-header-left {\n    display: flex;\n    align-items: center;\n    gap: 12px;\n    flex: 1;\n  }\n  .emd-chat-header-left div { display: flex; flex-direction: column; }\n  .emd-chat-header .emd-header-img {\n    width: 36px; height: 36px; border-radius: 50%;\n    border: 2px solid #f59e0b; object-fit: cover;\n  }\n  .emd-chat-header h3 { margin: 0; color: #00d4ff; font-size: 15px; }\n  .emd-chat-header p { margin: 2px 0 0; color: #94a3b8; font-size: 11px; }\n  .emd-chat-messages {\n    flex: 1; overflow-y: auto; padding: 16px;\n    display: flex; flex-direction: column; gap: 12px;\n    max-height: 450px;\n  }\n  .emd-msg {\n    max-width: 85%; padding: 12px 16px; border-radius: 12px;\n    font-size: 13px; line-height: 1.5; animation: emd-fadeIn 0.3s ease;\n  }\n  @keyframes emd-fadeIn {\n    from { opacity: 0; transform: translateY(8px); }\n    to   { opacity: 1; transform: translateY(0); }\n  }\n  .emd-msg.bot {\n    background: #111827; color: #e2e8f0; align-self: flex-start;\n    border-bottom-left-radius: 4px;\n  }\n  .emd-msg.user {\n    background: linear-gradient(135deg, #00d4ff, #0099cc);\n    color: white; align-self: flex-end; border-bottom-right-radius: 4px;\n  }\n  .emd-msg.bot a { color: #00d4ff; text-decoration: none; font-weight: 600; }\n  .emd-msg.bot a:hover { text-decoration: underline; }\n  .emd-chat-input-area {\n    padding: 12px 16px; border-top: 1px solid #1e293b;\n    display: flex; gap: 8px; background: #0f172a;\n  }\n  .emd-chat-input {\n    flex: 1; background: #1e293b; border: 1px solid #334155;\n    border-radius: 8px; padding: 10px 14px; color: #e2e8f0;\n    font-size: 13px; outline: none;\n  }\n  .emd-chat-input:focus { border-color: #00d4ff; }\n  .emd-chat-send {\n    background: #00d4ff; border: none; border-radius: 8px;\n    color: #0a0e17; padding: 0 16px; font-weight: 600;\n    cursor: pointer; font-size: 13px;\n  }\n  .emd-chat-send:hover { opacity: 0.9; }\n\n  .emd-suggestion {\n    display: inline-block; background: #1e293b; border: 1px solid #334155;\n    color: #94a3b8; padding: 5px 12px; border-radius: 12px;\n    font-size: 11px; margin: 3px; cursor: pointer; transition: all 0.2s;\n  }\n  .emd-suggestion:hover { border-color: #00d4ff; color: #00d4ff; background: #0f172a; }\n\n  .emd-article-card {\n    background: #0f172a; border: 1px solid #1e293b;\n    border-radius: 8px; padding: 10px; margin: 6px 0;\n    transition: border-color 0.2s;\n  }\n  .emd-article-card:hover { border-color: #00d4ff; }\n  .emd-article-card strong { color: #00d4ff; font-size: 12px; }\n  .emd-article-card span {\n    color: #94a3b8; font-size: 11px; display: block; margin-top: 4px;\n  }\n\n  .emd-label-chip {\n    display: inline-block; background: linear-gradient(135deg, #f59e0b20, #f59e0b10);\n    border: 1px solid #f59e0b40; color: #fbbf24;\n    padding: 4px 10px; border-radius: 12px;\n    font-size: 11px; margin: 2px; cursor: pointer; transition: all 0.2s;\n    font-weight: 600;\n  }\n  .emd-label-chip:hover { border-color: #fbbf24; background: #f59e0b30; }\n\n  .emd-label-rank {\n    display: flex; align-items: center; justify-content: space-between;\n    padding: 6px 10px; border-radius: 6px; background: #0f172a;\n    border: 1px solid #1e293b; margin: 3px 0; font-size: 12px;\n  }\n  .emd-label-rank span:first-child { color: #e2e8f0; }\n  .emd-label-rank span:last-child { color: #fbbf24; font-weight: 700; }\n\n  .emd-chat-close {\n    background: none; border: none; color: #94a3b8;\n    font-size: 24px; cursor: pointer; width: 36px; height: 36px;\n    display: flex; align-items: center; justify-content: center;\n    border-radius: 8px; transition: all 0.2s; margin-left: auto;\n  }\n  .emd-chat-close:hover {\n    color: #e2e8f0; background: rgba(245, 158, 11, 0.1);\n  }\n\n  /* \u2500\u2500\u2500 Audio Bar \u2500\u2500\u2500 */\n  .emd-audio-bar {\n    position: fixed; bottom: 0; left: 0; right: 0;\n    background: linear-gradient(180deg, #0f172a, #0a0e17);\n    border-top: 1px solid #1e293b; padding: 12px 20px 12px 20px;\n    display: flex; align-items: center; gap: 16px;\n    z-index: 9999999; transform: translateY(calc(100% + 200px));\n    transition: transform 0.3s ease;\n    padding-bottom: calc(12px + env(safe-area-inset-bottom));\n    font-family: 'Segoe UI', system-ui, sans-serif;\n  }\n  .emd-audio-bar.active { transform: translateY(0); }\n  .emd-audio-btn {\n    width: 44px; height: 44px; border-radius: 50%;\n    background: linear-gradient(135deg, #00d4ff, #0099cc);\n    border: none; color: #0a0e17; font-size: 13px;\n    cursor: pointer; display: flex; align-items: center;\n    justify-content: center; flex-shrink: 0;\n    transition: transform 0.2s;\n  }\n  .emd-audio-btn:hover { transform: scale(1.1); }\n  .emd-audio-info { flex: 1; min-width: 0; }\n  .emd-audio-info strong {\n    color: #00d4ff; font-size: 13px; display: block;\n    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;\n  }\n  .emd-audio-info span { color: #94a3b8; font-size: 11px; }\n  .emd-audio-progress {\n    flex: 2; height: 4px; background: #1e293b;\n    border-radius: 2px; overflow: hidden; cursor: pointer; position: relative;\n  }\n  .emd-audio-progress-fill {\n    height: 100%; background: linear-gradient(90deg, #00d4ff, #0099cc);\n    width: 0%; transition: width 0.3s; border-radius: 2px;\n  }\n  .emd-audio-speed {\n    background: #1e293b; border: 1px solid #334155; color: #e2e8f0;\n    padding: 6px 10px; border-radius: 6px; font-size: 12px;\n    cursor: pointer; outline: none;\n  }\n  .emd-voice-select {\n    background: #1e293b; border: 1px solid #334155; color: #e2e8f0;\n    padding: 4px 8px; border-radius: 6px; font-size: 11px;\n    outline: none; max-width: 140px;\n  }\n  .emd-audio-close {\n    background: none; border: none; color: #94a3b8;\n    font-size: 20px; cursor: pointer; padding: 4px; line-height: 1;\n  }\n  .emd-audio-close:hover { color: #e2e8f0; }\n\n  .emd-listen-btn {\n    display: inline-flex; align-items: center; gap: 8px;\n    background: linear-gradient(180deg, #0f172a, #0a0e17);\n    border: 1px solid #1e293b;\n    color: #00d4ff;\n    padding: 10px 20px; border-radius: 8px; font-size: 14px;\n    font-weight: 600; cursor: pointer; margin: 16px 0;\n    transition: all 0.2s ease; text-decoration: none;\n    font-family: 'Segoe UI', system-ui, sans-serif;\n    box-shadow: 0 4px 15px rgba(0,0,0,0.3);\n  }\n  .emd-listen-btn:hover {\n    background: linear-gradient(180deg, #1e293b, #0f172a);\n    border-color: #00d4ff;\n    color: #00d4ff;\n    box-shadow: 0 4px 20px rgba(0, 212, 255, 0.15);\n  }\n  .emd-listen-btn.playing {\n    background: linear-gradient(135deg, #00d4ff, #0099cc);\n    color: #0a0e17; border-color: #00d4ff;\n    box-shadow: 0 0 15px rgba(0, 212, 255, 0.5);\n  }\n\n  /* \u2500\u2500\u2500 Mobile \u2500\u2500\u2500 */\n  @media (max-width: 640px) {\n    .emd-fab-wrap { bottom: 40px; left: 16px; }\n    .emd-fab { width: 84px; height: 84px; }\n    .emd-fab-menu { bottom: 98px; left: 0; min-width: 170px; }\n    .emd-chat-panel {\n      width: calc(100vw - 32px); left: 16px; right: 16px; bottom: 100px;\n      max-height: calc(100vh - 120px);\n    }\n    .emd-chat-messages {\n      max-height: calc(100vh - 240px);\n    }\n    .emd-audio-bar { bottom: 0; transform: translateY(calc(100% + 200px)); padding: 10px 12px calc(10px + env(safe-area-inset-bottom)) 12px; gap: 10px; }\n    .emd-audio-info { display: none; }\n    .emd-voice-select { max-width: 100px; }\n  }\n\n  /* --- v7: quiz options + mini buttons --- */\n  .emd-quiz-opt{display:block;width:100%;text-align:left;background:#1c1a17;border:1px solid #334155;border-radius:10px;padding:9px 12px;cursor:pointer;color:#e2e8f0;font-family:inherit;font-size:12px;line-height:1.45;margin:6px 0}\n  .emd-quiz-opt:hover{border-color:#00d4ff;background:#0f172a}\n  .emd-mini-btn{background:none;border:1px solid #00d4ff;color:#00d4ff;border-radius:999px;padding:.35em 1em;font-size:12px;cursor:pointer;font-family:inherit}\n  .emd-mini-btn:hover{background:#00d4ff;color:#0f172a}\n@media(max-width:640px){.emd-chat-panel{width:calc(100vw - 24px)!important;left:12px!important;right:12px!important;bottom:calc(236px + env(safe-area-inset-bottom))!important;max-height:min(62dvh,calc(100dvh - 260px))!important}.emd-fab-menu{max-height:52dvh;overflow-y:auto}}\n";document.head.appendChild(s);
var d=document.createElement("div");d.innerHTML="<div class='emd-fab-wrap'>\n<button aria-label='Open menu' class='emd-fab' id='emdFabBtn' onclick='emdToggleMenu()' title='Kong Buddy'>\n<img alt='Kong Buddy' src='https://drive.google.com/thumbnail?id=11tivSSmFmnsWu25QE5RovFW1ANXB75oA&sz=w512'/>\n</button>\n<div class='emd-fab-menu' id='emdFabMenu'>\n<a class='emd-menu-item' href='https://projectdlab.blogspot.com/' id='emdHomeLink'>\n<svg viewBox='0 0 24 24'><path d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'></path><polyline points='9 22 9 12 15 12 15 22'></polyline></svg>\n<span>Home</span>\n</a>\n<button class='emd-menu-item' onclick='emdToggleChat()' style='background:none;border:none;padding:10px 14px;margin:0;display:flex;width:100%;text-align:left;'>\n<svg viewBox='0 0 24 24'><path d='M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z'></path></svg>\n<span>Kong Buddy</span>\n</button>\n<button class='emd-menu-item' onclick='emdToggleAudio()' style='background:none;border:none;padding:10px 14px;margin:0;display:flex;width:100%;text-align:left;'>\n<svg viewBox='0 0 24 24'><polygon points='11 5 6 9 2 9 2 15 6 15 11 19 11 5'></polygon><path d='M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07'></path></svg>\n<span>Audio Player</span>\n</button>\n</div>\n</div>\n\n<div class='emd-chat-panel' id='emdChatPanel'>\n<div class='emd-chat-header'>\n<div class='emd-chat-header-left'>\n<img alt='Bot' class='emd-header-img' src='https://drive.google.com/thumbnail?id=11tivSSmFmnsWu25QE5RovFW1ANXB75oA&sz=w512'/>\n<div>\n<h3>Kong Buddy</h3>\n<p id='emdChatSubtitle'>Project D Lab Research Assistant</p>\n</div>\n</div>\n<button aria-label='Close chat' class='emd-chat-close' onclick='emdToggleChat()'>\u00d7</button>\n</div>\n<div class='emd-chat-messages' id='emdChatMessages'></div>\n<div class='emd-chat-input-area'>\n<input class='emd-chat-input' id='emdChatInput' onkeypress='if(event.key==='Enter')emdSendMessage()' placeholder='Ask anything\u2026' type='text'/>\n<button class='emd-chat-send' onclick='emdSendMessage()'>Send</button>\n</div>\n</div>\n\n<div class='emd-audio-bar' id='emdAudioBar'>\n<button class='emd-audio-btn' id='emdAudioPlayBtn' onclick='emdTogglePlay()'>\u25b6</button>\n<div class='emd-audio-info'>\n<strong id='emdAudioTitle'>Select an article to listen</strong>\n<span id='emdAudioTime'>0:00 / 0:00</span>\n</div>\n<div class='emd-audio-progress' onclick='emdSeek(event)'>\n<div class='emd-audio-progress-fill' id='emdAudioProgress'></div>\n</div>\n<select class='emd-audio-speed' onchange='emdChangeSpeed(this.value)'>\n<option value='0.5'>0.5x</option>\n<option selected='selected' value='1'>1x</option>\n<option value='1.5'>1.5x</option>\n<option value='2'>2x</option>\n</select>\n<select class='emd-voice-select' id='emdVoiceSelect' onchange='emdChangeVoice(this.value)'>\n<option value=''>Default Voice</option>\n</select>\n<button aria-label='Close audio' class='emd-audio-close' onclick='emdToggleAudio()'>\u00d7</button>\n</div>";while(d.firstChild)document.body.appendChild(d.firstChild);


  /* ═══════════════════════════════════════════════════════════════
     HOUSE OF KONG — Kong Buddy v7.3 — RSS + Knowledge Base + Personal + Read-Next + Trophy Picks + Mini Quiz
     ═══════════════════════════════════════════════════════════════ */

  // ─── State ───
  let emdArticles = [];
  let emdLabels = {};
  let emdTopLabels = [];
  let emdRSSLoaded = false;

  let emdCurrentUtterance = null;
  let emdCurrentText = '';
  let emdIsPlaying = false;
  let emdAudioTitle = 'Select an article to listen';
  let emdAudioProgressInterval = null;
  let emdAudioStartTime = 0;
  let emdAudioDuration = 0;

  // ═══════════════════════════════════════════════════════════════
  //  ROOMS — blog-aware: the same code runs on all three blogs.
  //  detectRoom reads the hostname, so the welcome, the feed, the
  //  Home link and the chat subtitle name the right room. The
  //  knowledge base below stays House-wide and identical everywhere.
  // ═══════════════════════════════════════════════════════════════
  var KONG_ROOMS = {
    emdexter:    { name: "EMDEXTER",        base: "https://emdexter.blogspot.com",        feed: "https://emdexter.blogspot.com/feeds/posts/default",        match: "emdexter.blogspot.com" },
    projectdlab: { name: "Project D Lab",   base: "https://projectdlab.blogspot.com",     feed: "https://projectdlab.blogspot.com/feeds/posts/default",     match: "projectdlab.blogspot.com" },
    danceknight: { name: "DanceKnightPrime", base: "https://danceknightprime.blogspot.com", feed: "https://danceknightprime.blogspot.com/feeds/posts/default", match: "danceknightprime.blogspot.com" }
  };
  function emdDetectRoom() {
    var host = (window.location.hostname || "").toLowerCase();
    for (var k in KONG_ROOMS) { if (host.indexOf(KONG_ROOMS[k].match) !== -1) return k; }
    return "projectdlab";
  }
  function emdRoom() { return KONG_ROOMS[emdDetectRoom()]; }
  // Link prefixes: ROOM: = this blog, PDL:/EMD:/DKP: = a named room, else absolute.
  function emdResolveLink(u) {
    if (!u) return null;
    if (u.indexOf("ROOM:") === 0) return emdRoom().base + u.slice(5);
    if (u.indexOf("PDL:") === 0) return KONG_ROOMS.projectdlab.base + u.slice(4);
    if (u.indexOf("EMD:") === 0) return KONG_ROOMS.emdexter.base + u.slice(4);
    if (u.indexOf("DKP:") === 0) return KONG_ROOMS.danceknight.base + u.slice(4);
    return u;
  }

  // ═══════════════════════════════════════════════════════════════
  //  KONG_KNOWLEDGE — the platform, in the Buddy's own words.
  //  k = keywords/phrases (lowercase; a phrase scores 2, a word 1).
  //  a = short plain answer, House voice. u = link (see prefixes).
  //  The Buddy scores these FIRST and only falls back to the RSS
  //  article search when nothing matches.
  // ═══════════════════════════════════════════════════════════════
  var KONG_KNOWLEDGE = [
    { k: ["three rooms", "the house", "house of kong", "what is the house", "rooms"], a: "The House of Kong is three rooms under one roof. EMDEXTER is The Study \u2014 tech and business. Project D Lab is The Forge \u2014 mindset, fitness and training. DanceKnightPrime is The Stage \u2014 culture, dance and gaming.", u: "ROOM:/p/three-rooms-map.html" },
    { k: ["what is emdexter", "emdexter"], a: "EMDEXTER is The Study \u2014 tech, AI and business, written to make you sharper. Home of CEO Corner, What Happens Next and Patch Notes.", u: "EMD:/" },
    { k: ["what is project d lab", "project d lab", "projectdlab"], a: "Project D Lab is The Forge \u2014 mindset, fitness and training, written to make you stronger. Home of the Forge, the Intimacy Corner and the Crooked Crown.", u: "PDL:/" },
    { k: ["what is danceknightprime", "danceknightprime", "danceknight"], a: "DanceKnightPrime is The Stage \u2014 culture, dance, gaming and the world, written to make you louder. Home of Four Empires and FILE NO.", u: "DKP:/" },
    { k: ["where do i start", "start here", "new here", "first time", "just arrived", "getting started", "begin your journey"], a: "Start at Begin Your Journey Here \u2014 it walks you through the House in order, room by room, so you know where everything lives before you go exploring.", u: "ROOM:/p/begin-your-journey-here.html" },
    { k: ["find your room", "quiz", "which room", "where do i belong", "room quiz", "which room am i"], a: "Take the Find Your Room quiz \u2014 six quick questions, and it points you at the room that fits where you are right now.", u: "ROOM:/p/find-your-room.html" },
    { k: ["three rooms map", "map", "map of the house"], a: "The Three Rooms Map shows the whole House at a glance \u2014 the three rooms, what lives in each, and a red YOU ARE HERE badge for the room you are standing in.", u: "ROOM:/p/three-rooms-map.html" },
    { k: ["forge", "what is the forge", "the forge"], a: "The Forge is Project D Lab\u2019s training pillar: Kong Training, Kong Nutrition and Kong Combat. Phased plans unlock as your reading streak grows, drills rotate weekly, and a new plan lands every month.", u: "PDL:/p/kong-training.html" },
    { k: ["kong training", "training", "workout plan", "training plan", "workouts", "training programme"], a: "Kong Training is the Forge\u2019s training room \u2014 Start Here, Build, Cut and Shredded programmes, plus Recovery. Phase 1 is open to everyone; later phases unlock with your streak.", u: "PDL:/p/kong-training.html" },
    { k: ["kong nutrition", "nutrition", "meal plan", "meal plans", "food", "eating", "diet"], a: "Kong Nutrition is the Forge\u2019s food room \u2014 meal plans for bulking, cutting and maintenance, the ten Kong Food Rules, supplements and pre-workout picks.", u: "PDL:/p/kong-nutrition.html" },
    { k: ["kong combat", "combat", "self defence", "self defense", "fighting", "combat readiness"], a: "Kong Combat is the Forge\u2019s readiness room \u2014 basics, seven real situations, sparring and what to do after an incident. Defensive and lawful only: avoid first, run first.", u: "PDL:/p/kong-combat_01261028937.html" },
    { k: ["start here", "training start", "kong training start", "first week"], a: "Kong Training \u2014 Start Here is where the Forge begins: the first week, the rules, and how the phases unlock as your streak grows.", u: "PDL:/p/kong-training-start.html" },
    { k: ["build", "training build", "build muscle", "muscle building"], a: "Kong Training \u2014 Build is the muscle programme \u2014 the Big Four lifts and steady progression, including training around your cycle.", u: "PDL:/p/kong-training-build.html" },
    { k: ["training cut", "cut programme", "fat loss", "lose fat"], a: "Kong Training \u2014 Cut is the fat-loss programme \u2014 keep the muscle, lose the fat, with a calorie floor of 1,200 for women and 1,500 for men.", u: "PDL:/p/kong-training-cut.html" },
    { k: ["shredded", "get shredded", "training shredded"], a: "Kong Training \u2014 Shredded is the final phase \u2014 the last push to visible leanness, once Build and Cut are done.", u: "PDL:/p/kong-training-shredded.html" },
    { k: ["bulking", "bulk", "bulking meal plan"], a: "Kong Nutrition \u2014 Bulking is the mass-gain meal plan \u2014 worked for an 80 kg man and a 65 kg woman, with the portions to match.", u: "PDL:/p/kong-nutrition-bulking.html" },
    { k: ["cutting", "nutrition cutting", "cut meal plan"], a: "Kong Nutrition \u2014 Cutting is the fat-loss meal plan \u2014 same food, smaller plate, with the iron and protein kept high.", u: "PDL:/p/kong-nutrition-cutting.html" },
    { k: ["maintenance", "maintain weight", "maintenance meal plan"], a: "Kong Nutrition \u2014 Maintenance is the stay-where-you-are meal plan \u2014 the one you live on between Build and Cut.", u: "PDL:/p/kong-nutrition-maintenance.html" },
    { k: ["food rules", "kong food rules", "ten food rules"], a: "The Ten Kong Food Rules are the Forge\u2019s eating code \u2014 including the iron rule: 18 mg a day for women, 8 mg for men.", u: "PDL:/p/kong-nutrition-food-rules.html" },
    { k: ["combat basics", "basics", "stance", "footwork", "guard", "punch", "kick"], a: "Kong Combat \u2014 Basics teaches the six foundations: stance, footwork, guard, punch, kick and breathing \u2014 practised slow, until they stop feeling like instructions.", u: "PDL:/p/kong-combat-basics.html" },
    { k: ["situations", "combat situations", "grab", "choke", "ground", "self defence situations"], a: "Kong Combat \u2014 Situations walks seven real situations \u2014 grab, choke, ground, home, street, being followed, grabbed from behind \u2014 in one order: avoid, de-escalate, run, and only then the physical answer.", u: "PDL:/p/kong-combat-situations.html" },
    { k: ["forge resources", "printable", "printables", "printable tools", "workout log", "meal planner"], a: "Forge Resources is the Forge Library \u2014 75 free guides available \u2014 workout logs, meal planners, the Strength Standard card and a pocket self-defence card, all with the House masthead.", u: "PDL:/p/forge-resources.html" },
    { k: ["recovery", "rest day", "deload", "recover", "rest and recovery"], a: "Kong Training \u2014 Recovery is the rest room \u2014 sleep, deloads and coming back stronger. Rest is training.", u: "PDL:/p/kong-training-recovery.html" },
    { k: ["supplements", "supplement", "creatine", "protein powder", "whey"], a: "Kong Nutrition \u2014 Supplements is the honest guide to what works \u2014 creatine, protein and the rest, with what to skip.", u: "PDL:/p/kong-nutrition-supplements.html" },
    { k: ["sparring", "spar", "first sparring", "boxing", "muay thai", "bjj", "gym", "how to pick a gym"], a: "Kong Combat \u2014 Sparring is your first session on the mat \u2014 etiquette, gear, how to pick a gym, and an honest look at boxing, Muay Thai, BJJ and wrestling.", u: "PDL:/p/kong-combat-sparring.html" },
    { k: ["after an incident", "after a fight", "what to do after", "incident", "attacked", "assaulted"], a: "Kong Combat \u2014 After an Incident is the hour after \u2014 safety first, call 000, write it down, see a doctor, and get legal advice before a formal statement.", u: "PDL:/p/kong-combat-after-incident.html" },
    { k: ["forge log", "log my training", "log a session", "training log", "log it"], a: "The Forge Log is the notebook that remembers \u2014 log today\u2019s session and the day counts toward your King\u2019s Streak, which is what opens the Forge\u2019s later phases.", u: "PDL:/p/forge-log.html" },
    { k: ["pre workout", "pre-workout", "preworkout"], a: "Kong Nutrition \u2014 Pre-Workout rates five picks by price per serve \u2014 Bulk Nutrients 101 leads at $1.30 a serve \u2014 with a December 2026 review stamp.", u: "PDL:/p/kong-nutrition-pre-workout.html" },
    { k: ["trophy room", "trophies", "best posts", "crown jewel", "kings card", "queens card", "trophy"], a: "The Trophy Room is the House\u2019s wall of hand-picked best posts. Crown Jewel is the rarest \u2014 one a month at most. Kings Card is one of the week\u2019s best. Queens Card is noted as worth your time. Readers get crowned there too.", u: "ROOM:/p/trophy-room.html" },
    { k: ["my court", "save a post", "save post", "saved posts", "my saved", "bookmark", "how do i save", "save this post"], a: "Tap the \u265B Save button on any post and it waits in My Court \u2014 your own shelf, on this blog. It lives in your browser only, so it stays on the device you saved it on.", u: "ROOM:/p/my-court.html" },
    { k: ["streak", "king's streak", "kings streak", "how does the streak work", "daily streak", "reading streak"], a: "The King\u2019s Streak counts a day every time you read a post or log a session in the Forge. Read daily to keep it alive \u2014 miss a day and it resets, unless a Streak Freeze covers you.", u: "PDL:/p/forge-log.html" },
    { k: ["rank", "ranks", "squire", "knight", "silverback", "kong rank", "what rank", "levels", "how do i rank up"], a: "Ranks run on your streak: Squire at 7 days, Knight at 30, Silverback at 100, Kong at 365. Each rank opens more of the House \u2014 calculators at Squire, the Ledger at Knight, the Lock-In at Silverback.", u: "PDL:/p/kong-strength-standard.html" },
    { k: ["ledger", "king's ledger", "kings ledger"], a: "The King\u2019s Ledger is the long view \u2014 your weeks stack up into a record of what you actually did, not what you planned. It opens at Knight, 30 days on the streak.", u: "PDL:/p/the-kings-ledger.html" },
    { k: ["lock in", "lock-in", "30 day challenge", "challenge", "great lock in"], a: "The Great Lock-In is a 30-day challenge \u2014 one focused month, logged daily and judged by hand. It opens at Silverback, 100 days on the streak.", u: "PDL:/p/the-great-lock-in-30-day-challenge.html" },
    { k: ["calculator", "calculators", "strength standard", "tdee", "strength calculator", "how strong am i"], a: "The Strength Standard calculators tell you where you stand \u2014 strength standards and your daily energy needs (TDEE). They open at Squire, 7 days on the streak.", u: "PDL:/p/kong-strength-standard.html" },
    { k: ["ceo corner", "ceo", "amodei", "zuckerberg"], a: "CEO Corner is EMDEXTER\u2019s ringside series \u2014 Amodei versus Zuckerberg, ten communiques, with a referee scoring both corners. Eight of ten are live now.", u: "EMD:/p/ceo-corner.html" },
    { k: ["intimacy corner", "intimacy", "sexual health", "relationships", "sex"], a: "The Intimacy Corner is Project D Lab\u2019s premier series \u2014 sexual health told story-first through a modern man and a modern woman, funny and honest, with a study behind every claim.", u: "PDL:/p/the-intimacy-corner.html" },
    { k: ["what happens next", "whn"], a: "What Happens Next is EMDEXTER\u2019s series on what\u2019s coming \u2014 AI, tech and the world after, with the evidence shown for every claim.", u: "EMD:/p/what-happens-next.html" },
    { k: ["four empires", "empires"], a: "Four Empires is DanceKnightPrime\u2019s big-picture series \u2014 the forces shaping the world, told with receipts.", u: "DKP:/p/four-empires.html" },
    { k: ["self improvement corner", "self improvement"], a: "Self Improvement Corner is Project D Lab\u2019s evidence-led series \u2014 sleep, focus and habits, with named studies behind the claims.", u: "https://projectdlab.blogspot.com/search/label/SELF%20IMPROVEMENT%20CORNER" },
    { k: ["crooked crown", "the crooked crown"], a: "The Crooked Crown is Project D Lab\u2019s tongue-in-cheek corner \u2014 humour and reflection, no sourcing, no straight face.", u: "PDL:/p/crooked-crown.html" },
    { k: ["patch notes"], a: "Patch Notes is EMDEXTER\u2019s tongue-in-cheek changelog \u2014 what changed in the House, told with a wink.", u: "EMD:/p/patch-notes.html" },
    { k: ["file no", "unnecessary", "file number"], a: "FILE NO. is DanceKnightPrime\u2019s corner \u2014 the unnecessary, filed anyway.", u: "DKP:/p/unnecessary.html" },
    { k: ["ai in practice", "ai application", "applied ai", "ai corner"], a: "AI in Practice is EMDEXTER\u2019s applied-AI room \u2014 better system prompts instead of fine-tuning, coding assistants head to head, and the solo builder\u2019s stack.", u: "EMD:/p/ai-application.html" },
    { k: ["readers", "get featured", "reader form", "crowned", "become a reader", "join the wall", "reader stories"], a: "Readers get crowned in the Trophy Room \u2014 tell the House your story through the readers\u2019 form and you could join the wall.", u: "https://docs.google.com/forms/d/e/1FAIpQLSf--EwImKKzqDbTNT9Sv9IhYDpM93dzGDNBtoQVNSRVnInmmg/viewform?usp=sharing&ouid=111779191203194673741" },
    { k: ["mission", "who is dk", "who is neal", "who runs this", "about the house", "dk", "neal lloyd"], a: "The House of Kong exists to help people find themselves \u2014 and a better version of themselves. It\u2019s run by DK, Neal Lloyd \u2014 the House is his, written by hand, post by post.", u: "https://punisherxd606-sudo.github.io/thehouseofkong/" }
    ,{ k: ["forge drops","forge drop","yellow frame","yellow posts","new forge posts","wednesday forge","saturday forge"], a: "Forge Drops are the Forge\u2019s twice-weekly catapult \u2014 batches of three every Wednesday and Saturday on Project D Lab, yellow-framed on the main screen so you can spot them instantly. Sleep, protein, push-ups and counting: sourced, by Neal Lloyd, each one pointing deeper into the House.", u: "https://projectdlab.blogspot.com/search/label/THE%20FORGE" },
    { k: ["money madness","green frame","green posts","money posts","superannuation","your super"], a: "Money Madness is EMDEXTER\u2019s money catapult \u2014 batches of three every Wednesday and Saturday, green-framed on the main screen. Super, saving, caps, HECS and index funds, figures checked against the ATO, Moneysmart and APRA. General education, not financial advice.", u: "https://emdexter.blogspot.com/search/label/MONEY%20MADNESS" },
    { k: ["when do new posts land","posting schedule","new posts when","batch days","wednesday and saturday"], a: "Forge Drops and Money Madness land in batches of three every Wednesday and Saturday \u2014 yellow frames in the Forge, green frames in the Study. Dee posts through the week as well, so there is always something new in the House.", u: "ROOM:/" },
    { k: ["forge library","75 guides","free guides forge","forge pdf","training guides"], a: "The Forge Library holds 75 free guides \u2014 training, nutrition, combat and mind & recovery, each a printable PDF with the method, the evidence and a checklist. Seventeen flagship guides are still to come.", u: "PDL:/p/forge-resources.html" },
    { k: ["study library","emdexter library","25 guides","free guides study","ai guides","money guides"], a: "The Study Library holds 25 free guides and sheets \u2014 AI, focus, money and career, from the Prompt Library to Your Super Sorted.", u: "EMD:/p/emdexter-resources.html" },
    { k: ["library","libraries","free pdf","pdf guides","download a guide"], a: "Two libraries, both free: 75 Forge guides on Project D Lab for body and combat, 25 Study guides and sheets on EMDEXTER for AI, focus, money and career. Take one, use it this week.", u: "ROOM:/p/begin-your-journey-here.html" },
    { k: ["recommended reading","reading path","what should i read","read next","12 reads","where to read first"], a: "Recommended Reading is a 12-read path in each room \u2014 Foundation, Deepening, Mastery. Start at Begin Your Journey, mark reads as you go, and I will keep pointing you at the next one.", u: "ROOM:/p/begin-your-journey-here.html#hok-syllabus" },
    { k: ["trophy pick","today's trophy","best post today","crown jewel today","what is crowned"], a: "The Trophy Room crowns the House\u2019s best \u2014 Crown Jewel rarest, then Kings Card and Queens Card. Open it for today\u2019s picks; ask me in chat and I will fetch the live pick too.", u: "ROOM:/p/trophy-room.html" },
    { k: ["kong university","university","universities","courses","study course","business course","ai course","crypto course","investing course"], a: "Kong University is coming \u2014 two campuses being built properly, no shortcuts. EMDEXTER: Business, AI, Cryptocurrency, Investing. Project D Lab: Self Development, Bodybuilding, Communication, Mental Health. Twelve-week courses at beginner, intermediate and expert, reward at the end. It opens when it is complete and proud, not before.", u: "EMD:/p/begin-your-journey-here.html" },
    { k: ["dance academy","academy","learn to dance","breaking course","popping","locking","house dance","krump"], a: "Kong Dance Academy is coming \u2014 five forms, breaking, popping, locking, house and krump, each a 12-week interactive course at beginner, intermediate and expert. Built complete before it opens. Meanwhile the Stage is warm.", u: "DKP:/p/begin-your-journey-here.html" },
    { k: ["self development course","bodybuilding course","communication course","mental health course"], a: "Those four live on the Project D Lab campus of Kong University \u2014 Self Development, Bodybuilding, Communication and Mental Health, 12 weeks each at three levels. Coming when complete; the Forge and its 75-guide Library are open now.", u: "PDL:/p/forge-resources.html" },
    { k: ["intimacy corner index","intimacy days","day 18","hormones series","testosterone therapy","menopause","mismatched desire"], a: "The Intimacy Corner index holds every day in order \u2014 Arc 1 foundations, Arc 2 hormones, Arc 3 desire. Story-first, funny and honest, a study behind every claim, doctor-first where it matters.", u: "PDL:/p/the-intimacy-corner.html" },
    { k: ["sentinel","kong sentinel","3d guide","gorilla guide"], a: "The Kong Sentinel is Dee\u2019s own 3D guide, separate from me. I am Kong Buddy \u2014 chat, streak, Court, read-next and Trophy picks. We share the House, not the job.", u: "ROOM:/" },
    { k: ["vault","open the vault","king stamp"], a: "The vault banners open the libraries \u2014 blue king-stamp in the Study for 25 guides and sheets, red in the Forge for 75 guides. Tap OPEN HERE under the header series.", u: "ROOM:/p/begin-your-journey-here.html" },
    { k: ["sleep","sleep better","recovery sleep","forge drop 01"], a: "Start with Forge Drop 01: Sleep \u2014 where training turns into strength. Five moves, named evidence, and the morning decision that sets up tonight.", u: "https://projectdlab.blogspot.com/search/label/THE%20FORGE" },
    { k: ["protein","how much protein","push ups","push-ups","calisthenics","handstand"], a: "The Forge Drops cover it sourced and practical \u2014 protein amounts, push-ups that build serious muscle, handstand gates, the only five calisthenics exercises you need. Yellow frames, Wednesday and Saturday.", u: "https://projectdlab.blogspot.com/search/label/THE%20FORGE" },
    { k: ["hecs","index funds","first 1000","first $1000","salary sacrifice","super caps","carry forward"], a: "Money Madness walks it plainly \u2014 your super as a second job, the $100-a-fortnight lever, caps and carry-forward, HECS, index funds without the sales pitch. Green frames, Wednesday and Saturday. General education, not advice.", u: "https://emdexter.blogspot.com/search/label/MONEY%20MADNESS" },
    { k: ["best version","mission of the house","why this house","purpose"], a: "The goal from the start: a visitor finds the best version of themselves. Every room, series, library and course in this House points that way \u2014 and links deeper in, never to a dead end.", u: "ROOM:/p/begin-your-journey-here.html" },
    { k: ["follow","threads","facebook","social","social media"], a: "Follow the House on Threads and Facebook for Dee\u2019s written posts between batches. The blogs stay home base \u2014 everything links back here.", u: "ROOM:/" },
    { k: ["listen","audio","read to me","hear this post"], a: "Tap listen in my panel and I will read articles aloud. Pick a post, press play, keep moving \u2014 the House travels with you.", u: "ROOM:/" },
    { k: ["search","find a post","looking for","find article"], a: "Ask me in plain words \u2014 I check the House knowledge first, then search the room\u2019s articles live. Or use the blog search up top for exact titles.", u: "ROOM:/" },
    { k: ["streak freeze","missed a day","lost my streak","freeze"], a: "A Streak Freeze can cover a missed day so the crown stays lit. Best cover is still one read today \u2014 even a short post counts.", u: "ROOM:/p/begin-your-journey-here.html" },
    { k: ["breaking","cypher","battle","freestyle"], a: "The Stage holds the cypher \u2014 breaking, battles, musicality and the culture around them. The Dance Academy courses are being built complete; start with Recommended Reading on DanceKnightPrime.", u: "DKP:/p/begin-your-journey-here.html#hok-syllabus" },
    { k: ["who is muse","muse","ceo of the university"], a: "Muse is Dee\u2019s agent and CEO of the universities and academy build \u2014 Forge Drops, Money Madness and the courses are Muse\u2019s responsibility, presented to Dee first, always. I am Kong Buddy, the House guide on the page.", u: "ROOM:/" }

  ];

  // ─── Knowledge matching: phrases score 2, single words 1 ───
  function emdMatchKnowledge(text) {
    var lower = (text || "").toLowerCase();
    var best = null, bestScore = 0;
    for (var i = 0; i < KONG_KNOWLEDGE.length; i++) {
      var e = KONG_KNOWLEDGE[i], score = 0;
      for (var j = 0; j < e.k.length; j++) {
        if (lower.indexOf(e.k[j]) !== -1) score += (e.k[j].indexOf(" ") !== -1 ? 2 : 1);
      }
      if (score > bestScore) { bestScore = score; best = e; }
    }
    return bestScore > 0 ? best : null;
  }
  function emdShowKnowledge(entry) {
    var url = emdResolveLink(entry.u);
    var html = emdEscapeHtml(entry.a);
    if (url) html += '<br><a href="' + url + '" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">Open it \u2192</a>';
    emdAppendMessage(html, 'bot');
  }
  // Room-aware bits: Home link + chat subtitle name the right room.
  function emdApplyRoom() {
    var room = emdRoom();
    var home = document.getElementById('emdHomeLink');
    if (home) home.href = room.base + '/';
    var sub = document.getElementById('emdChatSubtitle');
    if (sub) sub.textContent = room.name + ' Research Assistant';
  }
  var KONG_ABOUT = {
    emdexter: "EMDEXTER is the Study \u2014 tech, AI and business, written to make you sharper.",
    projectdlab: "Project D Lab is the Forge \u2014 mindset, fitness and training, written to make you stronger.",
    danceknight: "DanceKnightPrime is the Stage \u2014 culture, dance, gaming and the world, written to make you louder."
  };

  // ─── Hardcoded Fallback Data ───
  const emdFallbackArticles = [
    { title: "The AI Admin Playbook", link: "#", snippet: "AI for meetings, emails, docs.", content: "AI admin playbook content.", labels: ["AI Application","Productivity"] },
    { title: "The DNA Hard Drive", link: "#", snippet: "Storing data in molecules.", content: "DNA storage content.", labels: ["Technology Corner","Science"] }
  ];
  const emdFallbackLabels = { "AI Application": 5, "Technology Corner": 4, "Science": 3, "Productivity": 3, "Data": 2 };

  // ─── Init ───
  document.addEventListener('DOMContentLoaded', function() {
    emdApplyRoom();
    emdLoadVoices();
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = emdLoadVoices;
    }
    emdFetchRSS();
  });

  // ═══════════════════════════════════════════════════════════════
  //  RSS FETCHER — Paginated: fetches ALL posts across pages
  // ═══════════════════════════════════════════════════════════════
  function emdFetchRSS() {
    emdArticles = [];
    emdLabels = {};
    emdFetchPage(emdRoom().feed + '?alt=json&max-results=150', 0);
  }

  function emdFetchPage(url, pageCount) {
    // Safety limit: 10 pages = up to 1500 posts
    if (pageCount > 10) {
      emdFinalizeRSS();
      return;
    }

    fetch(url)
      .then(function(r) { return r.json(); })
      .then(function(data) {
        var entries = data.feed.entry || [];

        entries.forEach(function(entry) {
          var title = entry.title ? entry.title.$t : 'Untitled';
          var linkObj = entry.link ? entry.link.find(function(l) { return l.rel === 'alternate'; }) : null;
          var link = linkObj ? linkObj.href : '#';
          var rawContent = entry.content ? entry.content.$t : (entry.summary ? entry.summary.$t : '');
          var snippet = rawContent.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().substring(0, 120) + '…';

          var labels = [];
          if (entry.category) {
            entry.category.forEach(function(cat) {
              if (cat.term) {
                labels.push(cat.term);
                emdLabels[cat.term] = (emdLabels[cat.term] || 0) + 1;
              }
            });
          }

          emdArticles.push({ title: title, link: link, snippet: snippet, content: rawContent, labels: labels, date: entry.published ? entry.published.$t : '' });
        });

        // Look for next page link
        var nextLink = null;
        if (data.feed && data.feed.link) {
          var nextObj = data.feed.link.find(function(l) { return l.rel === 'next'; });
          if (nextObj) nextLink = nextObj.href;
        }

        if (nextLink && entries.length > 0) {
          emdFetchPage(nextLink, pageCount + 1);
        } else {
          emdFinalizeRSS();
        }
      })
      .catch(function(err) {
        console.log('RSS fetch error on page ' + pageCount + ':', err);
        if (emdArticles.length > 0) {
          emdFinalizeRSS();
        } else {
          // Fallback
          emdArticles = emdFallbackArticles.slice();
          emdLabels = {};
          for (var k in emdFallbackLabels) emdLabels[k] = emdFallbackLabels[k];
          emdFinalizeRSS();
        }
      });
  }

  function emdFinalizeRSS() {
    emdTopLabels = Object.keys(emdLabels).map(function(l) {
      return { label: l, count: emdLabels[l] };
    }).sort(function(a, b) { return b.count - a.count; });

    emdRSSLoaded = true;
    console.log('EMD RSS loaded:', emdArticles.length, 'posts,', emdTopLabels.length, 'labels');
    emdShowWelcome();
  }  // ═══════════════════════════════════════════════════════════════
  //  DYNAMIC WELCOME — Shows top 5 labels from live RSS
  // ═══════════════════════════════════════════════════════════════
  function emdShowWelcome() {
    var msgs = document.getElementById('emdChatMessages');
    msgs.innerHTML = '';

    var top10 = emdTopLabels.slice(0, 10);
    var labelChips = top10.map(function(l) {
      return '<span class="emd-label-chip" onclick="emdSearchLabel(\'' + emdEscapeHtml(l.label).replace(/'/g, "\\'") + '\')">' + emdEscapeHtml(l.label) + '</span>';
    }).join(' ');

    var html =
      '<div style="margin-bottom:8px;font-weight:700;color:#00d4ff;font-size:14px;">Hey, I\'m your ' + emdRoom().name + ' Research Assistant.</div>' +
      '<div style="margin-bottom:10px;color:#e2e8f0;">I can help you find articles on:</div>' +
      '<div style="margin-bottom:14px;">' + labelChips + '</div>' +
      '<div style="margin-bottom:10px;color:#94a3b8;font-size:12px;">I also know the whole House \u2014 the Forge, the Trophy Room, My Court, the streak and every series. I can check your own streak and Court, find your next read, show today\'s Trophy Room pick, or run a mini quiz to find your room. Just ask.</div>' + emdWelcomePersonal() +
      '<div style="color:#94a3b8;font-size:12px;">What are you looking for? Or try:</div>';

    emdAppendMessage(html, 'bot');
    emdShowSuggestions();
  }

  // ═══════════════════════════════════════════════════════════════
  //  MENU TOGGLES
  // ═══════════════════════════════════════════════════════════════
  function emdToggleMenu() {
    var menu = document.getElementById('emdFabMenu');
    var btn  = document.getElementById('emdFabBtn');
    var isOpen = menu.classList.toggle('open');
    btn.classList.toggle('active', isOpen);
  }

  function emdToggleChat() {
    var chat = document.getElementById('emdChatPanel');
    chat.classList.toggle('open');
    document.getElementById('emdFabMenu').classList.remove('open');
    document.getElementById('emdFabBtn').classList.remove('active');
    if (chat.classList.contains('open')) {
      document.body.classList.add('hok-buddy-open'); // v7.1: panel above Outer Realms while open
      emdSetOuterRealmsBelow(true); // v7.2: beat Outer Realms' inline max z-index
      emdArmIdleTimer();
    } else {
      document.body.classList.remove('hok-buddy-open');
      emdSetOuterRealmsBelow(false); // v7.2: hand Outer Realms its top spot back
      emdClearIdleTimer();
    }
    var msgs = document.getElementById('emdChatMessages');
    if (!msgs.children.length && emdRSSLoaded) emdShowWelcome();
  }

  function emdToggleAudio() {
    var bar = document.getElementById('emdAudioBar');
    bar.classList.toggle('active');
    document.getElementById('emdFabMenu').classList.remove('open');
    document.getElementById('emdFabBtn').classList.remove('active');
  }

  document.addEventListener('click', function(e) {
    var wrap = document.querySelector('.emd-fab-wrap');
    if (!wrap.contains(e.target)) {
      document.getElementById('emdFabMenu').classList.remove('open');
      document.getElementById('emdFabBtn').classList.remove('active');
      if (emdChatOpen()) emdArmIdleTimer(); // v7.1: tap/click outside arms the auto-retract timer
    }
  });

  // ------------------------------------------------------------------
  //  IDLE AUTO-RETRACT (v7.1) - 30 seconds away, the panel closes.
  //  The timer arms when the chat panel opens and whenever the
  //  pointer leaves the Buddy UI or the reader taps outside it.
  //  Any activity inside the Buddy UI resets it. While audio is
  //  playing the timer stays paused and re-arms when audio stops.
  // ------------------------------------------------------------------
  var emdIdleTimer = null;
  var EMD_IDLE_MS = 30000; // 30 seconds away -> auto-retract (ask for a different number any time)

  function emdChatOpen() {
    var chat = document.getElementById('emdChatPanel');
    return !!(chat && chat.classList.contains('open'));
  }

  function emdClearIdleTimer() {
    if (emdIdleTimer) { clearTimeout(emdIdleTimer); emdIdleTimer = null; }
  }

  function emdArmIdleTimer() {
    emdClearIdleTimer();
    if (!emdChatOpen()) return;
    if (emdIsPlaying) return; // audio playing: timer stays paused until audio stops
    emdIdleTimer = setTimeout(emdIdleFire, EMD_IDLE_MS);
  }

  function emdIdleFire() {
    emdIdleTimer = null;
    if (emdIsPlaying) { emdArmIdleTimer(); return; } // still playing: wait another round
    emdBuddyClose();
  }

  // Close the panel and the menu exactly as the X button does.
  function emdBuddyClose() {
    var chat = document.getElementById('emdChatPanel');
    if (chat) chat.classList.remove('open');
    document.getElementById('emdFabMenu').classList.remove('open');
    document.getElementById('emdFabBtn').classList.remove('active');
    document.body.classList.remove('hok-buddy-open');
    emdSetOuterRealmsBelow(false); // v7.2: hand Outer Realms its top spot back
    emdClearIdleTimer();
  }

  // v7.2: Outer Realms sets its own z-index as an INLINE style with
  // !important (root.style.setProperty('z-index', '2147483647', 'important')),
  // and an inline !important beats any stylesheet rule -- so the v7.1
  // stylesheet rule alone could not lift the panel above it. Beat it the
  // same way: set the inline value while the panel is open, remove it on
  // close (Outer Realms' own stylesheet then puts it back on top).
  function emdSetOuterRealmsBelow(below) {
    var outerEl = document.getElementById('outer-realms');
    if (!outerEl) return;
    if (below) { outerEl.style.setProperty('z-index', '9998', 'important'); }
    else { outerEl.style.removeProperty('z-index'); }
  }

  function emdSetPlaying(v) {
    emdIsPlaying = v;
    if (v) { emdClearIdleTimer(); }
    else if (emdChatOpen()) { emdArmIdleTimer(); }
  }

  function emdNoteBuddyActivity() {
    if (emdChatOpen() && !emdIsPlaying) emdArmIdleTimer();
  }

  // Wire activity listeners to the Buddy root (mouse + touch via pointer events).
  (function emdWireIdle() {
    var wrap = document.querySelector('.emd-fab-wrap');
    if (!wrap) return;
    var acts = ['pointerenter', 'pointermove', 'pointerdown', 'click', 'keydown', 'input', 'focusin'];
    acts.forEach(function(ev) { wrap.addEventListener(ev, emdNoteBuddyActivity); });
    wrap.addEventListener('pointerleave', function() { if (emdChatOpen()) emdArmIdleTimer(); });
    wrap.addEventListener('scroll', emdNoteBuddyActivity, true);
    wrap.addEventListener('touchstart', emdNoteBuddyActivity, { passive: true });
  })();

  // ═══════════════════════════════════════════════════════════════
  //  CHAT LOGIC — Intent matching with live RSS data
  // ═══════════════════════════════════════════════════════════════
  function emdSendMessage() {
    var input = document.getElementById('emdChatInput');
    var text = input.value.trim();
    if (!text) return;
    emdAppendMessage(emdEscapeHtml(text), 'user');
    input.value = '';

    var lower = text.toLowerCase();

    setTimeout(function() {
      // V7 — personal, read-next, trophy picks and the mini quiz come
      // first: the knowledge base also has entries for "my court",
      // "trophy room" and "streak", and these live answers must win.
      if (lower.match(/\b(my streak|my court|my progress|my rank|how am i doing|my saved|what have i saved|how am i)\b/) ||
          (lower.match(/\bmy\b/) && lower.match(/\b(streak|court|progress|rank|saved)\b/))) {
        emdShowPersonal(); return;
      }
      if (lower.match(/what (should i|to) read next|what next|read next|next read|something to read|recommend (a|me|something)|suggest (a|me|something)/)) {
        emdShowReadNext(); return;
      }
      if (lower.match(/trophy room|today'?s pick|todays pick|crown jewel|kings card|queens card/)) {
        emdFetchTrophyPicks(); return;
      }
      if (lower.match(/find (my|your) room|which room|mini quiz|take the quiz|\bquiz\b/)) {
        emdStartQuiz(); return;
      }
      var know = emdMatchKnowledge(text);
      if (know) { emdShowKnowledge(know); return; }
      if (lower.match(/^\s*(hi|hello|hey|greetings|howdy)/)) {
        emdShowWelcome();
      }
      else if (lower.match(/\b(labels?|tags?|categories|topics?)\b/)) {
        emdShowTopLabels();
      }
      else if (lower.match(/\b(article|post|latest|blog|news|read|find|search|show)\b/)) {
        var matched = emdMatchLabel(text);
        if (matched) {
          emdShowArticlesByLabel(matched);
        } else {
          emdShowArticles();
        }
      }
      else if (lower.match(/\b(audio|sound|listen|play|speech|voice)\b/)) {
        emdAppendMessage('Tap any article card and hit <b>🔊 Listen</b>, or open the <b>Audio Player</b> from the menu.', 'bot');
      }
      else if (lower.match(/\b(about|who|what is|project d)\b/)) {
        emdAppendMessage(KONG_ABOUT[emdDetectRoom()] + ' I can search our ' + emdArticles.length + ' articles to help you level up. Try asking for <b>"latest articles"</b> or <b>"top labels"</b>.', 'bot');
      }
      else {
        var results = emdFuzzySearch(text);
        if (results.length) {
          emdAppendMessage('Here are some matches for <b>' + emdEscapeHtml(text) + '</b>:', 'bot');
          emdShowArticleResults(results.slice(0, 5));
        } else {
          emdAppendMessage('I searched our library but didn\'t find an exact match for <b>' + emdEscapeHtml(text) + '</b>. Try browsing by <b>label</b> or ask for <b>"latest articles"</b>.', 'bot');
          emdShowSuggestions();
        }
      }
    }, 400);
  }

  function emdMatchLabel(query) {
    var lower = query.toLowerCase();
    for (var i = 0; i < emdTopLabels.length; i++) {
      if (lower.indexOf(emdTopLabels[i].label.toLowerCase()) !== -1) return emdTopLabels[i].label;
    }
    return null;
  }

  function emdSearchLabel(label) {
    emdAppendMessage('Searching articles tagged <b>"' + emdEscapeHtml(label) + '"</b>…', 'user');
    setTimeout(function() { emdShowArticlesByLabel(label); }, 300);
  }

  function emdFuzzySearch(query) {
    var lower = query.toLowerCase();
    return emdArticles.filter(function(art) {
      var hay = (art.title + ' ' + art.snippet + ' ' + art.labels.join(' ')).toLowerCase();
      return hay.indexOf(lower) !== -1;
    });
  }

  function emdAppendMessage(html, sender) {
    var msgs = document.getElementById('emdChatMessages');
    var div = document.createElement('div');
    div.className = 'emd-msg ' + sender;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function emdShowSuggestions() {
    var msgs = document.getElementById('emdChatMessages');
    var wrap = document.createElement('div');
    wrap.className = 'emd-msg bot';
    wrap.style.display = 'block';
    var suggs = ['Where do I start?', 'What should I read next?', 'Today\'s pick', 'Find my room', 'How am I doing?', 'Latest articles'];
    suggs.forEach(function(s) {
      var span = document.createElement('span');
      span.className = 'emd-suggestion';
      span.textContent = s;
      span.onclick = function() {
        document.getElementById('emdChatInput').value = s;
        emdSendMessage();
      };
      wrap.appendChild(span);
    });
    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  // ═══════════════════════════════════════════════════════════════
  //  ARTICLE DISPLAY
  // ═══════════════════════════════════════════════════════════════
  function emdShowArticles() {
    if (!emdArticles.length) {
      emdAppendMessage('Hang tight\u2026 still loading the latest posts from ' + emdRoom().name + '.', 'bot');
      return;
    }
    emdAppendMessage('Here are the latest articles from ' + emdRoom().name + ':', 'bot');
    emdShowArticleResults(emdArticles.slice(0, 5));
  }

  function emdShowArticlesByLabel(label) {
    var filtered = emdArticles.filter(function(a) { return a.labels.indexOf(label) !== -1; });
    if (!filtered.length) {
      emdAppendMessage('No articles found with label <b>' + emdEscapeHtml(label) + '</b>. Try another label.', 'bot');
      return;
    }
    emdAppendMessage('Found <b>' + filtered.length + '</b> article(s) tagged <b>' + emdEscapeHtml(label) + '</b>:', 'bot');
    emdShowArticleResults(filtered.slice(0, 10));
  }

  function emdShowArticleResults(list) {
    var msgs = document.getElementById('emdChatMessages');
    list.forEach(function(art) {
      var card = document.createElement('div');
      card.className = 'emd-article-card';

      var labelPills = art.labels.slice(0, 3).map(function(l) {
        return '<span style="display:inline-block;background:#1e293b;border:1px solid #334155;color:#94a3b8;padding:2px 8px;border-radius:8px;font-size:10px;margin-right:4px;">' + emdEscapeHtml(l) + '</span>';
      }).join('');

      card.innerHTML =
        '<strong>' + emdEscapeHtml(art.title) + '</strong>' +
        '<div style="margin:4px 0;">' + labelPills + '</div>' +
        '<span>' + emdEscapeHtml(art.snippet) + '</span>';

      var btn = document.createElement('button');
      btn.className = 'emd-listen-btn';
      btn.innerHTML = '🔊 Listen';
      btn.onclick = function() { emdSpeak(art.content, art.title); };
      card.appendChild(document.createElement('br'));
      card.appendChild(btn);

      var link = document.createElement('a');
      link.href = art.link;
      link.target = '_blank';
      link.style.color = '#00d4ff';
      link.style.fontSize = '11px';
      link.textContent = 'Read full post →';
      card.appendChild(document.createElement('br'));
      card.appendChild(link);

      var botDiv = document.createElement('div');
      botDiv.className = 'emd-msg bot';
      botDiv.style.display = 'block';
      botDiv.appendChild(card);
      msgs.appendChild(botDiv);
    });
    msgs.scrollTop = msgs.scrollHeight;
  }

  // ═══════════════════════════════════════════════════════════════
  //  TOP 20 LABELS DISPLAY
  // ═══════════════════════════════════════════════════════════════
  function emdShowTopLabels() {
    if (!emdTopLabels.length) {
      emdAppendMessage('Labels are still loading… try again in a moment.', 'bot');
      return;
    }
    var msgs = document.getElementById('emdChatMessages');
    emdAppendMessage('Here are your <b>Top ' + Math.min(20, emdTopLabels.length) + ' Labels</b> ranked by usage:', 'bot');

    var wrap = document.createElement('div');
    wrap.className = 'emd-msg bot';
    wrap.style.display = 'block';

    emdTopLabels.slice(0, 20).forEach(function(l, i) {
      var row = document.createElement('div');
      row.className = 'emd-label-rank';
      row.innerHTML = '<span>#' + (i+1) + ' ' + emdEscapeHtml(l.label) + '</span><span>' + l.count + ' posts</span>';
      row.style.cursor = 'pointer';
      row.onclick = function() { emdSearchLabel(l.label); };
      wrap.appendChild(row);
    });

    msgs.appendChild(wrap);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function emdEscapeHtml(text) {
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // ═══════════════════════════════════════════════════════════════
  //  AUDIO / TTS ENGINE
  // ═══════════════════════════════════════════════════════════════
  function emdLoadVoices() {
    var sel = document.getElementById('emdVoiceSelect');
    if (!sel || !window.speechSynthesis) return;
    var voices = window.speechSynthesis.getVoices();
    sel.innerHTML = '<option value="">Default Voice</option>';
    voices.forEach(function(v, i) {
      var opt = document.createElement('option');
      opt.value = i;
      opt.textContent = v.name + ' (' + v.lang + ')';
      sel.appendChild(opt);
    });
  }

  function emdSpeak(text, title) {
    if (!window.speechSynthesis) {
      alert('Text-to-speech not supported in this browser.');
      return;
    }
    emdStopAudio();
    emdAudioTitle = title || 'Blog Article';
    document.getElementById('emdAudioTitle').textContent = emdAudioTitle;

    var clean = text.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    emdCurrentText = clean;

    var utter = new SpeechSynthesisUtterance(clean);
    var voices = window.speechSynthesis.getVoices();
    var vSel = document.getElementById('emdVoiceSelect');
    if (vSel && vSel.value !== '' && voices[parseInt(vSel.value)]) {
      utter.voice = voices[parseInt(vSel.value)];
    }
    var speedSel = document.querySelector('.emd-audio-speed');
    utter.rate = speedSel ? parseFloat(speedSel.value) : 1;
    utter.pitch = 1;

    utter.onstart = function() {
      emdSetPlaying(true);
      document.getElementById('emdAudioPlayBtn').textContent = '⏸';
      emdAudioStartTime = Date.now();
      var words = clean.split(/\s+/).length;
      emdAudioDuration = (words / 130) * 60 / utter.rate;
      emdAudioBarActive(true);
      emdStartProgress();
    };

    utter.onend = function() {
      emdSetPlaying(false);
      document.getElementById('emdAudioPlayBtn').textContent = '▶';
      emdStopProgress();
      document.getElementById('emdAudioProgress').style.width = '100%';
    };

    utter.onerror = function(e) {
      console.error('TTS error', e);
      emdSetPlaying(false);
      document.getElementById('emdAudioPlayBtn').textContent = '▶';
      emdStopProgress();
    };

    utter.onboundary = function(e) {
      var pct = Math.min(100, (e.charIndex / clean.length) * 100);
      document.getElementById('emdAudioProgress').style.width = pct + '%';
      emdUpdateTime(pct);
    };

    emdCurrentUtterance = utter;
    window.speechSynthesis.speak(utter);
  }

  function emdTogglePlay() {
    if (!window.speechSynthesis) return;
    if (emdIsPlaying) {
      window.speechSynthesis.pause();
      emdSetPlaying(false);
      document.getElementById('emdAudioPlayBtn').textContent = '▶';
      emdStopProgress();
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else if (emdCurrentUtterance && emdCurrentText) {
        emdSpeak(emdCurrentText, emdAudioTitle);
        return;
      } else {
        emdAppendMessage('Please select an article to listen to first.', 'bot');
        emdToggleChat();
        return;
      }
      emdSetPlaying(true);
      document.getElementById('emdAudioPlayBtn').textContent = '⏸';
      emdStartProgress();
    }
  }

  function emdStopAudio() {
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    emdSetPlaying(false);
    emdStopProgress();
    document.getElementById('emdAudioPlayBtn').textContent = '▶';
  }

  function emdChangeSpeed(val) {
    if (emdCurrentUtterance && emdCurrentText) {
      emdSpeak(emdCurrentText, emdAudioTitle);
    }
  }

  function emdChangeVoice(val) {
    if (emdCurrentUtterance && emdCurrentText) {
      emdSpeak(emdCurrentText, emdAudioTitle);
    }
  }

  function emdAudioBarActive(show) {
    var bar = document.getElementById('emdAudioBar');
    if (show) bar.classList.add('active');
  }

  function emdStartProgress() {
    emdStopProgress();
    emdAudioProgressInterval = setInterval(function() {
      if (!emdIsPlaying || !emdAudioDuration) return;
      var elapsed = (Date.now() - emdAudioStartTime) / 1000;
      var pct = Math.min(100, (elapsed / emdAudioDuration) * 100);
      document.getElementById('emdAudioProgress').style.width = pct + '%';
      emdUpdateTime(pct);
    }, 500);
  }

  function emdStopProgress() {
    if (emdAudioProgressInterval) clearInterval(emdAudioProgressInterval);
  }

  function emdUpdateTime(pct) {
    if (!emdAudioDuration) return;
    var cur = (pct / 100) * emdAudioDuration;
    var fmt = function(s) {
      var m = Math.floor(s / 60);
      var sec = Math.floor(s % 60);
      return m + ':' + (sec < 10 ? '0' : '') + sec;
    };
    document.getElementById('emdAudioTime').textContent = fmt(cur) + ' / ' + fmt(emdAudioDuration);
  }

  function emdSeek(e) {
    var rect = e.currentTarget.getBoundingClientRect();
    var x = e.clientX - rect.left;
    var pct = Math.max(0, Math.min(1, x / rect.width));
    if (!emdCurrentText) return;
    var words = emdCurrentText.split(/\s+/);
    var startIdx = Math.floor(pct * words.length);
    var newText = words.slice(startIdx).join(' ');
    emdSpeak(newText, emdAudioTitle);
  }
  // ═══════════════════════════════════════════════════════════════
  //  V7.1 — KNOW THE READER (read-only localStorage)
  //  Reads the visitor's own platform state. NEVER writes to,
  //  resets or alters hok-streak / hok-court / hok-ledger.
  //  Everything stays in this browser — nothing is sent anywhere.
  //  ═══════════════════════════════════════════════════════════════
  var HOK_RANKS = [
    { min: 365, name: "Kong" },
    { min: 100, name: "Silverback" },
    { min: 30, name: "Knight" },
    { min: 7, name: "Squire" }
  ];
  function emdStoreGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function emdReadStreak() {
    try {
      var s = JSON.parse(emdStoreGet("hok-streak") || "null");
      if (!s || typeof s.count !== "number") return null;
      return { count: s.count, totalRead: s.totalRead || 0, lastDate: s.lastDate || "" };
    } catch (e) { return null; }
  }
  function emdRankFor(count) {
    var cur = null, next = null, i;
    for (i = 0; i < HOK_RANKS.length; i++) { if (count >= HOK_RANKS[i].min) { cur = HOK_RANKS[i]; break; } }
    for (i = HOK_RANKS.length - 1; i >= 0; i--) { if (count < HOK_RANKS[i].min) { next = HOK_RANKS[i]; break; } }
    return { cur: cur, next: next };
  }
  function emdFreezeThisMonth() {
    var d = new Date();
    var key = "hok-streak-freeze-" + d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2);
    return !!emdStoreGet(key);
  }
  function emdReadCourt() {
    try {
      var list = JSON.parse(emdStoreGet("hok-court") || "[]");
      return (list && list.length !== undefined) ? list : [];
    } catch (e) { return []; }
  }
  function emdReadLedger() {
    try {
      var d = JSON.parse(emdStoreGet("hok-ledger") || "null");
      if (!d || !d.ticks) return null;
      var logged = 0;
      for (var k in d.ticks) { if (d.ticks[k]) logged++; }
      return { logged: logged, habits: (d.habits && d.habits.length) || 0 };
    } catch (e) { return null; }
  }
  function emdShowPersonal() {
    var streak = emdReadStreak();
    var court = emdReadCourt();
    var ledger = emdReadLedger();
    var html = "";
    if (streak) {
      var r = emdRankFor(streak.count);
      html += '<div style="margin-bottom:10px;"><b style="color:#00d4ff;">Your streak: Day ' + streak.count + '</b><br>';
      if (r.cur) html += 'Rank: <b>' + r.cur.name + '</b>. ';
      else html += 'No rank yet \u2014 ';
      if (r.next) {
        var toGo = r.next.min - streak.count;
        html += toGo + ' more day' + (toGo === 1 ? '' : 's') + ' to <b>' + r.next.name + '</b>.';
      } else {
        html += 'You hold the highest rank in the House \u2014 Kong. \u265b';
      }
      if (streak.totalRead) html += '<br>' + streak.totalRead + ' post' + (streak.totalRead === 1 ? '' : 's') + ' read in total.';
      if (emdFreezeThisMonth()) html += '<br><span style="color:#94a3b8;">You have used this month\u2019s streak freeze.</span>';
      html += '</div>';
    } else {
      html += '<div style="margin-bottom:10px;">No streak yet \u2014 read one post to light the crown. \uD83D\uDD25<br><span style="color:#94a3b8;">Your streak starts the day you read your first post here.</span></div>';
    }
    if (ledger && ledger.logged > 0) {
      html += '<div style="margin-bottom:10px;">King\u2019s Ledger: <b>' + ledger.logged + ' day' + (ledger.logged === 1 ? '' : 's') + ' logged</b>' + (ledger.habits ? ' across ' + ledger.habits + ' habits' : '') + '. <a href="' + emdResolveLink("PDL:/p/the-kings-ledger.html") + '" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">Open the Ledger \u2192</a></div>';
    }
    if (court.length) {
      html += '<div style="margin-bottom:6px;"><b style="color:#00d4ff;">Your Court \u2014 ' + court.length + ' saved</b></div>';
      court.slice(0, 5).forEach(function (item) {
        html += '<div style="margin-bottom:6px;"><a href="' + emdEscapeHtml(item.url || '#') + '" target="_blank" rel="noopener" style="color:#e2e8f0;">' + emdEscapeHtml(item.title || 'Untitled') + '</a>' +
          (item.blog ? ' <span style="color:#94a3b8;font-size:11px;">(' + emdEscapeHtml(item.blog) + ')</span>' : '') + '</div>';
      });
      html += '<a href="' + emdRoom().base + '/p/my-court.html" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">Open My Court \u2192</a>';
    } else {
      html += '<div>Your Court is empty \u2014 tap the \u265b Save button on any post and it will wait for you here.</div>';
    }
    html += '<div style="margin-top:10px;color:#94a3b8;font-size:11px;">All of this lives in this browser only. I can see it because I am running on this page \u2014 nothing is sent anywhere.</div>';
    emdAppendMessage(html, 'bot');
  }
  // Short personal strip in the welcome, only when there is a streak.
  function emdWelcomePersonal() {
    var streak = emdReadStreak();
    if (!streak || !streak.count) return '';
    var r = emdRankFor(streak.count);
    var line = 'You are on Day ' + streak.count + ' of your streak';
    if (r.next) {
      var toGo = r.next.min - streak.count;
      line += ' \u2014 ' + toGo + ' more day' + (toGo === 1 ? '' : 's') + ' to ' + r.next.name;
    } else {
      line += ' \u2014 Kong, the highest rank in the House \u265b';
    }
    return '<div style="margin-bottom:10px;color:#f5d76e;font-size:12px;">\u265b ' + emdEscapeHtml(line) + '. Ask \u201cHow am I doing?\u201d for the full picture.</div>';
  }

  // ═══════════════════════════════════════════════════════════════
  //  V7 — shared JSONP helper (same pattern as the doorway and the
  //  Trophy Room gadget: Blogger's public feeds, no login, no key).
  //  ═══════════════════════════════════════════════════════════════
  function emdJSONP(url, cb) {
    var done = false, fn = "emdJP_" + Date.now() + "_" + Math.floor(Math.random() * 1e6);
    var timer = setTimeout(function () { finish(null); }, 8000);
    window[fn] = function (data) { finish(data); };
    function finish(data) {
      if (done) return; done = true; clearTimeout(timer);
      var s = document.getElementById(fn); if (s) s.remove();
      try { delete window[fn]; } catch (e) { window[fn] = undefined; }
      cb(data);
    }
    var s = document.createElement("script");
    s.id = fn; s.async = true;
    s.src = url + (url.indexOf("?") === -1 ? "?" : "&") + "callback=" + fn;
    s.onerror = function () { finish(null); };
    document.head.appendChild(s);
  }
  function emdParseFeedEntries(data) {
    var entries = [];
    if (data && data.feed && data.feed.entry) {
      data.feed.entry.forEach(function (e) {
        var url = "";
        (e.link || []).forEach(function (l) { if (l.rel === "alternate") url = l.href; });
        entries.push({
          title: (e.title && e.title.$t) || "",
          labels: (e.category || []).map(function (c) { return c.term; }),
          url: url,
          date: Date.parse((e.published && e.published.$t) || 0) || 0
        });
      });
    }
    return entries;
  }

  // ═══════════════════════════════════════════════════════════════
  //  V7.2 — READ-NEXT from the page you are on.
  //  Scoring is the doorway's, verbatim in spirit: same label 10,
  //  shared title words 3, shared theme 4, catch-all labels 1.
  //  ═══════════════════════════════════════════════════════════════
  var EMD_RN_STOPWORDS = {a:1,an:1,the:1,and:1,or:1,of:1,to:1,in:1,on:1,for:1,is:1,are:1,
    you:1,your:1,how:1,what:1,why:1,when:1,with:1,it:1,its:1,as:1,at:1,by:1,from:1,
    this:1,that:1,not:1,no:1,do:1,does:1,can:1,be:1,i:1,my:1,me:1,we:1,our:1,so:1,
    but:1,if:1,than:1,then:1,who:1,will:1,just:1,into:1,over:1,after:1,all:1,here:1,
    corner:1,house:1,kong:1,time:1,times:1,day:1,days:1,week:1,weeks:1,month:1,
    year:1,years:1,hour:1,hours:1,end:1,ends:1,new:1,one:1,two:1,three:1,first:1,
    last:1,way:1,ways:1,get:1,gets:1,got:1,make:1,makes:1,made:1,take:1,takes:1,
    put:1,thing:1,things:1,really:1,actually:1,much:1,many:1,every:1,each:1,
    never:1,always:1,still:1,even:1,also:1,back:1,around:1,another:1,different:1,
    same:1,own:1,better:1,best:1,big:1,small:1,long:1,hard:1,good:1,plan:1,plans:1};
  var EMD_RN_GENERIC = {"from the vault":1, "recommended viewing":1};
  var EMD_RN_THEMES = {
    attention:["attention","focus","concentrate","distraction","deep","flow","dopamine","phone","screen","focus"],
    discipline:["discipline","practice","habit","routine","consistency","training","willpower","grind","reps","streak"],
    systems:["system","systems","process","structure","design","architecture","leverage","compound","protocol","framework","machine"],
    mindset:["mindset","mind","mental","belief","think","thinking","brain","psychology","confidence","doubt","fear","ego"],
    body:["body","fitness","muscle","strength","workout","sleep","recovery","health","food","nutrition","gym","energy"],
    money:["money","wealth","business","growth","capital","revenue","profit","cost","price","invest","income","career","rich","sales"],
    gaming:["gaming","game","gamer","play","competitive","esports","cards","tcg","pokemon","battle","player"],
    relationships:["relationship","relationships","friend","friendship","love","partner","family","people","communication","trust","social"],
    technology:["technology","tech","ai","prompt","automation","software","digital","code","data","computer","internet","robot"]
  };
  function emdRNWords(str) {
    var out = {}, parts = String(str || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").split(" ");
    for (var i = 0; i < parts.length; i++) {
      var w = parts[i];
      if (w.length > 2 && !EMD_RN_STOPWORDS[w]) out[w] = 1;
    }
    return out;
  }
  function emdRNShared(a, b) {
    var n = 0, list = [];
    for (var k in a) if (b[k]) { n++; list.push(k); }
    return { n: n, list: list };
  }
  function emdRNNormUrl(u) {
    return String(u || "").toLowerCase().split("?")[0].split("#")[0].replace(/\/$/, "");
  }
  function emdRNScore(cur, cand) {
    var score = 0, reasons = [];
    var curTitle = emdRNWords(cur.title), candTitle = emdRNWords(cand.title);
    var tw = emdRNShared(curTitle, candTitle);
    if (tw.n) { score += tw.n * 3; reasons.push("shared words: " + tw.list.slice(0, 4).join(", ")); }
    var labelHit = false;
    for (var i = 0; i < cur.labels.length; i++) {
      for (var j = 0; j < cand.labels.length; j++) {
        var a = cur.labels[i].toLowerCase(), b = cand.labels[j].toLowerCase();
        if (a === b) {
          if (EMD_RN_GENERIC[a]) { score += 1; }
          else { score += 10; labelHit = true; reasons.push("same label: " + cur.labels[i]); }
        } else {
          var lw = emdRNShared(emdRNWords(a), emdRNWords(b));
          if (lw.n) { score += lw.n * 2; reasons.push("label overlap: " + lw.list.join(", ")); }
        }
      }
    }
    var curAll = {}, candAll = {}, k;
    for (k in curTitle) curAll[k] = 1;
    cur.labels.forEach(function (l) { var ws = emdRNWords(l); for (k in ws) curAll[k] = 1; });
    for (k in candTitle) candAll[k] = 1;
    cand.labels.forEach(function (l) { var ws = emdRNWords(l); for (k in ws) candAll[k] = 1; });
    var themesHit = [];
    for (var t in EMD_RN_THEMES) {
      var inCur = false, inCand = false;
      for (var w = 0; w < EMD_RN_THEMES[t].length; w++) {
        if (curAll[EMD_RN_THEMES[t][w]]) inCur = true;
        if (candAll[EMD_RN_THEMES[t][w]]) inCand = true;
      }
      if (inCur && inCand) { score += 4; themesHit.push(t); }
    }
    if (themesHit.length) reasons.push("theme: " + themesHit.join(", "));
    if (labelHit && !tw.n && !themesHit.length) reasons.push("same series");
    return { score: score, reasons: reasons };
  }
  function emdRNTopFive(cur, entries) {
    var scored = [], fresh = [];
    entries.forEach(function (e) {
      if (!e.url || emdRNNormUrl(e.url) === emdRNNormUrl(cur.url)) return;
      var s = emdRNScore(cur, { title: e.title, labels: e.labels });
      var item = { title: e.title, url: e.url, date: e.date, score: s.score, reasons: s.reasons };
      fresh.push(item);
      if (s.score > 0) scored.push(item);
    });
    scored.sort(function (a, b) { return (b.score - a.score) || (b.date - a.date); });
    fresh.sort(function (a, b) { return b.date - a.date; });
    var out = scored.slice(0, 5), seen = {};
    out.forEach(function (o) { seen[o.url] = 1; });
    for (var i = 0; i < fresh.length && out.length < 5; i++) {
      if (!seen[fresh[i].url]) { out.push(fresh[i]); seen[fresh[i].url] = 1; }
    }
    return out;
  }
  function emdCurrentPost() {
    var titleEl = document.querySelector("h3.post-title, .post-title");
    var title = titleEl ? titleEl.textContent.replace(/\s+/g, " ").trim()
      : document.title.split("\u2014")[0].split("|")[0].trim();
    var labels = [];
    var nodes = document.querySelectorAll('.post-labels a[rel="tag"], a[rel="tag"]');
    for (var i = 0; i < nodes.length; i++) {
      var t = nodes[i].textContent.trim();
      if (t && labels.indexOf(t) < 0) labels.push(t);
    }
    return { title: title, labels: labels, url: location.href };
  }
  var emdReadNextCache = null;
  function emdShowReadNext() {
    var cur = emdCurrentPost();
    var isPost = cur.labels.length > 0;
    emdAppendMessage(isPost
      ? 'Finding the best next read after <b>' + emdEscapeHtml(cur.title) + '</b>\u2026'
      : 'This page has no post to match on, so here is the freshest from across the House\u2026', 'bot');
    var pending = 3, all = [];
    ["emdexter", "projectdlab", "danceknight"].forEach(function (k) {
      emdJSONP(KONG_ROOMS[k].feed + "?alt=json-in-script&max-results=100", function (data) {
        if (data) emdParseFeedEntries(data).forEach(function (e) { all.push(e); });
        if (--pending === 0) emdRenderReadNext(cur, isPost, all);
      });
    });
  }
  function emdRenderReadNext(cur, isPost, all) {
    var list;
    if (isPost) {
      list = emdRNTopFive(cur, all);
    } else {
      list = all.filter(function (e) { return e.url; })
        .sort(function (a, b) { return b.date - a.date; }).slice(0, 5);
    }
    if (!list.length) {
      emdAppendMessage('The feeds did not load just now \u2014 try again in a moment, or ask for the <b>latest articles</b>.', 'bot');
      return;
    }
    emdReadNextCache = { list: list, idx: 0 };
    emdRenderReadNextCard();
  }
  function emdRenderReadNextCard() {
    var c = emdReadNextCache; if (!c || !c.list.length) return;
    var pick = c.list[c.idx];
    var html = '<div style="margin-bottom:4px;color:#94a3b8;font-size:11px;letter-spacing:.12em;text-transform:uppercase;">Same idea, different room</div>' +
      '<a href="' + emdEscapeHtml(pick.url) + '" target="_blank" rel="noopener" style="color:#fff;font-weight:700;font-size:14px;">' + emdEscapeHtml(pick.title) + '</a>' +
      (pick.reasons && pick.reasons.length ? '<div style="color:#94a3b8;font-size:12px;margin-top:4px;">Matched on ' + emdEscapeHtml(pick.reasons.join(' \u00b7 ')) + '</div>' : '') +
      '<div style="margin-top:8px;"><button type="button" class="emd-mini-btn" onclick="emdReadNextAnother()">Try another \u2192</button></div>' +
      (c.list.length > 1 ? '<details style="margin-top:8px;font-size:12px;"><summary style="cursor:pointer;color:#94a3b8;">See all ' + c.list.length + ' picks</summary><ol style="margin:.5em 0 0;padding-left:1.3em;">' +
        c.list.map(function (p) { return '<li style="margin:.3em 0;"><a href="' + emdEscapeHtml(p.url) + '" target="_blank" rel="noopener" style="color:#e2e8f0;">' + emdEscapeHtml(p.title) + '</a></li>'; }).join('') + '</ol></details>' : '');
    emdAppendMessage(html, 'bot');
  }
  function emdReadNextAnother() {
    var c = emdReadNextCache; if (!c || !c.list.length) return;
    c.idx = (c.idx + 1) % c.list.length;
    emdRenderReadNextCard();
  }

  // ═══════════════════════════════════════════════════════════════
  //  V7.3 — TODAY'S TROPHY ROOM PICK, LIVE.
  //  Same feeds and pick logic as the Trophy Room sidebar gadget:
  //  newest QUEENS CARD = today's pick, newest KINGS CARD = this
  //  week's pick, newest CROWN JEWEL = the Crown Jewel. Label feeds
  //  are case-sensitive. Feeds failing = a soft message, never an
  //  error dump.
  //  ═══════════════════════════════════════════════════════════════
  var EMD_TROPHY_TIERS = [
    { label: "QUEENS CARD", kind: "Today's pick", glyph: "Q" },
    { label: "KINGS CARD", kind: "This week's pick", glyph: "K" },
    { label: "CROWN JEWEL", kind: "The Crown Jewel", glyph: "\u265b" }
  ];
  var emdTrophyCache = null;
  var emdTrophyLoading = false;
  function emdFetchTrophyPicks() {
    if (emdTrophyCache) { emdShowTrophyPicks(emdTrophyCache); return; }
    if (emdTrophyLoading) { emdAppendMessage('Still polishing the trophies\u2026 ask again in a moment.', 'bot'); return; }
    emdTrophyLoading = true;
    emdAppendMessage('Polishing the trophies\u2026', 'bot');
    var best = {}, pending = 9, failed = 0;
    ["emdexter", "projectdlab", "danceknight"].forEach(function (k) {
      var blog = KONG_ROOMS[k];
      EMD_TROPHY_TIERS.forEach(function (tier) {
        emdJSONP(blog.feed + "/-/" + encodeURIComponent(tier.label) + "?alt=json-in-script&max-results=1", function (data) {
          var post = null;
          if (data && data.feed && data.feed.entry && data.feed.entry.length) {
            var e = data.feed.entry[0], url = "";
            (e.link || []).forEach(function (l) { if (l.rel === "alternate") url = l.href; });
            if (url) post = { title: (e.title && e.title.$t) || "", url: url, published: (e.published && e.published.$t) || "", blog: blog.name };
          }
          if (post) { if (!best[tier.label] || post.published > best[tier.label].published) best[tier.label] = post; }
          else failed++;
          if (--pending === 0) {
            emdTrophyLoading = false;
            emdTrophyCache = { best: best, failed: failed };
            emdShowTrophyPicks(emdTrophyCache);
          }
        });
      });
    });
  }
  function emdShowTrophyPicks(cache) {
    if (cache.failed === 9) {
      emdAppendMessage('The Trophy Room feeds did not load just now \u2014 try again in a moment.', 'bot');
      return;
    }
    var html = '<div style="margin-bottom:8px;font-weight:700;color:#00d4ff;">\u265b Trophy Room \u2014 the House\u2019s picks</div>';
    EMD_TROPHY_TIERS.forEach(function (tier) {
      var p = cache.best[tier.label];
      if (p) {
        html += '<div style="margin-bottom:8px;"><span style="color:#94a3b8;font-size:11px;letter-spacing:.12em;text-transform:uppercase;">' + tier.kind + '</span><br>' +
          '<a href="' + emdEscapeHtml(p.url) + '" target="_blank" rel="noopener" style="color:#e2e8f0;font-weight:700;">' + tier.glyph + ' ' + emdEscapeHtml(p.title) + '</a> <span style="color:#94a3b8;font-size:11px;">(' + emdEscapeHtml(p.blog) + ')</span></div>';
      } else {
        html += '<div style="margin-bottom:8px;"><span style="color:#94a3b8;font-size:11px;letter-spacing:.12em;text-transform:uppercase;">' + tier.kind + '</span><br><span style="color:#94a3b8;font-style:italic;">Not earned yet.</span></div>';
      }
    });
    html += '<a href="' + emdRoom().base + '/p/trophy-room.html" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">Enter the Trophy Room \u2192</a>';
    emdAppendMessage(html, 'bot');
  }

  // ═══════════════════════════════════════════════════════════════
  //  V7.4 — MINI FIND YOUR ROOM QUIZ, IN-CHAT.
  //  Exactly 3 questions, adapted from the real 6-question quiz on
  //  the Find Your Room page (same questions, same scoring: 3 to a
  //  main room, 1 to a second room). With 3 questions the most a
  //  room can score is 9, so the King line is 7 (or a tie at 5+).
  //  The result is saved ONLY under the Buddy's own key
  //  (hok-buddy-quiz) — never under the platform keys.
  //  NOTE: the full quiz's "Enter" links point at /p/start-here.html,
  //  which does not exist on any blog (checked against the live
  //  pages feeds) — the mini quiz links to the live Begin page
  //  (/p/begin-your-journey-here.html) instead.
  //  ═══════════════════════════════════════════════════════════════
  var EMD_MINI_QUIZ = [
    { q: "Your perfect morning starts with\u2026",
      a: [
        { t: "Coffee, headlines, and a market chart", s: { emd: 3 } },
        { t: "A workout before the world wakes up", s: { pdl: 3 } },
        { t: "A playlist \u2014 and a game that rewards patience", s: { dkp: 3 } },
        { t: "A notebook and a plan for the day", s: { pdl: 2, emd: 1 } }
      ] },
    { q: "What are you trying to get better at right now?",
      a: [
        { t: "Thinking clearly about AI, money and business", s: { emd: 3 } },
        { t: "My body \u2014 and the habits that run it", s: { pdl: 3 } },
        { t: "My craft \u2014 dance, gaming, taste", s: { dkp: 3 } },
        { t: "All of it, honestly. That is why I am here", s: { emd: 1, pdl: 1, dkp: 1 } }
      ] },
    { q: "The House motto is \u201cCulture \u00b7 Movement \u00b7 Dominance\u201d. Which word is yours?",
      a: [
        { t: "Culture \u2014 taste is a skill", s: { dkp: 3 } },
        { t: "Movement \u2014 the body leads, the mind follows", s: { pdl: 3 } },
        { t: "Dominance \u2014 win the room, then win the day", s: { emd: 3 } },
        { t: "All three. I want the whole House", s: { emd: 1, pdl: 1, dkp: 1 } }
      ] }
  ];
  var EMD_MINI_RESULTS = {
    emd: { name: "EMDEXTER", room: "The Thinking Room",
      pitch: "You think in systems and argue with numbers, not vibes. EMDEXTER is your room \u2014 AI, business and money, with the hype stripped out.",
      links: [ { t: "Enter EMDEXTER \u2192", u: "EMD:/p/begin-your-journey-here.html" } ] },
    pdl: { name: "Project D Lab", room: "The Becoming Room",
      pitch: "You believe a better version of yourself is built, not wished for \u2014 one habit, one session, one honest log at a time.",
      links: [ { t: "Enter Project D Lab \u2192", u: "PDL:/p/begin-your-journey-here.html" } ] },
    dkp: { name: "DanceKnightPrime", room: "The Culture Room",
      pitch: "You learn sideways \u2014 through dance, games, music and the market \u2014 and your attention is trained like a skill.",
      links: [ { t: "Enter DanceKnightPrime \u2192", u: "DKP:/p/begin-your-journey-here.html" } ] },
    king: { name: "The King", room: "The Whole House Is Yours",
      pitch: "You did not pick a room. You picked the House \u2014 thinker, builder, player. The crown is yours. Wear it in every room.",
      links: [
        { t: "Enter EMDEXTER \u2192", u: "EMD:/p/begin-your-journey-here.html" },
        { t: "Enter Project D Lab \u2192", u: "PDL:/p/begin-your-journey-here.html" },
        { t: "Enter DanceKnightPrime \u2192", u: "DKP:/p/begin-your-journey-here.html" }
      ] }
  };
  var emdQuiz = null;
  function emdStartQuiz() {
    var saved = null;
    try { saved = JSON.parse(emdStoreGet("hok-buddy-quiz") || "null"); } catch (e) { saved = null; }
    if (saved && saved.result && EMD_MINI_RESULTS[saved.result]) {
      emdShowQuizResult(saved.result, saved.scores, true);
      return;
    }
    emdQuiz = { scores: { emd: 0, pdl: 0, dkp: 0 }, qi: 0 };
    emdAppendMessage('Three quick questions, then I will point you at your room. No wrong answers \u2014 only honest ones.', 'bot');
    emdRenderQuizQuestion();
  }
  function emdRenderQuizQuestion() {
    if (!emdQuiz) return;
    var q = EMD_MINI_QUIZ[emdQuiz.qi];
    var html = '<div style="color:#94a3b8;font-size:11px;letter-spacing:.15em;text-transform:uppercase;margin-bottom:6px;">Question ' + (emdQuiz.qi + 1) + ' of 3</div>' +
      '<div style="font-weight:700;margin-bottom:8px;">' + emdEscapeHtml(q.q) + '</div>';
    q.a.forEach(function (opt, j) {
      html += '<button type="button" class="emd-quiz-opt" onclick="emdQuizAnswer(' + j + ')">' + emdEscapeHtml(opt.t) + '</button>';
    });
    emdAppendMessage(html, 'bot');
  }
  function emdQuizAnswer(j) {
    if (!emdQuiz) return;
    var q = EMD_MINI_QUIZ[emdQuiz.qi];
    var opt = q.a[j]; if (!opt) return;
    emdAppendMessage(emdEscapeHtml(opt.t), 'user');
    var s = opt.s;
    for (var k in s) emdQuiz.scores[k] += s[k];
    emdQuiz.qi++;
    if (emdQuiz.qi < EMD_MINI_QUIZ.length) emdRenderQuizQuestion();
    else {
      var scores = emdQuiz.scores;
      var key = emdQuizPick(scores);
      try { window.localStorage.setItem("hok-buddy-quiz", JSON.stringify({ result: key, scores: scores, date: new Date().toISOString().slice(0, 10) })); } catch (e) {}
      emdQuiz = null;
      emdShowQuizResult(key, scores, false);
    }
  }
  function emdQuizPick(scores) {
    var keys = ["emd", "pdl", "dkp"], top = keys[0];
    keys.forEach(function (k) { if (scores[k] > scores[top]) top = k; });
    var tied = keys.filter(function (k) { return scores[k] === scores[top]; });
    if (scores[top] >= 7) return "king";
    if (tied.length > 1 && scores[top] >= 5) return "king";
    return top;
  }
  function emdShowQuizResult(key, scores, returning) {
    var r = EMD_MINI_RESULTS[key];
    var html = (returning ? '<div style="color:#94a3b8;font-size:12px;margin-bottom:6px;">Last time you took the mini quiz, you were\u2026</div>' : '') +
      '<div style="font-weight:700;color:#00d4ff;font-size:15px;">\u265b ' + emdEscapeHtml(r.name) + '</div>' +
      '<div style="color:#94a3b8;font-size:11px;letter-spacing:.2em;text-transform:uppercase;margin-bottom:6px;">' + emdEscapeHtml(r.room) + '</div>' +
      '<div style="margin-bottom:10px;">' + emdEscapeHtml(r.pitch) + '</div>';
    r.links.forEach(function (l) {
      html += '<a href="' + emdResolveLink(l.u) + '" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">' + emdEscapeHtml(l.t) + '</a><br>';
    });
    html += '<a href="' + emdRoom().base + '/p/find-your-room.html" target="_blank" rel="noopener" style="color:#00d4ff;font-size:12px;">Take the full 6-question quiz \u2192</a>' +
      '<div style="margin-top:8px;"><button type="button" class="emd-mini-btn" onclick="emdQuizRetake()">Retake the mini quiz</button></div>';
    emdAppendMessage(html, 'bot');
  }
  function emdQuizRetake() {
    try { window.localStorage.removeItem("hok-buddy-quiz"); } catch (e) {}
    emdQuiz = { scores: { emd: 0, pdl: 0, dkp: 0 }, qi: 0 };
    emdRenderQuizQuestion();
  }




/* v8.2 fix: inline onclick handlers need globals (IIFE scope) */
if(typeof emdAppendMessage==="function")window.emdAppendMessage=emdAppendMessage;
if(typeof emdApplyRoom==="function")window.emdApplyRoom=emdApplyRoom;
if(typeof emdArmIdleTimer==="function")window.emdArmIdleTimer=emdArmIdleTimer;
if(typeof emdAudioBarActive==="function")window.emdAudioBarActive=emdAudioBarActive;
if(typeof emdBuddyClose==="function")window.emdBuddyClose=emdBuddyClose;
if(typeof emdChangeSpeed==="function")window.emdChangeSpeed=emdChangeSpeed;
if(typeof emdChangeVoice==="function")window.emdChangeVoice=emdChangeVoice;
if(typeof emdChatOpen==="function")window.emdChatOpen=emdChatOpen;
if(typeof emdClearIdleTimer==="function")window.emdClearIdleTimer=emdClearIdleTimer;
if(typeof emdCurrentPost==="function")window.emdCurrentPost=emdCurrentPost;
if(typeof emdDetectRoom==="function")window.emdDetectRoom=emdDetectRoom;
if(typeof emdEscapeHtml==="function")window.emdEscapeHtml=emdEscapeHtml;
if(typeof emdFetchPage==="function")window.emdFetchPage=emdFetchPage;
if(typeof emdFetchRSS==="function")window.emdFetchRSS=emdFetchRSS;
if(typeof emdFetchTrophyPicks==="function")window.emdFetchTrophyPicks=emdFetchTrophyPicks;
if(typeof emdFinalizeRSS==="function")window.emdFinalizeRSS=emdFinalizeRSS;
if(typeof emdFreezeThisMonth==="function")window.emdFreezeThisMonth=emdFreezeThisMonth;
if(typeof emdFuzzySearch==="function")window.emdFuzzySearch=emdFuzzySearch;
if(typeof emdIdleFire==="function")window.emdIdleFire=emdIdleFire;
if(typeof emdJSONP==="function")window.emdJSONP=emdJSONP;
if(typeof emdLoadVoices==="function")window.emdLoadVoices=emdLoadVoices;
if(typeof emdMatchKnowledge==="function")window.emdMatchKnowledge=emdMatchKnowledge;
if(typeof emdMatchLabel==="function")window.emdMatchLabel=emdMatchLabel;
if(typeof emdNoteBuddyActivity==="function")window.emdNoteBuddyActivity=emdNoteBuddyActivity;
if(typeof emdParseFeedEntries==="function")window.emdParseFeedEntries=emdParseFeedEntries;
if(typeof emdQuizAnswer==="function")window.emdQuizAnswer=emdQuizAnswer;
if(typeof emdQuizPick==="function")window.emdQuizPick=emdQuizPick;
if(typeof emdQuizRetake==="function")window.emdQuizRetake=emdQuizRetake;
if(typeof emdRNNormUrl==="function")window.emdRNNormUrl=emdRNNormUrl;
if(typeof emdRNScore==="function")window.emdRNScore=emdRNScore;
if(typeof emdRNShared==="function")window.emdRNShared=emdRNShared;
if(typeof emdRNTopFive==="function")window.emdRNTopFive=emdRNTopFive;
if(typeof emdRNWords==="function")window.emdRNWords=emdRNWords;
if(typeof emdRankFor==="function")window.emdRankFor=emdRankFor;
if(typeof emdReadCourt==="function")window.emdReadCourt=emdReadCourt;
if(typeof emdReadLedger==="function")window.emdReadLedger=emdReadLedger;
if(typeof emdReadNextAnother==="function")window.emdReadNextAnother=emdReadNextAnother;
if(typeof emdReadStreak==="function")window.emdReadStreak=emdReadStreak;
if(typeof emdRenderQuizQuestion==="function")window.emdRenderQuizQuestion=emdRenderQuizQuestion;
if(typeof emdRenderReadNext==="function")window.emdRenderReadNext=emdRenderReadNext;
if(typeof emdRenderReadNextCard==="function")window.emdRenderReadNextCard=emdRenderReadNextCard;
if(typeof emdResolveLink==="function")window.emdResolveLink=emdResolveLink;
if(typeof emdRoom==="function")window.emdRoom=emdRoom;
if(typeof emdSearchLabel==="function")window.emdSearchLabel=emdSearchLabel;
if(typeof emdSeek==="function")window.emdSeek=emdSeek;
if(typeof emdSendMessage==="function")window.emdSendMessage=emdSendMessage;
if(typeof emdSetOuterRealmsBelow==="function")window.emdSetOuterRealmsBelow=emdSetOuterRealmsBelow;
if(typeof emdSetPlaying==="function")window.emdSetPlaying=emdSetPlaying;
if(typeof emdShowArticleResults==="function")window.emdShowArticleResults=emdShowArticleResults;
if(typeof emdShowArticles==="function")window.emdShowArticles=emdShowArticles;
if(typeof emdShowArticlesByLabel==="function")window.emdShowArticlesByLabel=emdShowArticlesByLabel;
if(typeof emdShowKnowledge==="function")window.emdShowKnowledge=emdShowKnowledge;
if(typeof emdShowPersonal==="function")window.emdShowPersonal=emdShowPersonal;
if(typeof emdShowQuizResult==="function")window.emdShowQuizResult=emdShowQuizResult;
if(typeof emdShowReadNext==="function")window.emdShowReadNext=emdShowReadNext;
if(typeof emdShowSuggestions==="function")window.emdShowSuggestions=emdShowSuggestions;
if(typeof emdShowTopLabels==="function")window.emdShowTopLabels=emdShowTopLabels;
if(typeof emdShowTrophyPicks==="function")window.emdShowTrophyPicks=emdShowTrophyPicks;
if(typeof emdShowWelcome==="function")window.emdShowWelcome=emdShowWelcome;
if(typeof emdSpeak==="function")window.emdSpeak=emdSpeak;
if(typeof emdStartProgress==="function")window.emdStartProgress=emdStartProgress;
if(typeof emdStartQuiz==="function")window.emdStartQuiz=emdStartQuiz;
if(typeof emdStopAudio==="function")window.emdStopAudio=emdStopAudio;
if(typeof emdStopProgress==="function")window.emdStopProgress=emdStopProgress;
if(typeof emdStoreGet==="function")window.emdStoreGet=emdStoreGet;
if(typeof emdToggleAudio==="function")window.emdToggleAudio=emdToggleAudio;
if(typeof emdToggleChat==="function")window.emdToggleChat=emdToggleChat;
if(typeof emdToggleMenu==="function")window.emdToggleMenu=emdToggleMenu;
if(typeof emdTogglePlay==="function")window.emdTogglePlay=emdTogglePlay;
if(typeof emdUpdateTime==="function")window.emdUpdateTime=emdUpdateTime;
if(typeof emdWelcomePersonal==="function")window.emdWelcomePersonal=emdWelcomePersonal;
if(typeof emdWireIdle==="function")window.emdWireIdle=emdWireIdle;
})();
