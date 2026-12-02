"use strict";
const settingsPanels={
  audio:["音声","mic"], display:["表示","desktop"], movement:["移動","compass"], device:["デバイス","tool"],
  network:["通信","worlds"], performance:["パフォーマンス","session"], locale:["言語と時刻","settings"],menu:["メニューに追加","home"]
};
const preferenceFields={
  display:[
    ["sessionNotices","ユーザーの参加・退室",["表示","非表示"]],
    ["friendNotices","フレンドのオンライン",["表示","非表示"]],
    ["roleNotices","権限の変更",["表示","非表示"]]
  ],
  movement:[
    ["turn","旋回方法",["スナップターン","スムーズターン"]],
    ["turnAngle","スナップターンの角度",["15°","30°","45°","60°","90°"]],
    ["head","頭の向きに移動",["オフ","オン"]]
  ],
  device:[["hand","利き手",["右手","左手"]]],
  performance:[
    ["disableSecondaryMotion","揺れ物を無効にする",["オフ","オン"]],
    ["texture","テクスチャの最大サイズ",["2048 px","512 px","1024 px","4096 px","8192 px"]],
    ["uploads","同時アップロード数",["2","1","4","8"]],
    ["downloads","同時ダウンロード数",["4","1","2","8"]],
    ["polygons","表示するアバターの最大ポリゴン数",["制限なし","50,000","100,000","250,000","500,000"]],
    ["size","表示するアバターの最大容量",["制限なし","10 MB","25 MB","50 MB","100 MB"]]
  ]
};
const settingsKey="recnite.client-settings.v1";
const preferences={},domainRules=new Map();
function domainName(input){
  let hostname=input.trim().toLowerCase().replace(/\.$/,"");
  if(!hostname || /[\s/\\:@?#%*]/u.test(hostname))throw Error("domain");
  hostname=new URL("https://"+hostname).hostname;
  if(hostname.length>253 || !hostname.split(".").every(part=>/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(part)))throw Error("domain");
  return hostname;
}
let savedSettings;
try{savedSettings=JSON.parse(localStorage.getItem(settingsKey));}catch{}
for(const fields of Object.values(preferenceFields)){
  for(const [key,,options] of fields)preferences[key]=options.includes(savedSettings?.values?.[key])?savedSettings.values[key]:(key==="turnAngle"?"45°":options[0]);
}
const savedSpeed=Number(String(savedSettings?.values?.noclipSpeed).replace(/ m\/s$/,""));
preferences.noclipSpeed=Number.isInteger(savedSpeed) && savedSpeed>=1 && savedSpeed<=60?savedSpeed:2;
preferences.locomotion=savedSettings?.values?.locomotion==="スムーズ移動"?"歩行":savedSettings?.values?.locomotion || "歩行";
for(const [host,mode] of Object.entries(savedSettings?.domains ?? {"media.example.org":"allow","unknown.example.net":"block"})){
  try{if(mode==="allow" || mode==="block")domainRules.set(domainName(host),mode);}catch{}
}
function saveClientSettings(){
  try{localStorage.setItem(settingsKey,JSON.stringify({values:preferences,domains:Object.fromEntries(domainRules),toolTabs:[...openToolTabs]}));}
  catch{toast("変更はこの画面でのみ有効です");}
}
function panelPicker(){
  const entries=Object.entries(settingsPanels);
  if(relations.some(r=>r.blocked))entries.push(["safety",["ブロック中のユーザー","contacts"]]);
  return `<h1>設定</h1><div class="settings-tiles">${entries.map(([id,[label,glyph]])=>`<button class="settings-tile" data-settings-panel="${id}">${icon(glyph)}<strong>${label}</strong></button>`).join("")}</div>`;
}
function avatarVisibilityPreview(){
  const polygonLimit=parseInt(preferences.polygons.replaceAll(",","")) || Infinity;
  const sizeLimit=parseInt(preferences.size) || Infinity;
  const visible=85000<=polygonLimit && 32<=sizeLimit;
  return `<div class="setting"><div><b>アバター表示例</b><p class="small">85,000 polygons · 32 MB</p></div><b>${visible?"表示":"非表示"}</b></div>`;
}
function preferencePanel(section){
  const fields=preferenceFields[section].map(([key,label,options])=>{
    if(section==="performance" && key!=="disableSecondaryMotion")return `<div class="setting preference-row"><label for="pref-${key}">${label}</label><select data-preference="${key}" id="pref-${key}">${options.map(option=>`<option value="${option}" ${preferences[key]===option?"selected":""}>${option}</option>`).join("")}</select></div>`;
    return `<div class="setting preference-row" id="pref-${key}" ${key==="turnAngle" && preferences.turn!=="スナップターン"?"hidden":""}><b>${label}</b><div class="setting-choices" role="group" aria-label="${label}">${options.map(value=>`<button class="secondary" data-choice="${key}" value="${value}" aria-pressed="${preferences[key]===value}">${value}</button>`).join("")}</div></div>`;
  }).join("");
  const note=section==="performance"?'<p class="small">ポリゴン数または容量が上限を超えた相手のアバターを非表示にします。</p>':"";
  const speed=section==="movement"?`<div class="volume-row noclip-speed"><label for="pref-noclipSpeed">ノークリップの速度</label><input type="range" id="pref-noclipSpeed" data-preference="noclipSpeed" min="1" max="60" step="1" value="${preferences.noclipSpeed}"><output for="pref-noclipSpeed">${preferences.noclipSpeed} m/s</output></div>`:"";
  return `<section class="panel">${fields}${speed}${note}${section==="performance"?`<div id="visibility-preview">${avatarVisibilityPreview()}</div>`:""}</section>`;
}
function noticePreview(){
  const examples={sessionNotices:"Mio が参加しました",friendNotices:"Luna がオンラインになりました",roleNotices:"Ren の権限が変更されました"};
  return Object.entries(examples).filter(([key])=>preferences[key]==="表示").map(([,message])=>`<p>${message}</p>`).join("") || '<p class="small">表示する通知はありません。</p>';
}
function settingsScreen(){
  const section=location.hash.split("/")[1];
  if(!Object.hasOwn(settingsPanels,section) && section!=="safety")return panelPicker();
  let content;
  if(section==="audio")content=mixerPanel();
  else if(section==="display")content=preferencePanel(section)+`<section class="panel"><h2>通知の表示例</h2><div id="notice-preview">${noticePreview()}</div></section>`;
  else if(section==="menu")content=`<section class="panel home-tools"><div>${Object.entries(toolPages).map(([key,name])=>`<button data-toggle-tool="${key}" aria-pressed="${openToolTabs.has(key)}" class="tool-choice">${icon(key)}<span>${name}</span><b class="tool-check" aria-hidden="true">✓</b></button>`).join("")}</div></section>`;
  else if(section==="network")content=networkPanel();
  else if(section==="locale")content=menuLocale.panel;
  else if(section==="safety")content=`<section class="panel"><div class="invite-actions">${people.map((p,i)=>relations[i].blocked?`<button class="secondary" data-person="${i}">${p.name}</button>`:"").join("")}</div></section>`;
  else content=preferencePanel(section);
  const title=settingsPanels[section]?.[0] ?? "ブロック中のユーザー";
  return `<div class="screen-heading"><h1>${title}</h1><button class="secondary" data-page="settings">設定一覧へ</button></div>${content}`;
}
function filteredRules(term=""){
  const rows=[...domainRules].filter(([host])=>host.includes(term.trim().toLowerCase())).sort(([a],[b])=>a.localeCompare(b));
  return rows.map(([host,mode])=>`<div class="domain-row"><b translate="no">${host}</b><div role="group" aria-label="${host}">${["allow","block"].map(action=>`<button class="secondary" data-rule="${action}" data-domain="${host}" aria-pressed="${action===mode}">${action==="allow"?"許可":"ブロック"}</button>`).join("")}<button class="minor" data-remove-domain="${host}">削除</button></div></div>`).join("") || '<p class="small">該当するドメインはありません。</p>';
}
function networkPanel(){
  return `<section class="panel"><h2>ドメイン別の通信設定</h2><form id="domain-form" class="domain-form"><label>ドメイン<input name="host" required placeholder="media.example.org" autocapitalize="none" spellcheck="false"></label><label>通信<select name="mode"><option value="allow">許可</option><option value="block">ブロック</option></select></label><button class="secondary">追加・更新</button></form><label class="search">${icon("search")}<input type="search" id="domain-search" aria-label="ドメインを検索" placeholder="ドメインを検索"></label><div id="domain-list">${filteredRules()}</div></section>`;
}
function refreshRules(){document.getElementById("domain-list").innerHTML=filteredRules(document.getElementById("domain-search").value);}
document.addEventListener("input",e=>{
  if(e.target.id==="pref-noclipSpeed")e.target.nextElementSibling.textContent=e.target.value+" m/s";
  if(e.target.id==="domain-search")refreshRules();
  if(e.target.form?.id==="domain-form")e.target.setCustomValidity("");
});
document.addEventListener("submit",e=>{
  if(e.target.id!=="domain-form")return;
  e.preventDefault();
  const {host,mode}=e.target.elements;
  try{domainRules.set(domainName(host.value),mode.value);}
  catch{host.setCustomValidity(menuLocale.translate("ドメイン名を入力してください。"));host.reportValidity();return;}
  host.value="";saveClientSettings();refreshRules();
});
document.addEventListener("change",e=>{
  const key=e.target.dataset.preference;
  if(!Object.hasOwn(preferences,key))return;
  preferences[key]=key==="noclipSpeed"?e.target.valueAsNumber:e.target.value;saveClientSettings();
  const preview=document.getElementById("visibility-preview");
  if(preview)preview.innerHTML=avatarVisibilityPreview();
});
document.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b)return;
  const d=b.dataset;
  if(d.settingsPanel)location.hash="settings/"+d.settingsPanel;
  else if(d.choice){
    preferences[d.choice]=b.value;saveClientSettings();
    b.parentElement.querySelectorAll("button").forEach(option=>option.setAttribute("aria-pressed",String(option===b)));
    if(d.choice==="turn")document.getElementById("pref-turnAngle").hidden=b.value!=="スナップターン";
    if(document.getElementById("notice-preview"))document.getElementById("notice-preview").innerHTML=noticePreview();
  }
  else if(d.rule || d.removeDomain){
    if(d.rule)domainRules.set(d.domain,d.rule);
    else domainRules.delete(d.removeDomain);
    saveClientSettings();refreshRules();
  }
});
