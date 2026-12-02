"use strict";

const paths = {
  clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6m-6 4h6"/>',
  imagawayaki:'<ellipse cx="12" cy="10" rx="9" ry="5.5"/><path d="M3 10v4c0 3 4 5.5 9 5.5s9-2.5 9-5.5v-4M9 9l3-1.5 3 1.5M10 11h4"/>',
  scale:'<path d="M3 10V3h7m4 18h7v-7M3 3l7 7m11 11-7-7"/>',
  laser:'<path d="m3 19 6-6 3 3-6 6zM12 12l6-6m0-4v2m4 2h-2m0-2 2-2"/>',
  undo:'<path d="M9 4 3 10l6 6M4 10h10a6 6 0 0 1 6 6v3"/>',
  redo:'<path d="m15 4 6 6-6 6m5-6H10a6 6 0 0 0-6 6v3"/>',
  discard:'<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/>',
  duplicate:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M5 16H3V3h13v2"/>',
  upFolder:'<path d="M5 20v-6a4 4 0 0 1 4-4h10m-5-5 5 5-5 5" transform="rotate(-90 12 12)"/>',
  newFolder:'<path d="M2 6h7l2 3h11v12H2zM12 12v6m-3-3h6"/>',
  floppy:'<path d="M3 3h15l3 3v15H3zM7 3v5h9V3M13 4v3"/>',
  savedObject:'<path d="m8 13 4-2 4 2v4l-4 2-4-2zm0 0 4 2 4-2m-4 2v4"/>',
  savedPerson:'<circle cx="12" cy="13" r="2"/><path d="M7.5 19c.4-4.5 8.6-4.5 9 0"/>',
  sharedFolder:'<circle cx="8" cy="8" r="3"/><path d="M2 20v-2a6 6 0 0 1 12 0v2zM16 6a3 3 0 0 1 0 6m1 2a5 5 0 0 1 5 5"/>',
  keyboard:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M5 9h2m2 0h2m2 0h2m2 0h2M5 12h2m2 0h2m2 0h2m2 0h2M7 15h10"/>',
  folder:'<path d="M2 6h8l2 3h10v11H2z"/>',
  file:'<path d="M5 2h10l5 5v15H5zM15 2v6h5"/>',
  home:'<path d="m3 10 9-7 9 7v10h-6v-6H9v6H3z"/>',
  worlds:'<circle cx="12" cy="12" r="7"/><ellipse cx="12" cy="12" rx="12" ry="3.7" transform="rotate(-32 12 12)"/>',
  session:'<path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/>',
  store:'<path d="M3 10h18l-2-6H5zM4 10v10h16V10M9 20v-6h6v6"/>',
  inventory:'<path d="m3 7 9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7 4.7l9 5"/>',
  contacts:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2a7 7 0 0 1 14 0v2zM16 5a3.4 3.4 0 0 1 0 6M18 14a5 5 0 0 1 4 5"/>',
  settings:'<path d="m9 3 1-2h4l1 2 2 1 3 .4 2 3.5-1.5 2.4v2.5l1 2.5-2 3.4-2.7.1-2 1.3-1.2 2H10l-1.3-2-2-1.3-2.8-.2-2-3.4 1.2-2.4v-2.5L2 7.7l2-3.4 3 .1z" transform="translate(1 1) scale(.91)"/><circle cx="12" cy="12" r="3.1"/>',
  mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4m-3 0h6"/>',
  mute:'<path d="m3 3 18 18M9 9v2a3 3 0 0 0 4 3M10 4a3 3 0 0 1 5 2v4M5 11a7 7 0 0 0 11 6M19 11v1M12 18v4m-3 0h6"/>',
  star:'<path d="m12 2 2.8 6.5L22 10l-5.3 4.8 1.1 7-5.8-3.6L6 22l1.2-7.2L2 10l7.1-1.5z"/>',
  compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-2.5 5.5L8 16l2.5-5.5z"/>',
  search:'<circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="3.5"/>',
  tool:'<path d="m4 20 9-9a6 6 0 0 1 7-8l-4 4 2 2 4-4a6 6 0 0 1-8 8l-9 9z"/>',
  pen:'<path d="m4 16 12-12 4 4L8 20l-5 1zM13 7l4 4"/>',
  mirror:'<rect x="5" y="2" width="14" height="18" rx="4"/><path d="m8 12 6-6m-3 9 5-5m-4 10v2"/>',
  desktop:'<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M12 18v3m-5 0h10"/>',
  calculator:'<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M7 6h10M7 11h2m3 0h2m2 0h1M7 15h2m3 0h2m2 0h1M7 18h2m3 0h5"/>',
  invite:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m3 6 9 7 9-7"/>',
  files:'<path d="M4 3h11l5 5v13H4zM14 3v6h6m-12 6h8m-4-4v8"/>'
};
function icon(id,detail){return `<svg aria-hidden="true" class="ico" viewBox="0 0 24 24">${paths[id]}${detail?paths[detail]:""}</svg>`;}
const pages = {home:"ホーム",worlds:"ワールド",session:"セッション",inventory:"インベントリ",files:"ファイル",store:"ストア",contacts:"コンタクト",settings:"設定",avatar:"プロフィール"};
const toolPages={mirror:"ミラー",desktop:"デスクトップ",calculator:"電卓",imagawayaki:"今川焼クリッカー"};
const openToolTabs=new Set(Array.isArray(savedSettings?.toolTabs)?savedSettings.toolTabs.filter(key=>Object.hasOwn(toolPages,key)):[]);
const worlds = [
  {key:"atlas",featured:true,id:"skyport",name:"スカイポート・アトラス",desc:"雲海に浮かぶ空港で、空の旅をひと休み。",tag:"観光",host:"Mio",users:6,max:16},
  {key:"lodge",id:"forest",isOwnWorld:true,name:"森の湖畔ロッジ",desc:"木々に囲まれた湖畔で、焚き火を眺めながら語り合おう。",tag:"交流",host:"Aoi",users:3,max:12},
  {key:"workshop",id:"studio",name:"ネオン・ワークショップ",desc:"光のオブジェと道具を並べて、仲間と一緒に作ろう。",tag:"芸術",host:"Luna",users:4,max:8},
  {key:"sky-rings",official:true,featured:true,id:"skyport",name:"スカイリング・ラン",desc:"リングをくぐる公式タイムアタック。",tag:"ゲーム",host:"RecNite 公式",max:12},
  {key:"camp",id:"forest",name:"木漏れ日のキャンプ場",desc:"湖を見渡す小さな集会場。",tag:"交流",host:"Ren",max:12},
  {key:"avatar-gallery",id:"studio",name:"アバター展示室",desc:"アバターを見比べて試着できる展示室。",tag:"アバター",host:"Luna",max:12},
  {key:"observatory",id:"skyport",name:"雲上の天文台",desc:"観測デッキから星座と惑星の動きを学ぼう。",tag:"科学/教育",host:"Mio",max:16},
  {key:"first-steps",id:"studio",official:true,name:"はじめての広場",desc:"移動やアイテムの使い方を試せる公式の練習ワールド。",tag:"チュートリアル",host:"RecNite 公式",max:8}
];
// sessionId は本人が操作中のセッション。sessionRoles にはバックグラウンドで参加中のセッションも含む。
const people = [
  {name:"Mio",pic:"mio",sessionId:0,sessionRoles:{0:"管理者","-1":"参加者＋"}},
  {name:"Aoi",pic:"aoi",sessionId:1,sessionRoles:{1:"管理者"}},
  {name:"Luna",pic:"luna",sessionId:2,sessionRoles:{2:"管理者"}},
  {name:"Ren",pic:"player",sessionId:-1,sessionRoles:{"-1":"参加者"}},
  {name:"Sora",pic:"aoi",sessionId:2,sessionRoles:{2:"閲覧者"}},
  {name:"Haru",pic:"player",offline:true,sessionId:null,sessionRoles:{}}
];
function leaveGuestSession(person,id){
  delete person.sessionRoles[id];
  if(person.sessionId===id)person.sessionId=null;
}
const presetIcons=["player","mio","aoi","luna"].map(id=>`assets/${id}.png`);
const relations=people.map(p=>({friend:["Mio","Aoi","Luna","Haru"].includes(p.name),requested:false,incoming:p.name==="Sora",hidden:false,muted:false,volume:100,blocked:false,hostBanned:false}));
const sessions=new Map([
  [-1,{name:"マイホーム",worldIndex:1,get host(){return prefs.username;},ownHost:true,max:8,role:"管理者",access:"プライベート"}],
  [0,{name:"雲の上の待ち合わせ",worldIndex:0,host:"Mio",max:16,role:"参加者",access:"誰でも"}],
  [1,{name:"湖畔でひと休み",worldIndex:1,host:"Aoi",max:12,role:"参加者",access:"誰でも",gameMasters:new Set(["self"])}],
  [2,{name:"共同制作ルーム",worldIndex:2,host:"Luna",max:8,role:"ビルダー",access:"誰でも"}],
  [3,{name:"スカイリング公式コース",worldIndex:3,host:"RecNite 公式",max:12,role:"参加者",access:"誰でも"}],
  [4,{name:"焚き火の集い",worldIndex:4,host:"Ren",max:12,role:"参加者",access:"誰でも"}],
  ...worlds.slice(5).map((w,n)=>[5+n,{name:w.name,worldIndex:5+n,host:w.host,max:w.max,role:"参加者",access:"誰でも"}])
]);
const worldLabel=id=>sessions.has(id)?worlds[sessions.get(id).worldIndex].name:"セッション外";

const permissionNames={spawn:"アイテムのスポーン",save:"アイテムの保存",builder:"ワールドの編集",rename:"セッション名の変更",resize:"上限人数の変更",visibility:"公開範囲の変更",editRoles:"下位ロールの権限編集",respawn:"リスポーン"};
// セッション詳細の表示と操作確認に使うサンプルの権限表。
const participantRules={movement:["歩行","フライ"],spawn:true,save:true,builder:false,resize:false,respawn:true,shout:true,broadcast:false};
const movementOptions=["歩行","テレポート","フライ","ノークリップ"];
const roleRules={
  "管理者":{...participantRules,movement:movementOptions,builder:true,rename:true,resize:true,visibility:true,editRoles:true,broadcast:true},
  "ビルダー":{...participantRules,movement:movementOptions,builder:true,editRoles:true,broadcast:true},
  "参加者＋":{...participantRules,movement:["歩行","フライ","ノークリップ"]},
  "参加者":participantRules,
  "閲覧者":{...participantRules,spawn:false,save:false,shout:false}
};
const worldRules=[
  {maxHeight:230}, {maxHeight:300}, {maxHeight:250},
  {maxHeight:160,roles:{"参加者":{...participantRules,movement:["歩行"],spawn:false,save:false,shout:false}}},
  {maxHeight:220}, {maxHeight:300}, {maxHeight:300}, {maxHeight:300}
];
function worldSettings(id){const session=sessions.get(id);return session?worldRules[session.worldIndex]:null;}
function rulesFor(id,role=sessions.get(id)?.role){
  const world=worldSettings(id);
  return world?(sessions.get(id).roles?.[role] ?? world.roles?.[role] ?? roleRules[role]):null;
}
function canEditRole(id,role,defaults=false){
  const session=sessions.get(id);
  if(!state.openSessions.has(id) || !Object.hasOwn(roleRules,role))return false;
  if(defaults)return worlds[session.worldIndex].isOwnWorld && session.role==="管理者";
  const order=Object.keys(roleRules);
  return rulesFor(id).editRoles && order.indexOf(session.role)<order.indexOf(role);
}
// アバター資産の既定値と、現在のセッションでの操作倍率。
const equippedAvatar = {defaultHeightCm:170};
const sessionScales = new Map();
function scalePercent(id){return sessionScales.get(id) ?? 100;}
function avatarHeightCm(id){return equippedAvatar.defaultHeightCm * scalePercent(id) / 100;}
function useDefaultAvatar(id){const world=worldSettings(id);return Boolean(world && avatarHeightCm(id)>world.maxHeight);}
function avatarStatus(id){
  if(!rulesFor(id))return "セッション外";
  return useDefaultAvatar(id)?`デフォルトアバター使用中（装着アバター ${Math.round(avatarHeightCm(id))} cm ／ 上限 ${worldSettings(id).maxHeight} cm）`:`装着アバター · ${Math.round(avatarHeightCm(id))} cm`;
}
function permissionsPanel(id,role=sessions.get(id).role){
  const rules=rulesFor(id,role);
  const buttons=Object.keys(roleRules).map(name=>
    `<button class="secondary" data-permission-role="${name}" aria-pressed="${role===name}">${name}</button>`).join("");
  const edit=`<div class="invite-actions">${canEditRole(id,role)?`<button class="secondary" data-edit-role="${role}">セッションの権限を編集</button>`:""}${canEditRole(id,role,true)?`<button class="secondary" data-edit-role="${role}" data-world-defaults>ワールドの初期権限を編集</button>`:""}</div>`;
  const movement=rules.movement.map(label=>`<span>${label}</span>`).join("・") || "なし";
  const voice=Object.entries(modes).filter(([key])=>rules[key]!==false).map(([, [label,glyph]])=>
    `<span role="img" aria-label="${label}">${icon(glyph)}</span>`).join("");
  let difference="";
  if(role==="参加者＋"){
    const base=rulesFor(id,"参加者");
    const extra=[...rules.movement.filter(mode=>!base.movement.includes(mode)),...Object.entries({...permissionNames,...optionalVoices}).filter(([key])=>rules[key] && !base[key]).map(([,label])=>label)];
    difference=`<p class="small"><b>参加者から増える操作</b> · ${extra.length?extra.map(label=>`<span>${label}</span>`).join("・"):"<span>なし</span>"}</p>`;
  }
  return `<section class="panel permissions-panel"><div class="section-head"><h2>ロールごとの権限</h2>${edit}</div><div class="permission-roles" role="group" aria-label="ロールごとの権限">${buttons}</div>${difference}<dl><div class="movement-permissions"><dt>許可されている移動方法</dt><dd>${movement}</dd></div><div class="voice-permissions"><dt>ボイスモード</dt><dd>${voice}</dd></div>${Object.entries(permissionNames).map(([key,label])=>`<div><dt>${label}</dt><dd class="${rules[key]?"allowed":"restricted"}">${rules[key]?"許可":"制限"}</dd></div>`).join("")}</dl></section>`;
}
const optionalVoices={shout:"シャウト",broadcast:"ブロードキャスト"};
function editRole(id,role,defaults){
  if(!canEditRole(id,role,defaults))return;
  const rules=defaults?(worldSettings(id).roles?.[role] ?? roleRules[role]):rulesFor(id,role);
  const toggle=(key,label,on)=>`<label><input type="checkbox" value="${key}" ${on?"checked":""}><span>${label}</span></label>`;
  const group=(title,controls)=>`<fieldset class="role-options"><legend>${title}</legend>${controls.join("")}</fieldset>`;
  openDetail(`<section class="detail-copy"><div class="detail-head"><h2>${defaults?"ワールドの初期権限を編集":"セッションの権限を編集"}</h2>${closeButton}</div><p><b>${role}</b> · ${defaults?worldLabel(id):escapedLabel(sessions.get(id).name)}</p>
    ${group("許可されている移動方法",movementOptions.map(label=>toggle(label,label,rules.movement.includes(label))))}
    ${group("ボイスモード",Object.entries(optionalVoices).map(([k,label])=>toggle(k,label,rules[k])))}
    ${group("操作",Object.entries(permissionNames).map(([k,label])=>toggle(k,label,rules[k])))}
    <div class="invite-actions"><button class="secondary" data-close>キャンセル</button><button class="btn" data-save-role="${role}" ${defaults?"data-world-defaults":""}>保存</button></div></section>`);
}
function saveRole(id,role,defaults){
  if(!canEditRole(id,role,defaults))return;
  const selected=new Set(Array.from($("detail-body").querySelectorAll("input:checked"),input=>input.value));
  const rules={movement:movementOptions.filter(label=>selected.has(label))};
  for(const key of [...Object.keys(optionalVoices),...Object.keys(permissionNames)])rules[key]=selected.has(key);
  const target=defaults?worldSettings(id):sessions.get(id);
  (target.roles ??= {})[role]=rules;
  closeDetail();render();
  document.querySelector(".permissions-panel").outerHTML=permissionsPanel(id,role);
  document.querySelector(`[data-permission-role="${role}"]`).focus({preventScroll:true});
  if(preferences.roleNotices==="表示")toast("権限を変更しました");
}
const prefsKey="recnite.contact-settings.v1";
const presences=["通常","join歓迎","取り込み中","マイク無し","オンライン状態を隠す"];
const worldCategories=["すべて","フレンドのセッション","人のいるセッション","最近訪れたワールド","公式","注目","ゲーム","観光","アバター","交流","芸術","科学/教育","チュートリアル","その他","自分"];
const favoriteListLimit=4;
let worldTab=0;
const calibration={posture:"立位",tracking:"頭・両手",height:165,saved:false};
const collectibles={
  titles:{label:"称号",limit:2,options:["星巡りの","創作の","案内人","探検家"]},
  badges:{label:"バッジ",limit:5,options:["開拓者","旅人","建築家","撮影家","交流","星集め"]}
};
const badgeIcons=["star","compass","tool","camera","contacts","worlds"];
function restoreChoices(key,values){
  const {limit,options}=collectibles[key];
  return Array.isArray(values)?[...new Set(values.filter(value=>options.includes(value)))].slice(0,limit):[];
}
const prefs={username:"プレイヤー",presence:"通常",seatedMode:false,titles:[],badges:[],categories:["未分類","よく遊ぶ","制作仲間"],groups:people.map(p=>p.name==="Mio"?[1]:p.name==="Luna"?[2]:[]),favoriteListNames:[""],worldFavorites:{},recentWorlds:[],avatar:presetIcons[0]};
function isSmallIcon(src){
  return typeof src==="string" && (presetIcons.includes(src) || src==="assets/forest.webp" || (src.length<=21900 && /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(src)));
}
try{
  const saved=JSON.parse(localStorage.getItem(prefsKey));
  if(Array.isArray(saved?.recentWorlds))prefs.recentWorlds=[...new Set(saved.recentWorlds.filter(key=>worlds.some(world=>world.key===key)))];
  if(Array.isArray(saved?.favoriteListNames) && saved.favoriteListNames.length){
    prefs.favoriteListNames=saved.favoriteListNames.slice(0,favoriteListLimit).map(name=>typeof name==="string"?name.trim().slice(0,32):"");
  }
  for(const {key} of worlds){
    const entry=saved?.worldFavorites?.[key];
    if(typeof entry==="string")prefs.worldFavorites[key]={alias:entry.slice(0,64),lists:[0]};
    else if(Array.isArray(entry?.lists)){
      const lists=[...new Set(entry.lists.filter(n=>Number.isInteger(n) && n>=0 && n<prefs.favoriteListNames.length))];
      if(lists.length)prefs.worldFavorites[key]={alias:typeof entry.alias==="string"?entry.alias.slice(0,64):"",lists};
    }
  }
  const c=saved?.calibration;
  prefs.showNameplates=saved?.showNameplates!==false;
  prefs.seatedMode=saved?.seatedMode===true;
  if(c && ["立位","座位"].includes(c.posture) && ["頭・両手","フルボディ"].includes(c.tracking) && Number.isInteger(c.height) && c.height>=60 && c.height<=250)Object.assign(calibration,{posture:c.posture,tracking:c.tracking,height:c.height,saved:true});
  if(saved && Array.isArray(saved.categories) && saved.categories[0]==="未分類" && saved.categories.every(name=>typeof name==="string" && name.length<=32) && Array.isArray(saved.groups) && saved.groups.length<=people.length){
    prefs.categories=saved.categories;
    prefs.groups=people.map((_,i)=>{
      const entry=saved.groups[i];
      const ids=Array.isArray(entry)?entry:[entry];
      return [...new Set(ids.filter(n=>Number.isInteger(n) && n>0 && n<prefs.categories.length))];
    });
  }
  if(typeof saved?.username==="string" && saved.username.trim())prefs.username=saved.username.trim().slice(0,32);
  if(presences.includes(saved?.presence))prefs.presence=saved.presence;
  for(const key of Object.keys(collectibles))prefs[key]=restoreChoices(key,saved?.[key]);
  if(isSmallIcon(saved?.avatar))prefs.avatar=saved.avatar;
  relations.forEach((r,i)=>{
    const entry=saved?.relations?.[people[i].name];
    if(entry){
      for(const key of Object.keys(r))if(typeof r[key]==="boolean" && typeof entry[key]==="boolean")r[key]=entry[key];
      if(Number.isInteger(entry.volume) && entry.volume>=0 && entry.volume<=200)r.volume=entry.volume;
    }
    if(r.hostBanned)leaveGuestSession(people[i],-1);
  });
}catch{ /* 保存領域を使えない環境でもモックを開ける。 */ }
function savePrefs(){
  try{localStorage.setItem(prefsKey,JSON.stringify({...prefs,calibration:calibration.saved?calibration:null,relations:Object.fromEntries(people.map((p,i)=>[p.name,relations[i]]))}));return true;}
  catch{return false;}
}
function escapedLabel(name){
  return name.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}
const categoryFilters=new Set();
function groupIds(i){return prefs.groups[i].length?prefs.groups[i]:[0];}
function categoryLabel(id){return `<span ${id>=3?'translate="no"':""}>${escapedLabel(prefs.categories[id])}</span>`;}
let contactView="friends";
const items = [{name:"カメラ",type:"道具",category:"道具",tags:["撮影"],icon:"camera"},{name:"ローカルミラー",type:"道具",category:"道具",tags:["鏡"],icon:"mirror"},{name:"ビルダーツール",type:"道具",category:"道具",tags:["制作"],icon:"tool"},...products.filter(p=>p.type!=="しぐさ"),
  {id:"pen",name:"ペン",type:"道具",category:"道具",glyph:"pen"},
  {id:"keyboard",name:"キーボード",type:"キーボード",category:"道具",glyph:"keyboard"},
  {id:"video-player",name:"動画プレイヤー",type:"道具",category:"道具",glyph:"desktop"},
  {id:"lake-photo",name:"湖畔の夕景",type:"写真",category:"制作素材",tags:["写真"],image:"forest.webp"},
  {id:"port-photo",name:"雲上の飛行場",type:"写真",category:"制作素材",tags:["写真"],image:"skyport.webp"},
  {id:"workshop-photo",name:"工房の照明見本",type:"制作素材",image:"studio.webp"},
  {id:"worn-avatar",name:"トラベラー",type:"アバター",category:"アバター・衣装"},{id:"fallback-avatar",name:"標準アバター",type:"アバター",category:"アバター・衣装"}
];
const $ = id=>document.getElementById(id);
const state={openSessions:new Set([-1,0,2]),activeSession:-1,selectedSession:null,voiceMode:"normal",objects:new Map()};
const preloadedSessions=new Set(),sessionPortals=new Map();
// 招待履歴はコンタクト別。受信サンプルを含めて、このページ内だけで扱う。
const inviteThreads=people.map((person,index)=>index<2 && relations[index].friend && !relations[index].blocked
  ? [{outgoing:false,sessionId:person.sessionId,status:"pending"}]
  : []);
if(relations[2].friend && !relations[2].blocked && !relations[2].hostBanned)
  inviteThreads[2].push({request:true,outgoing:false,sessionId:-1,status:"pending"});
let currentPage="session";
let toastTimer;
function toast(message){clearTimeout(toastTimer);$("notice").textContent=message;toastTimer=setTimeout(()=>$("notice").textContent="",2600);}
const modes={
  mute:["ミュート","mute"],normal:["通常","mic"],whisper:["ウィスパー","whisper"],
  shout:["シャウト","shout"],broadcast:["ブロードキャスト","broadcast"]
};
paths.whisper='<path d="M3 10h3l5-4v12l-5-4H3zM15 10a4 4 0 0 1 0 4"/>';
paths.shout='<path d="m3 10 14-6v16L3 14zM6 15l2 5h3l-2-4M20 9l2-1m-2 7 2 1"/>';
paths.broadcast='<circle cx="12" cy="12" r="2"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4m8.4-8.4a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>';
$("voice-modes").innerHTML=Object.entries(modes).map(([key,[label,glyph]])=>`<button data-mode="${key}" aria-label="${label}" aria-pressed="false">${icon(glyph)}</button>`).join("");
function updateVoice(){
  const rules=rulesFor(state.activeSession);
  if(rules?.[state.voiceMode]===false)state.voiceMode="normal";
  const muted=state.voiceMode==="mute";
  document.querySelectorAll("[data-mode]").forEach(button=>{
    button.disabled=rules?.[button.dataset.mode]===false;
    button.setAttribute("aria-pressed",String(button.dataset.mode===state.voiceMode));
  });
  document.querySelectorAll(".level-indicator").forEach(meter=>meter.classList.toggle("is-muted",muted));
}
function sessionName(){return sessions.get(state.activeSession)?.name || "セッション外";}
function population(id){return people.filter(person=>Object.hasOwn(person.sessionRoles,id)).length+Number(state.openSessions.has(id));}
function enterSession(id){
  if(!sessions.has(id) || sessions.get(id).closed)return;
  recordWorld(sessions.get(id).worldIndex);
  const key=worlds[sessions.get(id).worldIndex].key;
  prefs.recentWorlds=[key,...prefs.recentWorlds.filter(previous=>previous!==key)];
  savePrefs();
  state.openSessions.add(id);
  state.activeSession=id;
  state.selectedSession=id;
  if(!$("detail").hidden)closeDetail();
  go("session");
}

function navButton(id){
  const label=pages[id] || toolPages[id];
  return `<button data-page="${id}" aria-label="${label}" title="${label}">${icon(id)}<span class="nav-name">${label}</span></button>`;
}
function renderDock(){
  $("navigation").innerHTML=[...Object.keys(pages).filter(id=>id!=="avatar"),...openToolTabs].map(navButton).join("");
  $("navigation").classList.toggle("with-tools",openToolTabs.size>0);
  document.querySelectorAll(".dock [data-page]").forEach(el=>{
    const active=el.dataset.page===currentPage;
    el.classList.toggle("active",active);
    if(active)el.setAttribute("aria-current","page");else el.removeAttribute("aria-current");
  });
}
function toolScreen(key){
  let panel;
  if(key==="mirror")panel=`<div class="scale-stage tool-mirror">${character(pose)}</div>`;
  else if(key==="calculator")panel=calculatorScreen();
  else if(key==="imagawayaki")panel=imagawayaki.screen();
  else panel='<div class="desktop-sample"><span>ディスプレイ 1（サンプル）</span></div>';
  return `<div class="screen-heading"><h1>${toolPages[key]}</h1><button class="secondary" data-close-tool>タブを閉じる</button></div>${panel}`;
}
function personCard(p,i,showCategory=false){
  const pending=inviteThreads[i].some(invite=>!invite.outgoing && invite.status==="pending");
  const r=relations[i];
  const portrait=r.blocked
    ? `<span class="avatar hidden-avatar">${icon("contacts")}</span>`
    : `<span class="avatar" style="background-image:url(assets/${p.pic}.png)"></span>`;
  const status=r.blocked?"ブロック中 · 双方の音声オフ":r.hidden?"アバター非表示":r.incoming?"フレンド申請が届いています":r.requested?"フレンド申請済み":"";
  return `<button class="person${p.offline?" offline":""}" data-person="${i}">${portrait}<span><b>${p.name}</b><small>${contactLocation(p)}</small>${showCategory?`<small>${groupIds(i).map(categoryLabel).join(" · ")}</small>`:""}${status?`<small>${status}</small>`:""}</span>${pending?`<span class="invite-badge">${icon("invite")}<span>招待あり</span></span>`:""}</button>`;
}
function contactLocation(person){
  if(person.offline)return "オフライン";
  if(person.sessionId===null)return "セッション外";
  return visibleSession(person.sessionId)?worldLabel(person.sessionId):"オンライン";
}
function home(){
  const id=state.activeSession;
  return `<h1>ホーム</h1><div class="home-facets">
    <section><h2>ワールド内の操作</h2><div class="setting"><b id="nameplates-label">ネームプレート</b><button class="secondary" data-nameplates aria-labelledby="nameplates-label nameplates-value" aria-pressed="${prefs.showNameplates!==false}"><span id="nameplates-value">${prefs.showNameplates!==false?"表示":"非表示"}</span></button></div></section>
    <section class="home-tracking"><h2>ポーズと姿勢</h2>
      <div class="seated-mode"><b id="seated-label">着席モード</b><div class="setting-choices" role="group" aria-labelledby="seated-label">${[true,false].map(on=>`<button class="secondary" data-seated-mode="${on}" aria-pressed="${prefs.seatedMode===on}">${on?"オン":"オフ"}</button>`).join("")}</div></div>
      <p>${calibration.saved?`${calibration.posture} · ${calibration.tracking} · ${calibration.height} cm`:"キャリブレーション未設定"}</p><button class="secondary" data-calibrate>キャリブレーション設定</button></section>
    <section class="home-tools"><h2>ツール</h2><div>${items.filter(item=>["camera","mirror"].includes(item.icon) && !item.id).map(item=>`<button data-spawn="${items.indexOf(item)}" ${rulesFor(id)?.spawn?"":"disabled"}>${icon(item.icon)}<span>${item.name}</span></button>`).join("")}<button data-paste-sample ${rulesFor(id)?.spawn?"":"disabled"}>${icon("clipboard")}<span>クリップボードから貼り付け</span></button></div></section>${emotePanel()}${missionPanel()}</div>`;
}
function refreshAvatarScale(){
  const id=state.activeSession, fallback=useDefaultAvatar(id);
  document.body.classList.toggle("default-model",fallback);
  const shownHeight=fallback?Math.min(150,worldSettings(id).maxHeight):avatarHeightCm(id);
  document.body.style.setProperty("--actor-scale",shownHeight/equippedAvatar.defaultHeightCm);
  document.querySelectorAll("[data-avatar-status]").forEach(text=>text.textContent=avatarStatus(id));
}
function applyScale(percent){
  if(state.activeSession===null || !Number.isFinite(percent))return;
  const value=Math.min(300,Math.max(25,Math.round(percent)));
  sessionScales.set(state.activeSession,value);
  refreshAvatarScale();
}
document.addEventListener("wheel",event=>{
  const inWorld=$("rig").hidden, inPreview=!$("detail").hidden && event.target.closest(".scale-stage");
  if(!event.ctrlKey || (!inWorld && !inPreview) || state.activeSession===null || !event.deltaY)return;
  event.preventDefault();
  applyScale(scalePercent(state.activeSession)-Math.sign(event.deltaY)*5);
},{passive:false});
function calibrationDialog(){
  const options=(values,selected)=>values.map(value=>`<option value="${value}" ${value===selected?"selected":""}>${value}</option>`).join("");
  openDetail(`<form class="detail-copy profile-fields" id="calibration-form"><div class="detail-head"><h2>キャリブレーション設定</h2><button type="button" class="icon-button" aria-label="閉じる" data-close>${icon("close")}</button></div>
    <label>姿勢<select name="posture">${options(["立位","座位"],calibration.posture)}</select></label><label>トラッキング方式<select name="tracking">${options(["頭・両手","フルボディ"],calibration.tracking)}</select></label>
    <label>本人の身長（cm）<input type="number" name="height" required min="60" max="250" step="1" value="${calibration.height}"></label><p class="small">基準設定を保存するモックです。実機のトラッカー計測は行いません。</p><button class="btn">基準設定を保存</button></form>`);
}
function searchBox(label){return `<label class="search">${icon("search")}<input type="search" id="query" placeholder="${label}" aria-label="${label}"></label>`;}
function favoriteListLabel(index){
  const name=prefs.favoriteListNames[index];
  return name?`<span translate="no">${escapedLabel(name)}</span>`:`<span>お気に入り</span>${index+1}`;
}
function worldsScreen(){
  const labels=worldCategories.concat(prefs.favoriteListNames.map((_,i)=>favoriteListLabel(i)));
  const tabs=labels.map((label,index)=>{
    const selected=index===worldTab;
    return `<button id="world-tab-${index}" type="button" role="tab" aria-controls="world-panel" aria-selected="${selected}" tabindex="${selected?0:-1}" data-world-tab="${index}">${label}</button>`;
  }).join("");
  return `<section class="world-browser"><h1>ワールド</h1>${searchBox("ワールド・セッションを検索")}
    <div class="world-category-tabs" role="tablist" aria-label="ワールドカテゴリ" aria-orientation="vertical">${tabs}</div>
    <div class="world-panel" id="world-panel" role="tabpanel" aria-labelledby="world-tab-${worldTab}">
      <div class="favorite-tools" ${worldTab<worldCategories.length?"hidden":""}><button class="secondary" data-rename-list>リスト名を変更</button>${prefs.favoriteListNames.length<favoriteListLimit?'<button class="secondary" data-add-list>＋ リストを追加</button>':""}</div>
      <div class="world-list" id="results">${filtered("worlds")}</div></div></section>`;
}
function revealWorldTab(tab){
  const strip=tab.parentElement;
  const top=tab.getBoundingClientRect().top-strip.getBoundingClientRect().top;
  if(top<0)strip.scrollTop+=top;
  else if(top+tab.offsetHeight>strip.clientHeight)strip.scrollTop+=top+tab.offsetHeight-strip.clientHeight;
}
function inWorldTab(w){
  const category=worldCategories[worldTab];
  switch(category){
    case "すべて":return true;
    case "公式":return w.official;
    case "注目":return w.featured;
    case "自分":return w.isOwnWorld;
    case undefined:return prefs.worldFavorites[w.key]?.lists.includes(worldTab-worldCategories.length);
    default:return w.tag===category;
  }
}
function favoriteButton(w,i,compact){
  const saved=Object.hasOwn(prefs.worldFavorites,w.key);
  const label=saved?"お気に入りの登録先を変更":"お気に入りに追加";
  return `<button type="button" class="${compact?"world-favorite-star":"secondary world-favorite-action"}" data-world-favorite="${i}" aria-pressed="${saved}" aria-label="${label}" aria-describedby="${compact?`world-title-${i}`:"world-detail-title"}">${icon("star")}${compact?"":`<span>${label}</span>`}</button>`;
}
function worldCard(w,i){
  const alias=worldTab>=worldCategories.length?prefs.worldFavorites[w.key]?.alias:"";
  return `<div class="world-card-wrap"><button class="list-card" data-world="${i}"><img alt="" class="thumb" src="assets/${w.id}.webp"><span class="card-body"><strong id="world-title-${i}" translate="no">${escapedLabel(alias || w.name)}</strong>${alias && alias!==w.name?`<span class="small">${w.name}</span>`:""}<span class="small">${w.tag} · ${population(i)} / ${sessions.get(i).max}人</span></span></button>${favoriteButton(w,i,true)}</div>`;
}
function refreshWorldCards(){
  if(currentPage==="worlds")$("results").innerHTML=filtered("worlds",$("query").value);
}
function memberNames(id){
  const names=people.filter(p=>Object.hasOwn(p.sessionRoles,id)).map(p=>p.name);
  if(state.openSessions.has(id))names.unshift(prefs.username);
  return names;
}
function visibleSession(id){
  const session=sessions.get(id);
  if(!session || session.closed)return false;
  if(state.openSessions.has(id) || session.access==="誰でも")return true;
  const friends=people.filter((p,i)=>relations[i].friend && !relations[i].blocked && Object.hasOwn(p.sessionRoles,id));
  if(session.access==="フレンド")return friends.some(p=>p.name===session.host);
  return session.access==="フレンドプラス" && friends.length>0;
}
function discoveryActions(id){
  const session=sessions.get(id);
  const placed=sessionPortals.get(state.activeSession)?.has(id);
  return `<div class="invite-actions"><button class="btn" data-join="${id}" ${!visibleSession(id) || (!state.openSessions.has(id) && population(id)>=session.max)?"disabled":""}>参加</button>
    <button class="secondary" data-prepare="portal" data-target="${id}" ${placed || !rulesFor(state.activeSession)?.spawn?"disabled":""}>${placed?"ポータル設置済み":"ポータルを設置"}</button>
    <button class="secondary" data-prepare="preload" data-target="${id}" ${preloadedSessions.has(id)?"disabled":""}>${preloadedSessions.has(id)?"事前ロード済み":"事前ロード"}</button></div>`;
}
function worldBack(worldIndex){
  return `<button type="button" class="secondary" data-world="${worldIndex}" data-detail-back>戻る</button>`;
}
function worldSessionList(worldIndex){
  const rows=[...sessions].filter(([id,session])=>session.worldIndex===worldIndex && visibleSession(id));
  openDetail(`<section class="detail-copy" data-world-sessions="${worldIndex}"><div class="detail-head"><h2>セッション一覧</h2>${worldBack(worldIndex)}</div>
    <p>${worlds[worldIndex].name}</p>${rows.map(([id,session])=>`<section class="discovery-actions"><h3>${escapedLabel(session.name)}</h3>
    <p><span>ホスト</span> · ${escapedLabel(session.host)}　${escapedLabel(session.access)}</p>
    <p><span>参加者</span> ${population(id)} / ${session.max} · ${escapedLabel(memberNames(id).join("、") || "なし")}</p>${discoveryActions(id)}</section>`).join("") || '<p class="empty">参加できるセッションはありません。</p>'}</section>`);
}
function newWorldSession(worldIndex){
  openDetail(`<form class="detail-copy profile-fields" id="new-session-form"><div class="detail-head"><h2>新しくセッションを建てる</h2>${worldBack(worldIndex)}</div>
    <p>${worlds[worldIndex].name}</p><fieldset class="new-session-access"><legend>公開範囲</legend>
    ${accessOptions.map(access=>`<label><input type="radio" name="access" value="${access}" ${access==="プライベート"?"checked":""}><span>${access}</span></label>`).join("")}</fieldset>
    <button type="submit" class="btn">セッションを建てる</button></form>`);
  $("new-session-form").onsubmit=event=>{
    event.preventDefault();
    const access=event.currentTarget.elements.access.value;
    if(!accessOptions.includes(access))return;
    enterSession(createSession(worldIndex,access));
  };
}
let nextSessionId=worlds.length;
function createSession(worldIndex,access){
  const world=worlds[worldIndex];
  if(!world)return;
  const id=nextSessionId++;
  const name=world.name+" · "+prefs.username;
  const usedNames=new Set([...sessions.values()].filter(s=>!s.closed).map(s=>s.name));
  let title=name;
  for(let n=2;usedNames.has(title);n++)title=name+" ("+n+")";
  sessions.set(id,{name:title,host:prefs.username,worldIndex,max:world.max,role:"管理者",access,ownHost:true});
  return id;
}
function prepareDestination(action,id){
  if(!visibleSession(id))return;
  if(action==="portal"){
    if(!rulesFor(state.activeSession)?.spawn)return;
    if(!sessionPortals.has(state.activeSession))sessionPortals.set(state.activeSession,new Set());
    sessionPortals.get(state.activeSession).add(id);
  }else preloadedSessions.add(id);
  const listing=$("detail-body").querySelector("[data-world-sessions]");
  if(listing)worldSessionList(Number(listing.dataset.worldSessions));else browseSession(id);
  toast(action==="portal"?"現在のセッションにポータルを設置しました":"事前ロードが完了しました");
}
function sessionResults(friendsOnly,matches){
  const rows=[];
  for(const [id,session] of sessions){
    const count=population(id),world=worlds[session.worldIndex];
    const friends=people.filter((person,i)=>relations[i].friend && !relations[i].blocked && Object.hasOwn(person.sessionRoles,id));
    if(!visibleSession(id) || !count || (friendsOnly && !friends.length))continue;
    if(!matches(session.name,world.name,world.tag,session.host,...memberNames(id)))continue;
    rows.push(`<button class="list-card" data-browse-session="${id}"><img class="thumb" src="assets/${world.id}.webp" alt=""><span class="card-body"><strong>${escapedLabel(session.name)}</strong><span>${world.name}</span><small>${icon("contacts")} ${count} / ${session.max}</small><small><span>参加者</span> · ${escapedLabel(memberNames(id).join("、"))}</small></span></button>`);
  }
  return rows.join("") || '<p class="empty">該当するセッションはありません。</p>';
}
function browseSession(id){
  if(!visibleSession(id))return;
  const session=sessions.get(id),world=worlds[session.worldIndex];

  openDetail(`<section class="detail-copy"><div class="detail-head"><h2>${escapedLabel(session.name)}</h2>${closeButton}</div><img class="thumb session-cover" src="assets/${world.id}.webp" alt=""><dl>${[["ワールド名",world.name],["ホスト名",session.host],["参加者",`${population(id)} / ${session.max}`],["参加者名",memberNames(id).join("、") || "なし"],["公開範囲",session.access]].map(([label,value])=>`<div><dt>${label}</dt><dd>${escapedLabel(value)}</dd></div>`).join("")}</dl>${discoveryActions(id)}</section>`);
}
function filtered(page,query=""){
  const term=query.trim().toLocaleLowerCase();
  const matches=(...words)=>words.some(w=>w.toLocaleLowerCase().includes(term) || menuLocale.translate(w).toLocaleLowerCase().includes(term));
  let rows;
  if(page==="worlds"){
    const category=worldCategories[worldTab];
    if(category==="フレンドのセッション" || category==="人のいるセッション")return sessionResults(category==="フレンドのセッション",matches);
    if(category==="最近訪れたワールド"){
      if(!prefs.recentWorlds.length)return '<p class="empty">ワールドに参加すると、ここに表示されます。</p>';
      const cards=prefs.recentWorlds.map(key=>worlds.findIndex(w=>w.key===key)).filter(i=>matches(worlds[i].name,worlds[i].tag,worlds[i].host,prefs.worldFavorites[worlds[i].key]?.alias || ""));
      return cards.map(i=>worldCard(worlds[i],i)).join("") || '<p class="empty">一致する項目がありません。</p>';
    }
    rows=worlds.map((w,i)=>inWorldTab(w) && matches(w.name,w.tag,w.host,prefs.worldFavorites[w.key]?.alias || "")?worldCard(w,i):"").join("");
    if(!rows && !term && worldTab>=worldCategories.length)return '<p class="empty">お気に入りのワールドはまだありません。</p>';
  } else if(page==="contacts"){
    if(contactView==="notifications"){
      rows=people.flatMap((p,i)=>relations[i].friend && !relations[i].blocked?inviteThreads[i].flatMap((entry,index)=>
        !entry.outgoing && matches(p.name,sessions.get(entry.sessionId).name,entry.request?"参加申請":"招待")?inviteBubble(entry,index,p,i):[]):[]).join("");
      return rows?`<ol class="invite-thread notification-list">${rows}</ol>`:'<p class="empty">通知はありません。</p>';
    }
    const contacts=people.filter((p,i)=>{
      const r=relations[i];
      const included=contactView==="search" || (contactView==="requests"?(r.incoming || r.requested):r.friend && (!categoryFilters.size || groupIds(i).some(n=>categoryFilters.has(n))));
      return !r.blocked && included && matches(p.name,contactLocation(p));
    });
    const cards=list=>list.map(p=>{const i=people.indexOf(p);return personCard(p,i,relations[i].friend);}).join("");
    if(contactView==="friends"){
      rows=[false,true].map(offline=>{
        const group=contacts.filter(p=>Boolean(p.offline)===offline);
        return group.length?`<section class="friend-presence"><h2><span>${offline?"オフライン":"オンライン"}</span><small>${group.length}</small></h2><div class="people">${cards(group)}</div></section>`:"";
      }).join("");
    }else rows=cards(contacts);
  } else {
    return inventoryTiles(query);
  }
  return rows || '<p class="empty">一致する項目がありません。</p>';
}
function portalsPanel(id){
  const portals=[...(sessionPortals.get(id) || [])].map(target=>{
    const session=sessions.get(target);
    const canEnter=visibleSession(target) && (state.openSessions.has(target) || population(target)<session.max);
    return `<div class="item"><b>${escapedLabel(session.name)}</b><div class="invite-actions"><button class="secondary" data-join="${target}" ${canEnter?"":"disabled"}>ポータルに入る</button><button class="secondary" data-remove-portal="${target}">片付ける</button></div></div>`;
  }).join("");
  return portals?`<section class="panel"><h2>設置したポータル</h2>${portals}</section>`:"";
}
function sessionCard(id){
  const session=sessions.get(id);
  const world=worlds[session.worldIndex];
  const active=id===state.activeSession;
  return `<button class="session-card ${active?"is-current":""}" data-inspect="${id}">
    <span class="session-art" style="background-image:url(assets/${world.id}.webp)"><span class="session-state">${active?'<i class="dot"></i> 操作中':'バックグラウンド'}</span></span>
    <span class="session-copy"><strong>${escapedLabel(session.name)}</strong><span class="world-line">${icon("worlds")}${world.name}</span><span class="session-meta"><span>${escapedLabel(session.host)}</span><span>${icon("contacts")} ${population(id)} / ${session.max}</span></span></span></button>`;
}
function participantCard(id,index=null){
  const self=index===null;
  const person=people[index],relation=relations[index];
  const active=(self?state.activeSession:person.sessionId)===id;
  const role=self?sessions.get(id).role:person.sessionRoles[id];
  const friend=self?"自分":relation.friend?"フレンド":"フレンド以外";
  const name=self?prefs.username:person.name;
  const portrait=relation?.hidden || relation?.blocked
    ? `<span class="avatar hidden-avatar">${icon("contacts")}</span>`
    : `<img class="avatar" src="${self?prefs.avatar:"assets/"+person.pic+".png"}" alt="">`;
  const session=sessions.get(id),gm=session.gameMasters?.has(self?"self":index);
  const ping=self?"":`<small>Ping · ${[28,42,35,18,54][index]} ms</small>`;
  const body=`${portrait}<span><b translate="no">${escapedLabel(name)}</b><small><span>${friend}</span> · <span>${role}</span>${gm?'<strong class="gm-mark" translate="no">GM</strong>':""}</small><small class="participant-activity"><i aria-hidden="true"></i><span>${active?"操作中":"バックグラウンド"}</span></small>${ping}${relation?.muted && !relation.blocked?"<small>個別ミュート中</small>":""}</span>`;
  const classes="person participant"+(active?"":" inactive");
  if(self)return `<div class="${classes}">${body}</div>`;
  const card=`<button class="${classes}" data-person="${index}">${body}</button>`;
  const voice=relation.blocked?"":`<fieldset class="participant-voice"><legend><span translate="no">${escapedLabel(name)}</span> · <span>ボイス音量</span></legend>
    <label><input aria-label="${escapedLabel(name)} · ボイス音量" type="range" min="0" max="200" step="1" value="${relation.volume}" data-user-volume="${index}" ${relation.muted?"disabled":""}><output>${relation.volume}%</output></label>
    <button class="secondary" data-user-mute="${index}" aria-pressed="${relation.muted}">${relation.muted?"声のミュートを解除":"この人の声をミュート"}</button></fieldset>`;
  const gmButton=session.ownHost?`<button class="secondary" data-toggle-gm="${index}">${gm?"GMを解除":"GMを付与"}</button>`:"";
  return `<div class="participant-tools">${card}${voice}${gmButton}</div>`;
}
function toggleGM(id,index){
  const session=sessions.get(id);
  if(!state.openSessions.has(id) || !session?.ownHost || !Object.hasOwn(people[index]?.sessionRoles ?? {},id))return;
  const gms=session.gameMasters ??= new Set();
  if(gms.has(index))gms.delete(index);else gms.add(index);
  render();document.querySelector(`[data-toggle-gm="${index}"]`).focus({preventScroll:true});
}
const accessOptions=["プライベート","フレンド","フレンドプラス","誰でも"];
function sessionSettingsRights(id){
  const rules=rulesFor(id),gm=sessions.get(id)?.gameMasters?.has("self");
  return {rename:gm || rules?.rename,resize:gm || rules?.resize,visibility:gm || rules?.visibility};
}
function editSessionSettings(id){
  const session=sessions.get(id),rules=sessionSettingsRights(id);
  if(!state.openSessions.has(id) || !(rules.rename || rules.resize || rules.visibility))return;
  const min=Math.max(1,population(id));
  const access=accessOptions.map(label=>`<label><input type="radio" name="access" value="${label}" ${label===session.access?"checked":""}> <span>${label}</span></label>`).join("");
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>セッション設定</h2>${closeButton}</div>
    <form class="session-settings" id="edit-session-form">
    ${rules.rename?'<label>セッション名<input name="title" type="text" required maxlength="64"></label>':""}
    ${rules.resize?`<label>最大人数<input name="capacity" type="number" required step="1" min="${min}" value="${session.max}"></label>`:""}
    ${rules.visibility?`<fieldset class="role-options"><legend>公開範囲</legend>${access}</fieldset>`:""}
    <div class="invite-actions"><button type="button" class="secondary" data-close>キャンセル</button><button class="btn">保存</button></div></form></div>`);
  const form=$("edit-session-form");
  if(rules.rename)form.elements.namedItem("title").value=session.name;
  form.onsubmit=event=>{
    event.preventDefault();
    if(!state.openSessions.has(id))return;
    const allowed=sessionSettingsRights(id);
    const title=form.elements.namedItem("title"),capacity=form.elements.namedItem("capacity");
    const scope=new FormData(form).get("access");
    if(title && allowed.rename && !title.value.trim()){title.value="";title.reportValidity();return;}
    if(capacity && allowed.resize && (!Number.isSafeInteger(capacity.valueAsNumber) || capacity.valueAsNumber<Math.max(1,population(id))))return;
    if(title && allowed.rename)session.name=title.value.trim();
    if(capacity && allowed.resize)session.max=capacity.valueAsNumber;
    if(allowed.visibility && accessOptions.includes(scope))session.access=scope;
    closeDetail();render();
    document.querySelector("[data-session-settings]")?.focus({preventScroll:true});
  };
}
function sessionProgress(id,world){
  const loading=id===2 && !preloadedSessions.has(id),percent=loading?75:100;
  const upload=id===-1?`<section class="panel"><h2>アップロード中</h2><div class="transfer-progress"><b translate="no">SkyGarden.glb</b><span>50% · 24 / 48 MB</span><progress max="100" value="50" aria-label="アップロード進捗"></progress></div></section>`:"";
  return `<section class="panel"><h2>ワールド読み込み状況</h2><div class="transfer-progress"><b>${world.name}</b><span><span>${loading?"読み込み中":"読み込み完了"}</span> · ${percent}%</span><progress max="100" value="${percent}" aria-label="ワールド読み込み状況"></progress></div></section>${upload}`;
}
function session(){
  const id=state.selectedSession;
  if(!state.openSessions.has(id)){
    return `<div class="screen-heading"><h1>開いているセッション <span class="total">${state.openSessions.size}</span></h1><button class="secondary" data-page="worlds">＋ ワールドを開く</button></div>
      <div class="session-cards">${[...state.openSessions].map(sessionCard).join("") || '<p class="empty">開いているセッションはありません。</p>'}</div>
      ${state.openSessions.has(-1)?"":'<button class="secondary reopen-home" data-join="-1">マイホームを開く</button>'}`;
  }
  const session=sessions.get(id);
  const active=id===state.activeSession;
  const world=worlds[session.worldIndex];
  const rules=sessionSettingsRights(id);
  const edit=rules.rename || rules.resize || rules.visibility?'<button class="secondary" data-session-settings>セッション設定</button>':"";
  const guests=people.flatMap((p,i)=>Object.hasOwn(p.sessionRoles,id)?[participantCard(id,i)]:[]);
  const fields=[["ワールド名",world.name],["ホスト名",session.host],["参加者",`${population(id)}人`],["最大人数",`${session.max}人`],["自分のロール",session.role],["アバターの最大身長",`${worldSettings(id).maxHeight} cm`],["公開範囲",session.access]];
  return `<button class="secondary list-back" data-session-list>セッション一覧に戻る</button>
    <div class="session-detail"><div class="detail-art" style="background-image:url(assets/${world.id}.webp)"><span class="session-state">${active?"操作中":"バックグラウンド"}</span><small>セッション名</small><h1>${escapedLabel(session.name)}</h1></div>
    <div class="session-facts"><dl>${fields.map(([k,v])=>`<div><dt>${k}</dt><dd>${escapedLabel(v)}</dd></div>`).join("")}</dl><div class="invite-actions">${edit}${active?"":`<button class="btn" data-activate="${id}">ここに切り替える</button>`}<button class="secondary close-session" data-close-session="${id}">セッションを閉じる</button></div></div></div>
    <section class="panel"><h2>参加者一覧</h2>${session.ownHost || session.gameMasters?.has("self")?'<p class="small">GMはセッション名・上限人数・公開範囲を変更できます。</p>':""}<div class="people">${participantCard(id)}${guests.join("")}</div></section>
    ${sessionProgress(id,world)}${useDefaultAvatar(id)?`<p class="small">${active?avatarStatus(id):"切り替えるとデフォルトアバターを使用します。"}</p>`:""}
    ${permissionsPanel(id)}${active && world.key==="sky-rings"?`<section class="panel"><h2>公式ゲームの記録</h2><button class="secondary" data-demo-clear ${historyData.week===missionDates().week && historyData.cleared?"disabled":""}>クリアを記録（デモ）</button></section>`:""}${active?portalsPanel(id):""}`;
}
function reviewSessionClose(id){
  if(!state.openSessions.has(id))return;
  const session=sessions.get(id);
  const impact=session.ownHost?"ホストを終了し、このセッションの参加者は退室します。":"このセッションから退出します。他の参加者は引き続き利用できます。";
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>セッションを閉じますか？</h2>${closeButton}</div><p><b>${escapedLabel(session.name)}</b></p><p>${impact}</p><div class="invite-actions"><button class="secondary" data-close>キャンセル</button><button class="confirm-action" data-end-session="${id}">閉じる</button></div></div>`);
  $("detail-body").querySelector(".secondary").focus();
}
function closeSession(id){
  if(!state.openSessions.delete(id))return;
  sessionScales.delete(id);
  if(sessions.get(id).ownHost){
    if(id!==-1)sessions.get(id).closed=true;
    sessions.get(id).gameMasters?.clear();
    people.forEach(person=>leaveGuestSession(person,id));
    for(const thread of inviteThreads)for(const invite of thread){
      if(invite.sessionId===id && (invite.status==="sent" || (invite.request && invite.status==="pending")))invite.status="expired";
    }
  }
  if(id===state.activeSession)state.activeSession=state.openSessions.values().next().value ?? null;
  state.selectedSession=null;
  state.objects.delete(id);
  worldEdits.delete(id);
  sessionPortals.delete(id);
  preloadedSessions.delete(id);
  if(sessions.get(id).closed)for(const targets of sessionPortals.values())targets.delete(id);
  closeDetail();
  render(true);
}

function categoryButtons(){
  return ["すべて",...prefs.categories].map((name,index)=>{
    const id=index-1;
    const active=id===-1?!categoryFilters.size:categoryFilters.has(id);
    return `<button class="secondary ${active?"active":""}" data-category="${id}" aria-pressed="${active}">${id===-1?name:categoryLabel(id)}</button>`;
  }).join("")+'<button class="minor" data-new-category>＋ カテゴリを作成</button>';
}
function categoryTools(){
  return `<div class="category-tools" id="categories" aria-label="フレンドのカテゴリ">${categoryButtons()}</div>
    <form class="category-form" id="category-form" hidden><label for="category-name">カテゴリ名</label><input id="category-name" maxlength="32" required><button class="btn">作成</button><button type="button" class="minor" data-cancel-category>キャンセル</button></form>`;
}
function updateContacts(){
  $("results").innerHTML=filtered("contacts",$("query").value);
}
function badgeGlyph(value){
  return icon(badgeIcons[collectibles.badges.options.indexOf(value)]);
}
function nameplate(username,presence,choices){
  const badges=choices.badges.map(value=>`<span class="equipped-badge" role="img" aria-label="${value}" title="${value}">${badgeGlyph(value)}</span>`).join("");
  return `<span class="nameplate">${choices.titles.length?`<small class="equipped-title">${choices.titles.join(" ")}</small>`:""}<strong><span translate="no">${escapedLabel(username)}</span> ${badges}</strong><small>${presence}</small></span>`;
}
function choiceGroup(key){
  const {label,options,limit}=collectibles[key];
  const selected=prefs[key];
  return `<fieldset class="collectibles"><legend>${label} <span>${selected.length} / ${limit}</span></legend><div>${options.map((value,i)=>{
    const order=selected.indexOf(value);
    return `<button type="button" data-collect="${key}" data-option="${i}" aria-pressed="${order>=0}" ${order<0 && selected.length===limit?"disabled":""}>${key==="badges"?badgeGlyph(value):""}${value}${order>=0?`<small>${order+1}</small>`:""}</button>`;
  }).join("")}</div></fieldset>`;
}
function persistProfile(){
  $("name-preview").innerHTML=nameplate(prefs.username,prefs.presence,prefs);
  if(!savePrefs())toast("変更はこの画面でのみ有効です");
}
function openChoiceScreen(key){
  const label=collectibles[key].label+"選択";
  openDetail(`<section class="detail-copy collectible-screen"><div class="detail-head"><h2>${label}</h2>${closeButton}</div>
    <div id="collection-options">${choiceGroup(key)}</div></section>`);
}
function avatarEditor(){
  const names=["プレイヤー","オレンジ","アクア","パープル"];
  return `<h1>プロフィール</h1><div class="profile-grid"><aside class="profile-summary"><div class="plate-display"><img id="icon-preview" class="avatar" src="${prefs.avatar}" alt="選択中のアイコン"><div id="name-preview">${nameplate(prefs.username,prefs.presence,prefs)}</div></div>
    ${profileLevel()}<section class="account"><h2>所持状況 <small>サンプル</small></h2><dl><div><dt>リング</dt><dd>${wallet("リング")}</dd></div><div><dt>オーブ</dt><dd>${wallet("オーブ")}</dd></div><div><dt>使用中の容量</dt><dd>${storageUsed()} MB / 1 GB</dd></div></dl><progress value="${storageUsed()}" max="1000" aria-label="使用容量"></progress></section></aside>
    <section class="panel icon-editor"><label for="presence">状態</label><select id="presence">${presences.map(value=>`<option value="${value}" ${value===prefs.presence?"selected":""}>${value}</option>`).join("")}</select>
    <fieldset><legend>アイコン</legend><div class="icon-tools">${presetIcons.map((src,i)=>`<button type="button" class="icon-choice" data-preset="${i}" aria-label="${names[i]}のアイコン" aria-pressed="${src===prefs.avatar}"><img src="${src}" alt="" class="avatar"></button>`).join("")}</div>
    <button type="button" id="paste-photo">${icon("camera")}<span>写真をここに貼り付ける</span></button></fieldset>
    <div class="collection-links">${Object.entries(collectibles).map(([key,{label,limit}])=>`<button type="button" class="secondary" data-choose-collection="${key}"><span>${label}選択</span><small><b data-equipped-count="${key}">${prefs[key].length}</b> / ${limit}</small></button>`).join("")}</div></section></div>`;
}
function updateIconPreview(src){
  prefs.avatar=src;
  $("player-avatar").src=src;
  persistProfile();
  $("icon-preview").src=src;
  document.querySelectorAll("[data-preset]").forEach(el=>el.setAttribute("aria-pressed",String(presetIcons[Number(el.dataset.preset)]===src)));
}
function render(focus=false){
  const key=location.hash.slice(1).split("/")[0];
  currentPage=Object.hasOwn(pages,key) || Object.hasOwn(toolPages,key)?key:"session";
  if(Object.hasOwn(toolPages,currentPage))openToolTabs.add(currentPage);
  renderDock();
  let html;
  $("player-avatar").src=prefs.avatar;
  if(currentPage==="home")html=home();
  else if(currentPage==="session")html=session();
  else if(currentPage==="worlds")html=worldsScreen();
  else if(currentPage==="store")html=storefront();
  else if(currentPage==="inventory")html=inventoryScreen();
  else if(currentPage==="files")html=filesScreen();
  else if(currentPage==="avatar")html=avatarEditor();
  else if(currentPage==="settings")html=settingsScreen();
  else if(Object.hasOwn(toolPages,currentPage))html=toolScreen(currentPage);
  else if(contactView==="party")html=`<h1>コンタクト</h1>${partyScreen()}`;
  else html=`<h1>コンタクト</h1>${searchBox("名前・ワールド名で検索")}<div class="people" id="results">${filtered("contacts")}</div>`;
  $("screen").innerHTML=html;
  refreshAvatarScale();
  if(currentPage==="worlds")revealWorldTab($("world-tab-"+worldTab));
  if(currentPage==="settings" && $("ui-language"))menuLocale.fillSettings();
  updateVoice();
  if(currentPage==="contacts"){
    const incoming=relations.filter(r=>r.incoming && !r.blocked).length;
    const pending=inviteThreads.flat().filter(entry=>!entry.outgoing && entry.status==="pending").length;
    const views={friends:"フレンド一覧",party:"パーティー",search:"ユーザー検索",requests:`<span>フレンド申請</span>（${incoming}）`,notifications:`<span>通知</span>（${pending}）`};
    const buttons=Object.entries(views).map(([key,label])=>`<button class="secondary" aria-pressed="${key===contactView}" data-view="${key}">${label}</button>`).join("");
    $("screen").querySelector("h1").insertAdjacentHTML("afterend",`<div class="friend-views" aria-label="表示切替">${buttons}</div>`);
    if(contactView==="friends")$("results").insertAdjacentHTML("beforebegin",categoryTools());
  }
  if(currentPage==="session" && sessions.get(state.selectedSession)?.ownHost && relations.some(r=>r.hostBanned)){
    const banned=people.flatMap((p,i)=>relations[i].hostBanned?[`<button class="secondary" data-person="${i}">${p.name}</button>`]:[]);
    $("screen").insertAdjacentHTML("beforeend",`<section class="panel"><h2>自分のセッションのBAN一覧</h2><div class="invite-actions">${banned.join("")}</div></section>`);
  }
  const active= sessions.get(state.activeSession);
  document.querySelector(".world-scene").style.backgroundImage=active?`url(assets/${worlds[active.worldIndex].id}.webp)`:"none";
  document.title=`${pages[currentPage] || toolPages[currentPage]} | RecNite メニュー`;
  if(focus){$("screen").focus({preventScroll:true});$("screen").scrollTop=0;}
  const nav=$("navigation"),activeTab=nav.querySelector(".active");
  if(activeTab && nav.scrollWidth>nav.clientWidth){
    const offset=activeTab.getBoundingClientRect().left-nav.getBoundingClientRect().left;
    if(offset<0)nav.scrollLeft+=offset;
    else if(offset+activeTab.offsetWidth>nav.clientWidth)nav.scrollLeft+=offset+activeTab.offsetWidth-nav.clientWidth;
  }
}
const closeButton=`<button type="button" class="secondary" data-close>戻る</button>`;
let detailOpener=null,contextFromWorld=false;
function openDetail(content){
  if($("detail").hidden)detailOpener=document.activeElement;
  $("detail-body").innerHTML=content;
  $("detail").setAttribute("aria-label",$("detail-body").querySelector("h2").textContent);
  $("screen").hidden=true;
  $("detail").hidden=false;
  $("detail").scrollTop=0;
  $("detail-body").querySelector("[data-close],[data-detail-back]").focus({preventScroll:true});
}
function closeDetail(returnToOrigin=true){
  if($("detail").hidden)return;
  $("rig").classList.remove("world-context");
  const returningFromWheel=!!$("detail-body").querySelector(".movement-context,[data-wheel-back]");
  $("detail").hidden=true;
  $("detail-body").replaceChildren();
  $("screen").hidden=false;
  if(returningFromWheel && currentPage==="session")render();
  if(contextFromWorld && returnToOrigin)toggleMenu();
  else if(returnToOrigin)(detailOpener?.isConnected?detailOpener:$("screen")).focus({preventScroll:true});
  contextFromWorld=false;detailOpener=null;
}
function redrawWorldBrowser(){
  const query=$("query").value;
  render();
  $("query").value=query;
  refreshWorldCards();
}
function addFavoriteList(){
  if(prefs.favoriteListNames.length>=favoriteListLimit)return;
  worldTab=worldCategories.length+prefs.favoriteListNames.length;
  prefs.favoriteListNames.push("");
  if(!savePrefs())toast("変更はこの画面でのみ有効です");
  redrawWorldBrowser();
  $("world-tab-"+worldTab).focus({preventScroll:true});
}
function renameFavoriteList(){
  const index=worldTab-worldCategories.length;
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>リスト名を変更</h2>${closeButton}</div>
    <form id="rename-list-form" class="favorite-name-form"><label for="list-name">リスト名</label><div><input id="list-name" maxlength="32" required><button class="btn">保存</button></div></form></div>`);
  const input=$("list-name");
  input.value=prefs.favoriteListNames[index] || menuLocale.translate("お気に入り")+(index+1);
  input.select();
  $("rename-list-form").onsubmit=event=>{
    event.preventDefault();
    const name=input.value.trim();
    if(!name){input.value="";input.reportValidity();return;}
    prefs.favoriteListNames[index]=name===menuLocale.translate("お気に入り")+(index+1)?"":name;
    if(!savePrefs())toast("変更はこの画面でのみ有効です");
    closeDetail();redrawWorldBrowser();
    document.querySelector("[data-rename-list]").focus();
  };
}
function editWorldFavorites(i,fromDetail){
  const world=worlds[i],entry=prefs.worldFavorites[world.key];
  const row=(index,checked)=>`<label><input type="checkbox" name="list" value="${index}" ${checked?"checked":""}>${favoriteListLabel(index)}</label>`;
  let count=prefs.favoriteListNames.length;
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>お気に入りの登録先</h2><button type="button" class="secondary" data-detail-back id="back-favorites">戻る</button></div>
    <p>${world.name}</p><form id="world-favorites-form"><div class="favorite-choices">${prefs.favoriteListNames.map((_,index)=>row(index,entry?.lists.includes(index))).join("")}</div>
    <button class="secondary" type="button" id="more-favorite-lists" ${count===favoriteListLimit?"hidden":""}>＋ リストを追加</button>
    <div class="invite-actions"><button class="btn">保存</button><button class="secondary" type="button" id="cancel-favorites">キャンセル</button></div></form></div>`);
  const form=$("world-favorites-form");
  $("more-favorite-lists").onclick=()=>{
    if(count===favoriteListLimit)return;
    form.querySelector(".favorite-choices").insertAdjacentHTML("beforeend",row(count,true));
    count++;
    $("more-favorite-lists").hidden=count===favoriteListLimit;
    form.querySelector("label:last-child input").focus();
  };
  function finish(){
    if(fromDetail){worldDetail(i);$("detail").querySelector("[data-world-favorite]").focus();return;}
    closeDetail();
    (document.querySelector(`[data-world-favorite="${i}"]`) || $("world-tab-"+worldTab)).focus({preventScroll:true});
  }
  $("back-favorites").onclick=finish;
  $("cancel-favorites").onclick=finish;
  form.onsubmit=event=>{
    event.preventDefault();
    const lists=new FormData(form).getAll("list").map(Number);
    const added=count>prefs.favoriteListNames.length;
    while(prefs.favoriteListNames.length<count)prefs.favoriteListNames.push("");
    if(lists.length)prefs.worldFavorites[world.key]={alias:entry?.alias || "",lists};
    else delete prefs.worldFavorites[world.key];
    if(!savePrefs())toast("変更はこの画面でのみ有効です");
    if(added)redrawWorldBrowser();else refreshWorldCards();
    finish();
  };
}
function worldDetail(i){
  const w=worlds[i];
  const saved=Object.hasOwn(prefs.worldFavorites,w.key);
  const nameForm=saved?`<form id="favorite-name-form" class="favorite-name-form"><label for="favorite-name">ワールドの別名</label><div><input id="favorite-name" maxlength="64" placeholder="${w.name}"><button class="secondary" type="submit">保存</button></div></form>`:"";
  openDetail(`<section class="detail-copy world-overview"><div class="world-back">${closeButton}</div>
    <div class="world-entry-actions"><button class="secondary" data-new-session-for="${i}">新しくセッションを建てる</button>
    <button class="btn" data-join-world="${i}">セッションに参加する</button></div>
    <div class="world-detail-header"><div class="world-title-actions"><h2 id="world-detail-title">${w.name}</h2>${favoriteButton(w,i,false)}</div>
    <p>${w.desc}</p><small>${w.tag}</small>${nameForm}</div><img class="thumb session-cover" src="assets/${w.id}.webp" alt=""></section>`);
  if(saved){
    $("favorite-name").value=prefs.worldFavorites[w.key].alias;
    $("favorite-name-form").onsubmit=event=>{
      event.preventDefault();
      const name=$("favorite-name").value.trim();
      prefs.worldFavorites[w.key].alias=name===w.name?"":name;
      $("favorite-name").value=prefs.worldFavorites[w.key].alias;
      const stored=savePrefs();refreshWorldCards();toast(stored?"保存しました":"変更はこの画面でのみ有効です");
    };
  }
}
function inviteBubble(invite,index,person,contactId){
  const name=invite.outgoing?"自分":person.name;
  const worldName=invite.request && invite.outgoing && !visibleSession(invite.sessionId)?"プライベート":sessions.get(invite.sessionId).name;
  const statuses={sent:"送信済み",accepted:invite.request?"招待を送りました":"参加しました",declined:"辞退しました",expired:"無効になった招待"};
  const response=invite.status==="pending"
    ? `<div class="invite-actions"><button class="btn" data-reply="accept" data-index="${index}" ${invite.request && inviteRestriction(contactId,invite.sessionId)?"disabled":""}>${invite.request?"招待を送る":"参加する"}</button><button class="secondary" data-reply="decline" data-index="${index}">辞退する</button></div>`
    : `<small>${statuses[invite.status]}</small>`;
  return `<li class="invite-bubble ${invite.outgoing?"outgoing":""}" data-contact="${contactId}"><small><span>${name}</span> · <span>${invite.request?"参加申請":"セッションへの招待"}</span></small><b>${escapedLabel(worldName)}</b>${response}</li>`;
}
const userActions={
  unfriend:{label:"フレンド解除",title:"フレンドを解除しますか？",detail:"フレンド一覧とカテゴリから外れます。再びフレンドになるには申請が必要です。"},
  hide:{label:"アバターを非表示",title:"アバターを非表示にしますか？",detail:"自分の画面で相手のアバターを隠します。フレンド関係は維持され、声はこれまで通りお互いに届きます。"},
  show:{label:"アバターの非表示を解除",title:"アバターを再表示しますか？",detail:"自分の画面に相手のアバターが再び表示されます。"},
  ban:{label:"自分がホストのセッションからBAN",title:"自分がホストのセッションからBANしますか？",detail:"自分がホストするセッションへの入室を禁止し、参加中なら退室させます。相手にはBANを通知しません。フレンド関係とカテゴリは維持されます。"},
  unban:{label:"BANを解除",title:"BANを解除しますか？",detail:"相手は自分がホストするセッションに再び参加できるようになります。入室には通常の参加条件が適用されます。"},
  block:{label:"ブロック",title:"ブロックしますか？",detail:"お互いのアバターが見えなくなり、双方の声も聞こえなくなります。参加者一覧には名前が残り、相手にもブロック中と表示されます。フレンド関係・申請・招待は解除されます。"},
  unblock:{label:"ブロック解除",title:"ブロックを解除しますか？",detail:"双方の表示と音声に対するブロックを解除します。別途設定したアバター非表示とBANは引き続き有効です。"}
};
function eligible(action,i){
  const r=relations[i];
  switch(action){
    case "unfriend":return r.friend;
    case "hide":return !r.hidden && !r.blocked;
    case "show":return r.hidden && !r.blocked;
    case "ban":return sessions.get(currentPage==="session" && state.selectedSession!==null?state.selectedSession:state.activeSession)?.ownHost && !r.hostBanned;
    case "unban":return r.hostBanned;
    case "block":return !r.blocked;
    case "unblock":return r.blocked;
    default:return false;
  }
}
function actionButtons(i){
  const r=relations[i];
  const buttons=Object.entries(userActions).filter(([key])=>eligible(key,i))
    .map(([key,action])=>`<button class="secondary" data-review="${key}">${action.label}</button>`);
  return `<details class="manage-actions"${r.friend?"":" open"}><summary>ユーザー操作</summary><div class="invite-actions">${buttons.join("")}<button class="secondary" data-report-user>ユーザーを通報</button></div></details>`;
}
function contactBack(i){return `<button type="button" class="secondary" data-person="${i}" data-detail-back>戻る</button>`;}
function reportUser(i){
  openDetail(`<form class="detail-copy profile-fields" id="report-user-form"><div class="detail-head"><h2>ユーザーを通報</h2>${contactBack(i)}</div>
    <dl><div><dt>対象ユーザー</dt><dd translate="no">${escapedLabel(people[i].name)}</dd></div></dl>
    <label>通報理由<select required name="reason"><option value="">選択してください</option>${["嫌がらせ","不適切なコンテンツ","なりすまし","その他"].map(reason=>`<option>${reason}</option>`).join("")}</select></label>
    <button class="btn" type="submit">通報を確定（デモ）</button></form>`);
  $("report-user-form").onsubmit=event=>{
    event.preventDefault();
    contactDetail(i);
    toast("通報操作が完了しました（デモ）");
  };
}
function reviewAction(key,i){
  if(!eligible(key,i))return;
  const action=userActions[key];
  const confirmLabel={unfriend:"フレンドを解除する",hide:"非表示にする",show:"再表示する",ban:"BANする",unban:"BANを解除する",block:"ブロックする",unblock:"ブロックを解除する"}[key];
  openDetail(`<div class="detail-copy" data-contact="${i}"><div class="detail-head"><h2>${action.title}</h2>${closeButton}</div><p><b>対象：${people[i].name}</b></p><p>${action.detail}</p><div class="invite-actions"><button class="secondary" data-person="${i}" data-cancel>キャンセル</button><button class="confirm-action" data-confirm="${key}">${confirmLabel}</button></div></div>`);
  $("detail-body").querySelector("[data-cancel]").focus();
}
function redrawUser(i){
  const query=$("query")?.value || "";
  render();
  if(currentPage==="contacts"){
    $("query").value=query;
    updateContacts();
  }
  contactDetail(i);
}
function applyAction(key,i){
  if(!eligible(key,i))return;
  const r=relations[i];
  if(key==="hide")r.hidden=true;
  if(key==="show")r.hidden=false;
  if(key==="ban"){
    r.hostBanned=true;
    for(const [id,session] of sessions){
      if(session.ownHost){session.gameMasters?.delete(i);leaveGuestSession(people[i],id);}
    }
    for(const invite of inviteThreads[i]){
      if(sessions.get(invite.sessionId)?.ownHost && (invite.status==="sent" || (invite.request && invite.status==="pending")))invite.status="expired";
    }
  }
  if(key==="unban")r.hostBanned=false;
  if(key==="unfriend" || key==="block"){
    r.friend=false;
    r.requested=false;
    r.incoming=false;
    prefs.groups[i]=[];
    inviteThreads[i].length=0;
  }
  if(key==="block")r.blocked=true;
  if(key==="unblock")r.blocked=false;
  if(!savePrefs())toast("変更はこの画面でのみ有効です");
  redrawUser(i);
}
function inviteRestriction(i,id=state.activeSession){
  const r=relations[i];
  if(!r.friend || r.blocked)return "招待できません";
  if(!state.openSessions.has(id))return "セッションを開くと招待できます";
  if(sessions.get(id)?.ownHost && r.hostBanned)return "このセッションからBAN中";
  if(Object.hasOwn(people[i].sessionRoles,id))return "同じセッションに参加中";
  if(inviteThreads[i].some(invite=>!invite.request && invite.outgoing && invite.sessionId===id && invite.status==="sent"))return "このセッションへの招待は送信済み";
  return "";
}
function canRequestInvite(i){
  const id=people[i].sessionId;
  return relations[i].friend && !relations[i].blocked && id!==null && !state.openSessions.has(id)
    && !inviteThreads[i].some(entry=>entry.request && entry.outgoing && entry.sessionId===id && entry.status==="sent");
}
function canJoinContact(i,id){
  const person=people[i];
  if(!person || person.offline || relations[i].blocked || !Object.hasOwn(person.sessionRoles,id) || !visibleSession(id))return false;
  const session=sessions.get(id);
  return session.access!=="プライベート" && state.activeSession!==id && (state.openSessions.has(id) || population(id)<session.max);
}
function contactSessions(i){
  const person=people[i];
  if(person.offline || relations[i].blocked)return "";
  const ids=Object.keys(person.sessionRoles).map(Number).sort((a,b)=>Number(b===person.sessionId)-Number(a===person.sessionId));
  const rows=ids.map(id=>{
    const session=sessions.get(id);
    if(!session || session.closed)return "";
    const privateSession=session.access==="プライベート";
    const visible=visibleSession(id);
    if(!visible && !privateSession)return "";
    const status=id===person.sessionId?"操作中":"バックグラウンド";
    const action=privateSession?"":state.activeSession===id?"<small>参加済み</small>":`<button class="secondary" data-contact-join="${id}" ${canJoinContact(i,id)?"":"disabled"}>${state.openSessions.has(id)?"ここに切り替える":population(id)>=session.max?"満員":"参加する"}</button>`;
    return `<li><div>${visible?`<strong translate="no">${escapedLabel(session.name)}</strong><small>${escapedLabel(worldLabel(id))}</small>`:""}<small><span>${status}</span> · <span>${session.access}</span></small></div>${action}</li>`;
  }).join("");
  return rows?`<section class="contact-session"><h3>参加中のセッション</h3><ul>${rows}</ul></section>`:"";
}
function contactDetail(i){
  const person=people[i];
  const r=relations[i];
  const thread=inviteThreads[i];
  const restriction=inviteRestriction(i);
  const categoryField=`<fieldset class="friend-groups"><legend>カテゴリ（複数選択）</legend>${prefs.categories.slice(1).map((_,index)=>{
    const id=index+1;
    return `<label><input type="checkbox" data-friend-group="${id}" ${prefs.groups[i].includes(id)?"checked":""}>${categoryLabel(id)}</label>`;
  }).join("")}</fieldset>`;
  const invites=`<section class="invite-section contact-invites"><h3>${icon("invite")}<span>セッションへの招待</span></h3>
    <div class="invite-actions"><button class="btn" data-invite ${restriction?"disabled":""}>${restriction || "今のセッションに招待"}</button><button class="secondary" data-request-invite ${canRequestInvite(i)?"":"disabled"}>参加申請を送る</button></div>
    ${thread.length?`<ol class="invite-thread">${thread.map((invite,index)=>inviteBubble(invite,index,person,i)).join("")}</ol>`:'<p class="small">招待はまだありません。</p>'}</section>`;
  const requestButton=r.incoming?'<button class="btn" data-approve>フレンド承認</button>':`<button class="btn" data-request ${r.requested?"disabled":""}>${r.requested?"フレンド申請済み":"フレンド申請"}</button>`;
  const friendship=r.friend?categoryField:`<p class="small">${r.incoming?"フレンド申請が届いています。承認するとセッションに招待できます。":"フレンド申請は相手の承認待ちになります。承認後はセッションに招待できます。"}</p>${requestButton}`;
  const portrait=r.blocked?`<span class="avatar hidden-avatar">${icon("contacts")}</span>`:`<img class="avatar" src="assets/${person.pic}.png" alt="">`;
  const presence=person.offline?"オフライン":"オンライン";
  openDetail(`<div class="detail-copy" data-contact="${i}"><div class="detail-head"><div class="detail-contact">${portrait}<div><h2>${person.name}</h2><span class="small">${r.blocked?"ブロック中":r.friend?"フレンド · "+presence:presence}</span></div></div>${closeButton}</div>
    ${r.blocked?"":`${r.friend?invites:""}${contactSessions(i)}${friendship}`}
    ${!r.blocked?`<button class="secondary" data-send-rings="${i}">リングを送る</button>`:""}
    ${r.hostBanned?'<p class="small">自分がホストのセッションからBAN中</p>':""}${r.hidden&&!r.blocked?'<p class="small">アバター非表示中 · 会話可能</p>':""}
    ${r.blocked?`<div class="block-state"><b>お互いの姿は見えず、声も聞こえません</b><p>参加者一覧にはお互いの名前が表示されます。</p><details><summary>相手側の表示を確認</summary><p>${escapedLabel(prefs.username)}からブロックされています。</p></details></div>`:""}${actionButtons(i)}
    <p class="chat-planned">チャット画面は実装予定</p>${r.friend && !r.blocked?friendWishes(i):""}</div>`);
}
function go(page){
  closeDetail(false);
  if(location.hash==="#"+page)render(true);
  else location.hash=page;
}
document.addEventListener("change",e=>{
  if(e.target.matches("[data-user-volume]") && !savePrefs())toast("変更はこの画面でのみ有効です");
  if(e.target.id==="presence"){prefs.presence=e.target.value;persistProfile();}
  if(e.target.hasAttribute("data-friend-group")){
    const i=Number(e.target.closest("[data-contact]").dataset.contact);
    if(!relations[i]?.friend || relations[i].blocked)return;
    prefs.groups[i]=Array.from(e.target.closest("fieldset").querySelectorAll(":checked"),el=>Number(el.dataset.friendGroup));
    if(!savePrefs())toast("カテゴリはこの画面でのみ保存されます");
    if(currentPage==="contacts")updateContacts();
  }
});
document.addEventListener("submit",e=>{
  if(e.target.id==="calibration-form"){
    e.preventDefault();
    const form=e.target.elements;
    Object.assign(calibration,{posture:form.posture.value,tracking:form.tracking.value,height:form.height.valueAsNumber,saved:true});
    const saved=savePrefs();
    closeDetail();render();
    document.querySelector("[data-calibrate]").focus();
    toast(saved?"基準設定を保存しました":"基準設定はこの画面でのみ有効です");
    return;
  }
  if(e.target.id!=="category-form")return;
  e.preventDefault();
  const input=$("category-name");
  const name=input.value.trim();
  if(!name || prefs.categories.includes(name)){
    input.setCustomValidity(name?"同じ名前のカテゴリがあります。":"カテゴリ名を入力してください。");
    input.reportValidity();
    return;
  }
  prefs.categories.push(name);
  if(!savePrefs())toast("カテゴリはこの画面でのみ保存されます");
  categoryFilters.clear();
  categoryFilters.add(prefs.categories.length-1);
  $("categories").innerHTML=categoryButtons();
  updateContacts();
  e.target.hidden=true;
  input.value="";
  $("categories").querySelector(".active").focus();
});
function handleContactButton(b){
  const d=b.dataset;
  const i=Number(b.closest("[data-contact]")?.dataset.contact);
  if(d.review)reviewAction(d.review,i);
  else if(d.reportUser!==undefined)reportUser(i);
  else if(d.contactJoin!==undefined){
    const id=Number(d.contactJoin);
    if(canJoinContact(i,id))enterSession(id);
  }
  else if(d.confirm)applyAction(d.confirm,i);
  else if(d.request!==undefined || d.approve!==undefined){
    const r=relations[i];
    if(r.blocked || r.friend || r.requested)return true;
    if(d.approve!==undefined && r.incoming){r.incoming=false;r.friend=true;recordFriends();}
    else if(d.request!==undefined && !r.incoming)r.requested=true;
    if(!savePrefs())toast("変更はこの画面でのみ有効です");
    redrawUser(i);
  }else if(d.view){
    contactView=d.view;
    render();
    if(contactView==="search")$("query").focus();
    else document.querySelector(`[data-view="${contactView}"]`).focus();
  }
  else if(d.category!==undefined){
    const id=Number(d.category);
    if(id===-1)categoryFilters.clear();
    else if(categoryFilters.has(id))categoryFilters.delete(id);
    else categoryFilters.add(id);
    $("categories").innerHTML=categoryButtons();
    updateContacts();
    $("categories").querySelector(`[data-category="${d.category}"]`).focus();
  }else if(d.newCategory!==undefined){
    $("category-form").hidden=false;
    $("category-name").focus();
  }else if(d.cancelCategory!==undefined){
    $("category-form").hidden=true;
    document.querySelector("[data-new-category]").focus();
  }else return false;
  return true;
}
function handleIconButton(b){
  if(b.id==="paste-photo"){updateIconPreview("assets/forest.webp");}
  else if(b.dataset.preset!==undefined){
    updateIconPreview(presetIcons[Number(b.dataset.preset)]);
  }else if(b.dataset.chooseCollection){
    openChoiceScreen(b.dataset.chooseCollection);
  }else if(b.dataset.collect){
    const key=b.dataset.collect;
    const config=collectibles[key];
    const value=config.options[Number(b.dataset.option)];
    const selected=prefs[key];
    if(selected.includes(value))prefs[key]=selected.filter(entry=>entry!==value);
    else if(selected.length<config.limit)selected.push(value);
    const group=$("collection-options");
    group.innerHTML=choiceGroup(key);
    group.querySelector('[data-option="'+b.dataset.option+'"]').focus();
    document.querySelector(`[data-equipped-count="${key}"]`).textContent=prefs[key].length;
    persistProfile();
  }else return false;
  return true;
}
document.addEventListener("input",e=>{
  if(e.target.matches("[data-user-volume]")){
    const slider=e.target,index=Number(slider.dataset.userVolume);
    if(relations[index].muted || relations[index].blocked)return;
    relations[index].volume=slider.valueAsNumber;
    slider.nextElementSibling.textContent=slider.value+"%";
  }
  if(e.target.id==="category-name")e.target.setCustomValidity("");
  if(e.target.id==="query")$("results").innerHTML=currentPage==="store"?shopResults(e.target.value):filtered(currentPage,e.target.value);
});
document.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b)return;
  if(handleContactButton(b) || handleIconButton(b) || handleShopButton(b) || handleInventoryButton(b))return;
  const d=b.dataset;

  if(d.wheel)handleWheelAction(d.wheel);
  else if(d.wheelBack!==undefined)showWheel("root",b.closest(".action-wheel").dataset.layer);
  else if(b.id==="world-grip")toggleWorldGrip();
  else if(d.page){if(d.page==="session")state.selectedSession=null;go(d.page);}
  else if(d.toggleTool){
    if(openToolTabs.has(d.toggleTool))openToolTabs.delete(d.toggleTool);
    else openToolTabs.add(d.toggleTool);
    b.setAttribute("aria-pressed",String(openToolTabs.has(d.toggleTool)));
    saveClientSettings();
    renderDock();
  }
  else if(d.seatedMode!==undefined){
    prefs.seatedMode=d.seatedMode==="true";
    savePrefs();
    document.querySelectorAll("[data-seated-mode]").forEach(button=>button.setAttribute("aria-pressed",String(button===b)));
  }
  else if(d.pose)choosePose(d.pose);
  else if(d.emoteStore!==undefined){shopKind="しぐさ";shopCategory="";shopSource="公式";shopFilter="すべて";go("store");}
  else if(d.mission){missionPeriod=d.mission;document.querySelectorAll("[data-mission]").forEach(el=>el.setAttribute("aria-pressed",String(el===b)));$("mission-rows").innerHTML=missionRows();}
  else if(d.demoClear!==undefined && worlds[sessions.get(state.activeSession)?.worldIndex]?.key==="sky-rings"){rollMissions();historyData.cleared=true;awardMissions();render();toast("デモのクリア記録を反映しました");}
  else if(d.permissionRole && Object.hasOwn(roleRules,d.permissionRole)){
    b.closest(".permissions-panel").outerHTML=permissionsPanel(state.selectedSession,d.permissionRole);
    document.querySelector(`[data-permission-role="${d.permissionRole}"]`).focus({preventScroll:true});
  }
  else if(d.editRole)editRole(state.selectedSession,d.editRole,b.hasAttribute("data-world-defaults"));
  else if(d.saveRole)saveRole(state.selectedSession,d.saveRole,b.hasAttribute("data-world-defaults"));
  else if(d.sessionSettings!==undefined)editSessionSettings(state.selectedSession);
  else if(d.closeTool!==undefined){openToolTabs.delete(currentPage);saveClientSettings();go("settings/menu");}
  else if(d.toggleGm!==undefined)toggleGM(state.selectedSession,Number(d.toggleGm));
  else if(d.userMute!==undefined){
    const index=Number(d.userMute),r=relations[index];
    if(!r || r.blocked || !Object.hasOwn(people[index].sessionRoles,state.selectedSession))return;
    r.muted=!r.muted;
    if(!savePrefs())toast("変更はこの画面でのみ有効です");
    render();
    document.querySelector(`[data-user-mute="${index}"]`).focus({preventScroll:true});
  }
  else if(d.inspect!==undefined){state.selectedSession=Number(d.inspect);render(true);}
  else if(d.newSessionFor!==undefined)newWorldSession(Number(d.newSessionFor));
  else if(d.joinWorld!==undefined)worldSessionList(Number(d.joinWorld));
  else if(d.prepare)prepareDestination(d.prepare,Number(d.target));
  else if(d.removePortal!==undefined){sessionPortals.get(state.activeSession)?.delete(Number(d.removePortal));render();}
  else if(d.nameplates!==undefined){
    prefs.showNameplates=prefs.showNameplates===false;savePrefs();
    b.setAttribute("aria-pressed",String(prefs.showNameplates));
    $("nameplates-value").textContent=prefs.showNameplates?"表示":"非表示";
  }
  else if(d.pasteSample!==undefined && rulesFor(state.activeSession)?.spawn){
    spawnWorldItem(items.findIndex(item=>item.id==="lake-photo"),false);
    toast("サンプル写真を貼り付けました");
  }

  else if(d.browseSession!==undefined)browseSession(Number(d.browseSession));
  else if(d.sessionList!==undefined){state.selectedSession=null;render(true);}
  else if(d.activate!==undefined)enterSession(Number(d.activate));
  else if(d.closeSession!==undefined)reviewSessionClose(Number(d.closeSession));
  else if(d.endSession!==undefined)closeSession(Number(d.endSession));
  else if(d.stow!==undefined || b.id==="recall")toggleMenu();
  else if(d.calibrate!==undefined)calibrationDialog();
  else if(d.worldTab!==undefined){
    worldTab=Number(d.worldTab);
    document.querySelectorAll("[data-world-tab]").forEach(tab=>{
      tab.setAttribute("aria-selected",String(tab===b));tab.tabIndex=tab===b?0:-1;
    });
    revealWorldTab(b);
    $("world-panel").setAttribute("aria-labelledby",b.id);
    document.querySelector(".favorite-tools").hidden=worldTab<worldCategories.length;
    $("results").innerHTML=filtered("worlds",$("query").value);
    $("results").scrollTop=0;
  }
  else if(d.addList!==undefined)addFavoriteList();
  else if(d.renameList!==undefined)renameFavoriteList();
  else if(d.worldFavorite!==undefined)editWorldFavorites(Number(d.worldFavorite),Boolean(b.closest("#detail")));
  else if(d.world!==undefined)worldDetail(Number(d.world));
  else if(d.person!==undefined)contactDetail(Number(d.person));
  else if(d.sendRings!==undefined)sendRings(Number(d.sendRings));
  else if(d.invite!==undefined || d.requestInvite!==undefined || d.reply!==undefined){
    const i=Number(b.closest("[data-contact]").dataset.contact);
    const thread=inviteThreads[i];
    if(!relations[i].friend || relations[i].blocked)return;
    if(d.requestInvite!==undefined){
      if(!canRequestInvite(i))return;
      thread.push({request:true,outgoing:true,sessionId:people[i].sessionId,status:"sent"});
      contactDetail(i);
    }else if(d.invite!==undefined){
      if(inviteRestriction(i))return;
      thread.push({outgoing:true,sessionId:state.activeSession,status:"sent"});
      contactDetail(i);
    }else{
      const invite=thread[Number(d.index)];
      if(invite.status!=="pending")return;
      if(d.reply==="accept" && !invite.request){
        invite.status="accepted";
        enterSession(invite.sessionId);
      }else{
        if(d.reply==="accept"){
          if(inviteRestriction(i,invite.sessionId))return;
          thread.push({outgoing:true,sessionId:invite.sessionId,status:"sent"});
          invite.status="accepted";
        }else invite.status="declined";
        const detail=!$("detail").hidden;
        if(currentPage==="contacts")render();
        if(detail)contactDetail(i);
      }
    }
  }else if(d.close!==undefined)closeDetail();
  else if(d.join!==undefined){
    enterSession(Number(d.join));
  }else if(d.spawn!==undefined){
    if(state.activeSession===null){toast("先にセッションを開いてください");return;}
    if(!rulesFor(state.activeSession)?.spawn){toast("このロールでは取り出せません");return;}
    const id=Number(d.spawn);
    if(!$("detail").hidden)closeDetail();
    spawnWorldItem(id,items[id].type!=="アバター");
    toast(`${sessionName()}に${items[id].name}を取り出しました`);
  }else if(d.mode!==undefined){state.voiceMode=d.mode;updateVoice();}
});
window.addEventListener("hashchange",()=>{closeDetail(false);render(true);});
function toggleMenu(){
  const closing=!$("rig").hidden;
  if(closing)closeDetail(false);
  if(closing){
    const actor=$("world-actor");
    actor.innerHTML=character(pose);
    if(prefs.showNameplates!==false && state.activeSession!==null)actor.dataset.nameplate=prefs.username;
    else delete actor.dataset.nameplate;
  }
  $("rig").hidden=closing;
  $("world-actions").hidden=!closing;
  if(closing){updateWorldGrip();$("recall").focus();}
  else $("screen").focus();
}
function openMovementContext(){
  if(!$("detail").hidden)return;
  contextFromWorld=$("rig").hidden;
  if(contextFromWorld)toggleMenu();
  $("rig").classList.toggle("world-context",contextFromWorld);
  showWheel();
}
$("open-context").addEventListener("click",openMovementContext);
document.addEventListener("contextmenu",event=>{
  if(event.target.closest(".visor") || !$("detail").hidden)return;
  event.preventDefault();openMovementContext();
});
document.addEventListener("keydown",e=>{
  if(e.target.matches("[data-world-tab],[data-shop-category]") && ["ArrowUp","ArrowDown","Home","End"].includes(e.key)){
    e.preventDefault();
    const tabs=[...e.target.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
    const n=tabs.length,i=tabs.indexOf(e.target);
    const index=e.key==="Home"?0:e.key==="End"?n-1:(i+(e.key==="ArrowUp"?-1:1)+n)%n;
    const tab=tabs[index];tab.click();document.getElementById(tab.id)?.focus();
  }
  if(e.key==="Escape" && !e.repeat){
    e.preventDefault();
    if($("detail").hidden)toggleMenu();
    else if($("detail-body").querySelector("[data-detail-back]"))$("detail-body").querySelector("[data-detail-back]").click();
    else closeDetail();
  }
});
recordFriends();render();
