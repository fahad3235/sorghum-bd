"use strict";
const C=window.SorghumCore;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let lang=localStorage.getItem("sorghum-bd-lang")==="bn"?"bn":"en";
let tab="guide",useCat="all",useQ="",quizAns={},quizDone=false;
const T={
en:{sub:"Jowar (Sorghum bicolor) in Bangladesh — the drought-hardy cereal that nearly vanished, explained offline.",tabs:{guide:"Guide",uses:"Uses",plan:"Plan",safety:"Fodder safety",log:"Harvest log",quiz:"Quiz",data:"Data"},src:"Source",nutT:"Kitchen scaler — dry grain (USDA)",grams:"Dry grain (g)",calc:"Calculate",nutErr:"Please check the grams (1–5000).",kcal:"kcal",protein:"protein",fibre:"fibre",carb:"carbs",fat:"fat",
usesNote:"Search uses of sorghum. Food / fodder / industry filter.",searchPh:"Search uses…",all:"All",food:"Food",fodder:"Fodder",industry:"Industry",noUses:"No uses match. Clear the search.",
planT:"Plot planner — estimate, not a promise",area:"Area (decimal)",scenario:"Yield scenario",sow:"Sowing date (optional)",planBtn:"Estimate",planErr:"Please check the area (decimal, above 0).",ha:"hectare",bigha:"bigha",yieldKg:"estimated grain",plants:"plants at 60×10 cm trial spacing",planNote:"Scenarios are labelled: the 2018 national average vs BARI Gazipur best-treatment trial yields. Your field will differ — soil, weeds and weather decide. No fertiliser prescription: Bangladesh has no official sorghum fertiliser recommendation yet; ask your local DAE office for seed rate and inputs.",
sowBand:{"trial-window":"Inside the BARI Gazipur trial sowing window (25 Nov–1 Dec sowings; this band allows 15 Nov–10 Dec).","early":"Earlier than the Gazipur trial sowings (late November).","late":"Later than the Gazipur trial sowings — rabi harvest would push past early April.","off-season":"Outside the rabi pattern in the BARI trials. Sorghum also grows in kharif elsewhere, but this app only documents the rabi trial window."},
safeT:"Fodder safety checker — prussic acid (dhurrin)",safeNote:"A screening aid from extension guidance, not a lab test. When in doubt, do not feed it — ask a livestock officer.",height:"Plant height (cm)",form:"Form",fresh:"Fresh / grazing / green chop",hay:"Hay (cured dry)",silage:"Silage (ensiled 1–2+ weeks)",young:"Young plants or fresh regrowth / tillers",drought:"Drought-stunted or just rained after drought",frost:"Frosted or freeze-damaged",check:"Check",safeErr:"Please check the height in cm.",
level:{high:"HIGH RISK — do not graze or green-feed this now.",caution:"CAUTION — risk factors present or fresh forage; delay, dilute with other feed, or ensile/cure first.",lower:"LOWER RISK — cured/ensiled and no flagged stress. Still introduce gradually."},
reason:{short:"Under ~50 cm (20 in): extension guidance says avoid grazing.",young:"Young tissue and regrowth carry the most dhurrin.",drought:"Drought-stunted plants and post-drought regrowth concentrate dhurrin.",frost:"Frost damage frees prussic acid; wait days after a freeze before grazing."},
logT:"Harvest log (saved on this device only)",date:"Date",kg:"Grain harvested (kg)",note:"Note (optional)",add:"Add entry",logErr:"Please check date (not future) and kg.",emptyLog:"No entries yet. Add your first harvest above.",total:"Total logged",del:"Delete",
quizT:"Quiz — 8 questions",submit:"Check answers",best:"Best score",score:"You scored",again:"Try again",
dataT:"Your data",export:"Export JSON",import:"Import JSON",erase:"Erase all local data",dataNote:"Export downloads your harvest log + language. Import replaces the log after strict validation. Erase clears this app's local storage.",importOk:"Imported.",importBad:"Import failed — file not valid for this app.",erased:"Erased.",
foot:"Offline guide. Facts are source-labelled; planner outputs are estimates. No live prices, no medical claims, no fertiliser prescription."},
bn:{sub:"বাংলাদেশে জোয়ার (Sorghum bicolor) — প্রায় হারিয়ে যাওয়া খরাসহিষ্ণু শস্য, অফলাইনে ব্যাখ্যা।",tabs:{guide:"গাইড",uses:"ব্যবহার",plan:"পরিকল্পনা",safety:"গোখাদ্য নিরাপত্তা",log:"ফসল লগ",quiz:"কুইজ",data:"ডেটা"},src:"উৎস",nutT:"রান্নাঘর হিসাব — শুকনো দানা (USDA)",grams:"শুকনো দানা (গ্রাম)",calc:"হিসাব করুন",nutErr:"গ্রাম ঠিক করুন (১–৫০০০)।",kcal:"কিলোক্যালরি",protein:"প্রোটিন",fibre:"আঁশ",carb:"শর্করা",fat:"চর্বি",
usesNote:"জোয়ারের ব্যবহার খুঁজুন। খাদ্য / গোখাদ্য / শিল্প ফিল্টার।",searchPh:"ব্যবহার খুঁজুন…",all:"সব",food:"খাদ্য",fodder:"গোখাদ্য",industry:"শিল্প",noUses:"কোনো ব্যবহার মিলল না। খোঁজ মুছুন।",
planT:"জমি পরিকল্পনা — অনুমান, প্রতিশ্রুতি নয়",area:"জমি (শতাংশ)",scenario:"ফলনের দৃশ্য",sow:"বপনের তারিখ (ঐচ্ছিক)",planBtn:"অনুমান করুন",planErr:"জমির পরিমাণ ঠিক করুন (শতাংশ, ০-এর বেশি)।",ha:"হেক্টর",bigha:"বিঘা",yieldKg:"আনুমানিক দানা",plants:"গাছ (৬০×১০ সেমি পরীক্ষার দূরত্বে)",planNote:"দৃশ্যগুলো লেবেল করা: ২০১৮ জাতীয় গড় বনাম বারি গাজীপুর সেরা-মাত্রার পরীক্ষার ফলন। আপনার জমিতে ফল ভিন্ন হবে — মাটি, আগাছা ও আবহাওয়া ঠিক করে। সারের প্রেসক্রিপশন নেই: বাংলাদেশে জোয়ারের সরকারি সার-সুপারিশ এখনো নেই; বীজের হার ও উপকরণের জন্য স্থানীয় কৃষি অফিসে জিজ্ঞেস করুন।",
sowBand:{"trial-window":"বারি গাজীপুর পরীক্ষার বপন-সময়ের মধ্যে (বপন ২৫ নভেম্বর–১ ডিসেম্বর; এই ব্যান্ড ১৫ নভেম্বর–১০ ডিসেম্বর)।","early":"গাজীপুর পরীক্ষার বপনের (নভেম্বরের শেষ) চেয়ে আগে।","late":"গাজীপুর পরীক্ষার বপনের চেয়ে দেরি — রবি ফসল কাটা এপ্রিলের শুরুর পরে যাবে।","off-season":"বারি পরীক্ষার রবি ধাঁচের বাইরে। অন্যত্র খরিফেও জোয়ার হয়, তবে এই অ্যাপ শুধু রবি পরীক্ষার সময় নথিভুক্ত করে।"},
safeT:"গোখাদ্য নিরাপত্তা পরীক্ষা — প্রুসিক অ্যাসিড (ধুরিন)",safeNote:"সম্প্রসারণ নির্দেশনা থেকে ছাঁকনি-সহায়ক, ল্যাব পরীক্ষা নয়। সন্দেহ হলে খাওয়াবেন না — প্রাণিসম্পদ কর্মকর্তাকে জিজ্ঞেস করুন।",height:"গাছের উচ্চতা (সেমি)",form:"রূপ",fresh:"সবুজ / চরানো / কাঁচা কাটা",hay:"খড় (শুকনো)",silage:"সাইলেজ (১–২+ সপ্তাহ)",young:"কচি গাছ বা নতুন গজানো অংশ",drought:"খরায় বামন বা খরার পর বৃষ্টি পেয়েছে",frost:"হিম/তুষারে ক্ষতিগ্রস্ত",check:"পরীক্ষা করুন",safeErr:"উচ্চতা সেমিতে ঠিক করুন।",
level:{high:"উচ্চ ঝুঁকি — এখন চরাবেন না বা কাঁচা খাওয়াবেন না।",caution:"সতর্কতা — ঝুঁকির কারণ আছে বা কাঁচা খাদ্য; দেরি করুন, অন্য খাদ্যের সঙ্গে মেশান, বা আগে সাইলেজ/শুকনো করুন।",lower:"কম ঝুঁকি — শুকনো/সাইলেজ এবং চিহ্নিত চাপ নেই। তবু ধীরে ধীরে শুরু করুন।"},
reason:{short:"প্রায় ৫০ সেমির (২০ ইঞ্চি) নিচে: সম্প্রসারণ নির্দেশনা চরাতে নিষেধ করে।",young:"কচি অংশ ও নতুন গজানোতে ধুরিন সবচেয়ে বেশি।",drought:"খরায় বামন গাছ ও খরা-পরবর্তী গজানোতে ধুরিন ঘন হয়।",frost:"হিমের ক্ষতিতে প্রুসিক অ্যাসিড মুক্ত হয়; হিমের পর কয়েকদিন অপেক্ষা করুন।"},
logT:"ফসল লগ (শুধু এই ডিভাইসে সংরক্ষিত)",date:"তারিখ",kg:"তোলা দানা (কেজি)",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",logErr:"তারিখ (ভবিষ্যৎ নয়) ও কেজি ঠিক করুন।",emptyLog:"এখনো কোনো এন্ট্রি নেই। উপরে প্রথম ফসল যোগ করুন।",total:"মোট লগ",del:"মুছুন",
quizT:"কুইজ — ৮টি প্রশ্ন",submit:"উত্তর দেখুন",best:"সেরা স্কোর",score:"আপনার স্কোর",again:"আবার চেষ্টা",
dataT:"আপনার ডেটা",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব স্থানীয় ডেটা মুছুন",dataNote:"রপ্তানিতে ফসল লগ + ভাষা ডাউনলোড হয়। আমদানি কঠোর যাচাইয়ের পর লগ বদলায়। মুছলে এই অ্যাপের স্থানীয় স্টোরেজ পরিষ্কার হয়।",importOk:"আমদানি হয়েছে।",importBad:"আমদানি ব্যর্থ — ফাইলটি এই অ্যাপের জন্য বৈধ নয়।",erased:"মোছা হয়েছে।",
foot:"অফলাইন গাইড। তথ্যে উৎসের লেবেল আছে; পরিকল্পনার ফল অনুমান। লাইভ দাম নেই, চিকিৎসা দাবি নেই, সারের প্রেসক্রিপশন নেই।"}};
const t=()=>T[lang],f=(n,d)=>C.fmt(n,lang,d);
function getLog(){try{const v=JSON.parse(localStorage.getItem("sorghum-bd-log")||"[]");return Array.isArray(v)?v:[];}catch(e){return[];}}
function setLog(v){localStorage.setItem("sorghum-bd-log",JSON.stringify(v));}
function render(){
  document.documentElement.lang=lang==="bn"?"bn":"en";
  $("subtitle").textContent=t().sub;$("foot").textContent=t().foot;
  $("langBtn").textContent=lang==="bn"?"English":"বাংলা";
  $("tabs").innerHTML=Object.keys(t().tabs).map(k=>`<button type="button" role="tab" data-tab="${k}" class="${tab===k?"on":""}">${t().tabs[k]}</button>`).join("");
  document.querySelectorAll("#tabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render();});
  ({guide:vGuide,uses:vUses,plan:vPlan,safety:vSafety,log:vLog,quiz:vQuiz,data:vData})[tab]();
}
function vGuide(){
  $("app").innerHTML=`<div class="grid">${C.FACTS.map(x=>`<article class="card"><h2>${esc(x[lang].t)}</h2><p>${esc(x[lang].b)}</p><p class="src">${t().src}: ${esc(x.src)}</p></article>`).join("")}</div>
  <section class="panel"><h2>${t().nutT}</h2><label>${t().grams}<input id="nutG" type="number" value="60" min="1"></label><button id="nutBtn" type="button">${t().calc}</button><p id="nutOut" class="out"></p></section>`;
  const calc=()=>{const r=C.nutrition($("nutG").value);$("nutOut").textContent=r.ok?`${f(r.grams)} g = ${f(Math.round(r.kcal))} ${t().kcal} · ${f(r.protein,1)} g ${t().protein} · ${f(r.fibre,1)} g ${t().fibre} · ${f(r.carb,1)} g ${t().carb} · ${f(r.fat,1)} g ${t().fat}`:t().nutErr;};
  $("nutBtn").onclick=calc;calc();
}
function vUses(){
  const q=useQ.trim().toLowerCase();
  const list=C.USES.filter(u=>(useCat==="all"||u.cat===useCat)&&(!q||(u.en.t+u.en.b+u.bn.t+u.bn.b).toLowerCase().includes(q)));
  $("app").innerHTML=`<p>${t().usesNote}</p><div class="row"><input id="useQ" type="search" placeholder="${t().searchPh}" value="${esc(useQ)}">
  ${["all","food","fodder","industry"].map(c=>`<button type="button" data-cat="${c}" class="${useCat===c?"on":""}">${t()[c]}</button>`).join("")}</div>
  ${list.length?`<div class="grid">${list.map(u=>`<article class="card"><span class="tag">${t()[u.cat]}</span><h2>${esc(u[lang].t)}</h2><p>${esc(u[lang].b)}</p></article>`).join("")}</div>`:`<p class="empty">${t().noUses}</p>`}`;
  $("useQ").oninput=e=>{useQ=e.target.value;const v=e.target.value;vUses();const el=$("useQ");el.focus();el.setSelectionRange(v.length,v.length);};
  document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>{useCat=b.dataset.cat;vUses();});
}
function vPlan(){
  $("app").innerHTML=`<section class="panel"><h2>${t().planT}</h2>
  <label>${t().area}<input id="area" type="number" value="33" min="0" step="any"></label>
  <label>${t().scenario}<select id="scen">${Object.keys(C.SCENARIOS).map(k=>`<option value="${k}">${esc(C.SCENARIOS[k][lang])} — ${f(C.SCENARIOS[k].tHa,2)} t/ha</option>`).join("")}</select></label>
  <label>${t().sow}<input id="sow" type="date" value="2026-11-28"></label>
  <button id="planBtn" type="button">${t().planBtn}</button><p id="planOut" class="out"></p><p class="src">${t().planNote}</p></section>`;
  const calc=()=>{const r=C.plan($("area").value,$("scen").value);if(!r.ok){$("planOut").textContent=t().planErr;return;}
    let s=`${f(r.areaDec)} decimal = ${f(r.ha,4)} ${t().ha} (${f(r.bigha,2)} ${t().bigha}) · ${t().yieldKg}: ${f(Math.round(r.yieldKg))} kg · ${f(r.plants)} ${t().plants}`;
    const sw=C.sowingCheck($("sow").value);if(sw.ok)s+=" — "+t().sowBand[sw.band];
    $("planOut").textContent=s;};
  $("planBtn").onclick=calc;calc();
}
function vSafety(){
  $("app").innerHTML=`<section class="panel"><h2>${t().safeT}</h2><p>${t().safeNote}</p>
  <label>${t().height}<input id="h" type="number" value="35" min="0"></label>
  <label>${t().form}<select id="form"><option value="fresh">${t().fresh}</option><option value="hay">${t().hay}</option><option value="silage">${t().silage}</option></select></label>
  <label class="chk"><input id="young" type="checkbox" checked> ${t().young}</label>
  <label class="chk"><input id="drought" type="checkbox"> ${t().drought}</label>
  <label class="chk"><input id="frost" type="checkbox"> ${t().frost}</label>
  <button id="safeBtn" type="button">${t().check}</button><p id="safeOut" class="out"></p></section>`;
  const calc=()=>{const r=C.fodderSafety({heightCm:$("h").value,form:$("form").value,young:$("young").checked,drought:$("drought").checked,frost:$("frost").checked});
    $("safeOut").textContent=r.ok?t().level[r.level]+(r.reasons.length?" "+r.reasons.map(x=>t().reason[x]).join(" "):""):t().safeErr;};
  $("safeBtn").onclick=calc;calc();
}
function vLog(){
  const log=getLog(),today=new Date().toISOString().slice(0,10);
  $("app").innerHTML=`<section class="panel"><h2>${t().logT}</h2>
  <label>${t().date}<input id="ld" type="date" value="${today}"></label>
  <label>${t().kg}<input id="lkg" type="number" min="0" step="any" placeholder="120"></label>
  <label>${t().note}<input id="lnote" type="text" maxlength="120"></label>
  <button id="addBtn" type="button">${t().add}</button><p id="logOut" class="out"></p>
  ${log.length?`<p>${t().total}: ${f(log.reduce((s,e)=>s+e.kg,0),1)} kg</p><ul class="log">${log.map((e,i)=>`<li>${esc(e.date)} — ${f(e.kg,1)} kg ${esc(e.note)} <button type="button" data-del="${i}">${t().del}</button></li>`).join("")}</ul>`:`<p class="empty">${t().emptyLog}</p>`}</section>`;
  $("addBtn").onclick=()=>{const v=C.validateLog({date:$("ld").value,kg:$("lkg").value,note:$("lnote").value},today);
    if(!v.ok){$("logOut").textContent=t().logErr;return;}const l=getLog();l.push(v.entry);setLog(l);vLog();};
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{const l=getLog();l.splice(+b.dataset.del,1);setLog(l);vLog();});
}
function vQuiz(){
  const best=localStorage.getItem("sorghum-bd-best");
  $("app").innerHTML=`<section class="panel"><h2>${t().quizT}</h2>${best?`<p>${t().best}: ${f(+best)}/8</p>`:""}
  ${C.QUIZ.map((q,i)=>`<fieldset><legend>${f(i+1)}. ${esc(q[lang].q)}</legend>${q[lang].o.map((o,j)=>`<label class="chk"><input type="radio" name="q${i}" value="${j}" ${quizAns[i]===j?"checked":""}> ${esc(o)}${quizDone&&j===q.a?" ✓":""}</label>`).join("")}</fieldset>`).join("")}
  <button id="quizBtn" type="button">${quizDone?t().again:t().submit}</button><p id="quizOut" class="out"></p></section>`;
  document.querySelectorAll("input[type=radio]").forEach(r=>r.onchange=()=>{quizAns[+r.name.slice(1)]=+r.value;});
  $("quizBtn").onclick=()=>{if(quizDone){quizAns={};quizDone=false;vQuiz();return;}
    let s=0;C.QUIZ.forEach((q,i)=>{if(quizAns[i]===q.a)s++;});quizDone=true;
    if(!best||s>+best)localStorage.setItem("sorghum-bd-best",String(s));
    vQuiz();$("quizOut").textContent=`${t().score} ${f(s)}/8`;};
}
function vData(){
  $("app").innerHTML=`<section class="panel"><h2>${t().dataT}</h2><p>${t().dataNote}</p>
  <button id="expBtn" type="button">${t().export}</button>
  <label>${t().import}<input id="impFile" type="file" accept="application/json"></label>
  <button id="eraseBtn" type="button">${t().erase}</button><p id="dataOut" class="out"></p></section>`;
  $("expBtn").onclick=()=>{const blob=new Blob([JSON.stringify({app:"sorghum-bd",lang,log:getLog()},null,2)],{type:"application/json"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="sorghum-bd-export.json";a.click();URL.revokeObjectURL(a.href);};
  $("impFile").onchange=async e=>{try{const obj=JSON.parse(await e.target.files[0].text());const v=C.validateImport(obj);
    if(!v.ok){$("dataOut").textContent=t().importBad;return;}setLog(v.log);$("dataOut").textContent=t().importOk;}catch(err){$("dataOut").textContent=t().importBad;}};
  $("eraseBtn").onclick=()=>{["sorghum-bd-log","sorghum-bd-best","sorghum-bd-lang"].forEach(k=>localStorage.removeItem(k));$("dataOut").textContent=t().erased;};
}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("sorghum-bd-lang",lang);render();};
render();
