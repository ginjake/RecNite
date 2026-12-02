"use strict";

const inventoryKey="recnite.inventory.v1";
const initialStamp="2026-11-28T09:12:00Z";
const receivedEntries=[
  {id:"mio-tools",parent:"root",name:"撮影セット",asset:"folder",owner:"Mio",savedAt:initialStamp},
  {id:"mio-camera",parent:"mio-tools",name:"カメラ",asset:"camera",savedAt:initialStamp}
];
const seedLibrary=[
  ["photos","root","写真","folder"],["avatars","root","アバター","folder"],["materials","root","制作素材","folder"],
  ["drone","root","カメラ","camera"],["mirror","root","ローカルミラー","mirror"],["builder","root","ビルダーツール","tool"],
  ["lake","photos","湖畔の夕景","lake-photo"],["port","photos","雲上の飛行場","port-photo"],
  ["studio","materials","工房の照明見本","workshop-photo"],["traveler","avatars","トラベラー","worn-avatar"]
];
let library={entries:seedLibrary.map(([id,parent,name,asset],i)=>({id,parent,name,asset,savedAt:new Date(Date.parse(initialStamp)-i*3720000).toISOString()})),removedOrders:[],defaultId:null};
try{
  const saved=JSON.parse(sessionStorage.getItem(inventoryKey));
  if(saved && Array.isArray(saved.entries) && Array.isArray(saved.removedOrders))library=saved;
}catch{}
let inventoryKind="アイテム",inventoryFolder="root";
function saveLibrary(){try{sessionStorage.setItem(inventoryKey,JSON.stringify(library));}catch{}}
if(!library.foodSamplesAdded){
  for(const [asset,name] of [["root-beer","ルートビア"],["pizza","ピザ"]]){
    library.entries.push({id:"sample-"+asset,parent:"root",name,asset,savedAt:initialStamp});
  }
  library.foodSamplesAdded=true;saveLibrary();
}
if(!library.officialVersion){
  const starter=[
    ["starter","root","Official","folder"],["starter-avatar","starter","アバター","folder"],
    ["starter-tools","starter","ツール","folder"],["starter-builder","starter","ビルダー","folder"],
    ["starter-default","starter-avatar","標準アバター","fallback-avatar"],
    ["starter-pen","starter-tools","ペン","pen"],["mirror","starter-tools","ローカルミラー","mirror"],
    ["starter-video","starter-tools","動画プレイヤー","video-player"],["builder","starter-builder","ビルダーツール","tool"]
  ];
  for(const [id,parent,name,asset] of starter){
    const entry=library.entries.find(e=>e.id===id);
    if(entry){entry.parent=parent;entry.name=name;}
    else library.entries.push({id,parent,name,asset,savedAt:initialStamp});
  }
  library.entries.find(e=>e.id==="starter").owner="RecNite";
  library.officialVersion=1;saveLibrary();
}
if(library.officialVersion===1){
  for(const entry of library.entries){
    if(entry.asset==="camera" && entry.name==="ドローンカメラ")entry.name="カメラ";
    if(entry.asset==="mirror" && (entry.name==="ハンドミラー" || (entry.id==="mirror" && entry.name==="ミラー")))entry.name="ローカルミラー";
  }
  library.officialVersion=2;
  saveLibrary();
}
function assetKey(item){return item.id || item.icon;}
if(!library.sharedExampleAdded){
  library.entries.push(
    {id:"shared-album",parent:"root",name:"撮影会アルバム",asset:"folder",shared:true,savedAt:initialStamp},
    {id:"album-lake",parent:"shared-album",name:"湖畔の夕景",asset:"lake-photo",savedAt:initialStamp}
  );
  library.sharedExampleAdded=true;saveLibrary();
}
if(!library.defaults){
  library.defaults=library.defaultId?{avatar:library.defaultId}:{};
  delete library.defaultId;
}
if(!library.entries.some(entry=>entry.id==="starter-keyboard")){
  library.entries.push({id:"starter-keyboard",parent:"starter-tools",name:"キーボード",asset:"keyboard",savedAt:initialStamp});
  saveLibrary();
}
function defaultKind(item){
  if(item?.type==="アバター")return "avatar";
  if(item?.icon==="camera")return "camera";
  if(item?.type==="キーボード")return "keyboard";
}
function assetFor(entry){return items.find(item=>assetKey(item)===entry.asset);}
function libraryEntry(id){return library.entries.find(e=>e.id===id) || receivedEntries.find(e=>e.id===id);}
function sharedFolder(entry){
  let shared=null;
  for(let current=entry;current;current=libraryEntry(current.parent)){
    if(current.owner)return current;
    if(!shared && current.shared)shared=current;
  }
  return shared;
}
function folderBadge(entry){
  const shared=sharedFolder(entry);
  if(!shared)return "";
  const label=shared.owner?`<span>共有元</span> · <b translate="no">${escapedLabel(shared.owner)}</b>`:"<span>自分が共有中</span>";
  return `<span class="folder-badge ${shared.owner?"incoming":"outgoing"}">${icon("sharedFolder")}${label}</span>`;
}
function folderPath(folder){
  const steps=[];
  for(let current=folder;current;current=libraryEntry(current.parent)){
    const name=escapedLabel(current.name);
    steps.unshift(current===folder?`<strong aria-current="location">${name}</strong>`:`<button class="secondary" data-inv-entry="${escapedLabel(current.id)}">${name}</button>`);
  }
  return `<div class="inv-crumbs">${steps.join('<span aria-hidden="true">/</span>')}</div>`;
}
function editingBlocked(entry){
  if(!sharedFolder(entry))return false;
  toast("共有フォルダ内ではアイテムを編集できません");
  return true;
}
function canDeleteSharedRoot(entry){
  return entry.asset==="folder" && entry.shared && !entry.owner && !sharedFolder(libraryEntry(entry.parent));
}
function inventoryEntries(){
  const bought=shop.orders.flatMap((order,i)=>{
    const item=items.find(item=>item.id===order.id);
    if(!item || order.to!=="self" || order.used || library.removedOrders.includes(i))return [];
    return [{id:"order-"+i,order:i,parent:"root",name:item.name,asset:item.id,savedAt:order.savedAt || initialStamp}];
  });
  const received=receivedEntries.filter(entry=>!library.removedShares?.includes(sharedFolder(entry).id));
  const rewards=Object.entries(historyData.rewards).flatMap(([key,reward])=>{
    if(!reward.item || reward.used)return [];
    const item=products.find(p=>p.id===reward.item);
    return item?[{id:"reward-"+key,reward:key,parent:"root",asset:item.id,name:item.name,savedAt:reward.savedAt}]:[];
  });
  return [...library.entries,...received,...bought,...rewards];
}
function entryArt(entry){
  if(entry.asset==="folder")return '<span class="folder-art" aria-hidden="true"><i></i></span>';
  const item=assetFor(entry);
  if(item.glyph)return `<span class="starter-art">${icon(item.glyph)}</span>`;
  if(item.type==="アバター")return `<span class="avatar-art ${item.id==="fallback-avatar"?"fallback-art":""}">${character("stand")}</span>`;
  if(item.consumable)return productArt(item);
  return `<img alt="" src="assets/${item.image || (item.id?item.id+".webp":"inv-"+item.icon+".webp")}">`;
}
function inventoryTiles(query=""){
  const term=query.trim().toLocaleLowerCase();
  const visible=inventoryEntries().filter(entry=>{
    const item=assetFor(entry);
    const consumables=inventoryKind==="消耗品";
    if(Boolean(item?.consumable)!==consumables)return false;
    if(!consumables && entry.parent!==inventoryFolder)return false;
    return [entry.name,item?.category,item?.type,...(item?.tags || [])].filter(Boolean).some(text=>text.toLocaleLowerCase().includes(term) || menuLocale.translate(text).toLocaleLowerCase().includes(term));
  }).sort((a,b)=>Number(b.asset==="folder")-Number(a.asset==="folder") || b.savedAt.localeCompare(a.savedAt));
  const empty=term?"一致する項目がありません。":inventoryKind==="消耗品"?"所持している消耗品はありません。":"このフォルダは空です。";
  const up=inventoryKind==="アイテム" && inventoryFolder!=="root" ? `<button class="inv-tile inv-up" data-inv-up><span class="inv-thumb">${icon("upFolder")}</span><strong>ひとつ上へ</strong></button>`:"";
  const tiles=visible.map(entry=>`<button class="inv-tile" data-inv-entry="${entry.id}"><span class="inv-thumb">${entryArt(entry)}${entry.asset==="folder"?folderBadge(entry):""}</span><strong>${escapedLabel(entry.name)}</strong><time datetime="${entry.savedAt}">${menuLocale.savedDate(entry.savedAt)}</time>${entry.id===library.defaults[defaultKind(assetFor(entry))]?'<span class="inv-default">デフォルト</span>':""}</button>`).join("");
  return up+(tiles || `<p class="empty">${empty}</p>`);
}
function inventoryScreen(){
  const folder=libraryEntry(inventoryFolder);
  const canPressSave=sharedFolder(folder) || rulesFor(state.activeSession)?.save;
  const canShare=folder && !folder.owner && !sharedFolder(libraryEntry(folder.parent));
  const share=canShare?`<button class="secondary" data-inv-share aria-pressed="${!!folder.shared}">${folder.shared?"共有停止":"フォルダを共有"}</button>`:"";
  const folderActions=folder?`<div class="inv-folder-actions">${share}<button class="minor" data-inv-delete="${folder.id}" ${folder.id==="starter"?"disabled":""}>削除</button></div>`:"";
  const location=folder?`<div class="inv-location"><div class="inv-path">${folderPath(folder)}${folderBadge(folder)}</div>${folderActions}</div>`:"";
  const toolbar=`<div class="inv-toolbar"><button class="secondary" data-inv-new aria-label="フォルダを作成" title="フォルダを作成">${icon("newFolder")}</button><button class="secondary" data-inv-save="held" aria-label="掴んでいるモノを保存" title="掴んでいるモノを保存" ${canPressSave?"":"disabled"}>${icon("floppy","savedObject")}</button><button class="secondary" data-inv-save="avatar" aria-label="着用しているアバターを保存" title="着用しているアバターを保存" ${canPressSave?"":"disabled"}>${icon("floppy","savedPerson")}</button></div>`;
  const tabs=["アイテム","消耗品"].map(kind=>`<button class="secondary" data-inv-kind="${kind}" aria-pressed="${inventoryKind===kind}">${kind}</button>`).join("");
  return `<section class="inventory-view"><div class="screen-heading"><h1>インベントリ</h1>${inventoryKind==="アイテム"?toolbar:""}${searchBox("アイテム名・カテゴリで検索")}</div>
    <div class="store-kinds" role="group" aria-label="インベントリ">${tabs}</div>${inventoryKind==="アイテム"?location:""}
    <div class="inv-grid" id="results">${inventoryTiles()}</div></section>`;
}
function refreshInventory(){
  document.getElementById("results").innerHTML=inventoryTiles(document.getElementById("query").value);
}
function addInventoryEntry(name,asset,parent=inventoryFolder){
  if(editingBlocked(libraryEntry(parent)))return null;
  const entry={id:crypto.randomUUID(),parent,name,asset,savedAt:new Date().toISOString()};
  library.entries.push(entry);saveLibrary();
  if(currentPage==="inventory"){$("query").value="";refreshInventory();}return entry;
}
function openInventoryEntry(entry){
  if(entry.asset==="folder"){inventoryFolder=entry.id;render(true);return;}
  const item=assetFor(entry),canUse=rulesFor(state.activeSession)?.spawn;
  const action=item.consumable?`<button class="btn" data-inv-consume="${entry.id}" ${canUse?"":"disabled"}>1個使う</button>`:
    `<button class="btn inv-spawn" data-spawn="${items.indexOf(item)}" ${canUse?"":"disabled"}>取り出す</button>`;
  const kind=defaultKind(item),isDefault=entry.id===library.defaults[kind];
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>${escapedLabel(entry.name)}</h2>${closeButton}</div><div class="inv-preview">${entryArt(entry)}</div>
    ${action}<dl><div><dt>保存日時</dt><dd>${menuLocale.savedDate(entry.savedAt)}</dd></div><div><dt>カテゴリ</dt><dd>${item.category || item.type}</dd></div></dl>
    <div class="invite-actions">${kind?`<button class="secondary" data-inv-default="${entry.id}" ${isDefault?"disabled":""}>${isDefault?"デフォルトに設定済み":"デフォルトに設定"}</button>`:""}${item.consumable?"":`<button class="minor" data-inv-delete="${entry.id}">削除</button>`}</div>${itemDetails(item)}</div>`);
}
function removeInventoryEntry(entry){
  if(!entry || assetFor(entry)?.consumable || (!canDeleteSharedRoot(entry) && editingBlocked(entry)))return;
  if(entry.order!==undefined){
    library.removedOrders.push(entry.order);
  }else{
    const removed=new Set([entry.id]);
    for(const id of removed)for(const child of library.entries)if(child.parent===id)removed.add(child.id);
    if(library.entries.some(child=>child!==entry && removed.has(child.id) && child.shared)){toast("共有中のフォルダを含むため削除できません");return;}
    for(const child of library.entries)if(removed.has(child.id) && assetFor(child)?.consumable){child.parent="root";removed.delete(child.id);}
    if(removed.has(inventoryFolder))inventoryFolder=entry.parent;
    library.entries=library.entries.filter(e=>!removed.has(e.id));
  }
  clearMissingDefaults();
  saveLibrary();closeDetail();render();
}
function clearMissingDefaults(){
  const entries=inventoryEntries();
  for(const [kind,id] of Object.entries(library.defaults)){
    if(!entries.some(entry=>entry.id===id))delete library.defaults[kind];
  }
}
function handleInventoryButton(button){
  const d=button.dataset;
  if(currentPage!=="inventory")return false;
  if(d.invKind){
    inventoryKind=d.invKind;
    const query=$("query").value;
    render();$("query").value=query;refreshInventory();
    document.querySelector(`[data-inv-kind="${inventoryKind}"]`).focus({preventScroll:true});
    return true;
  }
  const entries=inventoryEntries();
  if(d.invEntry)openInventoryEntry(entries.find(e=>e.id===d.invEntry));
  else if(d.invShare!==undefined){
    const folder=library.entries.find(e=>e.asset==="folder" && e.id===inventoryFolder);
    if(folder && !sharedFolder(libraryEntry(folder.parent))){folder.shared=!folder.shared;saveLibrary();render();document.querySelector("[data-inv-share]").focus();}
  }
  else if(d.invUp!==undefined){inventoryFolder=entries.find(e=>e.id===inventoryFolder)?.parent || "root";render(true);}
  else if(d.invNew!==undefined){
    if(editingBlocked(libraryEntry(inventoryFolder)))return true;
    openDetail(`<div class="detail-copy"><div class="detail-head"><h2>フォルダを作成</h2>${closeButton}</div><form class="profile-fields" id="inv-folder-form"><label>フォルダ名<input name="folderName" required maxlength="48" autocomplete="off"></label><button class="btn">作成</button></form></div>`);
    const form=$("inv-folder-form");form.elements.folderName.focus();
    form.onsubmit=event=>{
      event.preventDefault();
      const field=form.elements.folderName,name=field.value.trim();
      if(!name || entries.some(e=>e.parent===inventoryFolder && e.asset==="folder" && e.name===name)){field.setCustomValidity("別のフォルダ名を入力してください。");field.reportValidity();return;}
      addInventoryEntry(name,"folder");closeDetail();
    };
    form.oninput=()=>form.elements.folderName.setCustomValidity("");
  }else if(d.invSave){
    if(editingBlocked(libraryEntry(inventoryFolder)))return true;
    if(!rulesFor(state.activeSession)?.save)return true;
    const wornId=useDefaultAvatar(state.activeSession)?"fallback-avatar":"worn-avatar";
    const item=d.invSave==="avatar"?items.find(i=>i.id===wornId):heldWorldItem() || items[1];
    if(item.consumable)return true;
    addInventoryEntry(item.name,assetKey(item));toast("保存しました");
  }else if(d.invDefault){
    const entry=entries.find(e=>e.id===d.invDefault);
    const kind=entry && defaultKind(assetFor(entry));
    if(kind){library.defaults[kind]=entry.id;saveLibrary();refreshInventory();openInventoryEntry(entry);}
  }else if(d.invDelete){
    const entry=entries.find(e=>e.id===d.invDelete);
    if(entry?.id==="starter" || (entry && assetFor(entry)?.consumable))return true;
    if(entry?.owner){
      openDetail(`<div class="detail-copy"><div class="detail-head"><h2>共有フォルダを一覧から外しますか？</h2>${closeButton}</div><p><b>${escapedLabel(entry.name)}</b> · <span translate="no">${escapedLabel(entry.owner)}</span></p><p>共有元のフォルダと中身はそのままです。</p><div class="invite-actions"><button class="secondary" data-close>キャンセル</button><button class="confirm-action" data-inv-unlink="${entry.id}">一覧から外す</button></div></div>`);return true;
    }
    if(!entry || (!canDeleteSharedRoot(entry) && editingBlocked(entry)))return true;
    const impact=canDeleteSharedRoot(entry)?"共有を停止し、このフォルダと中の項目を削除します。":entry.asset==="folder"?"このフォルダと中の項目を削除します。":"";
    openDetail(`<div class="detail-copy"><div class="detail-head"><h2>削除しますか？</h2>${closeButton}</div><p><b>${escapedLabel(entry.name)}</b></p>${impact?`<p>${impact}</p>`:""}<div class="invite-actions"><button class="secondary" data-close>キャンセル</button><button class="confirm-action" data-inv-confirm="${entry.id}">削除</button></div></div>`);
  }else if(d.invUnlink){
    const entry=receivedEntries.find(e=>e.id===d.invUnlink && e.owner);
    if(entry){(library.removedShares??=[]).push(entry.id);inventoryFolder="root";clearMissingDefaults();saveLibrary();closeDetail();render();}
  }else if(d.invConfirm)removeInventoryEntry(entries.find(e=>e.id===d.invConfirm));
  else if(d.invConsume){
    const entry=entries.find(e=>e.id===d.invConsume);
    if(entry && assetFor(entry).consumable && rulesFor(state.activeSession)?.spawn && !editingBlocked(entry)){
      if(entry.order!==undefined){shop.orders[entry.order].used=true;saveShop();}
      else if(entry.reward){historyData.rewards[entry.reward].used=true;saveMissions();}
      else{library.entries=library.entries.filter(item=>item.id!==entry.id);saveLibrary();}
      closeDetail();refreshInventory();toast("1個使いました");
    }
  }else return false;
  return true;
}
