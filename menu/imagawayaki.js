"use strict";

const imagawayaki=(()=>{
  const saveKey="recnite.imagawayaki.v1";
  const facilities=[
    {id:"baker",name:"見習いの焼き手",rate:1,unlock:0},
    {id:"stall",name:"今川焼の屋台",rate:6,unlock:40},
    {id:"shop",name:"商店街の直営店",rate:32,unlock:240},
    {id:"factory",name:"今川焼工場",rate:160,unlock:1200},
    {id:"line",name:"全自動両面焼きライン",rate:850,unlock:7000},
    {id:"rail",name:"走る製餡列車",rate:4600,unlock:42500},
    {id:"geothermal",name:"地熱焼き大鉄板",rate:25000,unlock:260000},
    {id:"orbital",name:"軌道上の太陽炉",rate:135000,unlock:1600000},
    {id:"lunar",name:"月面クレーター焼き型",rate:740000,unlock:10000000},
    {id:"star",name:"恒星を包む鉄板",rate:4100000,unlock:62500000},
    {id:"gravity",name:"ブラックホール餡詰め機",rate:23000000,unlock:400000000},
    {id:"yesterday",name:"昨日に届ける出前機",rate:130000000,unlock:2600000000},
    {id:"parallel",name:"並行宇宙のれん分け本部",rate:740000000,unlock:17000000000},
    {id:"lexicon",name:"呼び名の数だけ増える辞典",rate:4200000000,unlock:112500000000},
    {id:"causality",name:"売れると過去で焼ける窯",rate:24000000000,unlock:750000000000},
    {id:"origin",name:"ビッグバンの焼き直しボタン",rate:140000000000,unlock:5000000000000}
  ];
  const firstPrices=[100n];
  for(let i=1;i<facilities.length;i++){
    const tier=BigInt(i+1);
    firstPrices.push(firstPrices[i-1]*5n*tier);
  }
  let state={stock:0,total:0,owned:facilities.map(()=>0),handLevel:0,trained:false,at:Date.now()};
  let writable=true;
  let language,shortNumber,fullNumber;
  function format(value){
    const lang=document.documentElement.lang || "ja";
    if(language!==lang){
      language=lang;
      fullNumber=new Intl.NumberFormat(lang,{maximumFractionDigits:0});
      shortNumber=new Intl.NumberFormat(lang,{notation:"compact",maximumFractionDigits:2});
    }
    return (value>=1e7?shortNumber:fullNumber).format(value);
  }
  let timer;

  function load(){
    if(!writable)return;
    try{
      const saved=JSON.parse(localStorage.getItem(saveKey));
      if(saved && [saved.stock,saved.total,saved.at].every(n=>Number.isFinite(n) && n>=0)
        && saved.stock<=saved.total && Number.isSafeInteger(saved.handLevel) && saved.handLevel>=0
        && typeof saved.trained==="boolean" && Array.isArray(saved.owned) && saved.owned.length<=facilities.length
        && saved.owned.every(n=>Number.isSafeInteger(n) && n>=0)){
        state={...saved,owned:facilities.map((_,i)=>saved.owned[i] ?? 0)};
      }
    }catch{}
  }
  function unitRate(i){return facilities[i].rate*(i===0 && state.trained?2:1);}
  function perSecond(){return state.owned.reduce((sum,count,i)=>sum+count*unitRate(i),0);}
  function pending(now){return Math.max(0,now-state.at)/1000*perSecond();}
  function price(i){
    const owned=state.owned[i];
    if(!Number.isFinite(1.1**owned))return Infinity;
    // 11/10 のまま切り上げて、100個の次が浮動小数点誤差で111個になるのを防ぐ。
    const exponent=BigInt(owned),denominator=10n**exponent;
    return Number((firstPrices[i]*11n**exponent+denominator-1n)/denominator);
  }
  function handPower(){return 2**state.handLevel;}
  function handPrice(){return 20*4**state.handLevel;}

  function transact(action){
    load();
    const now=Date.now(),produced=pending(now);
    state.stock+=produced;
    state.total+=produced;
    state.at=Math.max(now,state.at);
    if(action==="bake"){
      state.stock+=handPower();
      state.total+=handPower();
    }else if(action==="hand" && state.stock>=handPrice()){
      state.stock-=handPrice();
      state.handLevel++;
    }else if(action==="train" && !state.trained && state.owned[0]>=3 && state.stock>=50){
      state.stock-=50;
      state.trained=true;
    }else{
      const i=facilities.findIndex(f=>f.id===action);
      if(i>=0 && state.total>=facilities[i].unlock && state.stock>=price(i)){
        state.stock-=price(i);
        state.owned[i]++;
      }
    }
    try{localStorage.setItem(saveKey,JSON.stringify(state));}catch{writable=false;}
    refresh();
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest(".imagawayaki-game button[data-griddle]");
    if(!button || button.disabled)return;
    const action=button.dataset.griddle;
    if(navigator.locks)navigator.locks.request(saveKey,()=>transact(action));
    else transact(action);
  });
  window.addEventListener("storage",event=>{
    if(event.key===saveKey){load();refresh();}
  });

  function updateText(root,key,value){
    const text=String(value);
    for(const node of root.querySelectorAll(`[data-bakery-value="${key}"]`)){
      if(node.textContent!==text)node.textContent=text;
    }
  }
  function spritePosition(index){
    return `--sprite-x:${(index%4)*100/3}%;--sprite-y:${Math.floor(index/4)*100/3}%`;
  }
  function refresh(){
    const root=document.querySelector(".imagawayaki-game");
    if(!root){clearInterval(timer);timer=undefined;return;}
    const town=root.querySelector(".bakery-town");
    const buildings=state.owned.join(",");
    if(town.dataset.buildings!==buildings){
      town.dataset.buildings=buildings;
      town.innerHTML=state.owned.map((count,i)=>{
        if(!count)return "";
        const row=Math.floor(i/4),col=i%4;
        const x=[14,40,64,85][col]+[0,2,-3,1][row];
        const style=`--x:${x}%;--y:${[95,74,54,33][row]}%;--layer:${4-row};${spritePosition(i)}`;
        return `<span class="bakery-building" style="${style}" title="${facilities[i].name} × ${count}">${Array.from({length:Math.min(3,count)},()=>"<i></i>").join("")}</span>`;
      }).join("");
    }
    const extra=pending(Date.now()),stock=Math.floor(state.stock+extra),total=Math.floor(state.total+extra);
    updateText(root,"stock",format(stock));
    updateText(root,"total",format(total));
    updateText(root,"rate",format(perSecond()));
    updateText(root,"hand",format(handPower()));
    updateText(root,"nextHand",format(handPower()*2));
    updateText(root,"handPrice",format(handPrice()));
    root.querySelector('[data-griddle="hand"]').disabled=stock<handPrice();
    const train=root.querySelector('[data-griddle="train"]');
    train.hidden=state.owned[0]<3 || state.trained;
    train.disabled=stock<50;
    const unlocked=facilities.filter(f=>total>=f.unlock).length;
    updateText(root,"unlocked",unlocked);
    const next=facilities[unlocked];
    const hint=root.querySelector(".bakery-next");
    hint.hidden=!next;
    if(next)updateText(root,"threshold",format(next.unlock));
    facilities.forEach((facility,i)=>{
      const row=root.querySelector(`[data-griddle="${facility.id}"]`);
      row.hidden=total<facility.unlock;
      row.disabled=stock<price(i);
      updateText(row,"owned",format(state.owned[i]));
      updateText(row,"unit",format(unitRate(i)));
      updateText(row,"price",format(price(i)));
    });
  }
  const value=(key,initial="0")=>`<b translate="no" data-bakery-value="${key}">${initial}</b>`;
  const cost=(key,initial)=>`<span class="bakery-price"><span>必要数</span> ${value(key,initial)}</span>`;

  function screen(){
    load();
    if(timer===undefined)timer=setInterval(refresh,400);
    queueMicrotask(refresh);
    return `<section class="imagawayaki-game">
      <div class="bakery-counter">
        <div class="bakery-town" aria-hidden="true"></div>
        <span>手持ちの今川焼</span><strong class="bakery-stock" id="imagawayaki-count">${value("stock")}</strong>
        <div class="bakery-rate"><span>自動生産</span> <strong>+${value("rate")}</strong> <span>個／秒</span></div>
        <div class="bakery-griddle">
          <img class="bakery-mascot" src="assets/bakery-grandpa.png" width="66" height="68" alt="">
          <button type="button" class="imagawayaki-bake" data-griddle="bake">
          <img class="imagawayaki-cake" src="assets/imagawayaki-cake.png" width="64" height="52" alt="">
          <span><span>手焼き</span> <b>+${value("hand","1")}</b></span>
          </button>
        </div>
        <small><span>累計生産</span> ${value("total")}</small>
      </div>
      <div class="bakery-shop"><h2><span>生産設備</span> <small>${value("unlocked","1")} / ${facilities.length}</small></h2>
        ${facilities.map((f,i)=>`<button class="bakery-offer facility-offer" data-stage="${Math.floor(i/4)}" data-griddle="${f.id}" disabled ${i?"hidden":""}>
          <span class="facility-icon" style="${spritePosition(i)}" aria-hidden="true"></span>
          <span class="facility-description"><strong>${f.name}</strong><small><span>所有</span> ${value("owned")} · +${value("unit")} <span>個／秒</span></small></span>
          ${cost("price",format(price(i)))}</button>`).join("")}
        <small class="bakery-next"><span>次の設備の解放</span> · <span>累計生産</span> ${value("threshold","40")}</small>
        <h2>強化</h2>
        <button class="bakery-offer" data-griddle="hand" disabled><span><strong>多穴の焼き型</strong>
          <small><span>手焼き</span> +${value("hand","1")} → +${value("nextHand","2")}</small></span>${cost("handPrice","20")}</button>
        <button class="bakery-offer" data-griddle="train" hidden disabled><span><strong>職人の手ほどき</strong>
          <small>焼き手全員の生産量が2倍</small></span><span class="bakery-price"><span>必要数</span> 50</span></button>
      </div></section>`;
  }
  return {screen};
})();
