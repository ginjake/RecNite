"use strict";

// 配列の先頭がリーダー。参加承認の順序を保ち、離脱時には次のメンバーが先頭になる。
const sampleParty={members:[2],invited:new Set(["self"]),messages:[]};
const parties=new Set([sampleParty]);
function partyOf(id){return [...parties].find(p=>p.members.includes(id));}
function partyName(id){return id==="self"?prefs.username:people[id].name;}
function joinParty(party,id){
  if(!parties.has(party) || partyOf(id) || !party.invited.has(id))return;
  if(id!=="self" && (people[id].offline || relations[id].blocked))return;
  party.members.push(id);
  for(const group of parties)group.invited.delete(id);
}
function leaveParty(party,id){
  party.members=party.members.filter(member=>member!==id);
  if(!party.members.length){
    party.invited.clear();party.messages.length=0;parties.delete(party);
  }
}
function partyRecipients(party){
  return party.members.filter(id=>id!=="self" && !people[id].offline && !inviteRestriction(id));
}
function partyScreen(){
  const party=partyOf("self");
  if(!party){
    const incoming=parties.has(sampleParty) && sampleParty.invited.has("self") && !relations[sampleParty.members[0]].blocked;
    return `<section class="panel party-panel"><h2>パーティー</h2><button class="btn" data-party-create>パーティーを作る</button>
      ${incoming?`<h3>パーティーへの招待</h3><p translate="no">${escapedLabel(partyName(sampleParty.members[0]))}</p><div class="invite-actions"><button class="secondary" data-party-accept>参加する</button><button class="secondary" data-party-decline>辞退する</button></div>`:""}</section>`;
  }
  const available=people.map((p,id)=>({p,id})).filter(({p,id})=>relations[id].friend && !p.offline && !relations[id].blocked && !partyOf(id) && !party.invited.has(id));
  const members=party.members.map((id,index)=>`<li><strong translate="no">${escapedLabel(partyName(id))}</strong>${index===0?"<small>リーダー</small>":""}</li>`).join("");
  const pending=[...party.invited].filter(id=>id!=="self" && !relations[id].blocked && !people[id].offline);
  const recipients=partyRecipients(party);
  return `<div class="party-layout"><section class="panel party-panel"><h2>パーティー</h2><ul class="party-members">${members}</ul>
    <details class="party-picker"><summary>メンバーを招待</summary><form id="party-invite-form">
    ${available.map(({p,id})=>`<label><input type="checkbox" name="member" value="${id}"><span translate="no">${escapedLabel(p.name)}</span></label>`).join("") || "<p>招待できるフレンドはいません。</p>"}
    <button class="secondary" disabled>パーティーに招待</button></form></details>
    ${pending.length?`<p><span>招待中</span> · ${pending.map(id=>escapedLabel(partyName(id))).join("、")}</p>`:""}
    <h3>セッションへの招待</h3><p translate="no">${escapedLabel(sessionName())}</p>
    <button class="btn" data-party-session ${recipients.length?"":"disabled"}>パーティーを招待</button>
    <button class="minor" data-party-leave>パーティーを退出</button></section>
    <section class="panel party-panel"><h2>パーティーチャット</h2><ol class="invite-thread" id="party-log" aria-live="polite">
    ${party.messages.map(({from,text})=>`<li class="invite-bubble ${from==="self"?"outgoing":""}"><b translate="no">${escapedLabel(partyName(from))}</b><span translate="no">${escapedLabel(text)}</span></li>`).join("")}</ol>
    <form id="party-chat-form"><label>メッセージ<input name="message" autocomplete="off" maxlength="500" required></label><button class="secondary">送信</button></form></section>
    <details class="party-demo"><summary>デモ操作</summary><div class="invite-actions">
    ${pending.map(id=>`<button class="secondary" data-party-accept-member="${id}">${escapedLabel(partyName(id))} · <span>参加を再現</span></button>`).join("")}
    ${party.members.filter(id=>id!=="self").map(id=>`<button class="secondary" data-party-disconnect="${id}">${escapedLabel(partyName(id))} · <span>切断を再現</span></button>`).join("")}</div></details></div>`;
}
document.addEventListener("click",event=>{
  const button=event.target.closest("button");
  if(!button || currentPage!=="contacts" || contactView!=="party")return;
  const d=button.dataset,party=partyOf("self");
  if(!party && d.partyCreate!==undefined){
    for(const group of parties)group.invited.delete("self");
    parties.add({members:["self"],invited:new Set(),messages:[]});
  }else if(!party && d.partyAccept!==undefined && !relations[sampleParty.members[0]]?.blocked){
    joinParty(sampleParty,"self");
    if(sampleParty.members.includes("self"))sampleParty.messages.push({from:sampleParty.members[0],text:"こんにちは！"});
  }
  else if(!party && d.partyDecline!==undefined)sampleParty.invited.delete("self");
  else if(party && d.partyLeave!==undefined){
    leaveParty(party,"self");toast(party.members.length?"パーティーを退出しました":"パーティーを解散しました");
  }else if(party && d.partyAcceptMember!==undefined)joinParty(party,Number(d.partyAcceptMember));
  else if(party && d.partyDisconnect!==undefined)leaveParty(party,Number(d.partyDisconnect));
  else if(party && d.partySession!==undefined){
    const ids=partyRecipients(party);
    for(const id of ids)inviteThreads[id].push({outgoing:true,sessionId:state.activeSession,status:"sent"});
    if(ids.length)toast("招待を送りました");
  }else return;
  render();
});
document.addEventListener("change",event=>{
  const form=event.target.closest("#party-invite-form");
  if(form)form.querySelector("button").disabled=!form.querySelector(":checked");
});
document.addEventListener("submit",event=>{
  const form=event.target;
  if(form.id!=="party-chat-form" && form.id!=="party-invite-form")return;
  event.preventDefault();
  const party=partyOf("self");
  if(!party)return;
  if(form.id==="party-invite-form"){
    for(const input of form.querySelectorAll(":checked")){
      const id=Number(input.value);
      if(relations[id]?.friend && !relations[id].blocked && !people[id].offline && !partyOf(id))party.invited.add(id);
    }
    render();
  }else{
    const text=form.elements.message.value.trim();
    if(!text)return;
    party.messages.push({from:"self",text});
    render();
    const log=$("party-log");log.scrollTop=log.scrollHeight;
    $("party-chat-form").elements.message.focus({preventScroll:true});
  }
});
