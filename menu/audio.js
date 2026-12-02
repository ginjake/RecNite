"use strict";
const audioLabels={world:"ワールド音（マルチメディア）",effects:"効果音",voice:"ボイス音量",system:"システム音",emote:"しぐさ音",notice:"通知音"};
const volumes={world:80,effects:70,voice:100,system:65,emote:80,notice:80};
const volumeKey="recnite.volumes.v1";
const audioDevices={input:["システム既定","ヘッドセットマイク","USBマイク"],output:["システム既定","ヘッドホン","スピーカー"]};
const selectedDevices={input:"システム既定",output:"システム既定"};
const voiceFilters={gate:-40,earmuff:false,distance:3,outside:25};
const filterRanges={gate:[-60,0,1," dB"],distance:[0.5,20,0.5," m"],outside:[0,100,1,"%"]};
try{
  const saved=JSON.parse(localStorage.getItem(volumeKey));
  for(const key of Object.keys(volumes))if(Number.isInteger(saved?.[key]) && saved[key]>=0 && saved[key]<=100)volumes[key]=saved[key];
  for(const side of Object.keys(audioDevices))if(audioDevices[side].includes(saved?.devices?.[side]))selectedDevices[side]=saved.devices[side];
  for(const [key,[min,max,step]] of Object.entries(filterRanges)){
    const value=saved?.filters?.[key];
    if(Number.isFinite(value) && value>=min && value<=max && Number.isInteger((value-min)/step))voiceFilters[key]=value;
  }
  voiceFilters.earmuff=saved?.filters?.earmuff===true;
}catch{}
function showGateThreshold(){document.documentElement.style.setProperty("--gate-position",((voiceFilters.gate+60)/60*100)+"%");}
showGateThreshold();
function saveAudio(){
  try{localStorage.setItem(volumeKey,JSON.stringify({...volumes,devices:selectedDevices,filters:voiceFilters}));}
  catch{toast("変更はこの画面でのみ有効です");}
}
function mixerPanel(){
  const side=location.hash.split("/")[2]==="output"?"output":"input";
  const label=side==="input"?"入力デバイス":"出力デバイス";
  const tabs=[["input","入力"],["output","出力"]].map(([key,name])=>`<button class="secondary" data-audio-side="${key}" aria-pressed="${side===key}">${name}</button>`).join("");
  const devices=audioDevices[side].map(name=>`<button class="secondary" data-audio-device="${side}" value="${name}" aria-pressed="${selectedDevices[side]===name}">${name}</button>`).join("");
  const input=`<div class="setting"><b>入力レベル</b><div class="level-indicator" role="img" aria-label="入力レベルとノイズゲートの閾値"><span class="level-track"><i></i></span></div></div>${filterSlider("gate","ノイズゲートの閾値")}`;
  return `<div class="setting-choices audio-pages" role="group" aria-label="音声">${tabs}</div>
    <section class="panel"><h2>${label}</h2><div class="setting-choices" role="group" aria-label="${label}">${devices}</div>${side==="input"?input:""}</section>${side==="output"?earmuffPanel()+outputMixer():""}`;
}
function filterSlider(key,label){
  const [min,max,step,unit]=filterRanges[key];
  const readout=key==="distance"?`<label class="distance-number"><input type="number" id="distance-meters" aria-label="半径（m）" min="${min}" max="${max}" step="${step}" value="${voiceFilters[key]}" required> m</label>`:`<output for="filter-${key}">${voiceFilters[key]}${unit}</output>`;
  return `<div class="volume-row"><label for="filter-${key}">${label}</label><input id="filter-${key}" type="range" data-audio-filter="${key}" min="${min}" max="${max}" step="${step}" value="${voiceFilters[key]}">${readout}</div>`;
}
function earmuffPanel(){
  return `<section class="panel"><div class="section-head"><h2 id="earmuff-title">イヤーマフモード</h2><button class="switch" id="earmuff-switch" role="switch" aria-labelledby="earmuff-title" aria-checked="${voiceFilters.earmuff}" aria-controls="earmuff-controls"></button></div><p class="small">自分から離れた人の声を小さくします。</p><div id="earmuff-controls">${filterSlider("distance","通常の音量で聞こえる半径")}${filterSlider("outside","範囲外からの音量")}</div></section>`;
}
function outputMixer(){
  return `<section class="panel"><h2>再生音量</h2>${Object.entries(audioLabels).map(([key,label])=>`<div class="volume-row ${key==="emote" || key==="notice"?"sub-volume":""}"><label for="volume-${key}">${label}</label><input id="volume-${key}" data-volume="${key}" type="range" min="0" max="100" value="${volumes[key]}"><output for="volume-${key}">${volumes[key]}%</output></div>`).join("")}<p class="small">しぐさ音と通知音には、システム音の音量も反映されます。</p></section>`;
}
document.addEventListener("input",e=>{
  const filter=e.target.dataset.audioFilter;
  if(Object.hasOwn(filterRanges,filter)){
    voiceFilters[filter]=e.target.valueAsNumber;
    if(filter==="distance")document.getElementById("distance-meters").value=e.target.value;
    else e.target.nextElementSibling.value=e.target.value+filterRanges[filter][3];
    if(filter==="gate")showGateThreshold();
    saveAudio();return;
  }
  const key=e.target.dataset.volume;
  if(!Object.hasOwn(volumes,key))return;
  volumes[key]=Number(e.target.value);
  e.target.nextElementSibling.value=`${volumes[key]}%`;
  saveAudio();
});
document.addEventListener("change",event=>{
  const field=event.target;
  if(field.id!=="distance-meters")return;
  if(!field.validity.valid){field.value=voiceFilters.distance;return;}
  voiceFilters.distance=field.valueAsNumber;
  document.getElementById("filter-distance").value=field.value;
  saveAudio();
});
document.addEventListener("click",event=>{
  const b=event.target.closest("button");
  if(b?.id==="earmuff-switch"){
    voiceFilters.earmuff=!voiceFilters.earmuff;
    b.setAttribute("aria-checked",String(voiceFilters.earmuff));
    saveAudio();return;
  }
  if(b?.dataset.audioSide)location.hash="settings/audio/"+b.dataset.audioSide;
  if(!b?.dataset.audioDevice)return;
  selectedDevices[b.dataset.audioDevice]=b.value;
  b.parentElement.querySelectorAll("button").forEach(option=>option.setAttribute("aria-pressed",String(option===b)));
  saveAudio();
});
