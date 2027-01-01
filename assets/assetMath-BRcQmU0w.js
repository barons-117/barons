import{d as e,f as t}from"./index-BfYCfn5e.js";var n=t(e(),1),r=[`USD`,`EUR`,`GBP`,`HUF`],i={ILS:1,USD:3.38,EUR:3.58,HUF:.0098,GBP:4.29},a=`barons_fx_v2`,o=216e5;function s(){try{let e=localStorage.getItem(a);if(!e)return null;let t=JSON.parse(e);return t?.fx?.USD?t:null}catch{return null}}var c=e=>!!e&&Date.now()-e.ts<=o;function l(e=null){let t=s();return{fx:t?.fx||i,date:t?.date||null,live:!1,error:e}}function u(e,t){try{localStorage.setItem(a,JSON.stringify({fx:e,date:t,ts:Date.now()}))}catch{}}async function d(e){let t=`https://api.frankfurter.dev/v1/latest?base=ILS&symbols=${r.join(`,`)}`,n=await fetch(t,{signal:e});if(!n.ok)throw Error(`frankfurter ${n.status}`);let i=await n.json();if(!i?.rates?.USD)throw Error(`frankfurter: no rates`);let a={ILS:1};return r.forEach(e=>{i.rates[e]&&(a[e]=1/i.rates[e])}),{fx:a,date:i.date}}async function f(e){let t=await fetch(`https://open.er-api.com/v6/latest/ILS`,{signal:e});if(!t.ok)throw Error(`er-api ${t.status}`);let n=await t.json();if(n?.result!==`success`||!n?.rates?.USD)throw Error(`er-api: no rates`);let i={ILS:1};return r.forEach(e=>{n.rates[e]&&(i[e]=1/n.rates[e])}),{fx:i,date:(n.time_last_update_utc?new Date(n.time_last_update_utc):new Date).toISOString().slice(0,10)}}function p(){let[e,t]=(0,n.useState)(()=>{let e=s();return c(e)?{fx:e.fx,date:e.date,live:!0,error:null}:l()});return(0,n.useEffect)(()=>{if(c(s()))return;let e=new AbortController,n=!0;return(async()=>{for(let r of[d,f])try{let{fx:i,date:a}=await r(e.signal);if(!n)return;u(i,a),t({fx:i,date:a,live:!0,error:null});return}catch(e){if(e?.name===`AbortError`)return;console.warn(`[useFxRates]`,e.message)}n&&t(l(`לא ניתן למשוך שערים עדכניים`))})(),()=>{n=!1,e.abort()}},[]),e}var m=`
.as {
  --ground: #e9edef; --plate: #fff; --ink: #0b1628; --ink-2: #3a4856;
  --line: #ccd5db; --line-strong: #6f7d8a; --ours: #14614a; --ours-soft: #e0eee8;
  --warn: #8a3f00; --warn-soft: #fbeadb; --danger: #a61b1b;
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  min-height: 100dvh; background: var(--ground); color: var(--ink); direction: rtl;
  font-family: 'Open Sans Hebrew','Open Sans',Arial,sans-serif; font-size: 17px; line-height: 1.5;
  font-variant-numeric: tabular-nums;
}
.as button, .as input, .as select, .as textarea { font: inherit; color: inherit; }
.as button { cursor: pointer; }
.as button, .as a { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }
.as a { color: inherit; }
.as :focus-visible { outline: 3px solid var(--ours); outline-offset: 2px; }
.as-in { max-width: 1240px; margin: 0 auto; padding: 32px 32px 96px; }
.as h1 { font-size: clamp(28px, 3.6vw, 42px); font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; text-wrap: balance; }
.as h2 { font-size: 24px; font-weight: 800; line-height: 1.25; letter-spacing: -0.01em; }
.as-sub { color: var(--ink-2); font-size: 16px; }
.as-num { white-space: nowrap; }

/* כפתורים */
.as .as-btn {
  display: inline-flex; align-items: center; justify-content: center; min-height: 46px; padding: 0 20px;
  border: 1.5px solid var(--ink); border-radius: 10px; background: var(--ink); color: #fff;
  font-weight: 700; font-size: 16px; white-space: nowrap; text-decoration: none; transition: transform 140ms var(--ease);
}
.as .as-btn:active { transform: scale(0.97); }
.as .as-btn:disabled { opacity: 0.55; cursor: default; }
.as .as-btn.ghost { background: transparent; color: var(--ink); }
.as .as-btn.small { min-height: 44px; padding: 0 16px; }
.as .as-link {
  min-height: 44px; padding: 0 4px; border: 0; background: none; font-weight: 700; font-size: 16px;
  text-decoration: underline; text-decoration-thickness: 1.5px; text-underline-offset: 4px;
}
.as .as-link.danger { color: var(--danger); }

/* פס בעלות — כמה מהנכס שלנו */
.as-own { display: flex; gap: 2px; height: 8px; border-radius: 4px; overflow: hidden; background: #cfd7dd; }
.as-own i { display: block; background: var(--ours); }
.as-own i.ext { background: #a9b5bf; }

.as-tag { display: inline-block; padding: 1px 10px; border-radius: 6px; background: #dfe5e9; font-size: 15px; font-weight: 600; }
.as-tag.late, .as-tag.soon { background: var(--warn-soft); color: var(--warn); }

/* ══ רשימה ══ */
.as-top { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 16px; margin-bottom: 24px; }
.as-owners { display: grid; grid-template-columns: repeat(4, 1fr); background: var(--plate); border-radius: 14px; overflow: hidden; }
.as-owners.one { grid-template-columns: minmax(0, 420px); }
.as .as-owner { display: grid; align-content: start; gap: 2px; padding: 20px 22px 18px; text-align: start; background: none; border: 0; border-inline-start: 1.5px solid var(--line); }
.as .as-owner:first-child { border-inline-start: 0; }
.as-owner b { font-size: 17px; font-weight: 700; line-height: 1.3; }
.as-owner strong { margin-top: 8px; font-size: 27px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.2; }
.as-owner span { color: var(--ink-2); font-size: 16px; }
.as-owner[aria-pressed="true"] { background: var(--ours); color: #fff; }
.as-owner[aria-pressed="true"] span { color: #e3f1eb; }
.as-filters { display: flex; flex-wrap: wrap; align-items: center; gap: 12px; margin: 20px 0 8px; }
.as-filters input, .as-filters select { height: 48px; border: 1.5px solid var(--line-strong); border-radius: 10px; background: #fff; padding: 0 14px; }
.as-filters input { flex: 1 1 260px; max-width: 380px; min-width: 0; }
.as input::placeholder, .as textarea::placeholder { color: #55636f; opacity: 1; }
.as-seg { display: inline-flex; padding: 3px; border-radius: 10px; background: #ced6dc; }
.as .as-seg button { min-height: 44px; padding: 0 15px; border: 0; border-radius: 8px; background: none; font-weight: 600; font-size: 16px; }
.as .as-seg button[aria-pressed="true"] { background: #fff; font-weight: 700; }

.as-sec { margin-top: 36px; }
.as-sec-head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 12px; }
.as-table { background: var(--plate); border-radius: 14px; overflow: hidden; }
.as-cols, .as-row { display: grid; grid-template-columns: minmax(0, 1fr) 210px 150px 190px; gap: 24px; padding: 0 24px; }
.as-cols { padding-top: 14px; padding-bottom: 10px; color: var(--ink-2); font-size: 15px; font-weight: 600; border-bottom: 1.5px solid var(--line); }
.as-item + .as-item { border-top: 1.5px solid var(--line); }
.as .as-row { align-items: center; padding-top: 16px; padding-bottom: 16px; text-decoration: none; }
.as-row:focus-visible { outline-offset: -3px; }
.as-row-name { display: block; font-size: 18px; font-weight: 700; line-height: 1.35; overflow-wrap: anywhere; }
.as-row-meta { display: block; color: var(--ink-2); font-size: 16px; }
.as-cell b { display: block; font-size: 18px; font-weight: 700; line-height: 1.35; white-space: nowrap; }
.as-cell span { display: block; color: var(--ink-2); font-size: 15px; line-height: 1.4; }
.as-cell .as-own { display: flex; margin: 5px 0 4px; }
.as-cell .as-cell-label { display: none; }
.as .as-kids-btn {
  display: flex; align-items: center; gap: 10px; width: 100%; min-height: 50px; padding: 8px 24px;
  border: 0; border-top: 1.5px dashed var(--line); background: #f4f6f8; font-weight: 600; font-size: 16px; text-align: start;
}
.as-chev { flex: none; transition: transform 200ms var(--ease); }
[aria-expanded="true"] > .as-chev { transform: rotate(-90deg); }
.as-kids { background: #f4f6f8; padding-inline-start: 28px; }
.as-kids .as-row { border-top: 1.5px solid var(--line); }
.as-kids .as-row-name { font-size: 17px; }
@media (hover: hover) {
  .as .as-row:hover .as-row-name, .as-hit:hover b { text-decoration: underline; text-underline-offset: 4px; }
  .as-owner[aria-pressed="false"]:hover, .as .as-kids-btn:hover { background: #e9eef1; }
}
.as-fx { margin-top: 28px; color: var(--ink-2); font-size: 15px; }
.as-fx.off { color: var(--warn); font-weight: 600; }
.as-empty { padding: 40px 24px; display: grid; gap: 14px; justify-items: start; font-weight: 600; }

/* ══ עמוד נכס ══ */
.as-back { display: inline-flex; align-items: center; min-height: 44px; font-weight: 600; text-underline-offset: 4px; }
.as-title { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 14px; margin: 4px 0 2px; }
.as-facts { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5px; margin: 24px 0 32px; background: var(--line); border-radius: 14px; overflow: hidden; }
.as-fact { background: var(--plate); padding: 18px 22px 16px; }
.as-fact dt { color: var(--ink-2); font-size: 16px; }
.as-fact dd { font-size: 25px; font-weight: 800; letter-spacing: -0.02em; line-height: 1.3; }
.as-fact dd small { display: block; font-size: 15px; font-weight: 400; letter-spacing: 0; line-height: 1.45; color: var(--ink-2); }
.as-fact .as-own { margin: 8px 0 6px; }
.as-fact.ours { background: var(--ours); color: #fff; }
.as-fact.ours dt, .as-fact.ours dd small { color: #e3f1eb; }
.as-fact.ours .as-own { background: rgba(255,255,255,.32); }
.as-fact.ours .as-own i { background: #fff; }

.as-body { display: grid; grid-template-columns: 210px minmax(0, 1fr); gap: 32px; align-items: start; }
.as-toc { position: sticky; top: 64px; display: grid; }
.as .as-toc button { display: flex; justify-content: space-between; gap: 10px; min-height: 44px; align-items: center; padding: 0 14px; border: 0; border-radius: 8px; background: none; text-align: start; font-weight: 600; font-size: 16px; }
.as-toc button span { color: var(--ink-2); }
.as .as-toc button[aria-current="true"] { background: var(--plate); font-weight: 800; }
.as-card { background: var(--plate); border-radius: 14px; padding: 24px 28px 26px; margin-bottom: 20px; scroll-margin-top: 64px; }
.as-card-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 16px; min-height: 44px; margin-bottom: 12px; }
.as-card-head h2 span { font-weight: 400; color: var(--ink-2); font-size: 18px; }
.as-none { color: var(--ink-2); }

.as-over { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 20px 32px; align-items: start; }
.as-dl { display: grid; grid-template-columns: max-content 1fr; gap: 8px 28px; align-content: start; }
.as-dl dt { color: var(--ink-2); }
.as-dl dd { font-weight: 600; overflow-wrap: anywhere; }
.as-photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 12px; }
.as .as-photo { position: relative; padding: 0; border: 0; border-radius: 10px; overflow: hidden; background: #dfe5e9; aspect-ratio: 4 / 3; cursor: zoom-in; }
.as-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
.as-photo.single { aspect-ratio: 16 / 9; }
.as-photos.single { grid-template-columns: minmax(0, 1fr); }
.as-map { margin-top: 24px; border-radius: 10px; overflow: hidden; background: #dfe5e9; }
.as-map iframe { display: block; width: 100%; height: 280px; border: 0; }
.as-story { margin-top: 24px; padding-top: 20px; border-top: 1.5px solid var(--line); }
.as-story p { max-width: 74ch; line-height: 1.75; overflow-wrap: anywhere; }
.as-story p + p { margin-top: 14px; }
.as-story b { font-weight: 800; }

.as-line { padding: 18px 0; border-top: 1.5px solid var(--line); display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 6px 28px; }
.as-card-head + .as-line { border-top: 0; padding-top: 4px; }
.as-line > div { min-width: 0; }
.as-line h3 { font-size: 18px; font-weight: 700; line-height: 1.4; }
.as-line p { color: var(--ink-2); font-size: 16px; overflow-wrap: anywhere; }
.as-line .as-tag { margin: 6px 0 2px; }
.as-amt { text-align: left; }
.as-amt b { display: block; font-size: 20px; font-weight: 800; white-space: nowrap; }
.as-amt span { display: block; color: var(--ink-2); font-size: 15px; }
.as-amt .mine { color: var(--ours); font-weight: 700; font-size: 16px; }
.as-line .as-note { grid-column: 1 / -1; max-width: 76ch; white-space: pre-wrap; }
.as-line.off h3 { color: var(--ink-2); }
.as-total { display: grid; gap: 6px; margin-top: 8px; padding-top: 16px; border-top: 2.5px solid var(--ink); }
.as-total div { display: flex; justify-content: space-between; gap: 20px; }
.as-total b { font-size: 19px; font-weight: 800; white-space: nowrap; }
.as-total .mine { color: var(--ours); font-weight: 700; }

.as-partners { list-style: none; margin-top: 18px; }
.as-partners li { display: grid; grid-template-columns: 14px minmax(0, 1fr) auto; gap: 2px 14px; padding: 10px 0; align-items: baseline; }
.as-partners li + li { border-top: 1.5px solid var(--line); }
.as-partners i { width: 14px; height: 14px; border-radius: 4px; background: #a9b5bf; align-self: center; }
.as-partners .in i { background: var(--ours); }
.as-partners b { font-weight: 700; }
.as-partners p { grid-column: 2 / -1; color: var(--ink-2); font-size: 16px; overflow-wrap: anywhere; }
.as-bigbar .as-own { height: 18px; border-radius: 6px; }

.as-year { display: grid; grid-template-columns: 72px minmax(0, 1fr); gap: 0 20px; padding: 14px 0; border-top: 1.5px solid var(--line); }
.as-card-head + .as-year { border-top: 0; }
.as-year h3 { font-size: 20px; font-weight: 800; }
.as-event { display: grid; grid-template-columns: 76px minmax(0, 1fr) auto; gap: 4px 14px; padding: 4px 0 8px; }
.as-event time { color: var(--ink-2); font-size: 16px; }
.as-event p { max-width: 68ch; overflow-wrap: anywhere; }
.as .as-event button { align-self: start; min-width: 36px; min-height: 30px; border: 0; background: none; color: var(--ink-2); }

.as-people { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 0 36px; }
.as-person { padding: 16px 0; border-top: 1.5px solid var(--line); overflow-wrap: anywhere; }
.as-person h3 { font-size: 18px; font-weight: 700; line-height: 1.35; }
.as-person p { color: var(--ink-2); font-size: 16px; }
.as-person a { display: inline-block; padding: 4px 0; margin-inline-end: 18px; font-weight: 600; text-underline-offset: 4px; }
.as-files { list-style: none; }
.as-files li { display: flex; align-items: center; gap: 14px; border-top: 1.5px solid var(--line); }
.as-files li:first-child { border-top: 0; }
.as .as-hit { flex: 1; min-width: 0; display: flex; align-items: center; gap: 14px; min-height: 60px; padding: 6px 0; border: 0; background: none; text-align: start; }
.as-hit b { display: block; font-weight: 600; overflow-wrap: anywhere; }
.as-hit small { color: var(--ink-2); font-size: 15px; }
.as-thumb { flex: none; width: 76px; height: 56px; border-radius: 8px; overflow: hidden; background: #dfe5e9; display: grid; place-items: center; }
.as-thumb img { width: 100%; height: 100%; object-fit: cover; }

/* טפסים */
.as-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px 16px; }
.as-form .wide { grid-column: 1 / -1; }
.as-field { display: grid; gap: 4px; align-content: start; font-weight: 600; font-size: 16px; min-width: 0; }
.as-field input, .as-field select, .as-field textarea { width: 100%; min-width: 0; min-height: 48px; padding: 0 12px; font-weight: 400; font-size: 17px; background: #fff; border: 1.5px solid var(--line-strong); border-radius: 9px; }
.as-field textarea { padding: 10px 12px; line-height: 1.6; resize: vertical; }
.as-check { display: flex; align-items: center; gap: 10px; min-height: 48px; align-self: end; font-weight: 600; cursor: pointer; }
.as-check input { width: 22px; height: 22px; accent-color: var(--ours); }
.as-rowbox { padding: 18px 0 12px; border-top: 1.5px solid var(--line); }
.as-card-head + .as-rowbox { border-top: 0; padding-top: 0; }
.as-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 14px; margin-top: 20px; padding-top: 18px; border-top: 1.5px solid var(--line); }
.as-error { width: 100%; color: var(--danger); font-weight: 600; }
.as-drop { margin: 12px 0; padding: 18px; text-align: center; border: 2px dashed var(--line-strong); border-radius: 10px; color: var(--ink-2); }
.as-drop.over { border-color: var(--ours); background: var(--ours-soft); }
.as-file-btn { position: relative; overflow: hidden; }
.as-file-btn input { position: absolute; inset: 0; opacity: 0; cursor: pointer; font-size: 0; }
.as-file-btn:focus-within { outline: 3px solid var(--ours); outline-offset: 2px; }

.as-light { position: fixed; inset: 0; z-index: 99999; display: grid; place-items: center; padding: 20px; background: rgba(6,12,22,.93); }
.as-light img { max-width: 94vw; max-height: 88vh; object-fit: contain; border-radius: 8px; }
.as-light button { position: absolute; top: 16px; left: 16px; min-height: 48px; padding: 0 20px; border: 0; border-radius: 10px; background: #fff; color: #0b1628; font: 700 17px 'Open Sans Hebrew','Open Sans',Arial,sans-serif; cursor: pointer; }

.as-skel { display: grid; gap: 14px; }
.as-skel i { height: 76px; border-radius: 12px; background: #dbe1e5; animation: as-pulse 1.4s ease-in-out infinite; }
@keyframes as-pulse { 50% { opacity: .5; } }

@media (max-width: 1020px) {
  .as-owners { grid-template-columns: 1fr 1fr; }
  .as .as-owner:nth-child(odd) { border-inline-start: 0; }
  .as .as-owner:nth-child(n+3) { border-top: 1.5px solid var(--line); }
  .as-cols, .as-row { grid-template-columns: minmax(0, 1fr) 150px 120px 150px; gap: 16px; padding-inline: 18px; }
  .as-body { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .as-card { scroll-margin-top: 112px; }
  .as-toc { top: 37px; z-index: 5; display: flex; gap: 4px; overflow-x: auto; margin: 0 -32px; padding: 8px 32px; background: var(--ground); scrollbar-width: none; }
  .as-toc::-webkit-scrollbar { display: none; }
  .as .as-toc button { flex: none; white-space: nowrap; }
}
@media (max-width: 760px) {
  .as-in { padding: 20px 16px 72px; }
  .as .as-owner { padding: 16px 14px; }
  .as-owner strong { font-size: 21px; }
  .as-owner b, .as-owner span { font-size: 15px; }
  .as-filters input { flex-basis: 100%; max-width: none; }
  .as-filters select { flex: 1 1 100%; }
  .as-seg { display: flex; flex: 1 1 100%; }
  .as .as-seg button { flex: 1; padding: 0 6px; }
  .as-cols { display: none; }
  .as .as-row { grid-template-columns: 1fr 1fr; gap: 12px 16px; padding: 16px; }
  .as-row-main, .as-cell.own { grid-column: 1 / -1; }
  .as-cell .as-cell-label { display: block; }
  .as-cell.own { display: grid; grid-template-columns: auto 1fr; column-gap: 8px; align-items: baseline; }
  .as-cell.own b { font-size: 16px; }
  .as-cell.own .as-own, .as-cell.own span:last-child:not(.as-own) { grid-column: 1 / -1; }
  .as .as-kids-btn { padding: 8px 16px; }
  .as-kids { padding-inline-start: 12px; }
  .as-facts { grid-template-columns: 1fr 1fr; }
  .as-fact { padding: 14px; }
  .as-fact dd { font-size: 20px; }
  .as-fact.ours, .as-fact:nth-child(even):last-child { grid-column: 1 / -1; }
  .as-toc { margin: 0 -16px; padding: 8px 16px; }
  .as-card { padding: 18px 16px 20px; }
  .as-over { grid-template-columns: minmax(0, 1fr); }
  .as-dl { gap: 8px 18px; }
  .as-line { grid-template-columns: 1fr; }
  .as-amt { text-align: start; }
  .as-year { grid-template-columns: 1fr; }
  .as-event { grid-template-columns: 1fr auto; }
  .as-event time { grid-column: 1; }
  .as-event p { grid-column: 1; }
  .as-event button { grid-column: 2; grid-row: 1; }
}
@media (prefers-reduced-motion: reduce) { .as * { animation: none !important; transition: none !important; } }
`,h=[`erez`,`roi`,`erez_roi`,`reuven_private`,`reuven_company`],g={erez:`ארז`,roi:`רועי`,erez_roi:`ארז ורועי`,reuven_private:`ראובן, פרטי`,reuven_company:`ראובן, חברה`,external:`חיצוני`},_={residential:`מגורים`,commercial:`עסקי`,real_estate_abroad:`נדל"ן בחו"ל`,equity:`מניות וחברות`,land:`קרקע`,investment:`השקעות`,income:`הכנסה קבועה`},v={active:`פעיל`,sold:`נמכר`,archived:`ארכיון`},y={monthly:`לחודש`,quarterly:`לרבעון`,"semi-annual":`לחצי שנה`,annual:`לשנה`},b={monthly:1,quarterly:3,"semi-annual":6,annual:12},x=(e,t,n)=>e*((n||i)[t]||1),S=(e,t)=>(e||[]).reduce((e,n)=>e+x(parseFloat(n.amount)||0,n.currency||`ILS`,t),0);function C(e,t){let n=parseFloat(e.gross_amount)||0;return x((e.vat_type===`included`?n/1.18:n)/(b[e.payment_frequency]||1),e.currency||`ILS`,t)}function w(e,t,n){return e.split_by_ownership===!1?(e.splits||[]).find(e=>e.entity===n)?.percentage||0:t.find(e=>e.entity===n)?.percentage||0}function T(e,t,n,r){return C(e,r)*w(e,t,n)}function E(e,t,n,r){return n.reduce((n,i)=>n+e.filter(e=>e.is_active).reduce((e,n)=>e+T(n,t,i,r),0),0)}var D=(e,t)=>e.filter(e=>t.includes(e.entity)).reduce((e,t)=>e+t.percentage,0),O=e=>e.filter(e=>e.entity!==`external`).reduce((e,t)=>e+t.percentage,0);function k(e,t,n){if(e.asset_type===`investment`)return{total:e._totalInvestmentsILS||0,implied:!1};if(e.asset_type===`income`)return{total:0,implied:!1};if(e.estimated_value)return{total:x(e.estimated_value,e.estimated_value_currency||`ILS`,n),implied:!1};let r=O(t);return!e._totalPurchasesILS||r<=0?{total:0,implied:!1}:{total:e._totalPurchasesILS/r,implied:!0}}var A={ILS:`₪`,USD:`$`,EUR:`€`,GBP:`£`,HUF:`HUF `},j=(e,t=`ILS`)=>(A[t]??t+` `)+Math.round(Number(e)).toLocaleString(`he-IL`),M=e=>e?j(e):`—`,N=e=>(e*100).toLocaleString(`he-IL`,{maximumFractionDigits:2})+`%`,P=e=>e?new Date(e).toLocaleDateString(`he-IL`,{year:`numeric`,month:`short`,day:`numeric`}):``,F=(e,t,n)=>e===1?t:`${e} ${n}`;function I(e){if(!e)return null;let t=Math.ceil((new Date(e)-new Date)/864e5);return t<0?{text:`החוזה הסתיים ב-${P(e)}`,tone:`late`}:t<=90?{text:`החוזה מסתיים ב-${P(e)}`,tone:`soon`}:{text:`חוזה עד ${P(e)}`,tone:``}}export{D as _,_ as a,m as b,E as c,M as d,j as f,I as g,O as h,v as i,T as l,C as m,y as n,k as o,N as p,h as r,F as s,g as t,P as u,S as v,p as x,x as y};