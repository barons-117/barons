import{a as e,d as t,f as n,s as r,t as i}from"./index-CgcuWN6W.js";import{t as a}from"./BaronsHeader-Cly1nwQ4.js";var o=n(t(),1),s=i(),c={UK:`בריטניה`,Germany:`גרמניה`,Netherlands:`הולנד`,Spain:`ספרד`,France:`צרפת`,Italy:`איטליה`,Hungary:`הונגריה`,Czech:`צ׳כיה`,Austria:`אוסטריה`,Belgium:`בלגיה`,Switzerland:`שווייץ`,Poland:`פולין`,Ukraine:`אוקראינה`,Moldova:`מולדובה`,Romania:`רומניה`,Cyprus:`קפריסין`,Jordan:`ירדן`,Portugal:`פורטוגל`,Greece:`יוון`,Thailand:`תאילנד`,Australia:`אוסטרליה`,"New Zealand":`ניו זילנד`,"Hong Kong":`הונג קונג`,Canada:`קנדה`,"New York":`ניו יורק`,California:`קליפורניה`,Oregon:`אורגון`,Nevada:`נבדה`,Florida:`פלורידה`,Massachusetts:`מסצ׳וסטס`,Illinois:`אילינוי`,Washington:`וושינגטון`,Texas:`טקסס`,"Washington DC":`וושינגטון DC`,Colorado:`קולורדו`,Georgia:`ג׳ורג׳יה`,Arizona:`אריזונה`};function l(e){return c[e]||e}function u(e,t){return!e||!t?0:Math.round((new Date(t)-new Date(e))/864e5)}var d=`Open Sans Hebrew, Open Sans, sans-serif`,f={אירופה:`France.Spain.Italy.Germany.UK.Netherlands.Belgium.Switzerland.Austria.Portugal.Poland.Czech.Hungary.Greece.Romania.Ukraine.Sweden.Norway.Denmark.Finland.Ireland.Croatia.Slovenia.Slovakia.Bulgaria.Serbia.Bosnia.Albania.North Macedonia.Montenegro.Malta.Luxembourg.Iceland.Estonia.Latvia.Lithuania.Moldova.Cyprus.Belarus.Kosovo.Andorra.Liechtenstein.Monaco.San Marino.Vatican`.split(`.`),אסיה:`Thailand.Japan.China.India.Vietnam.Cambodia.Indonesia.Malaysia.Singapore.South Korea.Taiwan.Hong Kong.Philippines.Myanmar.Laos.Nepal.Sri Lanka.Jordan.UAE.Turkey.Georgia.Armenia.Azerbaijan.Uzbekistan.Kazakhstan.Bahrain.Kuwait.Qatar.Oman.Saudi Arabia.Lebanon.Iraq.Iran.Israel.Maldives.Bhutan.Mongolia.Bangladesh`.split(`.`),"ארה״ב — מדינות":`Alabama.Alaska.Arizona.Arkansas.California.Colorado.Connecticut.Delaware.Florida.Georgia.Hawaii.Idaho.Illinois.Indiana.Iowa.Kansas.Kentucky.Louisiana.Maine.Maryland.Massachusetts.Michigan.Minnesota.Mississippi.Missouri.Montana.Nebraska.Nevada.New Hampshire.New Jersey.New Mexico.New York.North Carolina.North Dakota.Ohio.Oklahoma.Oregon.Pennsylvania.Rhode Island.South Carolina.South Dakota.Tennessee.Texas.Utah.Vermont.Virginia.Washington.West Virginia.Wisconsin.Wyoming.Washington DC`.split(`.`),אמריקה:[`Canada`,`Mexico`,`Brazil`,`Argentina`,`Colombia`,`Peru`,`Chile`,`Costa Rica`,`Panama`,`Cuba`,`Jamaica`,`Bahamas`,`Uruguay`,`Ecuador`,`Bolivia`,`Paraguay`,`Guatemala`,`Honduras`,`El Salvador`,`Nicaragua`,`Dominican Republic`,`Trinidad and Tobago`,`Belize`],אפריקה:[`Morocco`,`Egypt`,`South Africa`,`Kenya`,`Tanzania`,`Ethiopia`,`Tunisia`,`Ghana`,`Nigeria`,`Senegal`,`Madagascar`,`Mozambique`,`Zimbabwe`,`Botswana`,`Namibia`,`Rwanda`,`Uganda`],אוקיינוסיה:[`Australia`,`New Zealand`,`Fiji`,`Hawaii`]},p=`
  :root {
    --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
    --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
    --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
  }

  /* Tactile feedback — everywhere */
  .st-press {
    transition: transform 160ms var(--ease-out);
  }
  .st-press:active {
    transform: scale(0.97);
  }

  @media (prefers-reduced-motion: no-preference) {
    /* Tab content crossfade */
    .st-tab-enter {
      animation: stTabEnter 260ms var(--ease-out) both;
    }
    .st-tab-exit {
      animation: stTabExit 180ms var(--ease-out) both;
    }
    @keyframes stTabEnter {
      from { opacity: 0; filter: blur(4px); transform: translateY(8px); }
      to   { opacity: 1; filter: blur(0);   transform: translateY(0); }
    }
    @keyframes stTabExit {
      from { opacity: 1; filter: blur(0);   transform: translateY(0); }
      to   { opacity: 0; filter: blur(4px); transform: translateY(-4px); }
    }

    /* Card + row entrance */
    .st-fade-up {
      animation: stFadeUp 280ms var(--ease-out) both;
    }
    @keyframes stFadeUp {
      from { opacity: 0; transform: translateY(12px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0)    scale(1); }
    }

    .st-row-in {
      animation: stRowIn 240ms var(--ease-out) both;
    }
    @keyframes stRowIn {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .st-pill-in {
      animation: stPillIn 220ms var(--ease-out) both;
    }
    @keyframes stPillIn {
      from { opacity: 0; transform: scale(0.96) translateY(4px); }
      to   { opacity: 1; transform: scale(1)    translateY(0); }
    }

    .st-count-in {
      animation: stCountIn 260ms var(--ease-out) both;
    }
    @keyframes stCountIn {
      from { opacity: 0; transform: translateY(6px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    /* Bar fills — width transition on the inner fill */
    .st-bar-fill {
      transition: width 900ms var(--ease-out), box-shadow 300ms var(--ease-out), filter 220ms var(--ease-out);
    }
    .st-progress-fill {
      transition: width 1100ms var(--ease-out), box-shadow 300ms var(--ease-out);
    }

    /* Traveling shimmer on filled bars */
    .st-bar-shine::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg,
        rgba(255,255,255,0) 0%,
        rgba(255,255,255,0.28) 50%,
        rgba(255,255,255,0) 100%);
      transform: translateX(-100%);
      animation: stBarShine 1.8s var(--ease-in-out) infinite;
    }
    @keyframes stBarShine {
      0%   { transform: translateX(-100%); }
      60%  { transform: translateX(100%); }
      100% { transform: translateX(100%); }
    }
    .st-progress-shine::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg,
        rgba(255,255,255,0) 0%,
        rgba(255,255,255,0.22) 50%,
        rgba(255,255,255,0) 100%);
      transform: translateX(-100%);
      animation: stBarShine 2.2s var(--ease-in-out) infinite;
    }

    /* Celebratory glow on 100% */
    .st-complete {
      animation: stComplete 2.4s var(--ease-in-out) infinite;
    }
    @keyframes stComplete {
      0%, 100% { box-shadow: 0 0 8px rgba(16,185,129,0.35); }
      50%      { box-shadow: 0 0 18px rgba(16,185,129,0.65); }
    }

    /* Year header subtle glow pulse */
    .st-year-head {
      position: relative;
      overflow: hidden;
    }
    .st-year-head::before {
      content: '';
      position: absolute;
      inset: -40%;
      background: radial-gradient(circle at 70% 50%, rgba(96,165,250,0.18), transparent 55%);
      animation: stYearPulse 6s var(--ease-in-out) infinite;
      pointer-events: none;
    }
    @keyframes stYearPulse {
      0%, 100% { opacity: 0.55; transform: scale(1); }
      50%      { opacity: 1;    transform: scale(1.04); }
    }

    /* Skeleton shimmer — faster, smoother */
    .st-shimmer {
      position: relative;
      overflow: hidden;
      background: rgba(255,255,255,0.04);
    }
    .st-shimmer::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(90deg,
        rgba(255,255,255,0) 0%,
        rgba(255,255,255,0.08) 50%,
        rgba(255,255,255,0) 100%);
      transform: translateX(-100%);
      animation: stShimmer 1.2s var(--ease-in-out) infinite;
    }
    @keyframes stShimmer {
      0%   { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }
  }

  /* Hover — only on real hover devices */
  @media (hover: hover) and (pointer: fine) {
    .st-year-card {
      transition: transform 220ms var(--ease-out), box-shadow 220ms var(--ease-out), border-color 220ms var(--ease-out);
    }
    .st-year-card:hover {
      transform: translateY(-3px);
      box-shadow: 0 14px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(96,165,250,0.22), inset 0 1px 0 rgba(255,255,255,0.08);
      border-color: rgba(96,165,250,0.25);
    }

    .st-rank-row {
      transition: background 180ms var(--ease-out), transform 180ms var(--ease-out), box-shadow 180ms var(--ease-out);
    }
    .st-rank-row:hover {
      background: rgba(96,165,250,0.06);
      transform: translateX(-2px);
      box-shadow: inset 0 0 0 1px rgba(96,165,250,0.14);
    }
    .st-rank-row:hover .st-bar-fill {
      filter: brightness(1.18);
    }

    .st-pill {
      transition: transform 180ms var(--ease-out), box-shadow 180ms var(--ease-out), background 180ms var(--ease-out);
    }
    .st-pill:hover {
      transform: scale(1.05);
      box-shadow: 0 0 0 1px rgba(96,165,250,0.28), 0 4px 14px rgba(0,0,0,0.28);
    }

    .st-pill-visited:hover {
      box-shadow: 0 0 0 1px rgba(16,185,129,0.38), 0 4px 14px rgba(16,185,129,0.18);
    }

    .st-trip-link {
      transition: color 180ms var(--ease-out), transform 180ms var(--ease-out);
    }
    .st-trip-link:hover {
      color: #93c5fd;
      transform: translateX(-2px);
    }

    .st-comp-row:hover {
      background: rgba(96,165,250,0.06);
    }
  }

  .st-press:active,
  .st-pill:active,
  .st-rank-row:active,
  .st-year-card:active {
    transform: scale(0.99);
  }
  .st-pill:active {
    transform: scale(0.95);
  }

  @media (prefers-reduced-motion: reduce) {
    .st-tab-enter, .st-tab-exit, .st-fade-up, .st-row-in, .st-pill-in, .st-count-in {
      animation: none !important;
    }
    .st-bar-fill, .st-progress-fill { transition: none !important; }
    .st-bar-shine::after, .st-progress-shine::after, .st-complete, .st-year-head::before, .st-shimmer::after {
      animation: none !important;
    }
    .st-year-card:hover, .st-rank-row:hover, .st-pill:hover, .st-trip-link:hover {
      transform: none !important;
    }
  }
`,m={background:`rgba(255,255,255,0.04)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,border:`1px solid rgba(255,255,255,0.08)`,borderRadius:`18px`,boxShadow:`0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.05)`};function h(e,t=900,n=!0){let[r,i]=(0,o.useState)(0);return(0,o.useEffect)(()=>{if(!n||e===0){i(e);return}if(typeof window<`u`&&window.matchMedia&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches){i(e);return}let r=performance.now(),a=n=>{let o=Math.min((n-r)/t,1),s=1-(1-o)**5;i(Math.round(s*e)),o<1&&requestAnimationFrame(a)};requestAnimationFrame(a)},[e,n]),r}function g(e=.1){let t=(0,o.useRef)(null),[n,r]=(0,o.useState)(!1);return(0,o.useEffect)(()=>{let n=new IntersectionObserver(([e])=>{e.isIntersecting&&(r(!0),n.disconnect())},{threshold:e});return t.current&&n.observe(t.current),()=>n.disconnect()},[]),[t,n]}function _({pct:e,color:t=`#3b82f6`,delay:n=0}){let[r,i]=g();return(0,s.jsx)(`div`,{ref:r,style:{width:`90px`,height:`5px`,background:`rgba(255,255,255,0.08)`,borderRadius:`3px`,overflow:`hidden`,margin:`0 8px`,position:`relative`},children:(0,s.jsx)(`div`,{className:`st-bar-fill ${i&&e>4?`st-bar-shine`:``}`,style:{position:`relative`,height:`100%`,background:`linear-gradient(90deg, ${t}, ${t}dd)`,width:i?`${Math.max(4,e)}%`:`0%`,borderRadius:`3px`,transitionDelay:`${n}ms`,boxShadow:i?`0 0 6px ${t}66`:`none`,overflow:`hidden`}})})}function v({pct:e,color:t}){let[n,r]=g();return(0,s.jsx)(`div`,{ref:n,style:{width:`100%`,height:`5px`,background:`rgba(255,255,255,0.08)`,borderRadius:`3px`,marginBottom:`14px`,overflow:`hidden`,position:`relative`},children:(0,s.jsx)(`div`,{className:`st-progress-fill ${r&&e>2?`st-progress-shine`:``} ${e===100?`st-complete`:``}`,style:{position:`relative`,height:`100%`,background:`linear-gradient(90deg, ${t}, ${t}cc)`,width:r?`${e}%`:`0%`,borderRadius:`3px`,boxShadow:r?`0 0 8px ${t}55`:`none`,overflow:`hidden`}})})}function y({value:e,label:t,color:n=`white`,delay:r=0,resetKey:i=0}){let[a,o]=g(.2),c=h(e,800,o||i>0);return(0,s.jsxs)(`div`,{ref:a,className:`st-count-in`,style:{textAlign:`center`,animationDelay:`${r}ms`},children:[(0,s.jsx)(`div`,{style:{fontSize:`26px`,fontWeight:900,color:n,lineHeight:1,letterSpacing:`-0.5px`,fontVariantNumeric:`tabular-nums`},children:c}),(0,s.jsx)(`div`,{style:{fontSize:`11px`,color:n===`white`?`rgba(255,255,255,0.7)`:`rgba(255,255,255,0.45)`,marginTop:`3px`,letterSpacing:`0.5px`},children:t})]},i)}function b({days:e,delay:t=0,resetKey:n=0}){let[r,i]=g(.2),a=h(e,800,i||n>0);return(0,s.jsxs)(`span`,{ref:r,style:{background:`rgba(59,130,246,0.15)`,color:`#60a5fa`,padding:`4px 14px`,borderRadius:`20px`,fontSize:`13px`,fontWeight:700,minWidth:`72px`,textAlign:`center`,border:`1px solid rgba(59,130,246,0.2)`,fontVariantNumeric:`tabular-nums`},children:[a,` ימים`]})}function x({session:t}){let[n,i]=(0,o.useState)([]),[c,h]=(0,o.useState)(!0),[g,x]=(0,o.useState)(`years`),[S,C]=(0,o.useState)(`years`),[w,T]=(0,o.useState)(`enter`),[E,D]=(0,o.useState)(0),O=r(),k=new Date().toISOString().split(`T`)[0];(0,o.useEffect)(()=>{if(g===S)return;T(`exit`);let e=setTimeout(()=>{C(g),T(`enter`),D(e=>e+1)},180);return()=>clearTimeout(e)},[g,S]),(0,o.useEffect)(()=>{async function t(){let{data:t}=await e.from(`trips`).select(`id, name, name_he, trip_segments(date_from, date_to, city, country, continent, segment_companions(companions(name)))`);if(t){let e=t.map(e=>{let t=e.trip_segments||[],n=t.map(e=>e.date_from).filter(Boolean).sort(),r=t.map(e=>e.date_to).filter(Boolean).sort();return{...e,startDate:n[0]||null,endDate:r[r.length-1]||null,days:u(n[0],r[r.length-1]),cities:[...new Set(t.map(e=>e.city).filter(Boolean))],countries:[...new Set(t.map(e=>e.country).filter(Boolean))],continents:[...new Set(t.map(e=>e.continent).filter(Boolean))],companions:[...new Set(t.flatMap(e=>e.segment_companions?.map(e=>e.companions?.name)||[]).filter(Boolean))],segs:t}}).filter(e=>e.startDate&&e.endDate<k);i(e)}h(!1)}t()},[]);let A={};n.forEach(e=>{let t=e.startDate?.slice(0,4);t&&(A[t]||(A[t]={trips:[],countries:new Set,cities:new Set,continents:new Set}),A[t].trips.push(e),e.countries.forEach(e=>A[t].countries.add(e)),e.cities.forEach(e=>A[t].cities.add(e)),e.continents.forEach(e=>A[t].continents.add(e)))});let j=Object.keys(A).sort().reverse(),M={},N={},P={},F={};n.forEach(e=>{e.countries.forEach(t=>{M[t]=(M[t]||0)+1,N[t]=(N[t]||0)+e.days}),e.cities.forEach(t=>{P[t]=(P[t]||0)+1,F[t]=(F[t]||0)+e.days})});let I=Object.entries(M).sort((e,t)=>t[1]-e[1]),L=Object.entries(P).sort((e,t)=>t[1]-e[1]),R=Math.max(...Object.values(N),1),z=Math.max(...Object.values(F),1),B={};n.forEach(e=>e.companions.forEach(t=>{B[t]||(B[t]={trips:0,days:0}),B[t].trips++,B[t].days+=e.days}));let V=Object.entries(B).sort((e,t)=>t[1].days-e[1].days),H=new Set(n.flatMap(e=>e.countries)),U=(e,t=30,n=300)=>Math.min(e*t,n),W=(e,t=20,n=260)=>Math.min(e*t,n),G=(e,t=50,n=400)=>Math.min(e*t,n);return(0,s.jsxs)(`div`,{style:{minHeight:`100vh`,background:`#0f172a`,fontFamily:d},children:[(0,s.jsx)(`style`,{children:p}),(0,s.jsx)(a,{title:`סטטיסטיקות`,subtitle:`נתוני נסיעות`,breadcrumbs:[{label:`נסיעות`,path:`/travels`},{label:`סטטיסטיקות`}],tabs:[{id:`years`,label:`לפי שנים`},{id:`destinations`,label:`יעדים`},{id:`companions`,label:`שותפים`},{id:`remaining`,label:`נשאר עוד`}],activeTab:g,onTab:x,actions:[]}),(0,s.jsx)(`main`,{style:{maxWidth:`1100px`,margin:`0 auto`,padding:`28px 24px`},children:c?(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:[1,2,3].map(e=>(0,s.jsxs)(`div`,{style:{borderRadius:`18px`,overflow:`hidden`},children:[(0,s.jsx)(`div`,{className:`st-shimmer`,style:{height:`90px`,borderRadius:`18px 18px 0 0`}}),(0,s.jsx)(`div`,{style:{background:`rgba(255,255,255,0.03)`,height:`80px`,borderRadius:`0 0 18px 18px`,border:`1px solid rgba(255,255,255,0.06)`,borderTop:`none`}})]},e))}):(0,s.jsxs)(`div`,{className:w===`enter`?`st-tab-enter`:`st-tab-exit`,style:{willChange:`transform, opacity, filter`},children:[S===`years`&&j.map((e,t)=>{let n=A[e],r=n.trips.reduce((e,t)=>e+t.days,0),i={},a={};n.trips.forEach(e=>{e.countries.forEach(t=>i[t]=(i[t]||0)+e.days),e.cities.forEach(e=>a[e]=(a[e]||0)+1)});let o=Object.entries(i).sort((e,t)=>t[1]-e[1]).slice(0,3),c=Object.entries(a).sort((e,t)=>t[1]-e[1]).slice(0,3);return(0,s.jsxs)(`div`,{className:`st-fade-up st-year-card st-press`,style:{...m,marginBottom:`16px`,overflow:`hidden`,animationDelay:`${Math.min(t*60,240)}ms`},children:[(0,s.jsxs)(`div`,{className:`st-year-head`,style:{display:`flex`,alignItems:`center`,gap:`40px`,padding:`22px 28px`,background:`linear-gradient(135deg, #1e293b 0%, #1e3a8a 60%, #2563eb 100%)`,flexWrap:`wrap`,borderBottom:`1px solid rgba(255,255,255,0.08)`},children:[(0,s.jsx)(`div`,{style:{position:`relative`,fontSize:`38px`,fontWeight:900,color:`white`,minWidth:`64px`,letterSpacing:`-1px`,lineHeight:1,zIndex:1},children:e}),(0,s.jsx)(`div`,{style:{position:`relative`,display:`flex`,gap:`28px`,flexWrap:`wrap`,zIndex:1},children:[{n:n.trips.length,l:`טיולים`},{n:n.continents.size,l:`יבשות`},{n:n.countries.size,l:`מדינות`},{n:n.cities.size,l:`ערים`},{n:r,l:`ימים`}].map(({n:e,l:n},r)=>(0,s.jsx)(y,{value:e,label:n,delay:Math.min(t*60+r*50,500),resetKey:E},n))})]}),(0,s.jsxs)(`div`,{style:{display:`flex`,gap:`24px`,padding:`20px 28px`,flexWrap:`wrap`},children:[(0,s.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,s.jsx)(`div`,{style:{fontSize:`10px`,fontWeight:700,letterSpacing:`1.5px`,color:`rgba(255,255,255,0.35)`,marginBottom:`10px`,textTransform:`uppercase`},children:`מדינות — ימים`}),o.map(([e,t],n)=>(0,s.jsxs)(`div`,{className:`st-rank-row st-row-in st-press`,style:{display:`flex`,justifyContent:`space-between`,fontSize:`13px`,color:`rgba(255,255,255,0.75)`,padding:`4px 6px`,borderRadius:`6px`,animationDelay:`${160+U(n,40)}ms`},children:[(0,s.jsx)(`span`,{children:l(e)}),(0,s.jsxs)(`span`,{style:{fontWeight:700,color:`#60a5fa`,fontVariantNumeric:`tabular-nums`},children:[t,`י`]})]},e))]}),(0,s.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,s.jsx)(`div`,{style:{fontSize:`10px`,fontWeight:700,letterSpacing:`1.5px`,color:`rgba(255,255,255,0.35)`,marginBottom:`10px`,textTransform:`uppercase`},children:`ערים — ביקורים`}),c.map(([e,t],n)=>(0,s.jsxs)(`div`,{className:`st-rank-row st-row-in st-press`,style:{display:`flex`,justifyContent:`space-between`,fontSize:`13px`,color:`rgba(255,255,255,0.75)`,padding:`4px 6px`,borderRadius:`6px`,animationDelay:`${160+U(n,40)}ms`},children:[(0,s.jsx)(`span`,{children:e}),(0,s.jsxs)(`span`,{style:{fontWeight:700,color:`#60a5fa`,fontVariantNumeric:`tabular-nums`},children:[t,`×`]})]},e))]}),(0,s.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,s.jsx)(`div`,{style:{fontSize:`10px`,fontWeight:700,letterSpacing:`1.5px`,color:`rgba(255,255,255,0.35)`,marginBottom:`10px`,textTransform:`uppercase`},children:`טיולים`}),n.trips.map((e,t)=>(0,s.jsx)(`div`,{className:`st-trip-link st-row-in st-press`,style:{fontSize:`12px`,color:`rgba(255,255,255,0.5)`,padding:`3px 0`,cursor:`pointer`,animationDelay:`${180+U(t,30)}ms`},onClick:()=>O(`/travels/${e.id}`),children:e.name_he||e.name},e.id))]})]})]},e)}),S===`destinations`&&(0,s.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`20px`},children:[{title:`מדינות — ביקורים`,data:I.slice(0,15),maxV:I[0]?.[1]||1,fmt:(e,t)=>({label:l(e),val:`${t}×`}),barMax:I[0]?.[1]||1},{title:`מדינות — ימים`,data:Object.entries(N).sort((e,t)=>t[1]-e[1]).slice(0,15),maxV:R,fmt:(e,t)=>({label:l(e),val:`${t}י`}),barMax:R},{title:`ערים — ביקורים`,data:L.slice(0,15),maxV:L[0]?.[1]||1,fmt:(e,t)=>({label:e,val:`${t}×`}),barMax:L[0]?.[1]||1},{title:`ערים — ימים`,data:Object.entries(F).sort((e,t)=>t[1]-e[1]).slice(0,15),maxV:z,fmt:(e,t)=>({label:e,val:`${t}י`}),barMax:z}].map(({title:e,data:t,fmt:n,barMax:r},i)=>(0,s.jsxs)(`div`,{className:`st-fade-up st-year-card st-press`,style:{...m,padding:`22px`,animationDelay:`${i*60}ms`},children:[(0,s.jsx)(`h3`,{style:{fontSize:`13px`,fontWeight:700,marginBottom:`18px`,textTransform:`uppercase`,letterSpacing:`1px`,color:`rgba(255,255,255,0.4)`},children:e}),t.map(([e,t],i)=>{let{label:a,val:o}=n(e,t);return(0,s.jsxs)(`div`,{className:`st-rank-row st-row-in st-press`,style:{display:`flex`,alignItems:`center`,gap:`8px`,padding:`7px 6px`,borderBottom:`1px solid rgba(255,255,255,0.04)`,borderRadius:`6px`,animationDelay:`${120+U(i,30)}ms`},children:[(0,s.jsx)(`span`,{style:{fontSize:`11px`,fontWeight:700,color:i<3?`#60a5fa`:`rgba(255,255,255,0.2)`,minWidth:`20px`,fontVariantNumeric:`tabular-nums`},children:i+1}),(0,s.jsx)(`span`,{style:{flex:1,fontSize:`13px`,color:`rgba(255,255,255,0.8)`},children:a}),(0,s.jsx)(_,{pct:t/r*100,delay:U(i,30)}),(0,s.jsx)(`span`,{style:{fontSize:`13px`,fontWeight:700,color:`#60a5fa`,minWidth:`36px`,textAlign:`left`,fontVariantNumeric:`tabular-nums`},children:o})]},e)})]},e))}),S===`companions`&&(0,s.jsxs)(`div`,{className:`st-fade-up st-year-card`,style:{...m,padding:`22px`},children:[(0,s.jsx)(`h3`,{style:{fontSize:`13px`,fontWeight:700,color:`rgba(255,255,255,0.4)`,marginBottom:`20px`,textTransform:`uppercase`,letterSpacing:`1px`},children:`שותפים לדרך — לפי ימים`}),V.length===0&&(0,s.jsx)(`p`,{style:{color:`rgba(255,255,255,0.35)`,textAlign:`center`,padding:`40px 0`,fontSize:`14px`},children:`אין נתוני שותפים`}),V.map(([e,t],n)=>{let r=V[0]?.[1]?.days||1;return(0,s.jsxs)(`div`,{className:`st-rank-row st-comp-row st-row-in st-press`,style:{display:`flex`,alignItems:`center`,gap:`12px`,padding:`13px 8px`,borderBottom:`1px solid rgba(255,255,255,0.04)`,borderRadius:`8px`,animationDelay:`${G(n)}ms`},children:[(0,s.jsx)(`span`,{style:{fontSize:`14px`,fontWeight:800,color:n<3?`#60a5fa`:`rgba(255,255,255,0.2)`,minWidth:`26px`,fontVariantNumeric:`tabular-nums`},children:n+1}),(0,s.jsx)(`span`,{style:{flex:1,fontWeight:600,fontSize:`15px`,color:`rgba(255,255,255,0.9)`},children:e}),(0,s.jsx)(_,{pct:t.days/r*100,delay:G(n)}),(0,s.jsxs)(`span`,{style:{fontSize:`13px`,color:`rgba(255,255,255,0.4)`,minWidth:`64px`,textAlign:`left`,fontVariantNumeric:`tabular-nums`},children:[t.trips,` טיולים`]}),(0,s.jsx)(b,{days:t.days,delay:G(n),resetKey:E})]},e)})]}),S===`remaining`&&(0,s.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`16px`},children:Object.entries(f).map(([e,t],n)=>{let r=t.filter(e=>!H.has(e)),i=t.filter(e=>H.has(e)),a=Math.round(i.length/t.length*100),o=a===100?`#10b981`:a>50?`#3b82f6`:`rgba(255,255,255,0.12)`;return(0,s.jsxs)(`div`,{className:`st-fade-up st-year-card st-press`,style:{...m,padding:`22px 24px`,borderRight:`4px solid ${o}`,animationDelay:`${n*60}ms`},children:[(0,s.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`12px`},children:[(0,s.jsx)(`h3`,{style:{fontSize:`15px`,fontWeight:700,color:`rgba(255,255,255,0.9)`,margin:0},children:e}),(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`},children:[(0,s.jsxs)(`span`,{style:{fontSize:`13px`,color:`rgba(255,255,255,0.4)`,fontVariantNumeric:`tabular-nums`},children:[i.length,`/`,t.length,` מדינות`]}),(0,s.jsxs)(`span`,{style:{fontSize:`13px`,fontWeight:700,color:a===100?`#34d399`:a>50?`#60a5fa`:`rgba(255,255,255,0.45)`,background:a===100?`rgba(16,185,129,0.15)`:a>50?`rgba(59,130,246,0.15)`:`rgba(255,255,255,0.06)`,padding:`3px 10px`,borderRadius:`20px`,border:`1px solid ${a===100?`rgba(16,185,129,0.25)`:a>50?`rgba(59,130,246,0.2)`:`rgba(255,255,255,0.08)`}`,fontVariantNumeric:`tabular-nums`},children:[a,`%`]})]})]}),(0,s.jsx)(v,{pct:a,color:a===100?`#10b981`:`#3b82f6`}),i.length>0&&(0,s.jsxs)(`div`,{style:{marginBottom:`10px`},children:[(0,s.jsx)(`div`,{style:{fontSize:`10px`,fontWeight:700,letterSpacing:`1.5px`,color:`rgba(255,255,255,0.35)`,marginBottom:`7px`,textTransform:`uppercase`},children:`ביקרת`}),(0,s.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`5px`},children:i.map((e,t)=>(0,s.jsx)(`span`,{className:`st-pill st-pill-visited st-pill-in st-press`,style:{background:`rgba(16,185,129,0.12)`,color:`#34d399`,padding:`2px 9px`,borderRadius:`20px`,fontSize:`11px`,fontWeight:500,border:`1px solid rgba(16,185,129,0.2)`,animationDelay:`${140+W(t)}ms`,cursor:`default`},children:l(e)},e))})]}),r.length===0?(0,s.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,marginTop:`4px`},children:[(0,s.jsx)(`div`,{style:{width:`8px`,height:`8px`,borderRadius:`50%`,background:`#10b981`,boxShadow:`0 0 8px rgba(16,185,129,0.5)`}}),(0,s.jsx)(`p`,{style:{color:`#34d399`,fontWeight:700,fontSize:`13px`,margin:0},children:`ביקרת בכולן!`})]}):(0,s.jsxs)(`div`,{children:[(0,s.jsx)(`div`,{style:{fontSize:`10px`,fontWeight:700,letterSpacing:`1.5px`,color:`rgba(255,255,255,0.35)`,marginBottom:`7px`,textTransform:`uppercase`},children:`נשאר עוד`}),(0,s.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:`5px`},children:r.map((e,t)=>(0,s.jsx)(`span`,{className:`st-pill st-pill-in st-press`,style:{background:`rgba(245,158,11,0.1)`,color:`#fbbf24`,padding:`2px 9px`,borderRadius:`20px`,fontSize:`11px`,border:`1px solid rgba(245,158,11,0.2)`,animationDelay:`${160+W(t)}ms`,cursor:`default`},children:l(e)},e))})]})]},e)})})]},`tab-${S}-${E}`)})]})}export{x as default};