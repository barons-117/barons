import{a as e,d as t,o as n,t as r,u as i}from"./index-BNiOUp_4.js";import{t as a}from"./BaronsHeader-CU8Y2vxP.js";import{t as o}from"./useFxRates-D-EMrKMq.js";var s=t(i(),1),c=r(),l={ILS:1,USD:3,EUR:3.47,HUF:.0097,GBP:4.04};function u(e,t,n){return e*((n||l)[t]||1)}var d=[{key:`erez_only`,label:`ארז`,color:`#3b82f6`,bg:`rgba(59,130,246,0.12)`,match:e=>{let t=e.map(e=>e.entity);return t.includes(`erez`)&&!t.includes(`roi`)&&!t.includes(`erez_roi`)},incomeEntities:[`erez`]},{key:`erez_roi`,label:`ארז ורועי`,color:`#a78bfa`,bg:`rgba(167,139,250,0.12)`,match:e=>{let t=e.map(e=>e.entity);return t.includes(`erez_roi`)||t.includes(`erez`)&&t.includes(`roi`)},incomeEntities:[`erez`,`roi`,`erez_roi`]},{key:`reuven_private`,label:`ראובן ברון — פרטי`,color:`#22c55e`,bg:`rgba(34,197,94,0.12)`,match:e=>e.some(e=>e.entity===`reuven_private`),incomeEntities:[`reuven_private`]},{key:`reuven_company`,label:`ראובן ברון פיתוח וניהול`,color:`#f59e0b`,bg:`rgba(245,158,11,0.12)`,match:e=>e.some(e=>e.entity===`reuven_company`),incomeEntities:[`reuven_company`]}],f={erez:{label:`ארז`,color:`#3b82f6`,bg:`rgba(59,130,246,0.15)`},roi:{label:`רועי`,color:`#a78bfa`,bg:`rgba(167,139,250,0.15)`},erez_roi:{label:`ארז ורועי`,color:`#818cf8`,bg:`rgba(129,140,248,0.15)`},reuven_private:{label:`ראובן פרטי`,color:`#22c55e`,bg:`rgba(34,197,94,0.15)`},reuven_company:{label:`חברה`,color:`#f59e0b`,bg:`rgba(245,158,11,0.15)`},external:{label:`חיצוני`,color:`#94a3b8`,bg:`rgba(148,163,184,0.15)`}},p={residential:{label:`מגורים`,color:`#22c55e`},commercial:{label:`עסקי`,color:`#f59e0b`},real_estate_abroad:{label:`נדל"ן בחו"ל`,color:`#38bdf8`},equity:{label:`מניות/חברה`,color:`#a78bfa`},land:{label:`קרקע`,color:`#94a3b8`},investment:{label:`השקעה`,color:`#06b6d4`},income:{label:`הכנסה`,color:`#14b8a6`}},m={active:{label:`פעיל`,color:`#22c55e`},archived:{label:`ארכיון`,color:`#94a3b8`},sold:{label:`נמכר`,color:`#f87171`}},h={monthly:1,quarterly:3,"semi-annual":6,annual:12};function g(e,t){let n=e.gross_amount;return u((e.vat_type===`included`?n/1.18:n)/(h[e.payment_frequency]||1),e.currency||`ILS`,t)}function _(e,t,n,r){return e.filter(e=>e.is_active).reduce((e,i)=>{let a=g(i,r),o=0;if(i.split_by_ownership!==!1){let e=t.find(e=>e.entity===n);o=e?e.percentage:0}else{let e=(i.splits||[]).find(e=>e.entity===n);o=e&&e.percentage||0}return e+a*o},0)}function v(e,t,n,r){return n.reduce((n,i)=>n+_(e,t,i,r),0)}function y(e){return!e||e===0?`—`:`₪`+Math.round(e).toLocaleString(`he-IL`)}function b(e,t){return e?({ILS:`₪`,USD:`$`,EUR:`€`,HUF:`HUF `,GBP:`£`}[t]||t+` `)+Math.round(e).toLocaleString():``}function x(e){return e?new Date(e).toLocaleDateString(`he-IL`,{year:`numeric`,month:`short`}):``}function S(e){return e?new Date(e).toLocaleDateString(`he-IL`,{day:`numeric`,month:`numeric`,year:`2-digit`}):``}function C({text:e,color:t}){return(0,c.jsx)(`span`,{style:{fontSize:11,fontWeight:700,padding:`3px 9px`,borderRadius:999,color:t,background:t+`22`,letterSpacing:`0.3px`,whiteSpace:`nowrap`},children:e})}function w({entity:e,assets:t,allIncome:n,allPartners:r,fx:i,index:a=0}){let o=t.filter(t=>e.match(r[t.id]||[])),s=o.reduce((t,a)=>t+v(n[a.id]||[],r[a.id]||[],e.incomeEntities,i),0),l=o.reduce((t,n)=>{let a=(r[n.id]||[]).filter(t=>e.incomeEntities.includes(t.entity)).reduce((e,t)=>e+t.percentage,0);if(n.asset_type===`investment`)return t+(n._totalInvestmentsILS||0)*a;if(n.estimated_value)return t+u(n.estimated_value,n.estimated_value_currency,i)*a;if(n._totalPurchasesILS&&a>0){let e=(r[n.id]||[]).filter(e=>e.entity!==`external`).reduce((e,t)=>e+t.percentage,0);if(e>0)return t+n._totalPurchasesILS/e*a}return t},0);return(0,c.jsxs)(`div`,{className:`assets-summary`,style:{flex:`1 1 calc(50% - 6px)`,maxWidth:`calc(50% - 6px)`,minWidth:220,background:`rgba(255,255,255,0.06)`,border:`1px solid ${e.color}33`,borderRadius:14,padding:`18px 20px`,boxSizing:`border-box`,animationDelay:`${a*60}ms`},children:[(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8,marginBottom:14},children:[(0,c.jsx)(`div`,{style:{width:8,height:8,borderRadius:`50%`,background:e.color}}),(0,c.jsx)(`span`,{style:{fontSize:12,fontWeight:700,color:e.color,letterSpacing:`0.3px`},children:e.label}),(0,c.jsxs)(`span`,{style:{fontSize:11,color:`rgba(255,255,255,0.55)`,marginRight:`auto`},children:[o.length,` נכסים`]})]}),(0,c.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:10},children:[(0,c.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.06)`,borderRadius:10,padding:`10px 12px`,minWidth:0},children:[(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.6)`,marginBottom:4},children:`הכנסה חודשית`}),(0,c.jsx)(`div`,{style:{fontSize:15,fontWeight:700,color:`white`,whiteSpace:`nowrap`,direction:`ltr`,textAlign:`right`,fontVariantNumeric:`tabular-nums`,letterSpacing:`-0.01em`},children:y(s)})]}),(0,c.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.06)`,borderRadius:10,padding:`10px 12px`,minWidth:0},children:[(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.6)`,marginBottom:4},children:`שווי חלק`}),(0,c.jsx)(`div`,{style:{fontSize:15,fontWeight:700,color:`white`,whiteSpace:`nowrap`,direction:`ltr`,textAlign:`right`,fontVariantNumeric:`tabular-nums`,letterSpacing:`-0.01em`},children:y(l)})]})]})]})}function T({asset:e,partners:t,income:n,entitySection:r,fx:i,onClick:a,index:o=0,childCount:s=0,heldViaName:l=null,isChild:d=!1}){let h=p[e.asset_type]||{},g=m[e.status]||{},_=e.asset_type===`investment`,w=e.asset_type===`income`,T=_||w,E=t.filter(e=>[`erez`,`roi`,`erez_roi`,`reuven_private`,`reuven_company`].includes(e.entity)),D=v(n.filter(e=>e.is_active),t,r.incomeEntities,i),O=t.filter(e=>r.incomeEntities.includes(e.entity)).reduce((e,t)=>e+t.percentage,0),k=0,A=null,j=!1,M=null,N=!0;if(_)k=e._totalInvestmentsILS||0,O>0&&O<1&&k&&(M=y(k*O));else if(!w){N=!e.estimated_value_currency||e.estimated_value_currency===`ILS`;let n=!!e.estimated_value,r=t.filter(e=>e.entity!==`external`).reduce((e,t)=>e+t.percentage,0);k=n?u(e.estimated_value,e.estimated_value_currency||`ILS`,i):!e._totalPurchasesILS||r<=0?0:e._totalPurchasesILS/r,A=n?b(e.estimated_value,e.estimated_value_currency||`ILS`):null,j=!n&&k>0,M=O>0&&O<1&&k?y(k*O):null}return(0,c.jsxs)(`div`,{onClick:a,className:`assets-card assets-press${s>0?` assets-holding`:``}${d?` assets-child`:``}`,style:{borderRadius:14,padding:`16px 18px`,cursor:`pointer`,display:`flex`,flexDirection:`column`,gap:10,animationDelay:`${Math.min(o*50,500)}ms`},children:[(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`flex-start`,justifyContent:`space-between`,gap:8},children:[(0,c.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,c.jsx)(`div`,{style:{fontSize:14,fontWeight:700,color:`white`,lineHeight:1.35,marginBottom:3},children:e.name}),!T&&e.address_city&&(0,c.jsxs)(`div`,{style:{fontSize:11,color:`rgba(255,255,255,0.65)`},children:[e.address_city,e.address_country===`ישראל`?``:` · ${e.address_country}`]}),_&&e._investmentCount>0&&(0,c.jsxs)(`div`,{style:{fontSize:11,color:`rgba(255,255,255,0.65)`},children:[e._investmentCount,` `,e._investmentCount===1?`השקעה`:`השקעות`]}),w&&e._activeIncomeCount>0&&(0,c.jsxs)(`div`,{style:{fontSize:11,color:`rgba(255,255,255,0.65)`},children:[e._activeIncomeCount,` `,e._activeIncomeCount===1?`הכנסה פעילה`:`הכנסות פעילות`]}),s>0&&(0,c.jsxs)(`div`,{style:{fontSize:11,color:`#fcd34d`,marginTop:2},children:[`מחזיקה `,s,` `,s===1?`נכס`:`נכסים`]}),l&&(0,c.jsxs)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.5)`,marginTop:2},children:[`דרך `,l]})]}),(0,c.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,alignItems:`flex-end`,gap:4},children:[(0,c.jsx)(C,{text:h.label,color:h.color}),e.status!==`active`&&(0,c.jsx)(C,{text:g.label,color:g.color})]})]}),E.length>0&&(0,c.jsx)(`div`,{style:{display:`flex`,gap:5,flexWrap:`wrap`},children:E.map((e,t)=>{let n=f[e.entity];return(0,c.jsxs)(`span`,{style:{fontSize:10,padding:`2px 7px`,borderRadius:999,background:n.bg,color:n.color,fontWeight:600},children:[n.label,` `,(e.percentage*100).toFixed(2),`%`]},t)})}),(0,c.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-end`,marginTop:2},children:[(0,c.jsx)(`div`,{children:_?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.55)`,marginBottom:2},children:`עדכון אחרון`}),(0,c.jsx)(`div`,{style:{fontSize:13,fontWeight:600,color:e._lastBalanceDate?`rgba(255,255,255,0.85)`:`rgba(255,255,255,0.5)`},children:e._lastBalanceDate?S(e._lastBalanceDate):`—`})]}):(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.55)`,marginBottom:2},children:`הכנסה חודשית`}),(0,c.jsx)(`div`,{style:{fontSize:w?17:15,fontWeight:700,color:D>0?w?`#5eead4`:`white`:`rgba(255,255,255,0.52)`},children:D>0?y(D):`אין`})]})}),!w&&_&&k>0?(0,c.jsx)(`div`,{style:{textAlign:`left`},children:M?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{style:{fontSize:14,fontWeight:700,color:`#67e8f9`},children:M}),(0,c.jsxs)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.5)`,marginTop:1},children:[`מתוך `,y(k),` (`,Math.round(O*100),`%)`]})]}):(0,c.jsx)(`div`,{style:{fontSize:14,fontWeight:700,color:`#67e8f9`},children:y(k)})}):(A||j)&&(0,c.jsxs)(`div`,{style:{textAlign:`left`},children:[M?(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(`div`,{style:{fontSize:13,fontWeight:700,color:j?`rgba(255,255,255,0.68)`:`rgba(255,255,255,0.7)`},children:M}),(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.5)`,marginTop:1},children:j?`משוער מהשקעה (${Math.round(O*100)}%)`:`מתוך ~${N?A:y(k)}`})]}):(0,c.jsxs)(`div`,{style:{fontSize:11,color:`rgba(255,255,255,0.6)`},children:[`~`,A]}),e.updated_at&&(0,c.jsx)(`div`,{style:{fontSize:10,color:`rgba(255,255,255,0.48)`,marginTop:2},children:x(e.updated_at)})]})]})]})}function E({entity:e,assets:t,allIncome:n,allPartners:r,typeFilter:i,statusFilter:a,fx:o,onCardClick:s,startIndex:l=0}){let u=t.filter(t=>!(!e.match(r[t.id]||[])||i&&t.asset_type!==i||a&&t.status!==a));if(u.length===0)return null;let d=new Map(u.map(e=>[e.id,e])),f=new Map;u.forEach(e=>{if(!e.parent_asset_id||!d.has(e.parent_asset_id))return;let t=f.get(e.parent_asset_id)||[];t.push(e),f.set(e.parent_asset_id,t)});let p=u.filter(e=>!(e.parent_asset_id&&d.has(e.parent_asset_id))),m=l,h=()=>m++;function g(t,i={}){return(0,c.jsx)(T,{asset:t,partners:r[t.id]||[],income:n[t.id]||[],entitySection:e,fx:o,onClick:()=>s(t.id),index:h(),...i},t.id+e.key)}let _={display:`grid`,gridTemplateColumns:`repeat(auto-fill, minmax(280px, 1fr))`,gap:12};return(0,c.jsxs)(`div`,{style:{marginBottom:36},children:[(0,c.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12,marginBottom:14},children:[(0,c.jsx)(`div`,{style:{width:3,height:20,borderRadius:2,background:e.color}}),(0,c.jsx)(`span`,{style:{fontSize:15,fontWeight:700,color:`white`},children:e.label}),(0,c.jsxs)(`span`,{style:{fontSize:12,color:`rgba(255,255,255,0.55)`},children:[u.length,` נכסים`]}),(0,c.jsx)(`div`,{style:{flex:1,height:1,background:`rgba(255,255,255,0.1)`}})]}),(0,c.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:(()=>{let e=[],t=[],n=()=>{t.length!==0&&(e.push((0,c.jsx)(`div`,{style:_,children:t},`plain-${e.length}`)),t=[])};return p.forEach(r=>{let i=f.get(r.id);if(!i||i.length===0){t.push(g(r));return}n(),e.push((0,c.jsxs)(`div`,{className:`assets-group`,children:[g(r,{childCount:i.length}),(0,c.jsx)(`div`,{className:`assets-group-children`,children:(0,c.jsx)(`div`,{style:_,children:i.map(e=>g(e,{heldViaName:r.name,isChild:!0}))})})]},`grp-${r.id}`))}),n(),e})()})]})}function D(e,t,n,r,i){return t.filter(t=>!(!e.match(n[t.id]||[])||r&&t.asset_type!==r||i&&t.status!==i)).length}function O({fx:e,fxDate:t,live:n}){let r=e||l,i=n===!0,a=[`USD`,`EUR`,`GBP`,`HUF`].filter(e=>r[e]).map(e=>e===`HUF`?`100 HUF = ₪${(r.HUF*100).toFixed(2)}`:`${{USD:`$1`,EUR:`€1`,GBP:`£1`}[e]} = ₪${r[e].toFixed(2)}`);return(0,c.jsxs)(`div`,{style:{fontSize:10,color:i?`rgba(255,255,255,0.48)`:`rgba(251,191,36,0.75)`,marginBottom:20,textAlign:`right`,display:`flex`,alignItems:`center`,gap:6,justifyContent:`flex-start`,flexDirection:`row-reverse`,flexWrap:`wrap`},children:[(0,c.jsx)(`span`,{style:{width:5,height:5,borderRadius:`50%`,flexShrink:0,background:i?`#4ade80`:`#fbbf24`}}),(0,c.jsxs)(`span`,{children:[i?`שערי המרה מעודכנים${t?` · ${t}`:``}`:t?`השער האחרון שנמשך · ${t}`:`שערי גיבוי — לא הצלחנו למשוך שערים עדכניים`,`: `,a.join(` · `)]})]})}function k({session:t}){let r=n(),i=(t?.user?.email||``)===`roy@barons.co.il`,[u,f]=(0,s.useState)([]),[p,m]=(0,s.useState)({}),[h,g]=(0,s.useState)({}),[_,v]=(0,s.useState)(!0),[y,b]=(0,s.useState)(null),[x,S]=(0,s.useState)(``),[C,T]=(0,s.useState)(`active`),{fx:k,date:M,live:N}=o(),P=(0,s.useMemo)(()=>{let e=k||l,t=t=>(t||[]).reduce((t,n)=>t+(n.amount||0)*(e[n.currency]||1),0);return u.map(e=>({...e,_totalPurchasesILS:t(e._purchasesRaw),_totalInvestmentsILS:t(e._investmentsRaw)}))},[u,k]);(0,s.useEffect)(()=>{async function t(){v(!0);try{let[{data:t,error:n},{data:r,error:i},{data:a,error:o},{data:s,error:c},{data:l,error:u},{data:d,error:p}]=await Promise.all([e.from(`assets`).select(`*`).order(`address_city`),e.from(`asset_partners`).select(`*`),e.from(`asset_income`).select(`*`),e.from(`asset_income_splits`).select(`*`),e.from(`asset_purchases`).select(`asset_id, amount, currency`),e.from(`asset_investments`).select(`asset_id, amount, currency, balance_date`)]);if(n||i||o||c||u||p)throw n||i||o||c||u||p;let h={};(r||[]).forEach(e=>{h[e.asset_id]||(h[e.asset_id]=[]),h[e.asset_id].push(e)});let _={};(a||[]).forEach(e=>{_[e.asset_id]||(_[e.asset_id]=[]),e.splits=(s||[]).filter(t=>t.income_id===e.id),_[e.asset_id].push(e)});let v={};(l||[]).forEach(e=>{e.amount&&(v[e.asset_id]||=[]).push({amount:e.amount,currency:e.currency})});let y={},b={},x={};(d||[]).forEach(e=>{if(e.amount&&((y[e.asset_id]||=[]).push({amount:e.amount,currency:e.currency}),x[e.asset_id]=(x[e.asset_id]||0)+1,e.balance_date)){let t=b[e.asset_id];(!t||new Date(e.balance_date)>new Date(t))&&(b[e.asset_id]=e.balance_date)}});let S={};(a||[]).forEach(e=>{e.is_active&&(S[e.asset_id]=(S[e.asset_id]||0)+1)});let C=(t||[]).map(e=>({...e,_purchasesRaw:v[e.id]||[],_investmentsRaw:y[e.id]||[],_lastBalanceDate:b[e.id]||null,_investmentCount:x[e.id]||0,_activeIncomeCount:S[e.id]||0}));f(C),m(h),g(_)}catch(e){b(`שגיאה בטעינת הנתונים`),console.error(e)}finally{v(!1)}}t()},[]);let F=i?d.filter(e=>e.key===`erez_roi`):d,I=[{value:``,label:`כל הסוגים`},{value:`residential`,label:`מגורים`},{value:`commercial`,label:`עסקי`},{value:`real_estate_abroad`,label:`נדל"ן בחו"ל`},{value:`equity`,label:`מניות/חברה`},{value:`land`,label:`קרקע`},{value:`investment`,label:`השקעה`},{value:`income`,label:`הכנסה`}],L=[{value:`active`,label:`פעיל`},{value:``,label:`הכל`},{value:`archived`,label:`ארכיון`},{value:`sold`,label:`נמכרו`}];if(_)return(0,c.jsx)(`div`,{style:{...A.page,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,c.jsx)(`div`,{style:{color:`rgba(255,255,255,0.65)`,fontSize:14},children:`טוען נכסים...`})});if(y)return(0,c.jsx)(`div`,{style:{...A.page,display:`flex`,alignItems:`center`,justifyContent:`center`},children:(0,c.jsx)(`div`,{style:{color:`#f87171`,fontSize:14},children:y})});let R=0,z=F.map(e=>{let t=R;return R+=D(e,P,p,x,C),t});return(0,c.jsxs)(`div`,{style:A.page,children:[(0,c.jsx)(`style`,{children:j}),(0,c.jsx)(a,{title:`נכסים`,subtitle:`ניהול נכסים ופרויקטים`,breadcrumbs:[{label:`נכסים`,path:`/assets`}],actions:i?[]:[{label:`+ נכס חדש`,onClick:()=>r(`/assets/new`),primary:!0}]}),(0,c.jsxs)(`div`,{style:A.shell,children:[(0,c.jsx)(`div`,{style:{display:`flex`,gap:12,flexWrap:`wrap`,marginBottom:8},children:F.map((e,t)=>(0,c.jsx)(w,{entity:e,assets:P,allIncome:h,allPartners:p,fx:k,index:t},e.key))}),(0,c.jsx)(`div`,{className:`assets-fade-up`,style:{animationDelay:`240ms`},children:(0,c.jsx)(O,{fx:k,fxDate:M,live:N})}),(0,c.jsxs)(`div`,{className:`assets-fade-up`,style:{marginBottom:28,animationDelay:`300ms`},children:[(0,c.jsx)(`div`,{style:{display:`flex`,gap:6,flexWrap:`wrap`,marginBottom:10},children:L.map(e=>(0,c.jsx)(`button`,{className:`assets-chip assets-press${C===e.value?` active`:``}`,onClick:()=>T(e.value),children:e.label},e.value))}),(0,c.jsx)(`div`,{style:{display:`flex`,gap:6,flexWrap:`wrap`},children:I.map(e=>(0,c.jsx)(`button`,{className:`assets-chip assets-press${x===e.value?` active`:``}`,onClick:()=>S(e.value),children:e.label},e.value))})]}),(0,c.jsx)(`div`,{children:F.map((e,t)=>(0,c.jsx)(E,{entity:e,assets:P,allIncome:h,allPartners:p,typeFilter:x,statusFilter:C,fx:k,onCardClick:e=>r(`/assets/${e}`),startIndex:z[t]},e.key))}),P.length===0&&(0,c.jsx)(`div`,{style:{textAlign:`center`,padding:`60px 0`,color:`rgba(255,255,255,0.52)`,fontSize:14},children:`אין נכסים עדיין. לחץ "+ נכס חדש" כדי להתחיל.`})]})]})}var A={page:{minHeight:`100vh`,background:`linear-gradient(160deg,#101a2e 0%,#152e62 60%,#0f1f47 100%)`,direction:`rtl`,fontFamily:`'Open Sans Hebrew', 'Open Sans', sans-serif`},shell:{width:`100%`,maxWidth:960,margin:`0 auto`,padding:`24px 20px 60px`,boxSizing:`border-box`}},j=`
  :root {
    --ease-out: cubic-bezier(0.23,1,0.32,1);
    --ease-in-out: cubic-bezier(0.77,0,0.175,1);
    --ease-drawer: cubic-bezier(0.32,0.72,0,1);
    --ease-spring: cubic-bezier(0.34,1.56,0.64,1);
  }

  @keyframes assets-fade-up {
    from { opacity:0; transform:translateY(10px); }
    to   { opacity:1; transform:translateY(0); }
  }
  @keyframes assets-card-in {
    from { opacity:0; transform:translateY(12px) scale(0.985); }
    to   { opacity:1; transform:translateY(0) scale(1); }
  }
  @keyframes assets-summary-in {
    from { opacity:0; transform:translateY(8px); }
    to   { opacity:1; transform:translateY(0); }
  }

  .assets-fade-up {
    animation: assets-fade-up 420ms var(--ease-out) both;
  }

  /* Tactile press feedback */
  .assets-press {
    transition: transform 160ms var(--ease-out);
  }
  .assets-press:active {
    transform: scale(0.97);
  }

  /* Summary blocks */
  .assets-summary {
    animation: assets-summary-in 440ms var(--ease-out) both;
    transition:
      background-color 220ms var(--ease-out),
      border-color 220ms var(--ease-out);
  }

  /* Asset cards */
  .assets-card {
    background: rgba(255,255,255,0.07);
    border: 1px solid rgba(255,255,255,0.12);
    animation: assets-card-in 460ms var(--ease-out) both;
    transition:
      background-color 220ms var(--ease-out),
      border-color 220ms var(--ease-out),
      transform 220ms var(--ease-out),
      box-shadow 220ms var(--ease-out);
    will-change: transform;
  }
  /* Press gate: when press overrides, still allow active scale */
  .assets-card.assets-press:active {
    transform: translateY(0) scale(0.985);
  }

  @media (hover: hover) and (pointer: fine) {
    .assets-card:hover {
      background: rgba(255,255,255,0.095);
      border-color: rgba(255,255,255,0.2);
      transform: translateY(-2px);
      box-shadow: 0 10px 28px rgba(0,0,0,0.28);
    }
  }

  /* Holding group — חברת החזקות והנכסים שתחתיה */
  .assets-group {
    border: 1px solid rgba(245,158,11,0.18);
    background: rgba(245,158,11,0.04);
    border-radius: 16px;
    padding: 12px;
  }
  .assets-group .assets-holding {
    border-color: rgba(245,158,11,0.34);
    background: rgba(245,158,11,0.07);
  }
  .assets-group-children {
    margin-top: 10px;
    padding-top: 12px;
    padding-inline-start: 14px;
    border-top: 1px solid rgba(245,158,11,0.14);
    border-inline-start: 2px solid rgba(245,158,11,0.22);
  }
  @media (max-width: 520px) {
    .assets-group { padding: 10px; }
    .assets-group-children { padding-inline-start: 8px; }
  }

  /* Chip buttons (filters) */
  .assets-chip {
    font-size: 12px;
    font-weight: 600;
    padding: 5px 13px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.12);
    background: transparent;
    color: rgba(255,255,255,0.68);
    cursor: pointer;
    font-family: 'Open Sans Hebrew', 'Open Sans', sans-serif;
    white-space: nowrap;
    transition:
      background-color 200ms var(--ease-out),
      border-color 200ms var(--ease-out),
      color 200ms var(--ease-out),
      transform 160ms var(--ease-out),
      box-shadow 200ms var(--ease-out);
  }
  @media (hover: hover) and (pointer: fine) {
    .assets-chip:hover {
      background: rgba(255,255,255,0.08);
      color: white;
      border-color: rgba(255,255,255,0.18);
    }
  }
  .assets-chip:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px rgba(59,130,246,0.35);
  }
  .assets-chip.active {
    background: rgba(59,130,246,0.2);
    border-color: #3b82f6;
    color: #93c5fd;
  }

  /* Add button (primary) */
  .assets-btn-primary {
    font-size: 13px;
    font-weight: 700;
    padding: 8px 18px;
    border-radius: 10px;
    border: none;
    background: linear-gradient(135deg,#3b82f6,#1d4ed8);
    color: white;
    cursor: pointer;
    font-family: 'Open Sans Hebrew', 'Open Sans', sans-serif;
    transition:
      filter 200ms var(--ease-out),
      transform 160ms var(--ease-out),
      box-shadow 220ms var(--ease-out);
  }
  @media (hover: hover) and (pointer: fine) {
    .assets-btn-primary:hover {
      filter: brightness(1.1);
      box-shadow: 0 8px 22px rgba(59,130,246,0.3);
    }
  }
  .assets-btn-primary:focus-visible {
    outline: none;
    box-shadow: 0 0 0 4px rgba(59,130,246,0.35);
  }

  /* Inputs (if any) */
  .assets-input {
    transition:
      border-color 220ms var(--ease-out),
      box-shadow 220ms var(--ease-out),
      background-color 220ms var(--ease-out);
  }
  .assets-input:focus {
    outline: none;
    border-color: rgba(96,165,250,0.5);
    box-shadow: 0 0 0 4px rgba(59,130,246,0.18);
    background: rgba(255,255,255,0.08);
  }

  @media (prefers-reduced-motion: reduce) {
    .assets-card,
    .assets-summary,
    .assets-fade-up {
      animation: none !important;
    }
    .assets-press, .assets-press:active {
      transition: none !important;
      transform: none !important;
    }
    .assets-card, .assets-chip, .assets-btn-primary {
      transition-duration: 120ms !important;
    }
    @media (hover: hover) and (pointer: fine) {
      .assets-card:hover { transform: none; }
    }
  }
`;export{k as default};