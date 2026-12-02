"use strict";

// 作品単位のサンプル。購入やインベントリへの保存は制作履歴に含めない。
const itemCredits={
  camera:{author:"Mio",created:"2026-09-05",edits:[["2026-09-12","Aoi","カメラの追従速度を調整"],["2026-10-03","Luna","撮影ボタンの配置を変更"]],license:"個人利用可",note:"動く映像を表示"},
  mirror:{author:"RecNite 公式",created:"2026-09-02",license:"個人利用可"},
  tool:{author:"RecNite 公式",created:"2026-09-02",license:"個人利用可"},
  pen:{author:"RecNite 公式",created:"2026-09-02",license:"個人利用可"},
  keyboard:{author:"RecNite 公式",created:"2026-09-02",license:"個人利用可"},
  "video-player":{author:"RecNite 公式",created:"2026-09-02",license:"個人利用可",note:"動く映像を表示"},
  "lake-photo":{author:"Aoi",created:"2026-10-11",license:"個人利用可"},
  "port-photo":{author:"Luna",created:"2026-10-15",license:"個人利用可"},
  "workshop-photo":{author:"Mio",created:"2026-10-19",license:"個人利用可"},
  "worn-avatar":{author:"Luna",created:"2026-08-22",license:"個人利用可"},
  "fallback-avatar":{author:"RecNite 公式",created:"2026-08-01",license:"個人利用可"},
  lantern:{created:"2026-09-08"},
  "orbit-clock":{created:"2026-09-14",edits:[["2026-09-21","Aoi","文字盤の配色を変更"],["2026-10-04","Mio","リングの回転速度を調整"]]},
  projector:{created:"2026-08-18"},
  salute:{created:"2026-10-02"},
  confetti:{created:"2026-10-10"},
  "root-beer":{created:"2026-11-11"},
  pizza:{created:"2026-11-12"},
  raffle:{created:"2026-10-12"}
};
function itemDetails(item){
  const credit=itemCredits[item.id || item.icon] || {};
  const author=item.author || credit.author;
  const edits=credit.edits || [];
  const history=credit.created && author?[[credit.created,author,"初版を制作"],...edits]:edits;
  const license=credit.license || (item.version?(item.consumable?"1個につき1回使用可":item.editable?"使用・内部閲覧・編集・自分用の保存可":"使用・自分用の保存可。内部閲覧・編集不可"):"未登録");
  const rows=[["制作者",author || "未登録"],["ライセンス",license]];
  if(item.version)rows.push(["再配布・商用利用・外部出力","不可"]);
  rows.push(["注意事項",item.note || credit.note || "記載なし"]);
  return `<div class="item-credits"><dl>${rows.map(([key,value])=>`<div><dt>${key}</dt><dd>${escapedLabel(value)}</dd></div>`).join("")}</dl>
    <h3>制作履歴</h3>${history.length?`<ol>${history.map(([date,person,change])=>`<li><time datetime="${date}">${date.replaceAll("-","/")}</time><div><strong>${escapedLabel(person)}</strong><span>${escapedLabel(change)}</span></div></li>`).join("")}</ol>`:'<p class="small">記録なし</p>'}</div>`;
}
