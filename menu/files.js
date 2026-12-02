"use strict";

const sampleDrives={name:"コンピューター",children:[
  {name:"C:",children:[{name:"Pictures",children:[{name:"Lake.webp"}]}]},
  {name:"D:",children:[{name:"Models",children:[{name:"SkyGarden.glb"}]},{name:"Pictures",children:[{name:"Lake.webp"}]}]}
]};
const fileViews=new Map();
function fileView(){
  if(!fileViews.has(state.activeSession))fileViews.set(state.activeSession,{path:[sampleDrives],selection:null});
  return fileViews.get(state.activeSession);
}
function filesScreen(){
  const {path,selection}=fileView(),folder=path.at(-1),atRoot=folder===sampleDrives;
  const crumbs=path.map((node,i)=>`<button class="secondary" data-file-level="${i}" ${i===path.length-1?'aria-current="location"':""}>${escapedLabel(node.name)}</button>`).join('<span aria-hidden="true">›</span>');
  const tiles=folder.children.map((node,i)=>`<button class="file-tile secondary" data-file-index="${i}" ${node.children?"":`aria-pressed="${node===selection}"`}>${icon(atRoot?"desktop":node.children?"folder":"file")}<span translate="no">${escapedLabel(node.name)}</span></button>`).join("");
  return `<section class="file-browser"><h1>ファイル</h1><div class="file-toolbar">
    <b>${selection?escapedLabel(selection.name):"ファイル未選択"}</b><div class="invite-actions">
    <button class="secondary" data-file-import ${selection?"":"disabled"}>取り込む</button><button class="secondary" data-file-raw ${selection?"":"disabled"}>ファイルのまま取り込む</button>
    <button class="secondary" data-file-create ${atRoot?"disabled":""}>フォルダを作成</button><button class="secondary" data-file-export ${atRoot || !heldWorldItem()?"disabled":""}>掴んでいるモノを書き出す</button><button class="secondary" data-file-refresh>更新</button></div></div>
    <div class="file-path" aria-label="現在の場所">${crumbs}</div><div class="file-tiles">${tiles || '<p class="empty">このフォルダは空です。</p>'}</div></section>`;
}
document.addEventListener("click",event=>{
  const button=event.target.closest(".file-browser button");
  if(!button)return;
  const d=button.dataset,view=fileView(),folder=view.path.at(-1);
  if(d.fileLevel!==undefined){view.path.length=Number(d.fileLevel)+1;view.selection=null;}
  else if(d.fileIndex!==undefined){
    const entry=folder.children[Number(d.fileIndex)];
    if(entry.children){view.path.push(entry);view.selection=null;}
    else view.selection=entry;
  }else if(d.fileCreate!==undefined){
    if(folder===sampleDrives)return;
    openDetail(`<form class="detail-copy profile-fields" id="sample-dir-form"><div class="detail-head"><h2>フォルダを作成</h2>${closeButton}</div><label>フォルダ名<input name="dir" maxlength="48" required></label><button class="btn">作成</button></form>`);
    const form=$("sample-dir-form"),input=form.elements.dir;
    form.onsubmit=e=>{
      e.preventDefault();const name=input.value.trim();
      if(!name || folder.children.some(node=>node.name===name)){input.setCustomValidity(menuLocale.translate("別のフォルダ名を入力してください。"));input.reportValidity();return;}
      folder.children.push({name,children:[]});closeDetail();render();
    };
    input.oninput=()=>input.setCustomValidity("");input.focus();return;
  }else if(d.fileImport!==undefined || d.fileRaw!==undefined){
    if(view.selection)toast(d.fileRaw!==undefined?"ファイルのまま取り込みました（デモ）":"取り込みました（デモ）");
    return;
  }else if(d.fileExport!==undefined){
    const held=heldWorldItem();
    if(!held || folder===sampleDrives)return;
    const base=held.name;let name=base+".glb";
    for(let n=2;folder.children.some(node=>node.name===name);n++)name=base+" ("+n+").glb";
    folder.children.push({name});toast("書き出しました（デモ）");
  }else if(d.fileRefresh!==undefined)toast("更新しました");
  render();
});
