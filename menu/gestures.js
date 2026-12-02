"use strict";
const gestures={wave:"手を振る",stand:"決めポーズ",salute:"星空の敬礼"};
let pose="idle",poseTimer=0;
function character(action){
  const arms={
    idle:["M39 56 32 72 34 82","M61 56 68 72 66 82"],
    wave:["M39 56 32 70 34 80","M61 56 76 47 78 31"],
    stand:["M39 56 24 64 36 75","M61 56 76 64 64 75"],
    salute:["M39 56 32 72 34 82","M61 56 79 51 65 39"]
  }[action];
  return `<svg viewBox="0 0 100 118" class="character pose-${action}" role="img" aria-label="${gestures[action] || "待機姿勢"}"><ellipse cx="50" cy="110" rx="31" ry="5" fill="#14232e" opacity=".45"/><g stroke="#273c49" stroke-width="10" stroke-linecap="round"><path d="M44 82 40 104 M56 82 61 104"/></g><g fill="none" stroke="#9ac4cb" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="${arms[0]}"/><path class="far-arm" d="${arms[1]}"/></g><rect x="36" y="51" width="28" height="35" rx="9" fill="#7299a6"/><rect x="39" y="53" width="22" height="18" rx="4" fill="#d7ebe4"/><path d="m45 62 7-4-2 5 6-2-8 7 1-5z" fill="#396240"/><rect x="30" y="17" width="40" height="36" rx="13" fill="#cce2d9"/><rect x="33" y="23" width="34" height="21" rx="8" fill="#21363d"/><path d="M40 33h6m9 0h6" stroke="#ccff7a" stroke-width="4" stroke-linecap="round"/><path d="M37 106h8m11 0h9" stroke="#afcdc7" stroke-width="6" stroke-linecap="round"/></svg>`;
}
function emotePanel(){
  const buttons=Object.entries(gestures).filter(([id])=>id!=="salute" || hasProduct("salute")).map(([id,label])=>`<button class="secondary" data-pose="${id}" aria-pressed="${pose===id}">${label}</button>`).join("");
  return `<section class="emote-panel"><div class="section-head"><h2>しぐさ</h2><button class="minor" data-emote-store>公式ショップ</button></div><div class="pose-controls"><div class="pose-stage">${character(pose)}</div><div class="pose-buttons">${buttons}<button class="minor" data-pose="idle" ${pose==="idle"?"disabled":""}>しぐさを止める</button></div></div></section>`;
}
function choosePose(id){
  if((id!=="idle" && !Object.hasOwn(gestures,id)) || (id==="salute" && !hasProduct(id)))return;
  clearTimeout(poseTimer);pose=id;
  const panel=document.querySelector(".emote-panel");
  if(panel){panel.outerHTML=emotePanel();document.querySelector(`[data-pose="${pose}"]:not(:disabled)`)?.focus({preventScroll:true});}
  const actor=document.getElementById("world-actor");
  actor.innerHTML=character(pose);
  if(id==="wave")poseTimer=setTimeout(()=>choosePose("idle"),2400);
}
