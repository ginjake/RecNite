"use strict";
const missionNames={daily:"デイリー",weekly:"ウィークリー",lifetime:"マイルストーン"};
let missionPeriod="daily";
const missionKey="recnite.missions.v1";
function dateKey(date){return `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`;}
function missionDates(){
  const now=new Date();
  const monday=new Date(now);
  monday.setDate(now.getDate()-(now.getDay()+6)%7);
  return {day:dateKey(now),week:dateKey(monday)};
}
function initialMissions(){
  return {...missionDates(),dayWorlds:[],weekWorlds:[],allWorlds:[],friends:[],cleared:false};
}
let historyData=initialMissions();
try{
  const record=JSON.parse(sessionStorage.getItem(missionKey));
  if(record && ["dayWorlds","weekWorlds","allWorlds","friends"].every(k=>Array.isArray(record[k])))historyData=record;
}catch{}
historyData.rewards??={};
function saveMissions(){try{sessionStorage.setItem(missionKey,JSON.stringify(historyData));}catch{}}
function rollMissions(){
  const {day,week}=missionDates();
  if(historyData.day!==day){historyData.day=day;historyData.dayWorlds=[];}
  if(historyData.week!==week){historyData.week=week;historyData.weekWorlds=[];historyData.cleared=false;}
}
function recordWorld(index){
  rollMissions();
  for(const list of [historyData.dayWorlds,historyData.weekWorlds,historyData.allWorlds])if(!list.includes(index))list.push(index);
  awardMissions();
}
function recordFriends(){
  rollMissions();
  people.forEach((p,i)=>{if(relations[i].friend && !historyData.friends.includes(p.name))historyData.friends.push(p.name);});
  awardMissions();
}
function missionList(){
  return {
    daily:[
      {id:"login",name:"VRでログインする",value:1,max:1,unit:"回",xp:25},
      {id:"visit",name:"ワールドを1つ訪れる",value:historyData.dayWorlds.length,max:1,unit:"か所",xp:50,rings:5,item:"root-beer"}
    ],
    weekly:[
      {id:"visit-five",name:"異なるワールドを5つ訪れる",value:historyData.weekWorlds.length,max:5,unit:"か所",xp:100,rings:20},
      {id:"clear",name:"公式ゲーム「スカイリング・ラン」をクリア",value:Number(historyData.cleared),max:1,unit:"回",xp:120,item:"pizza"}
    ],
    lifetime:[
      {id:"hours",name:"累計ログイン時間が10時間になる",value:135,max:600,unit:"分",xp:200,rings:30},
      {id:"friends",name:"フレンドを10人作る",value:historyData.friends.length,max:10,unit:"人",xp:150,item:"pizza"},
      {id:"worlds",name:"異なるワールドを100個訪れる",value:historyData.allWorlds.length,max:100,unit:"か所",xp:300,rings:50},
      {id:"visitors",name:"自作ワールドの累計訪問数が100に達する",value:24,max:100,unit:"回",xp:300,rings:50}
    ]
  };
}
function rewardKey(period,id){
  return [period,period==="daily"?historyData.day:period==="weekly"?historyData.week:"all",id].join("-");
}
function awardMissions(){
  for(const [period,missions] of Object.entries(missionList())){
    for(const mission of missions){
      if(mission.value<mission.max)continue;
      const key=rewardKey(period,mission.id);
      historyData.rewards[key]??={xp:mission.xp,rings:mission.rings || 0,item:mission.item,savedAt:new Date().toISOString()};
    }
  }
  saveMissions();
}
function rewardTotal(field){return Object.values(historyData.rewards).reduce((sum,reward)=>sum+reward[field],0);}
function profileLevel(){
  const needed=300,total=1170+rewardTotal("xp"),xp=total%needed;
  return `<section class="profile-xp"><header><strong><span>レベル</span> ${1+Math.floor(total/needed)}</strong><span>${xp} / ${needed} XP</span></header>
    <progress value="${xp}" max="${needed}" aria-label="経験値"></progress><small><span>次のレベルまで</span> ${needed-xp} XP</small></section>`;
}
function missionRows(){
  rollMissions();awardMissions();
  return missionList()[missionPeriod].map(({id,name,value,max,unit,xp,rings,item})=>{
    const received=Object.hasOwn(historyData.rewards,rewardKey(missionPeriod,id));
    const rewards=[`${xp} XP`];
    if(rings)rewards.push(`${rings} <span>リング</span>`);
    if(item)rewards.push(`<span>${products.find(p=>p.id===item).name}</span> ×1`);
    return `<div class="mission"><div><b>${name}</b><small>${received?"報酬獲得済み":"進行中"}</small></div><progress value="${Math.min(value,max)}" max="${max}" aria-label="${name}"></progress><span>${Math.min(value,max)} / ${max} ${unit}</span><div class="mission-reward"><span>報酬</span>${rewards.map(reward=>`<span>${reward}</span>`).join(" · ")}</div></div>`;
  }).join("");
}
function missionPanel(){
  return `<section class="mission-panel"><div class="section-head"><h2>ミッション</h2></div><div class="mission-tabs">${Object.entries(missionNames).map(([id,label])=>`<button class="secondary" data-mission="${id}" aria-pressed="${id===missionPeriod}">${label}</button>`).join("")}</div><div id="mission-rows">${missionRows()}</div></section>`;
}
