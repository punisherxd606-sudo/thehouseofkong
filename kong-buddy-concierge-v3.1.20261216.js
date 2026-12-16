/* Kong Buddy Concierge v3.1 mobile-fix hosted loader build - generated 2026-12-16 from kong-buddy-concierge-v3-snippet.html */
(function(){
var s=document.createElement("style");s.textContent="#hok-concierge{position:fixed!important;left:12px!important;right:12px!important;bottom:calc(236px + env(safe-area-inset-bottom))!important;z-index:9998!important;width:auto!important;max-width:340px!important;max-height:38dvh!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch;box-sizing:border-box!important;background:#050506;color:#f2ead8;border:1px solid #b8923f;border-radius:14px;padding:12px 40px 12px 14px!important;font-family:Georgia,serif;font-size:13px!important;line-height:1.45!important;box-shadow:0 8px 24px rgba(0,0,0,.55);opacity:0;transition:opacity .3s ease;cursor:pointer}#hok-concierge.hokc-show{opacity:1}#hok-concierge .hokc-k{color:#e6b94a;font-size:10px!important;letter-spacing:.14em;text-transform:uppercase;display:block;margin-bottom:3px}#hok-concierge .hokc-x{position:absolute;top:4px;right:6px;background:none;border:none;color:#b8a888;font-size:20px;line-height:1;cursor:pointer;padding:8px;min-width:36px;min-height:36px}#hok-concierge .hokc-go{display:block;margin-top:8px;padding:8px 0 2px;color:#e6b94a;font-size:13px!important;font-weight:700}#emdFabBtn{position:relative}#hok-buddy-badge{position:absolute;top:-2px;right:-2px;width:16px;height:16px;border-radius:50%;background:#f5c518;border:2px solid #050506;z-index:6;pointer-events:none}@media(min-width:641px){#hok-concierge{left:24px!important;right:auto!important;bottom:calc(248px + env(safe-area-inset-bottom))!important;width:320px!important;font-size:14px!important}}@media(prefers-reduced-motion:reduce){#hok-concierge{transition:none}}";document.head.appendChild(s);


(function(){
"use strict";
var RANKS=[{min:7,name:"Squire",unlock:"calculators unlock"},{min:30,name:"Knight",unlock:"the King\u2019s Ledger unlocks"},{min:100,name:"Silverback",unlock:"Lock-In unlocks"},{min:365,name:"Kong",unlock:"the highest rank in the House"}];
var BLOGS={
 "emdexter.blogspot.com":{room:"The Study",syllabus:"study",lib:"25 free guides and sheets wait in the Study Library",libUrl:"https://emdexter.blogspot.com/p/emdexter-resources.html",begin:"https://emdexter.blogspot.com/p/begin-your-journey-here.html",batchHost:"emdexter.blogspot.com",batchLabel:"MONEY MADNESS",batchName:"Money Madness",frame:"green"},
 "projectdlab.blogspot.com":{room:"The Forge",syllabus:"forge",lib:"75 free guides wait in the Forge Library",libUrl:"https://projectdlab.blogspot.com/p/forge-resources.html",begin:"https://projectdlab.blogspot.com/p/begin-your-journey-here.html",batchHost:"projectdlab.blogspot.com",batchLabel:"THE FORGE",batchName:"Forge Drops",frame:"yellow"},
 "danceknightprime.blogspot.com":{room:"The Stage",syllabus:"stage",lib:"Four Empires and the Stage essays are warm tonight",libUrl:"https://danceknightprime.blogspot.com/search/label/FOUR%20EMPIRES",begin:"https://danceknightprime.blogspot.com/p/begin-your-journey-here.html",batchHost:"projectdlab.blogspot.com",batchLabel:"THE FORGE",batchName:"Forge Drops",frame:"yellow"}
};
var SYLLABUS_TITLES={"study":["I Bought the Tool Before I Understood the Problem.","An 'AI Agent' And A Zapier Workflow Are Not The Same Thing.","I Trusted the Confident Tone. Polish Isn't a Source.","The Real Cost of Raising a Round Beyond the Headline Valuation.","Connecting AI To Your Own Data","What Dilution Looks Like Across Three Rounds.","CEO Corner: The Handbrake and the Open Road","On September 3, the Backup Went Down Too","Season R1 Capstone: Five Numbers","The Human Layer","Who Defines \u201cToo Capable\u201d?","Twelve Questions to Answer Before an AI Agent Goes Live"],"forge":["Kong Training","Kong Nutrition","Comparing Yourself to Men on Steroids","Kong Combat","Environment Design Beats Willpower","Why \u201cJust Be Consistent\u201d Fails","Healing Without an Apology","Welcome to the Corner Nobody Talks About","Desire isn't a switch","Win the Relationship, Not the Point","The Best Fight Is the One You Left Early","Forge Resources"],"stage":["Nobody Learned to Dance Alone","Footwork Isn't Technique. It's a Dialect.","What Musicality Actually Means in 2026","The Cypher and The Stage Are Not the Same Sport","Freestyle Isn't Made Up on the Spot","The Problem With Clean Dancing","Attention Is the First Material","The Doubt Economy, Explained","Confidence Isn't a Feeling. It's a Receipt.","What a Crowd Knows That a Judge Doesn't","Nobody Is Battling to Win Anymore","The Handshake Is the Whole Point of the Battle"]};
function pad(n){return (n<10?"0":"")+n;}
function dayStr(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());}
function yesterdayStr(d){return dayStr(new Date(d.getFullYear(),d.getMonth(),d.getDate()-1));}
function get(k){try{return window.localStorage.getItem(k);}catch(e){return null;}}
function set(k,v){try{window.localStorage.setItem(k,v);}catch(e){}}
function sget(k){try{return window.sessionStorage.getItem(k);}catch(e){return null;}}
function sset(k,v){try{window.sessionStorage.setItem(k,v);}catch(e){}}
function readState(blog){
 var streak=null,courtCount=0,syllabusDone=0;
 try{var s=JSON.parse(get("hok-streak")||"null");if(s&&typeof s.count==="number")streak={count:s.count,lastDate:s.lastDate||""};}catch(e){}
 try{var c=JSON.parse(get("hok-court")||"[]");if(c&&c.length!==undefined)courtCount=c.length;}catch(e){}
 try{var sv=JSON.parse(get("hok-syllabus-"+blog.syllabus)||"[]");if(Array.isArray(sv))syllabusDone=sv.length;}catch(e){}
 return {streak:streak,courtCount:courtCount,syllabusDone:syllabusDone};
}
// Pure decision (batch = {title,url,date,id}|null). Priority: milestone, streak risk, new batch, reading, trophy(Wed/Sat), court, first visit, library/university rotation.
function decide(state,blog,today,batch,seenBatchId){
 var s=state.streak,count=s?s.count:0,last=s?s.lastDate:"",i,r;
 for(i=0;i<RANKS.length;i++){r=RANKS[i];
  if(count===r.min-1&&last===dayStr(today))return{kind:"milestone",line:"Day "+count+" \u2014 "+r.name+" tomorrow. One more day and "+r.unlock+".",url:blog.begin};}
 if(count>=2&&last===yesterdayStr(today))return{kind:"streak-risk",line:"Day "+count+" streak is on the line. Read one post today and the crown stays lit.",url:blog.begin};
 if(batch&&batch.id&&batch.id!==seenBatchId){
  var age=(today-new Date(batch.date))/86400000;
  if(age>=-1&&age<=3)return{kind:"batch",batchId:batch.id,line:"New "+blog.batchName+" batch landed \u2014 look for the "+blog.frame+" frames. Latest: "+batch.title,url:batch.url};}
 if(state.syllabusDone>0&&state.syllabusDone<12){
  var titles=SYLLABUS_TITLES[blog.syllabus]||[];
  return{kind:"reading",line:"Your recommended reading in "+blog.room+": Read "+(state.syllabusDone+1)+" of 12 \u2014 "+(titles[state.syllabusDone]||"the next read"),url:blog.begin+"#hok-syllabus"};}
 var dow=today.getDay();
 if(dow===3||dow===6)return{kind:"trophy",line:"Batch day in the House \u2014 and the Trophy Room has fresh crowns. See who got picked.",url:blog.begin.replace("begin-your-journey-here","trophy-room")};
 if(state.courtCount>0)return{kind:"court",line:"Your Court holds "+state.courtCount+" saved "+(state.courtCount===1?"post":"posts")+". One is waiting for tonight.",url:blog.begin.replace("begin-your-journey-here","my-court")};
 if(!s||count===0)return{kind:"first",line:"Welcome to "+blog.room+". Start at Begin, read one post, light your streak \u2014 find the best version of yourself.",url:blog.begin};
 if(today.getDate()%2===0)return{kind:"university",line:"Kong University and the Dance Academy are being built complete \u2014 no shortcuts. Meanwhile, "+blog.lib+".",url:blog.libUrl};
 return{kind:"library",line:"Day "+count+". "+blog.lib+" \u2014 take one and use it this week.",url:blog.libUrl};
}
window.HOKConcierge={decide:decide,BLOGS:BLOGS,version:"3.1"};
function badge(on){
 var fab=document.getElementById("emdFabBtn");if(!fab)return;
 var b=document.getElementById("hok-buddy-badge");
 if(on&&!b){b=document.createElement("span");b.id="hok-buddy-badge";b.setAttribute("aria-hidden","true");fab.appendChild(b);}
 if(!on&&b&&b.parentNode)b.parentNode.removeChild(b);
}
function fetchBatch(blog,cb){
 var done=false;
 var cbName="hokcBatch"+Math.floor(Math.random()*1e9);
 window[cbName]=function(d){
  if(done)return;done=true;
  try{
   var e=(d.feed&&d.feed.entry&&d.feed.entry[0])||null;
   if(!e){cb(null);return;}
   var url="";(e.link||[]).forEach(function(l){if(l.rel==="alternate")url=l.href;});
   cb({title:(e.title&&e.title.$t)||blog.batchName,url:url,date:(e.published&&e.published.$t)||"",id:(e.id&&e.id.$t)||url});
  }catch(x){cb(null);}
 };
 var sc=document.createElement("script");
 sc.src="https://"+blog.batchHost+"/feeds/posts/summary/-/"+encodeURIComponent(blog.batchLabel)+"?alt=json-in-script&max-results=1&callback="+cbName;
 sc.onerror=function(){if(!done){done=true;cb(null);}};
 document.head.appendChild(sc);
 setTimeout(function(){if(!done){done=true;cb(null);}},4000);
}
function show(){
 var blog=BLOGS[window.location.hostname];if(!blog)return;
 var today=new Date(),todayKey=dayStr(today);
 if(sget("hok-concierge-v3-session")===todayKey)return;
 var rec={date:todayKey,count:0,seenBatchId:""};
 try{var old=JSON.parse(get("hok-concierge-v3")||"null");if(old&&old.date===todayKey)rec=old;else if(old&&old.seenBatchId)rec.seenBatchId=old.seenBatchId;}catch(e){}
 if(rec.count>=2)return;
 fetchBatch(blog,function(batch){
  var pick=decide(readState(blog),blog,today,batch,rec.seenBatchId);
  if(!pick)return;
  sset("hok-concierge-v3-session",todayKey);
  rec.count+=1;if(pick.batchId)rec.seenBatchId=pick.batchId;
  set("hok-concierge-v3",JSON.stringify(rec));
  badge(true);
  var el=document.createElement("div");el.id="hok-concierge";el.setAttribute("role","status");
  var k=document.createElement("span");k.className="hokc-k";k.textContent="\u265b Kong Buddy";
  var t=document.createElement("span");t.textContent=pick.line;
  var go=document.createElement("span");go.className="hokc-go";go.textContent="Take me there \u2192";
  var x=document.createElement("button");x.className="hokc-x";x.setAttribute("aria-label","Dismiss");x.textContent="\u00d7";
  el.appendChild(k);el.appendChild(t);el.appendChild(go);el.appendChild(x);
  document.body.appendChild(el);
  var gone=false,timer=null;
  function dismiss(clearBadge){if(gone)return;gone=true;if(clearBadge)badge(false);el.classList.remove("hokc-show");setTimeout(function(){if(el.parentNode)el.parentNode.removeChild(el);},500);}
  function arm(){timer=setTimeout(function(){dismiss(false);},25000);}
  el.addEventListener("mouseenter",function(){if(timer)clearTimeout(timer);});
  el.addEventListener("mouseleave",arm);
  el.addEventListener("focusin",function(){if(timer)clearTimeout(timer);});
  x.addEventListener("click",function(ev){ev.stopPropagation();dismiss(true);});
  el.addEventListener("click",function(){badge(false);window.location.href=pick.url;});
  var fab=document.getElementById("emdFabBtn");
  if(fab)fab.addEventListener("click",function(){badge(false);dismiss(true);});
  setTimeout(function(){el.classList.add("hokc-show");arm();},60);
 });
}
function schedule(){var run=function(){try{show();}catch(e){}};if(window.requestIdleCallback)requestIdleCallback(run,{timeout:4000});else setTimeout(run,3000);}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){setTimeout(schedule,2500);});
else setTimeout(schedule,2500);
})();


})();