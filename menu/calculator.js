"use strict";

const calculator={display:"0",left:null,operator:"",fresh:true};
const arithmetic={"＋":(a,b)=>a+b,"−":(a,b)=>a-b,"×":(a,b)=>a*b,"÷":(a,b)=>a/b};
function calculatorScreen(){
  const keys=["AC","⌫","÷","×","7","8","9","−","4","5","6","＋","1","2","3","＝","0","."];
  return `<div class="calculator"><output aria-live="polite">${calculator.display}</output><div>${keys.map(key=>`<button class="secondary" data-calc="${key}" ${key==="⌫"?'aria-label="一桁消す"':key==="AC"?'aria-label="すべて消す"':""}>${key}</button>`).join("")}</div></div>`;
}
function pressCalculator(key){
  const c=calculator;
  if(key==="AC" || c.display==="エラー")Object.assign(c,{display:"0",left:null,operator:"",fresh:true});
  if(key==="⌫"){
    c.display=c.fresh?"0":c.display.slice(0,-1).replace(/^-$/,"") || "0";
    c.fresh=false;
  }else if(Object.hasOwn(arithmetic,key) || key==="＝"){
    if(c.operator && !c.fresh){
      const result=arithmetic[c.operator](c.left,Number(c.display));
      c.display=Number.isFinite(result)?String(Number(result.toPrecision(12))):"エラー";
    }
    c.left=key==="＝"?null:Number(c.display);
    c.operator=key==="＝"?"":key;
    c.fresh=true;
  }else if(/^[0-9.]$/.test(key)){
    let value=c.fresh?"0":c.display;
    if(value.length>=14 || (key==="." && value.includes(".")))return;
    c.display=value==="0" && key!=="."?key:value+key;
    c.fresh=false;
  }
}
document.addEventListener("click",event=>{
  const button=event.target.closest("[data-calc]");
  if(!button)return;
  pressCalculator(button.dataset.calc);
  button.closest(".calculator").querySelector("output").textContent=calculator.display;
});
