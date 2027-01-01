import{a as e,d as t,f as n,t as r}from"./index-BfYCfn5e.js";import{t as i}from"./BaronsHeader-Ca2zrGo3.js";var a=n(t(),1),o=r(),s=`'Open Sans Hebrew','Open Sans',Arial,sans-serif`,c=`smart_home_devices`,l=[[`Entrance`,`כניסה`],[`Kitchen`,`מטבח`],[`Living Room`,`סלון`],[`Hallway`,`מסדרון`],[`Office`,`משרד`],[`Master Bedroom`,`חדר שינה ראשי`],[`Master Bathroom`,`אמבטיית הורים`],[`Danielle's Room`,`דניאל`],[`Daphna's Room`,`דפנה`],[`Kids Bathroom`,`אמבטיית ילדים`],[`Guest Toilet`,`שירותי אורחים`],[`Laundry Room`,`כביסה`],[`South Balcony`,`מרפסת דרום`],[`West Balcony`,`מרפסת מערב`],[`Storage`,`מחסן`],[`Parking`,`חניון`],[`Building Gate`,`שער הבניין`],[`All Rooms`,`בכל הבית`]],u=Object.fromEntries(l),d=l.map(e=>e[0]),f=[[`bticino`,`BTicino`,`תאורה, תריסים ווילונות`],[`nuki`,`Matter`,`מנעול, שקעים, מתגים ותאורה`],[`sensors`,`חיישנים וכפתורים`,`Aqara, Zigbee ו-Tuya`],[`poe`,`מצלמות`,`מצלמות אבטחה ופעמון`],[`ir`,`BroadLink`,`שלט אוניברסלי, IR ו-RF`],[`bond`,`Bond`,`מאווררי תקרה והצללה, RF`],[`somfy`,`Somfy`,`פרגולה`],[`tuya`,`Tuya`,`מגבות, לד ומנעול המחסן`],[`wifi`,`WiFi`,`מכשירים שמחוברים ישירות לרשת`],[`apple`,`Apple`,`Apple Home ו-AirPlay`],[`ha`,`Home Assistant`,`מרכז האוטומציה`],[`net`,`רשת`,`אינטרנט ו-Deco`]],p=Object.fromEntries(f.map(e=>[e[0],e[1]])),m=f.map(e=>e[0]),h=[[`plug`,/שקע|plug|POE Master/i],[`button`,/כפתור|מתג אלחוטי/],[`sensor`,/חיישן|גלאי|סירנה/],[`hub`,/gateway|bridge|\bhub\b|M100|tahoma|ginnie|shelly/i],[`camera`,/מצלמ|\bcam\b|G5 Pro|doorbell/i],[`lock`,/מנעול|nuki|\block\b/i],[`gate`,/\bgate\b|שער/i],[`remote`,/broadlink/i],[`shade`,/shutter|curtain|shade|תריס|וילון|פרגולה/i],[`light`,/light|\bled\b|lamp|fixtures|מנורה|תאורת|לד/i],[`fan`,/\bfan\b|מאוורר/i],[`heat`,/heater|warmer|תנור/i],[`water`,/jacuzzi|ג.?קוזי|השקיה|דוד|boiler/i],[`audio`,/homepod|wiim|speaker/i],[`tv`,/טלוויז|\btv\b/i],[`vacuum`,/qrevo|roborock|שואב/i],[`printer`,/מדפסת|printer/i]],g=[`light`,`shade`,`fan`,`heat`,`remote`,`plug`,`water`,`lock`,`gate`,`camera`,`sensor`,`button`,`tv`,`audio`,`vacuum`,`printer`,`hub`,`net`,`other`];function _(e){if(e.system_id===`net`)return`net`;let t=h.find(([,t])=>t.test(e.name));return t?t[0]:`other`}var v={light:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`path`,{d:`M9 18h6M10 21h4`}),(0,o.jsx)(`path`,{d:`M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.200-1 2v.5h-5v-.5c0-.8-.4-1.500-1-2Z`})]}),shade:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`path`,{d:`M3 4h18M5 4v13h14V4`}),(0,o.jsx)(`path`,{d:`M5 8.300h14M5 12.700h14M12 17v3`})]}),fan:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`circle`,{cx:`12`,cy:`12`,r:`1.800`}),(0,o.jsx)(`path`,{d:`M12 10.200C10 7 11 3 14 3s3.500 4-.6 7.600M13.600 12.900c3.800-.1 6.800 2.700 5.300 5.300s-5.200 1.100-6.300-4.300M10.400 12.900C8.600 16.300 4.700 17.500 3.200 14.900S5.600 10 10.700 11.100`})]}),heat:(0,o.jsx)(`path`,{d:`M7 4c-2 2.700 2 5.300 0 8s2 5.300 0 8M12.500 4c-2 2.700 2 5.300 0 8s2 5.300 0 8M18 4c-2 2.700 2 5.300 0 8s2 5.300 0 8`}),remote:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`7`,y:`9`,width:`10`,height:`12`,rx:`2.500`}),(0,o.jsx)(`path`,{d:`M12 13v.01M10 17h4M8.500 6a5 5 0 0 1 7 0M6 3.500a8.500 8.500 0 0 1 12 0`})]}),plug:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`4`}),(0,o.jsx)(`path`,{d:`M9.500 10v3M14.500 10v3`})]}),water:(0,o.jsx)(`path`,{d:`M12 3s6.500 6.600 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.600 12 3 12 3Z`}),lock:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`5`,y:`11`,width:`14`,height:`10`,rx:`2.500`}),(0,o.jsx)(`path`,{d:`M8 11V7.500a4 4 0 0 1 8 0V11M12 15v2`})]}),gate:(0,o.jsx)(`path`,{d:`M4 21V5M20 21V5M4 9h16M4 17h16M9.300 9v8M14.700 9v8`}),camera:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`path`,{d:`M3 8.500 16 5l2 7-13 3.500Z`}),(0,o.jsx)(`path`,{d:`m17.300 9.500 3.700-1M9 14.500l1 4.500H4M4 16v5`})]}),sensor:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`circle`,{cx:`12`,cy:`12`,r:`2`}),(0,o.jsx)(`path`,{d:`M8 16a5.700 5.700 0 0 1 0-8M16 8a5.700 5.700 0 0 1 0 8M5 19a9.900 9.900 0 0 1 0-14M19 5a9.900 9.900 0 0 1 0 14`})]}),button:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`4`,y:`4`,width:`16`,height:`16`,rx:`4`}),(0,o.jsx)(`circle`,{cx:`12`,cy:`12`,r:`3.500`})]}),tv:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`3`,y:`5`,width:`18`,height:`12`,rx:`2`}),(0,o.jsx)(`path`,{d:`M8 21h8`})]}),audio:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`6`,y:`3`,width:`12`,height:`18`,rx:`3`}),(0,o.jsx)(`circle`,{cx:`12`,cy:`14`,r:`3`}),(0,o.jsx)(`path`,{d:`M12 7v.01`})]}),vacuum:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`}),(0,o.jsx)(`circle`,{cx:`12`,cy:`9`,r:`2.500`}),(0,o.jsx)(`path`,{d:`M5 16.500h14`})]}),printer:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`path`,{d:`M7 9V3h10v6M7 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3`}),(0,o.jsx)(`path`,{d:`M7 14h10v7H7z`})]}),hub:(0,o.jsxs)(o.Fragment,{children:[(0,o.jsx)(`rect`,{x:`3`,y:`13`,width:`18`,height:`7`,rx:`2`}),(0,o.jsx)(`path`,{d:`M7 16.500v.01M11 16.500v.01M8 13V8M16 13V8M12 13V4`})]}),net:(0,o.jsx)(`path`,{d:`M12 19v.01M8.500 15.500a5 5 0 0 1 7 0M5.500 12a9.300 9.300 0 0 1 13 0M2.500 8.500a13.500 13.500 0 0 1 19 0`}),other:(0,o.jsx)(`rect`,{x:`5`,y:`5`,width:`14`,height:`14`,rx:`3`})};function y({kind:e}){return(0,o.jsx)(`svg`,{className:`sm-icon`,viewBox:`0 0 24 24`,width:`26`,height:`26`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.700`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:v[e]||v.other})}var b=e=>e===1?`מכשיר אחד`:`${e} מכשירים`,x=`smarthome-v5-styles`,S=`
.sm {
  --wall: #e6eaed;
  --plate: #ffffff;
  --ink: #0b1628;
  --ink-2: #3a4856;
  --line: #c2cbd3;
  --line-strong: #6f7d8a;
  --lamp: #f5a524;
  --danger: #a61b1b;
  --ease: cubic-bezier(0.23, 1, 0.32, 1);
  min-height: 100dvh;
  background: var(--wall);
  color: var(--ink);
  font-family: ${s};
  font-size: 17px;
  line-height: 1.45;
}
.sm button, .sm input, .sm select { font: inherit; color: inherit; }
.sm button { cursor: pointer; -webkit-tap-highlight-color: transparent; }
.sm :focus-visible { outline: 3px solid var(--ink); outline-offset: 3px; }
.sm-in { max-width: 1240px; margin: 0 auto; padding: 36px 32px 88px; }

/* ── Top ── */
.sm-top { display: grid; grid-template-columns: 1fr auto; gap: 20px 32px; align-items: end; margin-bottom: 28px; }
.sm-top h1 { font-size: clamp(30px, 4vw, 44px); font-weight: 800; line-height: 1.12; letter-spacing: -0.02em; text-wrap: balance; }
.sm-tools { display: flex; gap: 10px; }
.sm-search { position: relative; }
.sm-search svg { position: absolute; inset-inline-start: 15px; top: 14px; pointer-events: none; }
.sm-search input {
  width: 300px; height: 52px; padding-inline: 48px 16px;
  background: var(--plate); border: 1.5px solid var(--line-strong); border-radius: 10px; font-size: 17px;
}
.sm-search input::placeholder { color: var(--ink-2); opacity: 1; }
.sm .sm-btn {
  height: 52px; padding: 0 22px; border-radius: 10px; border: 1.5px solid var(--ink);
  background: var(--ink); color: #fff; font-weight: 700; white-space: nowrap;
  transition: transform 140ms var(--ease);
}
.sm .sm-btn:active { transform: scale(0.97); }
.sm .sm-btn:disabled { opacity: 0.55; cursor: default; }
.sm .sm-btn.ghost { background: transparent; color: var(--ink); }
.sm .sm-btn.danger { background: transparent; border-color: var(--danger); color: var(--danger); }
.sm .sm-btn.danger.armed { background: var(--danger); color: #fff; }

/* ── Switch wall: each room is a rocker with a pilot lamp ── */
.sm-wall { display: grid; grid-template-columns: repeat(6, 1fr); gap: 3px; padding: 3px; background: #aeb9c3; border-radius: 14px; }
.sm .sm-switch {
  display: grid; grid-template-columns: 1fr auto; align-items: start; gap: 8px;
  min-height: 84px; padding: 13px 15px 11px; text-align: start;
  background: linear-gradient(180deg, #fff 0 50%, #f1f4f6 50% 100%);
  border: 0; border-radius: 5px; font-weight: 700; font-size: 17px; line-height: 1.25;
  transition: background-color 160ms var(--ease);
}
.sm .sm-switch:first-child { border-start-start-radius: 11px; }
.sm-switch-n { grid-column: 1 / -1; align-self: end; font-size: 16px; font-weight: 600; color: var(--ink-2); font-variant-numeric: tabular-nums; }
.sm-lamp { width: 10px; height: 10px; margin-top: 6px; border-radius: 50%; background: #c9d1d8; transition: background-color 160ms, box-shadow 160ms; }
.sm .sm-switch[aria-pressed="true"] { background: var(--ink); color: #fff; }
.sm-switch[aria-pressed="true"] .sm-switch-n { color: #dbe2e9; }
.sm-switch[aria-pressed="true"] .sm-lamp { background: var(--lamp); box-shadow: 0 0 0 4px rgba(245,165,36,.28); }
.sm-switch:focus-visible { position: relative; z-index: 1; }
@media (hover: hover) {
  .sm .sm-switch[aria-pressed="false"]:hover { background: #fff; }
  .sm .sm-row:hover { background: var(--wall); }
}

/* ── Results ── */
.sm-bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin: 36px 0 14px; scroll-margin-top: 90px; }
.sm-bar p { font-size: 20px; font-weight: 700; }
.sm-seg { display: inline-flex; padding: 3px; background: #cdd5dc; border-radius: 10px; }
.sm .sm-seg button { min-height: 44px; padding: 0 18px; border: 0; border-radius: 8px; background: transparent; font-weight: 600; font-size: 16px; }
.sm .sm-seg button[aria-pressed="true"] { background: var(--plate); font-weight: 700; }

.sm-sheet { background: var(--plate); border-radius: 14px; padding: 0 32px; }
.sm-group { display: grid; grid-template-columns: 230px 1fr; gap: 8px 32px; padding: 26px 0 22px; border-top: 1.5px solid var(--line); }
.sm-group:first-child { border-top: 0; }
.sm-group-head { align-self: start; position: sticky; top: 92px; padding-top: 8px; }
.sm-group-head h2 { font-size: 24px; font-weight: 800; line-height: 1.2; letter-spacing: -0.01em; }
.sm-group-head p { margin-top: 4px; color: var(--ink-2); font-size: 16px; }
.sm-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; column-gap: 20px; }
.sm-group.solo { grid-template-columns: 1fr; }
.sm-group.solo .sm-list { grid-template-columns: repeat(3, 1fr); }
.sm .sm-row {
  display: grid; grid-template-columns: 26px 1fr; gap: 14px; align-items: center;
  width: 100%; min-height: 62px; padding: 8px 10px; text-align: start;
  background: transparent; border: 0; border-radius: 8px;
}
.sm-icon { flex-shrink: 0; }
.sm-row-name { display: block; text-align: right; font-weight: 600; font-size: 17px; line-height: 1.35; overflow-wrap: anywhere; }
.sm-row-sub { display: block; color: var(--ink-2); font-size: 15px; }

/* ── Network path ── */
.sm-net { margin-top: 44px; }
.sm-net h2 { font-size: 24px; font-weight: 800; margin-bottom: 14px; }
.sm-net-path { display: grid; grid-template-columns: auto 56px auto 56px 1fr; align-items: center; }
.sm-net-node { background: var(--plate); border-radius: 10px; padding: 14px 18px; }
.sm-net-node b { display: block; font-size: 17px; font-weight: 700; }
.sm-net-node span { color: var(--ink-2); font-size: 15px; }
.sm-net-wire { height: 3px; background: var(--ink); }
.sm-net-ends { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; padding-inline-start: 14px; border-inline-start: 3px solid var(--ink); }

/* ── Empty / error / loading ── */
.sm-note { padding: 44px 0; display: grid; gap: 16px; justify-items: start; }
.sm-note p { font-size: 19px; font-weight: 600; }
.sm-skel { padding: 26px 0; display: grid; gap: 12px; }
.sm-skel i { height: 48px; border-radius: 8px; background: #e1e6ea; animation: sm-pulse 1.400s ease-in-out infinite; }
@keyframes sm-pulse { 50% { opacity: .5; } }

/* ── Dialog ── */
.sm-dialog {
  margin: auto; width: min(480px, calc(100vw - 32px)); max-height: calc(100dvh - 32px); overflow: auto;
  padding: 28px; border: 0; border-radius: 16px; background: var(--plate); color: var(--ink);
}
.sm-dialog::backdrop { background: rgba(11,22,40,.62); }
.sm-dialog form { display: grid; gap: 18px; }
.sm-dialog h2 { font-size: 26px; font-weight: 800; }
.sm-field { display: grid; gap: 6px; font-weight: 700; font-size: 16px; }
.sm .sm-field input, .sm .sm-field select {
  width: 100%; height: 50px; padding: 0 14px; background: #fff; font-weight: 400; font-size: 17px;
  border: 1.5px solid var(--line-strong); border-radius: 10px;
}
.sm-err { color: var(--danger); font-weight: 600; }
.sm-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 4px; }
.sm-actions .danger { margin-inline-start: auto; }

@media (max-width: 1080px) {
  .sm-wall { grid-template-columns: repeat(3, 1fr); }
  .sm-group { grid-template-columns: 180px 1fr; }
  .sm-group.solo .sm-list { grid-template-columns: 1fr 1fr; }
  .sm-net-path { grid-template-columns: 1fr; }
  .sm-net-wire { width: 3px; height: 22px; margin-inline-start: 26px; }
  .sm-net-ends { margin-inline-start: 26px; }
}
@media (max-width: 760px) {
  .sm-in { padding: 24px 16px 64px; }
  .sm-top { grid-template-columns: 1fr; }
  .sm-search { flex: 1; min-width: 0; }
  .sm-search input { width: 100%; }
  .sm .sm-btn { padding: 0 16px; }
  .sm-wall { grid-template-columns: repeat(3, 1fr); }
  .sm .sm-switch { min-height: 78px; padding: 10px 10px 8px; font-size: 15px; gap: 4px; }
  .sm .sm-switch[aria-pressed="false"] { background: #fff; }
  .sm-switch-n { font-size: 15px; }
  .sm-lamp { width: 8px; height: 8px; }
  .sm-sheet { padding: 0 14px; }
  .sm-group { grid-template-columns: 1fr; padding: 22px 0 14px; }
  .sm-group-head { position: static; padding: 0 10px; }
  .sm-list, .sm-group.solo .sm-list { grid-template-columns: 1fr; }
  .sm-net-ends { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { .sm *, .sm *::before { animation: none !important; transition: none !important; } }
`;function C({device:t,initialRoom:n,onClose:r,onSaved:i,onDeleted:s}){let u=(0,a.useRef)(null),d=!t.id,[p,m]=(0,a.useState)(t.name||``),[h,g]=(0,a.useState)(t.room||n),[_,v]=(0,a.useState)(t.system_id||`bticino`),[y,b]=(0,a.useState)(!1),[x,S]=(0,a.useState)(!1),[C,w]=(0,a.useState)(``);return(0,a.useEffect)(()=>{let e=u.current;e&&!e.open&&e.showModal()},[]),(0,o.jsx)(`dialog`,{ref:u,className:`sm-dialog`,onClose:r,"aria-labelledby":`sm-dialog-title`,onClick:e=>{e.target===u.current&&u.current.close()},children:(0,o.jsxs)(`form`,{onSubmit:async n=>{if(n.preventDefault(),!p.trim()||y)return;b(!0),w(``);let r={name:p.trim(),room:h,system_id:_},{data:a,error:o}=await(d?e.from(c).insert({...r,sort_order:100}):e.from(c).update(r).eq(`id`,t.id)).select().single();if(b(!1),o||!a)return w(`השמירה נכשלה. בדקו את החיבור ונסו שוב.`);i(a)},children:[(0,o.jsx)(`h2`,{id:`sm-dialog-title`,children:d?`הוספת מכשיר`:`עריכת מכשיר`}),(0,o.jsxs)(`label`,{className:`sm-field`,children:[`שם`,(0,o.jsx)(`input`,{value:p,onChange:e=>m(e.target.value),dir:`auto`,autoFocus:d,required:!0})]}),(0,o.jsxs)(`label`,{className:`sm-field`,children:[`חדר`,(0,o.jsx)(`select`,{value:h,onChange:e=>g(e.target.value),children:l.map(([e,t])=>(0,o.jsx)(`option`,{value:e,children:t},e))})]}),(0,o.jsxs)(`label`,{className:`sm-field`,children:[`מערכת`,(0,o.jsx)(`select`,{value:_,onChange:e=>v(e.target.value),children:f.map(([e,t])=>(0,o.jsx)(`option`,{value:e,children:t},e))})]}),C&&(0,o.jsx)(`p`,{className:`sm-err`,role:`alert`,children:C}),(0,o.jsxs)(`div`,{className:`sm-actions`,children:[(0,o.jsx)(`button`,{type:`submit`,className:`sm-btn`,disabled:y||!p.trim(),children:d?`הוספה`:`שמירה`}),(0,o.jsx)(`button`,{type:`button`,className:`sm-btn ghost`,onClick:()=>u.current.close(),children:`ביטול`}),!d&&(0,o.jsx)(`button`,{type:`button`,className:`sm-btn danger${x?` armed`:``}`,onClick:async()=>{if(!x)return S(!0);b(!0),w(``);let{data:n,error:r}=await e.from(c).delete().eq(`id`,t.id).select();if(b(!1),r||!n?.length)return w(`המחיקה נכשלה. בדקו את החיבור ונסו שוב.`);s(t.id)},disabled:y,children:x?`למחוק סופית`:`מחיקה`})]})]})})}function w({label:e,count:t,on:n,onClick:r}){return(0,o.jsxs)(`button`,{type:`button`,className:`sm-switch`,"aria-pressed":n,onClick:r,children:[(0,o.jsx)(`span`,{children:e}),(0,o.jsx)(`i`,{className:`sm-lamp`}),(0,o.jsx)(`span`,{className:`sm-switch-n`,children:t})]})}function T({devices:e}){let t=e.find(e=>/fiber/i.test(e.name)),n=e.find(e=>e.name.includes(`ארון`));if(!t||!n)return null;let r=e.filter(e=>e!==t&&e!==n),i=e=>(0,o.jsxs)(`div`,{className:`sm-net-node`,children:[(0,o.jsx)(`b`,{children:e.name}),(0,o.jsx)(`span`,{children:u[e.room]||e.room})]},e.id);return(0,o.jsxs)(`section`,{className:`sm-net`,children:[(0,o.jsx)(`h2`,{children:`רשת הבית, WiFi 7`}),(0,o.jsxs)(`div`,{className:`sm-net-path`,children:[i(t),(0,o.jsx)(`div`,{className:`sm-net-wire`}),i(n),(0,o.jsx)(`div`,{className:`sm-net-wire`}),(0,o.jsx)(`div`,{className:`sm-net-ends`,children:r.map(i)})]})]})}function E({session:t}){let[n,r]=(0,a.useState)([]),[s,l]=(0,a.useState)(`loading`),[h,v]=(0,a.useState)(``),[E,D]=(0,a.useState)(``),[O,k]=(0,a.useState)(`room`),[A,j]=(0,a.useState)(null),M=(0,a.useRef)(null);(0,a.useEffect)(()=>{let e=document.createElement(`style`);return e.id=x,e.textContent=S,document.head.appendChild(e),()=>e.remove()},[]);let N=(0,a.useCallback)(async()=>{let{data:t,error:n}=await e.from(c).select(`*`).order(`sort_order`,{ascending:!0});if(n)return l(`error`);r(t||[]),l(`ready`)},[]);(0,a.useEffect)(()=>{N()},[N]);let P=(0,a.useMemo)(()=>{let e={};return n.forEach(t=>{e[t.room]=(e[t.room]||0)+1}),e},[n]),F=d.filter(e=>P[e]&&e!==`All Rooms`),I=(0,a.useMemo)(()=>{let e=E.trim().toLowerCase().split(/\s+/).filter(Boolean);return n.filter(t=>{if(h&&t.room!==h)return!1;let n=`${t.name} ${u[t.room]||t.room} ${p[t.system_id]||``}`.toLowerCase();return e.every(e=>n.includes(e))})},[n,h,E]),L=(0,a.useMemo)(()=>{let e=O===`room`?`room`:`system_id`,t=O===`room`?d:m,n=new Map;I.forEach(t=>{n.set(t[e],[...n.get(t[e])||[],t])});let r=(e,t)=>{let n=e.indexOf(t);return n<0?e.length:n};return[...n.entries()].sort((e,n)=>r(t,e[0])-r(t,n[0])).map(([e,t])=>({key:e,items:t.map(e=>({...e,kind:_(e)})).sort((e,t)=>O===`room`?r(g,e.kind)-r(g,t.kind)||e.sort_order-t.sort_order:r(d,e.room)-r(d,t.room)||e.sort_order-t.sort_order)}))},[I,O]),R=e=>{v(t=>t===e?``:e),window.matchMedia(`(max-width: 760px)`).matches&&requestAnimationFrame(()=>M.current?.scrollIntoView({behavior:`smooth`,block:`start`}))},z=e=>{r(t=>t.some(t=>t.id===e.id)?t.map(t=>t.id===e.id?e:t):[...t,e]),j(null)},B=e=>{r(t=>t.filter(t=>t.id!==e)),j(null)},V=!h&&!E.trim(),H=!!h&&O===`room`,U=h?u[h]:`כל הבית`;return(0,o.jsxs)(`div`,{className:`sm`,dir:`rtl`,children:[(0,o.jsx)(i,{session:t,title:`בית חכם`}),(0,o.jsxs)(`main`,{className:`sm-in`,children:[(0,o.jsxs)(`div`,{className:`sm-top`,children:[(0,o.jsx)(`h1`,{children:s===`ready`?`${b(n.length)} ב-${F.length} חדרים ואזורים`:`המכשירים בבית`}),(0,o.jsxs)(`div`,{className:`sm-tools`,children:[(0,o.jsxs)(`label`,{className:`sm-search`,children:[(0,o.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`24`,height:`24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,"aria-hidden":`true`,children:[(0,o.jsx)(`circle`,{cx:`11`,cy:`11`,r:`6.500`}),(0,o.jsx)(`path`,{d:`m16 16 4.500 4.500`})]}),(0,o.jsx)(`input`,{type:`search`,value:E,onChange:e=>D(e.target.value),placeholder:`חיפוש מכשיר`,"aria-label":`חיפוש מכשיר`})]}),(0,o.jsx)(`button`,{type:`button`,className:`sm-btn`,onClick:()=>j({}),children:`הוספת מכשיר`})]})]}),s===`ready`&&(0,o.jsxs)(`div`,{className:`sm-wall`,role:`group`,"aria-label":`סינון לפי חדר`,children:[(0,o.jsx)(w,{label:`כל הבית`,count:n.length,on:!h,onClick:()=>R(``)}),F.map(e=>(0,o.jsx)(w,{label:u[e],count:P[e],on:h===e,onClick:()=>R(e)},e))]}),(0,o.jsxs)(`div`,{className:`sm-bar`,ref:M,children:[(0,o.jsx)(`p`,{"aria-live":`polite`,children:s===`ready`?V?`כל המכשירים`:`${U}, ${b(I.length)}`:``}),(0,o.jsxs)(`div`,{className:`sm-seg`,role:`group`,"aria-label":`סידור הרשימה`,children:[(0,o.jsx)(`button`,{type:`button`,"aria-pressed":O===`room`,onClick:()=>k(`room`),children:`לפי חדר`}),(0,o.jsx)(`button`,{type:`button`,"aria-pressed":O===`system`,onClick:()=>k(`system`),children:`לפי מערכת`})]})]}),(0,o.jsxs)(`div`,{className:`sm-sheet`,children:[s===`loading`&&(0,o.jsx)(`div`,{className:`sm-skel`,"aria-label":`טוען`,children:[0,1,2,3,4].map(e=>(0,o.jsx)(`i`,{},e))}),s===`error`&&(0,o.jsxs)(`div`,{className:`sm-note`,role:`alert`,children:[(0,o.jsx)(`p`,{children:`הרשימה לא נטענה. בדקו את החיבור לאינטרנט.`}),(0,o.jsx)(`button`,{type:`button`,className:`sm-btn`,onClick:()=>{l(`loading`),N()},children:`טעינה מחדש`})]}),s===`ready`&&L.length===0&&(0,o.jsxs)(`div`,{className:`sm-note`,children:[(0,o.jsx)(`p`,{children:E.trim()?`אין מכשיר שמתאים ל"${E.trim()}" (${U}).`:`אין עדיין מכשירים ברשימה.`}),E.trim()&&(0,o.jsx)(`button`,{type:`button`,className:`sm-btn`,onClick:()=>{D(``),v(``)},children:`הצגת כל המכשירים`})]}),L.map(({key:e,items:t})=>(0,o.jsxs)(`section`,{className:`sm-group${H?` solo`:``}`,children:[!H&&(0,o.jsxs)(`div`,{className:`sm-group-head`,children:[(0,o.jsx)(`h2`,{children:O===`room`?u[e]||e:p[e]||e}),(0,o.jsx)(`p`,{children:b(t.length)}),O===`system`&&(0,o.jsx)(`p`,{children:f.find(t=>t[0]===e)?.[2]})]}),(0,o.jsx)(`ul`,{className:`sm-list`,children:t.map(e=>(0,o.jsx)(`li`,{children:(0,o.jsxs)(`button`,{type:`button`,className:`sm-row`,onClick:()=>j(e),title:`עריכת המכשיר`,children:[(0,o.jsx)(y,{kind:e.kind}),(0,o.jsxs)(`span`,{children:[(0,o.jsx)(`bdi`,{className:`sm-row-name`,children:e.name}),(0,o.jsx)(`span`,{className:`sm-row-sub`,children:O===`room`?p[e.system_id]||e.system_id:u[e.room]||e.room})]})]})},e.id))})]},e))]}),s===`ready`&&V&&(0,o.jsx)(T,{devices:n.filter(e=>e.system_id===`net`)})]}),A&&(0,o.jsx)(C,{device:A,initialRoom:h||`Living Room`,onClose:()=>j(null),onSaved:z,onDeleted:B},A.id||`new`)]})}export{E as default};