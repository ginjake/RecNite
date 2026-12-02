"use strict";

const worldEdits=new Map();
let laserEnabled=false;

function editState(){
  const id=state.activeSession;
  if(!worldEdits.has(id))worldEdits.set(id,{held:-1,undo:[],redo:[]});
  return worldEdits.get(id);
}
function heldWorldItem(){
  return items[state.objects.get(state.activeSession)?.[editState().held]];
}
function objectSnapshot(){
  return {objects:[...(state.objects.get(state.activeSession) || [])],held:editState().held};
}
function startObjectEdit(){
  const edits=editState();
  edits.undo.push(objectSnapshot());
  edits.redo.length=0;
}
function spawnWorldItem(index,grip){
  startObjectEdit();
  const objects=state.objects.get(state.activeSession) || [];
  objects.push(index);state.objects.set(state.activeSession,objects);
  if(grip)editState().held=objects.length-1;
}
function removeWorldItem(index){
  const objects=state.objects.get(state.activeSession);
  if(!objects || index<0 || index>=objects.length)return;
  startObjectEdit();
  objects.splice(index,1);
  const edits=editState();
  if(edits.held===index)edits.held=-1;
  else if(edits.held>index)edits.held--;
}
function stepObjectHistory(direction){
  const edits=editState(),source=edits[direction];
  if(!source.length)return;
  edits[direction==="undo"?"redo":"undo"].push(objectSnapshot());
  const snapshot=source.pop();
  state.objects.set(state.activeSession,snapshot.objects);
  edits.held=snapshot.held;
}
function updateWorldGrip(){
  const button=$("world-grip");
  button.textContent=heldWorldItem()?"手を離す":"ミラーを掴む";
  button.disabled=!heldWorldItem() && !rulesFor(state.activeSession)?.spawn;
}
function toggleWorldGrip(){
  if(heldWorldItem())editState().held=-1;
  else if(rulesFor(state.activeSession)?.spawn){
    const mirror=items.findIndex(item=>item.icon==="mirror");
    const existing=state.objects.get(state.activeSession)?.indexOf(mirror) ?? -1;
    if(existing>=0)editState().held=existing;
    else spawnWorldItem(mirror,true);
  }
  updateWorldGrip();
}

const wheelLayers={move:"移動方法",scale:"スケーリング",held:"掴んでいるモノ"};
function wheelPoint(degrees,radius){
  const angle=degrees*Math.PI/180;
  return {x:50+Math.sin(angle)*radius,y:50-Math.cos(angle)*radius};
}
// 内外の円弧から扇形を作り、色の付いた部分だけを押せるようにする。
function wheelSector(action,index,count){
  const span=360/count,mid=index*span,start=mid-span/2+0.75,end=mid+span/2-0.75;
  const points=[];
  for(let i=0;i<=20;i++)points.push(wheelPoint(start+(end-start)*i/20,49));
  for(let i=20;i>=0;i--)points.push(wheelPoint(start+(end-start)*i/20,18));
  const xs=points.map(p=>p.x),ys=points.map(p=>p.y);
  const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
  const local=p=>({x:(p.x-x)/w*100,y:(p.y-y)/h*100});
  const polygon=points.map(local).map(p=>p.x+"% "+p.y+"%").join(",");
  const label=local(wheelPoint(mid,34));
  const {key,text,glyph,disabled,pressed,status}=action;
  const branch=Object.hasOwn(wheelLayers,key);
  const marker=branch?'<i class="wheel-branch" aria-hidden="true">›</i>':"";
  const badge=status?`<small class="wheel-status"><i aria-hidden="true">${pressed?"✓":"○"}</i><span>${status}</span></small>`:"";
  return `<button class="wheel-sector" data-wheel="${key}" ${disabled?"disabled":""} ${typeof pressed==="boolean"?`aria-pressed="${pressed}"`:""} style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;clip-path:polygon(${polygon})"><span class="wheel-label" style="left:${label.x}%;top:${label.y}%">${icon(glyph)}<span class="wheel-name"><span>${text}</span>${marker}</span>${badge}</span></button>`;
}
const scaleSteps={grow:10,larger:1,smaller:-1,shrink:-10};
function wheelActions(layer){
  const rules=rulesFor(state.activeSession);
  if(layer==="move"){
    const allowed=rules?.movement || [];
    const active=allowed.includes(preferences.locomotion)?preferences.locomotion:allowed[0];
    const modes=allowed.map(mode=>({key:mode,text:mode,glyph:"compass",pressed:mode===active,status:mode===active?"選択中":""}));
    return [...modes,{key:"respawn",text:"リスポーン",glyph:"undo",disabled:!rules?.respawn}];
  }
  if(layer==="scale"){
    const scale=scalePercent(state.activeSession);
    return [
      {key:"reset",text:"100%",glyph:"undo",disabled:scale===100},
      ...Object.entries(scaleSteps).map(([key,step])=>({
        key,text:(step>0?"+":"")+step+"%",glyph:"scale",disabled:step>0?scale>=300:scale<=25
      }))
    ];
  }
  if(layer==="held")return [
    {key:"save",text:"保存",glyph:"floppy",disabled:!rules?.save},
    {key:"duplicate",text:"複製",glyph:"duplicate",disabled:!rules?.spawn},
    {key:"discard",text:"破棄",glyph:"discard"}
  ];
  const edits=editState();
  const root=[
    {key:"move",text:wheelLayers.move,glyph:"compass",disabled:!rules?.movement.length && !rules?.respawn},
    {key:"scale",text:wheelLayers.scale,glyph:"scale",disabled:state.activeSession===null},
    {key:"laser",text:"レーザー",glyph:"laser",pressed:laserEnabled,status:laserEnabled?"オン":"オフ"},
    {key:"undo",text:"戻す",glyph:"undo",disabled:!edits.undo.length},
    {key:"redo",text:"やり直す",glyph:"redo",disabled:!edits.redo.length}
  ];
  if(heldWorldItem())root.push({key:"held",text:wheelLayers.held,glyph:"inventory"});
  return root;
}
function showWheel(layer="root",focusKey){
  const held=heldWorldItem(),root=layer==="root";
  const actions=wheelActions(layer);
  const sectors=actions.map((action,i)=>wheelSector(action,i,actions.length)).join("");
  const center=root?'<button class="wheel-center" data-close>閉じる</button>':
    `<button class="wheel-center" data-wheel-back data-detail-back><b>${layer==="scale"?scalePercent(state.activeSession)+"%":wheelLayers[layer]}</b><span><i aria-hidden="true">‹</i> <span>戻る</span></span></button>`;
  let ring=$("detail-body").querySelector(".action-wheel");
  if(!ring){
    openDetail(`<section class="movement-context"><div class="detail-head"><h2>コンテキストメニュー</h2><span class="wheel-held"></span></div><div class="action-wheel">${sectors}${center}</div></section>`);
    ring=$("detail-body").querySelector(".action-wheel");
  }else ring.innerHTML=sectors+center;
  ring.dataset.layer=layer;
  ring.setAttribute("role","group");
  ring.setAttribute("aria-label",wheelLayers[layer] || "コンテキストメニュー");
  const caption=$("detail-body").querySelector(".wheel-held");
  caption.innerHTML=held?`<span>掴んでいるモノ</span> · <b>${escapedLabel(held.name)}</b>`:"";
  caption.hidden=!held;
  const focus=focusKey && ring.querySelector(`[data-wheel="${focusKey}"]:enabled`);
  (focus || ring.querySelector(".wheel-center")).focus({preventScroll:true});
}
function handleWheelAction(key){
  const layer=$("detail-body").querySelector(".action-wheel").dataset.layer;
  const action=wheelActions(layer).find(entry=>entry.key===key);
  if(!action || action.disabled)return;
  if(Object.hasOwn(wheelLayers,key)){showWheel(key);return;}
  if(layer==="move"){
    if(key==="respawn")toast("開始地点にリスポーンしました（デモ）");
    else{preferences.locomotion=key;saveClientSettings();}
  }else if(layer==="scale"){
    applyScale(key==="reset"?100:scalePercent(state.activeSession)+scaleSteps[key]);
  }else if(layer==="held"){
    const held=heldWorldItem();
    if(!held){showWheel();return;}
    if(key==="save"){addInventoryEntry(held.name,assetKey(held),"root");toast("インベントリに保存しました");}
    if(key==="duplicate"){spawnWorldItem(items.indexOf(held),true);toast("複製しました");}
    if(key==="discard"){removeWorldItem(editState().held);showWheel("root","undo");return;}
  }else if(key==="laser")laserEnabled=!laserEnabled;
  else if(key==="undo" || key==="redo")stepObjectHistory(key);
  showWheel(layer,key);
}
