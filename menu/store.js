"use strict";
const products=[
  {id:"root-beer",name:"ルートビア",category:"飲食物",tags:["飲み物"],type:"消耗品",consumable:true,author:"RecNite 公式",version:"1.0",currency:"リング",price:5,size:1,desc:"茶色のボトルに入った炭酸飲料。",note:"一度使うと消費",load:"低"},
  {id:"pizza",name:"ピザ",category:"飲食物",tags:["食べ物"],type:"消耗品",consumable:true,author:"RecNite 公式",version:"1.0",currency:"リング",price:10,size:1,desc:"ペパロニをのせたピザのひと切れ。",note:"一度使うと消費",load:"低"},
  {id:"lantern",name:"湖畔のランタン",category:"家具・装飾",tags:["照明","屋外","持ち運び"],type:"照明",icon:"inventory",author:"RecNite 公式",version:"1.0",currency:"無料",price:0,size:2,editable:true,desc:"テーブルや湖畔に置いて周囲を照らすランタン。持ち歩いても使えます。",note:"常時点灯",load:"低"},
  {id:"orbit-clock",name:"オービットクロック",category:"家具・装飾",tags:["時計","卓上"],type:"家具",icon:"session",author:"Mio",version:"1.2",currency:"リング",price:40,size:4,editable:true,desc:"軌道リングが回転する卓上時計。針とフレームの色を変更できます。",note:"回転アニメーション",load:"低"},
  {id:"projector",name:"星空プロジェクター",category:"家具・装飾",tags:["照明","投影","星空"],type:"演出",icon:"worlds",author:"Luna",version:"2.0",currency:"オーブ",price:8,size:12,editable:false,desc:"部屋に淡い星空を映す投影機。手元のスイッチで星を点灯します。",note:"発光・動く光",load:"中"},
  {id:"salute",name:"星空の敬礼",category:"ポーズ",tags:["ポーズ","撮影"],type:"しぐさ",icon:"contacts",author:"RecNite 公式",version:"1.0",currency:"リング",price:30,size:1,editable:false,desc:"片手を額に寄せる記念撮影向けのポーズ。解除するまで続きます。",note:"ポーズを保持",load:"低"},
  {id:"confetti",name:"星の紙吹雪",category:"パーティー演出",tags:["お祝い","紙吹雪"],type:"消耗品",consumable:true,author:"RecNite 公式",version:"1.0",currency:"リング",price:5,size:1,editable:false,desc:"頭上に星形の紙吹雪が舞う、お祝い用の一包み。",note:"一度使うと消費",load:"低"},
  {id:"raffle",name:"湖畔の抽選券",category:"チケット",tags:["抽選","イベント"],type:"消耗品",consumable:true,author:"RecNite 公式",version:"1.0",currency:"リング",price:3,size:1,editable:false,desc:"湖畔の抽選会で1回引けるチケット。",note:"一度使うと消費",load:"低"}
];
const storeKey="recnite.demo-store.v1";
const shopFilters=["すべて","無料","リング","オーブ","欲しい物"];
let shopFilter="すべて",shopSource="すべて";
const storeCategories={
  "アイテム":["アバター・衣装","道具","家具・装飾","ゲーム・遊具","制作素材"],
  "消耗品":["パーティー演出","チケット","飲食物","ゲーム用消耗品"],
  "しぐさ":["ポーズ","アクション"]
};
let shopKind="アイテム",shopCategory="";
function productArt(p){
  if(p.id==="root-beer" || p.id==="pizza")return `<span class="food-art ${p.id}" aria-hidden="true"><i></i></span>`;
  if(p.consumable)return `<span class="consumable-art ${p.id}" aria-hidden="true"><i>${p.id==="confetti"?"✦":"★"}</i></span>`;
  return p.type==="しぐさ"?`<span class="product-pose">${character(p.id)}</span>`:`<img src="assets/${p.id}.webp" alt="">`;}
function storeSource(p){return p.author==="RecNite 公式"?"公式":"ユーザー作成";}
function productKind(p){return p.consumable?"消耗品":p.type==="しぐさ"?"しぐさ":"アイテム";}
function listedProduct(p){
  if(productKind(p)==="アイテム")return true;
  return storeSource(p)==="公式" && (!p.consumable || p.price>0);
}
function readShop(){
  try{
    const data=JSON.parse(sessionStorage.getItem(storeKey));
    if(Array.isArray(data?.orders) && Array.isArray(data?.wishes))return data;
  }catch{}
  return {orders:[],wishes:[]};
}
const shop=readShop();
if(!Array.isArray(shop.transfers))shop.transfers=[];
function saveShop(){try{sessionStorage.setItem(storeKey,JSON.stringify(shop));}catch{toast("入手情報はこの画面でのみ有効です");}}
function hasProduct(id,to="self"){return shop.orders.some(order=>order.id===id && order.to===to && !order.used);}
function wallet(currency){
  const spent=shop.orders.reduce((sum,order)=>{
    const product=products.find(p=>p.id===order.id);
    const oldPrice=["root-beer","pizza"].includes(order.id)?0:product?.price;
    return sum+((order.currency ?? product?.currency)===currency?(order.price ?? oldPrice ?? 0):0);
  },0);
  return (currency==="リング"?100+rewardTotal("rings")-shop.transfers.reduce((sum,t)=>sum+t.amount,0):10)-spent;
}
function storageUsed(){return 128+products.reduce((sum,p)=>sum+(hasProduct(p.id)?p.size:0),0);}
function priceLabel(p){return p.price?`${p.price} ${p.currency}`:"無料";}
function shopResults(query){
  const term=query.trim().toLowerCase();
  const matches=products.filter(p=>listedProduct(p) && productKind(p)===shopKind && (!shopCategory || p.category===shopCategory) && (shopKind!=="アイテム" || shopSource==="すべて" || shopSource===storeSource(p)) && (shopFilter==="すべて" || shopFilter===p.currency || (shopFilter==="欲しい物" && shop.wishes.includes(p.id))) && [p.name,p.category,p.type,p.author,p.desc,...p.tags].some(text=>text.toLowerCase().includes(term) || menuLocale.translate(text).toLowerCase().includes(term)));
  return matches.map(p=>`<button class="product-card" data-product="${p.id}">
    ${productArt(p)}<span class="card-body"><strong>${p.name}</strong><small>${p.author}</small><b>${!p.consumable && hasProduct(p.id)?"入手済み":priceLabel(p)}</b></span>
  </button>`).join("") || '<p class="empty">該当する作品はありません。</p>';
}
function storeChoices(label,attribute,values,selected){
  const buttons=values.map(value=>`<button class="secondary" data-${attribute}="${value}" aria-pressed="${value===selected}">${value || "すべて"}</button>`).join("");
  return `<details class="store-choices" name="store-choice"><summary><span>${label}</span> <strong>${selected || "すべて"}</strong></summary><div role="group" aria-label="${label}">${buttons}</div></details>`;
}
function storefront(){
  const categories=["",...storeCategories[shopKind]].map((value,i)=>`<button role="tab" id="shop-category-${i}" aria-controls="shop-list" aria-selected="${value===shopCategory}" tabindex="${value===shopCategory?0:-1}" data-shop-category="${value}">${value || "すべて"}</button>`).join("");
  const filters=shopKind==="消耗品"?shopFilters.filter(value=>value!=="無料"):shopFilters;
  const tabs=Object.keys(storeCategories).map(kind=>`<button class="secondary" data-shop-kind="${kind}" aria-pressed="${shopKind===kind}">${kind}</button>`).join("");
  const sources=["すべて","公式","ユーザー作成"].map(key=>`<button class="secondary" data-source="${key}" aria-pressed="${shopSource===key}">${key}</button>`).join("");
  return `<section class="store-browser">
    <div class="store-heading"><h1>ストア</h1>${searchBox("作品名・作者・タグで検索")}<div class="store-balance"><small>デモ残高</small>${["リング","オーブ"].map((name,i)=>`<span><i class="currency-mark ${i?"orb":""}" aria-hidden="true"></i><span>${name}</span> <strong>${wallet(name)}</strong></span>`).join("")}</div></div>
    <div class="store-kinds" role="group" aria-label="作品の種類">${tabs}</div>
    <div class="store-columns"><div class="world-category-tabs" role="tablist" aria-label="カテゴリ" aria-orientation="vertical">${categories}</div>
    <div class="store-list" id="shop-list" role="tabpanel" aria-labelledby="shop-category-${storeCategories[shopKind].indexOf(shopCategory)+1}">
      <div class="store-filter-row"><div class="shop-sources" role="group" aria-label="作品の提供元">${shopKind==="アイテム"?sources:"<strong>公式</strong>"}</div>
      ${storeChoices("絞り込み","shop-filter",filters,shopFilter)}</div>
      <div class="product-grid" id="results">${shopResults("")}</div></div></div></section>`;
}
const sampleWishes = {Mio:["orbit-clock","salute"], Aoi:["projector"], Luna:[]};
function sendRings(i){
  if(!people[i] || relations[i].blocked)return;
  const balance=wallet("リング");
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>リングを送る</h2>${closeButton}</div><p><span>贈る相手</span> · <b>${people[i].name}</b></p><p><span>デモ残高</span> · ${balance} リング</p><form id="ring-form" class="session-settings"><label>送るリング数<input type="number" name="amount" min="1" step="1" max="${balance}" required></label><div class="invite-actions"><button type="button" class="secondary" data-person="${i}">キャンセル</button><button class="btn" ${balance>0?"":"disabled"}>確認</button></div></form></div>`);
  $("ring-form").onsubmit=event=>{
    event.preventDefault();
    const amount=event.target.elements.amount.valueAsNumber;
    if(!Number.isSafeInteger(amount) || amount<1 || amount>wallet("リング"))return;
    openDetail(`<div class="detail-copy"><div class="detail-head"><h2>リング送付の確認</h2>${closeButton}</div><dl><div><dt>贈る相手</dt><dd>${people[i].name}</dd></div><div><dt>送るリング数</dt><dd>${amount}</dd></div><div><dt>送付後の残高</dt><dd>${wallet("リング")-amount} リング</dd></div></dl><div class="invite-actions"><button class="secondary" data-person="${i}">キャンセル</button><button class="btn" id="confirm-rings">リングを送る</button></div></div>`);
    $("confirm-rings").onclick=()=>{
      if(relations[i].blocked || amount>wallet("リング"))return;
      shop.transfers.push({to:people[i].name,amount});saveShop();contactDetail(i);toast("リングを送りました（デモ）");
    };
  };
}
function canViewWishes(i){return relations[i]?.friend && !relations[i].blocked;}
function friendWishes(i){
  if(!canViewWishes(i))return "";
  const ids=sampleWishes[people[i].name] || [];
  const cards=ids.map(id=>{
    const p=products.find(product=>product.id===id);
    return `<button class="wish-card" data-wish-product="${id}" data-owner="${i}">${productArt(p)}<span><strong>${p.name}</strong><small>${hasProduct(id,people[i].name)?"ギフト済み":priceLabel(p)}</small></span></button>`;
  });
  return `<section class="friend-wishes"><h3>欲しいモノ</h3>${cards.length?`<div>${cards.join("")}</div>`:'<p class="small">欲しいモノはまだありません。</p>'}</section>`;
}
function giftReview(id,i){
  const p=products.find(item=>item.id===id);
  if(!p || !canViewWishes(i) || !sampleWishes[people[i].name]?.includes(id) || hasProduct(id,people[i].name))return;
  openDetail(`<div class="detail-copy"><div class="detail-head"><h2>ギフトの確認</h2>${closeButton}</div><dl><div><dt>贈る相手</dt><dd>${people[i].name}</dd></div><div><dt>作品</dt><dd>${p.name}</dd></div><div><dt>価格</dt><dd>${priceLabel(p)}</dd></div></dl><div class="invite-actions"><button class="secondary" data-wish-product="${id}" data-owner="${i}">戻る</button><button class="btn" data-confirm-gift="${id}" data-owner="${i}" ${p.price>wallet(p.currency)?"disabled":""}>ギフトを確定</button></div></div>`);
}
function detailProduct(id,owner=null){
  const p=products.find(p=>p.id===id);
  if(!p || !listedProduct(p))return;
  const owned=hasProduct(id);
  const affordable=!p.price || wallet(p.currency)>=p.price;
  const wish=shop.wishes.includes(id);
  const recipients=people.map((person,i)=>relations[i].friend && !relations[i].blocked && (p.consumable || !hasProduct(id,person.name))?`<option value="${i}">${person.name}</option>`:"").join("");
  const facts=[["バージョン",`v${p.version}`],["カテゴリ",p.category],["タグ・負荷",`${p.tags.join("・")} · 負荷${p.load} · ${p.size} MB`],["利用回数",p.consumable?"1回で消費":p.type==="しぐさ"?"何度でも使用できます":"何度でも取り出せます"]];
  let actions;
  if(owner!==null){
    if(!canViewWishes(owner) || !sampleWishes[people[owner].name]?.includes(id))return;
    const sent=hasProduct(id,people[owner].name);
    actions=`<p>贈る相手　<strong>${people[owner].name}</strong></p><div class="invite-actions"><button class="btn" data-review-gift="${id}" data-owner="${owner}" ${sent || !affordable?"disabled":""}>${sent?"ギフト済み":affordable?"ギフトとして購入":"残高不足"}</button><button class="secondary" data-person="${owner}">フレンドに戻る</button></div>`;
  }else{
    let acquire=`<button class="btn" data-acquire="${id}" ${affordable?"":"disabled"}>${affordable?(p.price?"購入する":"無料で入手"):"残高不足"}</button>`;
    if(owned && !p.consumable)acquire=p.type==="しぐさ"?'<button class="btn" data-shop-home>ホームでしぐさを使う</button>':'<button class="btn" data-shop-inventory="アイテム">インベントリで見る</button>';
    actions=`<div class="invite-actions">${acquire}${owned && p.consumable?'<button class="secondary" data-shop-inventory="消耗品">インベントリで見る</button>':""}<button class="secondary" data-wish="${id}" aria-pressed="${wish}">${wish?"欲しい物から外す":"欲しい物に追加"}</button></div>
      ${recipients?`<details class="gift"><summary>フレンドにギフト</summary><label>贈る相手 <select id="gift-to">${recipients}</select></label><button class="secondary" data-gift="${id}" ${affordable?"":"disabled"}>${priceLabel(p)}で贈る</button></details>`:""}`;
  }
  openDetail(`<div class="product-detail detail-copy">
    <div class="detail-head"><h2>${p.name}</h2>${closeButton}</div>
    <div class="product-overview"><div class="product-info"><small>${p.category} · ${p.author}</small><p>${p.desc}</p><strong class="product-price">${priceLabel(p)}</strong>${actions}</div>
    <div class="product-preview">${productArt(p)}</div></div>
    <details class="product-terms"><summary>作品情報・利用条件</summary><dl>${facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>${itemDetails(p)}</details></div>`);

}
function transactProduct(id,to,owner=null){
  const p=products.find(p=>p.id===id);
  if(!p || !listedProduct(p) || (!p.consumable && hasProduct(id,to)) || (p.price && wallet(p.currency)<p.price))return;
  shop.orders.push({id,to,price:p.price,currency:p.currency,savedAt:new Date().toISOString()});
  saveShop();
  const query=$("query")?.value || "";
  render();
  if(currentPage==="store"){$("query").value=query;$("results").innerHTML=shopResults(query);}
  detailProduct(id,owner);
  toast(to==="self"?(p.type==="しぐさ"?"ホームのしぐさに追加しました":"インベントリに追加しました"):`${to}にギフトを贈りました（デモ）`);
}
function handleShopButton(b){
  const d=b.dataset;
  if(d.shopKind){
    shopKind=d.shopKind;shopCategory="";
    if(shopKind==="消耗品" && shopFilter==="無料")shopFilter="すべて";
    const query=$("query").value;render();$("query").value=query;$("results").innerHTML=shopResults(query);
    document.querySelector(`[data-shop-kind="${shopKind}"]`).focus({preventScroll:true});
  }
  else if(d.wishProduct)detailProduct(d.wishProduct,Number(d.owner));
  else if(d.reviewGift)giftReview(d.reviewGift,Number(d.owner));
  else if(d.confirmGift){
    const i=Number(d.owner);
    if(canViewWishes(i) && sampleWishes[people[i].name]?.includes(d.confirmGift))transactProduct(d.confirmGift,people[i].name,i);
  }
  else if(d.product)detailProduct(d.product);
  else if(d.shopHome!==undefined){closeDetail();go("home");}
  else if(d.source){shopSource=d.source;document.querySelectorAll("[data-source]").forEach(el=>el.setAttribute("aria-pressed",String(el===b)));$("results").innerHTML=shopResults($("query").value);}
  else if(d.shopCategory!==undefined){
    shopCategory=d.shopCategory;
    for(const tab of b.parentElement.children){
      tab.setAttribute("aria-selected",String(tab===b));tab.tabIndex=tab===b?0:-1;
    }
    $("shop-list").setAttribute("aria-labelledby",b.id);
    $("shop-list").scrollTop=0;
    $("results").innerHTML=shopResults($("query").value);
  }
  else if(d.shopFilter!==undefined){
    const value=shopFilter=d.shopFilter;
    const choices=b.closest("details");
    choices.querySelector("strong").textContent=value || "すべて";
    choices.querySelectorAll("button").forEach(option=>option.setAttribute("aria-pressed",String(option===b)));
    choices.open=false;
    choices.querySelector("summary").focus();
    $("results").innerHTML=shopResults($("query").value);
  }
  else if(d.wish){
    shop.wishes=shop.wishes.includes(d.wish)?shop.wishes.filter(id=>id!==d.wish):[...shop.wishes,d.wish];
    saveShop();$("results").innerHTML=shopResults($("query").value);detailProduct(d.wish);
  }else if(d.acquire)transactProduct(d.acquire,"self");
  else if(d.gift){
    const i=Number($("gift-to").value);
    if(relations[i]?.friend && !relations[i].blocked)transactProduct(d.gift,people[i].name);
  }else if(d.shopInventory!==undefined){inventoryKind=d.shopInventory;if(inventoryKind==="アイテム")inventoryFolder="root";closeDetail();go("inventory");}
  else return false;
  return true;
}
