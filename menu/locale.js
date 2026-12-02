"use strict";

const menuLocale = (() => {
  const builtIns = new Map([
    ["ja", "日本語"], ["en", "English"], ["ko", "한국어"], ["de", "Deutsch"],
    ["zh-Hans", "中文（简体）"], ["fr", "Français"], ["es", "Español"]
  ]);
  const base = new Map([...builtIns.keys()].map((code, index) =>
    [code, new Map(translationRows.map(row => [row[0], row[index]]))]));
  const packs = new Map();
  const zoneList = new Set(["UTC", "Asia/Tokyo", ...(Intl.supportedValuesOf?.("timeZone") ?? [
    "Asia/Seoul","Asia/Shanghai","Europe/Berlin","Europe/Paris","Europe/Madrid","Europe/London","America/New_York","America/Los_Angeles"
  ])]);
  const storageKey = "recnite.locale.v1";
  let language = "ja", zone = "device", formatter;
  function unpack(data) {
    if (typeof data?.code !== "string" || typeof data.name !== "string" || !data.name.trim() ||
        !data.messages || typeof data.messages !== "object" || Array.isArray(data.messages)) throw Error("format");
    const [code] = Intl.getCanonicalLocales(data.code);
    if (!code || !Object.values(data.messages).every(v => typeof v === "string")) throw Error("format");
    return {code, name:data.name.trim(), messages:data.messages};
  }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    for (const item of saved?.packs ?? []) {
      const pack = unpack(item);
      packs.set(pack.code, pack);
    }
    if (builtIns.has(saved?.language) || packs.has(saved?.language)) language = saved.language;
    if (zoneList.has(saved?.zone)) zone = saved.zone;
  } catch {}
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify({language, zone, packs:[...packs.values()]})); }
    catch { toast("言語と時刻の変更はこの画面でのみ有効です"); }
  }
  function lookup(key) {
    const messages = packs.get(language)?.messages;
    return (messages && Object.hasOwn(messages,key) && messages[key]) || base.get(language)?.get(key);
  }
  function translate(value) {
    const key = value.trim();
    if (!key) return value;
    let replacement = lookup(key);
    if (!replacement) {
      if (key.includes(" · ")) replacement = key.split(" · ").map(translate).join(" · ");
      else if (key.startsWith("現在のセッション：")) replacement = translate("現在のセッション") + "：" + key.slice("現在のセッション：".length);
      else if (/^受信した申請（\d+）$/.test(key)) replacement = translate("受信した申請")+key.slice(6);
      else if (/^\d+ (リング|オーブ)$/.test(key)) replacement = key.replace(/リング|オーブ/,translate);
    }
    return replacement ? value.replace(key, () => replacement) : value;
  }

  // 再描画される表示文と、言語切替前の日本語原文を対応づける。
  const originals = new WeakMap();
  const attrs = ["aria-label","title","placeholder","alt"];
  function write(node, attr) {
    const value = attr ? node.getAttribute(attr) : node.data;
    if (!value || !value.trim()) return;
    let record = originals.get(node);
    if (!record) originals.set(node, record = new Map());
    const last = record.get(attr);
    const source = last && value === last.output ? last.source : value;
    const output = translate(source);
    record.set(attr, {source, output});
    if (output !== value) {
      if (attr) node.setAttribute(attr,output);
      else node.data = output;
    }
  }
  function localize(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (!node.parentElement?.closest('[translate="no"], script, style, time, #fps')) write(node,"");
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE || node.closest('[translate="no"], script, style, time, #fps')) return;
    for (const attr of attrs) if (node.hasAttribute(attr)) write(node,attr);
    for (const child of node.childNodes) localize(child);
  }
  function refreshClock() {
    formatter = new Intl.DateTimeFormat(language, {hour:"2-digit",minute:"2-digit",hourCycle:"h23",
      ...(zone === "device" ? {} : {timeZone:zone})});
    clock();
  }
  function clock() {
    if (formatter) document.getElementById("clock").textContent = formatter.format(new Date("2026-01-15T09:30:00Z"));
  }
  function selectLanguage(code) {
    language = code;
    document.documentElement.lang = code;
    localize(document.body);
    refreshClock();
  }
  function fillSettings() {
    const lang = document.getElementById("ui-language"), zones = document.getElementById("ui-zone");
    const names = new Map(builtIns);
    for (const pack of packs.values()) names.set(pack.code,pack.name);
    for (const [code,name] of names) lang.add(new Option(name,code));
    lang.value = language;
    zones.add(new Option("端末の設定を使う","device"));
    for (const name of zoneList) {
      const option = new Option(name,name);
      option.translate = false;
      zones.add(option);
    }
    zones.value = zone;
    lang.onchange = () => { selectLanguage(lang.value); save(); };
    zones.onchange = () => { zone = zones.value; refreshClock(); save(); };
    document.getElementById("lang-add").onclick = () => {
      openDetail(`<div class="detail-copy"><div class="detail-head"><h2>言語ファイルを追加</h2>${closeButton}</div><p>Français (Canada) · fr-CA.lang</p><button class="btn" id="use-lang-sample">追加</button></div>`);
      document.getElementById("use-lang-sample").onclick = () => {
        const code="fr-CA";
        packs.set(code,{code,name:"Français (Canada)",messages:Object.fromEntries(base.get("fr"))});
        if(!Array.from(lang.options).some(option=>option.value===code))lang.add(new Option("Français (Canada)",code));
        lang.value=code;
        selectLanguage(code);save();
        closeDetail();
        toast("言語ファイルを読み込みました");
      };
    };
  }
  const panel = `<section class="panel locale-panel"><div class="locale-fields"><label>言語<select id="ui-language" translate="no"></select></label><label>タイムゾーン<select id="ui-zone"></select></label></div><div class="locale-actions"><button type="button" class="secondary" id="lang-add">言語ファイルを追加</button></div></section>`;
  document.documentElement.lang = language;
  const observer = new MutationObserver(mutations => {
    for (const m of mutations) {
      if (m.type === "childList") m.addedNodes.forEach(localize);
      else if (m.type === "characterData") localize(m.target);
      else if (!m.target.closest('[translate="no"]')) write(m.target,m.attributeName);
    }
  });
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
  localize(document.body);
  refreshClock();
  function savedDate(stamp){
    return new Intl.DateTimeFormat(language,{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",
      ...(zone==="device"?{}:{timeZone:zone})}).format(new Date(stamp));
  }
  return {translate,panel,fillSettings,savedDate};
})();
