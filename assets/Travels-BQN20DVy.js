import{a as e,d as t,l as n,o as r,t as i,u as a}from"./index-BNiOUp_4.js";import{t as o}from"./BaronsHeader-CU8Y2vxP.js";import{n as s}from"./TripItImport-CKqvhA74.js";var c=t(a(),1),l=t(n(),1),u=i(),d={UK:`בריטניה`,Germany:`גרמניה`,Netherlands:`הולנד`,Spain:`ספרד`,France:`צרפת`,Italy:`איטליה`,Hungary:`הונגריה`,Czech:`צ׳כיה`,Austria:`אוסטריה`,Belgium:`בלגיה`,Switzerland:`שווייץ`,Poland:`פולין`,Ukraine:`אוקראינה`,Moldova:`מולדובה`,Romania:`רומניה`,Cyprus:`קפריסין`,Jordan:`ירדן`,Portugal:`פורטוגל`,Greece:`יוון`,Thailand:`תאילנד`,Australia:`אוסטרליה`,"New Zealand":`ניו זילנד`,Canada:`קנדה`,"New York":`ניו יורק`,California:`קליפורניה`,Oregon:`אורגון`,Nevada:`נבדה`,Florida:`פלורידה`,Massachusetts:`מסצ׳וסטס`,Illinois:`אילינוי`,Washington:`וושינגטון`,Texas:`טקסס`,"Washington DC":`וושינגטון DC`},f={Bangkok:`בנגקוק`,London:`לונדון`,Paris:`פריז`,Berlin:`ברלין`,"New York City":`ניו יורק`,"New York":`ניו יורק`,Portland:`פורטלנד`,"San Francisco":`סן פרנסיסקו`,"Los Angeles":`לוס אנג׳לס`,"Las Vegas":`לאס וגאס`,Amsterdam:`אמסטרדם`,Budapest:`בודפשט`,Vienna:`וינה`,Brussels:`בריסל`,Barcelona:`ברצלונה`,Madrid:`מדריד`,Rome:`רומא`,Phuket:`פוקט`,Prague:`פראג`,Warsaw:`ורשה`,Lisbon:`ליסבון`,Athens:`אתונה`,Bucharest:`בוקרשט`,"Tel Aviv-Yafo":`תל אביב`,Miami:`מיאמי`,Chicago:`שיקגו`,Boston:`בוסטון`,Seattle:`סיאטל`,Munich:`מינכן`,Zurich:`ציריך`,Copenhagen:`קופנהגן`,Stockholm:`סטוקהולם`,Oslo:`אוסלו`,Dublin:`דבלין`,Singapore:`סינגפור`,Tokyo:`טוקיו`,"Hong Kong":`הונג קונג`,Seoul:`סיאול`,Sydney:`סידני`,Auckland:`אוקלנד`,Kyiv:`קייב`,Vancouver:`ונקובר`,Toronto:`טורונטו`,Montreal:`מונטריאול`,Atlanta:`אטלנטה`,Dallas:`דאלאס`,Denver:`דנוור`,Newark:`ניוארק`,"Salt Lake City":`סולט לייק סיטי`,Florence:`פירנצה`,Naples:`נאפולי`,"Palma de Mallorca":`פלמה דה מיורקה`},p={};Object.entries(d).forEach(([e,t])=>{p[t]=e}),Object.entries(f).forEach(([e,t])=>{p[t]=e});function m(e){return d[e]||e}function h(e,t){return e?new Date(e).toLocaleDateString(`he-IL`,t||{day:`numeric`,month:`short`,year:`numeric`}):``}function g(e){return h(e,{day:`numeric`,month:`short`})}function _(e,t){return!e||!t?null:Math.round((new Date(t)-new Date(e))/864e5)}var v={אירופה:`#3b82f6`,אסיה:`#f59e0b`,"צפון אמריקה":`#10b981`,"דרום אמריקה":`#14b8a6`,אפריקה:`#ef4444`,אוקיאניה:`#8b5cf6`,"מזרח התיכון":`#f97316`};function y(e){return v[e]||`#64748b`}var b={out:`cubic-bezier(0.23, 1, 0.32, 1)`,inOut:`cubic-bezier(0.77, 0, 0.175, 1)`,drawer:`cubic-bezier(0.32, 0.72, 0, 1)`},x={bg:`#0f172a`,surface:`rgba(255,255,255,0.04)`,surfaceBorder:`rgba(255,255,255,0.08)`,surfaceHover:`rgba(255,255,255,0.07)`,text:`#e2e8f0`,textMuted:`#94a3b8`,textDim:`#64748b`,accent:`#3b82f6`,glass:`rgba(255,255,255,0.05)`,glassBorder:`1px solid rgba(255,255,255,0.08)`,glassInner:`inset 0 1px 0 rgba(255,255,255,0.06)`,font:`Open Sans Hebrew, Open Sans, sans-serif`},S={width:`100%`,border:`1.5px solid rgba(255,255,255,0.1)`,borderRadius:`10px`,padding:`11px 14px`,fontSize:`14px`,fontFamily:x.font,color:x.text,outline:`none`,boxSizing:`border-box`,background:`rgba(255,255,255,0.06)`,transition:`border-color 220ms ${b.out}, box-shadow 220ms ${b.out}, background 220ms ${b.out}`},C={display:`block`,fontSize:`11px`,fontWeight:700,color:x.textMuted,marginBottom:`5px`,textTransform:`uppercase`,letterSpacing:`1px`};function w(e){e.target.style.borderColor=`rgba(59,130,246,0.7)`,e.target.style.boxShadow=`0 0 0 4px rgba(59,130,246,0.18)`,e.target.style.background=`rgba(255,255,255,0.09)`}function T(e){e.target.style.borderColor=`rgba(255,255,255,0.1)`,e.target.style.boxShadow=`none`,e.target.style.background=`rgba(255,255,255,0.06)`}var E=`
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
  --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1);
}

@keyframes tv-shimmer {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}
@keyframes tv-blob1 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(60px, -40px) scale(1.1); }
  66% { transform: translate(-30px, 30px) scale(0.95); }
}
@keyframes tv-blob2 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(-50px, 50px) scale(1.05); }
  66% { transform: translate(40px, -20px) scale(0.9); }
}
@keyframes tv-blob3 {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(30px, 60px) scale(0.95); }
  66% { transform: translate(-60px, -30px) scale(1.08); }
}
@keyframes tv-modal-in {
  from { opacity: 0; transform: scale(0.96) translateY(8px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}
@keyframes tv-backdrop-in {
  from { opacity: 0; backdrop-filter: blur(0px); -webkit-backdrop-filter: blur(0px); }
  to   { opacity: 1; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); }
}
@keyframes tv-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes tv-fade-blur-in {
  from { opacity: 0; filter: blur(4px); transform: translateY(6px); }
  to   { opacity: 1; filter: blur(0px); transform: translateY(0); }
}
@keyframes tv-pulse-amber {
  0%, 100% { box-shadow: 0 0 0 0 rgba(251,191,36,0); }
  50%      { box-shadow: 0 0 28px 2px rgba(251,191,36,0.22); }
}
@keyframes tv-pulse-urgent {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.78; }
}
@keyframes tv-breathe {
  0%, 100% { transform: scale(1); opacity: 0.25; }
  50%      { transform: scale(1.06); opacity: 0.35; }
}

.tv-press { transition: transform 160ms var(--ease-out); }
@media (hover: hover) and (pointer: fine) {
  .tv-press:active { transform: scale(0.97); }
}

.tv-card-hover {
  transition:
    transform 220ms var(--ease-out),
    box-shadow 220ms var(--ease-out);
  will-change: transform;
}
@media (hover: hover) and (pointer: fine) {
  .tv-card-hover:hover { transform: translateY(-3px); }
  .tv-card-hover:active { transform: scale(0.99); }
}

.tv-stat {
  transition: transform 220ms var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .tv-stat:hover { transform: translateY(-2px); }
}

.tv-row {
  transition:
    background-color 180ms var(--ease-out),
    box-shadow 180ms var(--ease-out),
    transform 180ms var(--ease-out);
}
@media (hover: hover) and (pointer: fine) {
  .tv-row:hover { transform: translateX(-2px); }
  .tv-row:active { transform: scale(0.99); }
}

@media (prefers-reduced-motion: reduce) {
  .tv-row, .tv-card-hover, .tv-press, .tv-stat {
    transition: none !important;
    animation: none !important;
  }
}

/* Past trips list — responsive row */
.tv-row-grid {
  display: grid;
  grid-template-columns: 50px 100px 100px 1fr 130px 130px 50px 50px;
  padding: 13px 20px;
  gap: 12px;
  align-items: center;
}
.tv-row-mobile { display: none; }
.tv-row-cell-meta { display: block; }
.tv-row-meta-mobile { display: none; }
.tv-table-header { display: grid; }

@media (max-width: 700px) {
  .tv-row-grid {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 5px;
    padding: 12px 14px;
  }
  .tv-row-grid > .tv-row-cell-meta { display: none; }
  .tv-row-mobile {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
  }
  .tv-row-meta-mobile {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 8px;
    font-size: 11.5px;
    color: #94a3b8;
    line-height: 1.4;
  }
  .tv-row-meta-mobile .tv-dot {
    width: 3px;
    height: 3px;
    border-radius: 50%;
    background: rgba(255,255,255,0.18);
    display: inline-block;
    flex-shrink: 0;
  }
  .tv-row-meta-mobile .tv-meta-year {
    color: #818cf8;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
  .tv-row-meta-mobile .tv-meta-dates {
    font-variant-numeric: tabular-nums;
    color: #cbd5e1;
  }
  .tv-row-meta-mobile .tv-meta-countries { color: #cbd5e1; }
  .tv-row-meta-mobile .tv-meta-comps { color: #a5b4fc; }
  .tv-mobile-name {
    flex: 1;
    min-width: 0;
    font-size: 15px;
    font-weight: 700;
    color: #f1f5f9;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    letter-spacing: -0.01em;
  }
  .tv-mobile-days {
    flex-shrink: 0;
    background: rgba(59,130,246,0.14);
    border: 1px solid rgba(59,130,246,0.25);
    color: #93c5fd;
    font-size: 12px;
    font-weight: 700;
    padding: 3px 10px;
    border-radius: 12px;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }
  .tv-mobile-icons {
    display: flex;
    gap: 6px;
    color: rgba(148,163,184,0.55);
    font-size: 11px;
    flex-shrink: 0;
  }
  .tv-table-header { display: none !important; }
  .tv-row:hover { transform: none; }
}
@keyframes gridchat-pop {
  from { opacity: 0; transform: scale(0.88); }
  to   { opacity: 1; transform: scale(1); }
}
@keyframes gridchat-bubble-in {
  from { opacity: 0; transform: translateY(6px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* ============ REDESIGN (Hero + Table) ============ */
@keyframes tv-sheen { 0%{transform:translateX(-120%) skewX(-20deg)} 100%{transform:translateX(220%) skewX(-20deg)} }
@keyframes tv-soft-pulse { 0%,100%{opacity:1} 50%{opacity:0.75} }

/* Hero stats */
.hero-stats {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 14px;
  margin-bottom: 40px;
  animation: tv-fade-up 520ms var(--ease-out) 60ms both;
}
.hero-card {
  position: relative;
  background: rgba(255,255,255,0.035);
  backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 22px;
  padding: 28px 30px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06);
  overflow: hidden;
}
.hero-featured {
  display: flex; flex-direction: column; justify-content: center; gap: 10px;
  min-height: 200px;
  background:
    radial-gradient(ellipse at 85% 10%, rgba(96,165,250,0.18) 0%, transparent 55%),
    radial-gradient(ellipse at 10% 95%, rgba(129,140,248,0.14) 0%, transparent 55%),
    rgba(255,255,255,0.035);
}
.hero-featured::before {
  content: ''; position: absolute; top: 0; bottom: 0; right: 0;
  width: 3px;
  background: linear-gradient(180deg, #60a5fa 0%, #818cf8 50%, transparent 100%);
  border-radius: 3px;
}
.featured-label {
  font-size: 11px; font-weight: 700; color: #94a3b8;
  letter-spacing: 2px; text-transform: uppercase;
  display: flex; align-items: center; gap: 8px;
}
.featured-label::after {
  content: ''; flex: 1; height: 1px;
  background: linear-gradient(90deg, rgba(148,163,184,0.2), transparent);
}
.featured-value { display: flex; align-items: baseline; gap: 12px; }
.featured-num {
  font-size: clamp(58px, 9vw, 96px);
  font-weight: 900; line-height: 1; letter-spacing: -3px;
  font-variant-numeric: tabular-nums;
  background: linear-gradient(180deg, #ffffff 0%, #93c5fd 120%);
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
  text-shadow: 0 0 40px rgba(147,197,253,0.2);
}
.featured-unit { font-size: 18px; font-weight: 600; color: #94a3b8; }
.featured-caption { font-size: 14px; color: #94a3b8; line-height: 1.6; }
.featured-caption b { color: #e2e8f0; font-weight: 800; font-variant-numeric: tabular-nums; }

.hero-upcoming {
  position: relative;
  display: flex; flex-direction: column;
  background:
    radial-gradient(ellipse at 100% 0%, rgba(251,191,36,0.22) 0%, transparent 60%),
    radial-gradient(ellipse at 0% 100%, rgba(236,72,153,0.12) 0%, transparent 60%),
    rgba(255,255,255,0.04);
  border: 1px solid rgba(251,191,36,0.22);
  border-radius: 22px;
  padding: 24px 26px;
  overflow: hidden;
  min-height: 200px;
  justify-content: space-between;
}
.hero-upcoming::after {
  content: ''; position: absolute; inset: 0;
  background: linear-gradient(120deg, transparent 25%, rgba(251,191,36,0.12) 50%, transparent 75%);
  transform: translateX(-120%) skewX(-20deg);
  animation: tv-sheen 6s var(--ease-in-out) infinite;
  pointer-events: none;
}
.up-head { display: flex; align-items: center; justify-content: space-between; }
.up-label { font-size: 11px; font-weight: 700; letter-spacing: 2px; color: #fbbf24; text-transform: uppercase; }
.up-live { display: inline-flex; align-items: center; gap: 5px; font-size: 10px; color: #fbbf24; font-weight: 700; letter-spacing: 0.5px; }
.up-live .dot { width: 6px; height: 6px; border-radius: 50%; background: #fbbf24; box-shadow: 0 0 10px #fbbf24; animation: tv-soft-pulse 1.8s var(--ease-in-out) infinite; }
.up-body { display: flex; align-items: baseline; gap: 10px; }
.up-num { font-size: 78px; font-weight: 900; line-height: 1; color: #fbbf24; letter-spacing: -2.5px; font-variant-numeric: tabular-nums; text-shadow: 0 0 28px rgba(251,191,36,0.4); }
.up-num-label { font-size: 15px; color: #fcd34d; font-weight: 700; opacity: 0.9; }
.up-foot { font-size: 14px; color: #fcd34d; font-weight: 600; line-height: 1.5; }
.up-foot b { color: #fef3c7; font-variant-numeric: tabular-nums; font-weight: 900; }

/* Past trips panel */
.trips-panel {
  position: relative;
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 4px 28px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.05);
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
}
.panel-head {
  display: flex; justify-content: space-between; align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
  background: linear-gradient(90deg, rgba(96,165,250,0.05), rgba(139,92,246,0.04));
  gap: 12px; flex-wrap: wrap;
}
.panel-search-wrap { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
.panel-search { position: relative; }
.panel-search .icon { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 13px; color: #64748b; pointer-events: none; }
.panel-search input {
  border: 1.5px solid rgba(255,255,255,0.1);
  border-radius: 10px;
  padding: 8px 34px 8px 12px;
  font-size: 13px; outline: none; width: 220px;
  background: rgba(255,255,255,0.05);
  color: #e2e8f0; font-family: inherit; direction: rtl;
  transition: border-color 220ms var(--ease-out), box-shadow 220ms var(--ease-out), background 220ms var(--ease-out);
}
.panel-search input::placeholder { color: #64748b; }
.panel-search input:focus { border-color: rgba(59,130,246,0.6); box-shadow: 0 0 0 3px rgba(59,130,246,0.16); background: rgba(255,255,255,0.08); }
.btn-advanced-sm {
  background: rgba(255,255,255,0.04);
  border: 1.5px solid rgba(59,130,246,0.35);
  color: #60a5fa;
  padding: 8px 14px; border-radius: 10px;
  font-size: 12px; font-weight: 600;
  cursor: pointer; font-family: inherit;
  transition: all 180ms var(--ease-out);
  white-space: nowrap;
}
.btn-advanced-sm:hover { background: rgba(59,130,246,0.12); box-shadow: 0 0 0 3px rgba(59,130,246,0.08); }
.panel-head-title { display: flex; align-items: baseline; gap: 12px; }
.panel-head-title h2 { font-size: 17px; font-weight: 800; color: #f1f5f9; margin: 0; letter-spacing: -0.3px; }
.panel-count {
  font-size: 12px; font-weight: 600; color: #cbd5e1; font-variant-numeric: tabular-nums;
  padding: 3px 10px;
  background: rgba(96,165,250,0.12);
  border: 1px solid rgba(96,165,250,0.2);
  border-radius: 999px;
}

.year-divider {
  display: flex; align-items: baseline; gap: 12px;
  padding: 16px 24px 10px;
  background: linear-gradient(90deg, rgba(99,102,241,0.08) 0%, transparent 50%), rgba(0,0,0,0.15);
  border-bottom: 1px solid rgba(255,255,255,0.04);
  position: sticky; top: 0; z-index: 5;
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
}
.year-label {
  font-size: 22px; font-weight: 900;
  letter-spacing: -0.8px; font-variant-numeric: tabular-nums;
  background: linear-gradient(180deg, #e2e8f0, #93c5fd);
  -webkit-background-clip: text; background-clip: text;
  -webkit-text-fill-color: transparent;
}
.year-meta { font-size: 11.5px; color: #64748b; font-weight: 600; letter-spacing: 0.3px; display: flex; align-items: center; gap: 8px; }
.year-meta .dot { width: 3px; height: 3px; border-radius: 50%; background: rgba(148,163,184,0.35); }
.year-meta strong { color: #cbd5e1; font-weight: 700; font-variant-numeric: tabular-nums; }
.year-line { flex: 1; height: 1px; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06)); }

/* Desktop trip row */
.trip-row {
  display: grid;
  grid-template-columns: 130px 1.4fr 1.1fr 150px 72px;
  gap: 16px;
  align-items: center;
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255,255,255,0.04);
  cursor: pointer;
  position: relative;
  transition: background 180ms var(--ease-out);
}
.trip-row:last-child { border-bottom: none; }
.trip-row::before {
  content: ''; position: absolute; top: 16%; bottom: 16%; right: 0;
  width: 3px; background: var(--cont-color, #64748b); opacity: 0.35;
  transition: opacity 200ms var(--ease-out), top 240ms var(--ease-out), bottom 240ms var(--ease-out);
  border-radius: 3px 0 0 3px;
}
.trip-row:hover {
  background: linear-gradient(90deg, color-mix(in srgb, var(--cont-color) 8%, transparent) 0%, rgba(96,165,250,0.05) 100%);
}
.trip-row:hover::before { opacity: 1; top: 6%; bottom: 6%; }
.trip-row.header {
  cursor: default;
  padding: 12px 24px;
  background: rgba(0,0,0,0.18);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  font-size: 10.5px; font-weight: 700; color: #64748b;
  letter-spacing: 1.3px; text-transform: uppercase;
}
.trip-row.header::before { display: none; }
.trip-row.header:hover { background: rgba(0,0,0,0.18); }

.row-dates { display: flex; flex-direction: column; gap: 2px; font-variant-numeric: tabular-nums; }
.row-date-range { font-size: 14px; font-weight: 700; color: #e2e8f0; letter-spacing: -0.2px; display: flex; align-items: baseline; gap: 6px; }
.row-date-range .arrow { color: #64748b; font-size: 10px; }
.row-date-year { font-size: 11px; color: #64748b; font-weight: 600; }

.row-title { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.row-title-main {
  font-size: 15px; font-weight: 700; color: #f1f5f9;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  letter-spacing: -0.2px; display: flex; align-items: center; gap: 8px;
}
.row-title-main .flag {
  width: 6px; height: 6px; border-radius: 50%;
  background: var(--cont-color);
  box-shadow: 0 0 8px color-mix(in srgb, var(--cont-color) 60%, transparent);
  flex-shrink: 0;
}
.row-title-sub { font-size: 12px; color: #94a3b8; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.row-countries { display: flex; flex-wrap: wrap; gap: 4px; align-content: center; max-height: 50px; overflow: hidden; }
.country-pill {
  font-size: 11px;
  padding: 3px 9px;
  background: color-mix(in srgb, var(--cont-color) 10%, rgba(255,255,255,0.03));
  border: 1px solid color-mix(in srgb, var(--cont-color) 22%, rgba(255,255,255,0.06));
  border-radius: 999px;
  color: color-mix(in srgb, var(--cont-color) 60%, #cbd5e1);
  font-weight: 600; white-space: nowrap;
}
.country-pill.more { color: #64748b; background: transparent; border-color: rgba(255,255,255,0.06); border-style: dashed; }

.row-comp-names {
  font-size: 12px; color: #a5b4fc; font-weight: 600;
  min-width: 0; letter-spacing: -0.1px; line-height: 1.4;
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
  overflow: hidden; word-break: break-word;
}
.row-comp-names.empty { color: #475569; font-weight: 400; font-style: italic; }
.row-comp-names .more { color: #64748b; font-weight: 500; margin-right: 2px; }

.row-days { text-align: center; display: flex; flex-direction: column; gap: 1px; align-items: center; }
.days-num { font-size: 20px; font-weight: 800; color: #e2e8f0; font-variant-numeric: tabular-nums; line-height: 1; letter-spacing: -0.5px; }
.days-num.long { color: #fbbf24; text-shadow: 0 0 16px rgba(251,191,36,0.35); }
.days-num.mid { color: #60a5fa; }
.days-label { font-size: 10px; color: #64748b; font-weight: 600; letter-spacing: 0.4px; margin-top: 3px; text-transform: uppercase; }

/* Mobile cards */
.trip-card-mobile { display: none; }
.year-divider-mobile { display: none; }

.up-more { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; }
@media (max-width: 760px) { .up-more { grid-template-columns: 1fr; } }

@media (max-width: 900px) { .hero-stats { grid-template-columns: 1fr; gap: 12px; } }

@media (max-width: 680px) {
  .hero-featured { padding: 22px 24px; min-height: auto; }
  .featured-num { font-size: 68px; letter-spacing: -2.3px; }
  .featured-unit { font-size: 15px; }
  .hero-upcoming { padding: 20px 22px; min-height: auto; }
  .up-num { font-size: 62px; letter-spacing: -2px; }

  .panel-head { padding: 14px 14px; }
  .panel-search input { width: 100%; }
  .panel-search { flex: 1; min-width: 180px; }
  .panel-search-wrap { width: 100%; }

  .year-divider { display: none; }
  .trip-row { display: none; }
  .trip-row.header { display: none; }

  .year-divider-mobile {
    display: flex; align-items: baseline; gap: 10px;
    padding: 16px 16px 8px;
    position: sticky; top: 0; z-index: 4;
    background: rgba(15,23,42,0.92);
    backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .year-divider-mobile .year-label-m {
    font-size: 22px; font-weight: 900;
    font-variant-numeric: tabular-nums; letter-spacing: -0.8px;
    background: linear-gradient(180deg, #e2e8f0, #93c5fd);
    -webkit-background-clip: text; background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .year-divider-mobile .year-meta-m { font-size: 11px; color: #64748b; font-weight: 600; }

  .trip-card-mobile {
    display: block; position: relative;
    padding: 14px 16px 14px 18px;
    border-bottom: 1px solid rgba(255,255,255,0.04);
    cursor: pointer;
    transition: background 180ms var(--ease-out);
  }
  .trip-card-mobile:last-child { border-bottom: none; }
  .trip-card-mobile:active { background: rgba(96,165,250,0.05); }
  .trip-card-mobile::before {
    content: ''; position: absolute; top: 14px; bottom: 14px; right: 0;
    width: 3px; background: var(--cont-color, #64748b);
    border-radius: 3px 0 0 3px; opacity: 0.85;
    box-shadow: 0 0 10px color-mix(in srgb, var(--cont-color) 50%, transparent);
  }
  .m-top { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 8px; }
  .m-title { flex: 1; min-width: 0; font-size: 15.5px; font-weight: 800; color: #f1f5f9; letter-spacing: -0.3px; line-height: 1.3; }
  .m-days {
    flex-shrink: 0; display: inline-flex; align-items: baseline; gap: 4px;
    background: rgba(96,165,250,0.12);
    border: 1px solid rgba(96,165,250,0.22);
    border-radius: 10px; padding: 4px 10px; color: #93c5fd;
    font-variant-numeric: tabular-nums;
  }
  .m-days.long { background: rgba(251,191,36,0.1); border-color: rgba(251,191,36,0.22); color: #fcd34d; }
  .m-days .n { font-size: 15px; font-weight: 900; letter-spacing: -0.4px; }
  .m-days .u { font-size: 10px; font-weight: 700; opacity: 0.75; }
  .m-dates { display: flex; align-items: center; gap: 8px; font-size: 12px; color: #cbd5e1; font-weight: 600; font-variant-numeric: tabular-nums; margin-bottom: 8px; }
  .m-dates .arrow { color: #64748b; font-size: 10px; }
  .m-dates .year-tag { margin-right: auto; font-size: 11px; font-weight: 700; color: #818cf8; padding: 1px 7px; background: rgba(129,140,248,0.1); border-radius: 5px; }
  .m-tags { display: flex; flex-wrap: wrap; gap: 5px 6px; align-items: center; }
  .m-tag {
    font-size: 11px; font-weight: 600;
    color: color-mix(in srgb, var(--cont-color) 55%, #cbd5e1);
    background: color-mix(in srgb, var(--cont-color) 10%, rgba(255,255,255,0.03));
    border: 1px solid color-mix(in srgb, var(--cont-color) 22%, rgba(255,255,255,0.06));
    border-radius: 999px; padding: 3px 9px; white-space: nowrap;
  }
  .m-tag.comp { color: #a5b4fc; background: rgba(99,102,241,0.1); border-color: rgba(99,102,241,0.18); }
  .m-tag.more { color: #64748b; background: transparent; border-style: dashed; }
  .m-tag.warn-flights { color: #fb923c; background: rgba(251,146,60,0.08); border-color: rgba(251,146,60,0.2); }
}

/* Tablet */
@media (min-width: 681px) and (max-width: 1020px) {
  .trip-row { grid-template-columns: 120px 1.2fr 1fr 72px; gap: 12px; padding: 14px 18px; }
  .trip-row .hide-tablet { display: none; }
  .panel-search input { width: 160px; }
}

`;function D({onClose:t,onCreated:n}){let[i,a]=(0,c.useState)({name:``,name_he:``,start_date:``,end_date:``,city:``,country:``}),[o,s]=(0,c.useState)(!1),[l,d]=(0,c.useState)(!1),f=r();function p(e,t){a(n=>({...n,[e]:t}))}function m(){d(!0),setTimeout(()=>t(),180)}async function h(){if(!i.name_he&&!i.name)return;s(!0);let{data:t}=await e.from(`trips`).insert({name:i.name||i.name_he,name_he:i.name_he||i.name}).select().single();t&&i.city&&await e.from(`trip_segments`).insert({trip_id:t.id,city:i.city,country:i.country,date_from:i.start_date||null,date_to:i.end_date||null}),s(!1),n(),t&&f(`/travels/${t.id}`)}let g=e=>({animation:`tv-fade-up 340ms ${b.drawer} ${80+e*50}ms both`});return(0,u.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(0,0,0,0.6)`,display:`flex`,alignItems:`center`,justifyContent:`center`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,zIndex:200,animation:l?`tv-backdrop-in 180ms ${b.out} reverse forwards`:`tv-backdrop-in 240ms ${b.out} both`},onClick:m,children:(0,u.jsxs)(`div`,{style:{background:`rgba(30,41,59,0.95)`,borderRadius:`24px`,padding:`40px`,width:`500px`,maxWidth:`95vw`,boxShadow:`0 32px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.08)`,border:x.glassBorder,direction:`rtl`,willChange:`transform, opacity`,animation:l?`tv-modal-in 180ms ${b.drawer} reverse forwards`:`tv-modal-in 280ms ${b.drawer} both`},onClick:e=>e.stopPropagation(),children:[(0,u.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`32px`,...g(0)},children:[(0,u.jsx)(`h2`,{style:{fontSize:`22px`,fontWeight:800,color:x.text,letterSpacing:`-0.5px`},children:`נסיעה חדשה`}),(0,u.jsx)(`button`,{className:`tv-press`,style:{background:`rgba(255,255,255,0.08)`,border:`none`,width:`32px`,height:`32px`,borderRadius:`50%`,fontSize:`16px`,color:x.textMuted,cursor:`pointer`,display:`flex`,alignItems:`center`,justifyContent:`center`,transition:`background 180ms ${b.out}, transform 160ms ${b.out}`},onClick:m,onMouseEnter:e=>e.currentTarget.style.background=`rgba(255,255,255,0.14)`,onMouseLeave:e=>e.currentTarget.style.background=`rgba(255,255,255,0.08)`,children:`✕`})]}),(0,u.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`18px`},children:[(0,u.jsxs)(`div`,{style:g(1),children:[(0,u.jsx)(`label`,{style:C,children:`שם הנסיעה (עברית)`}),(0,u.jsx)(`input`,{style:S,value:i.name_he,onChange:e=>p(`name_he`,e.target.value),placeholder:`למשל: בנגקוק עם רועי 2026`,autoFocus:!0,onFocus:w,onBlur:T})]}),(0,u.jsxs)(`div`,{style:g(2),children:[(0,u.jsx)(`label`,{style:C,children:`שם הנסיעה (אנגלית)`}),(0,u.jsx)(`input`,{style:S,value:i.name,onChange:e=>p(`name`,e.target.value),placeholder:`Bangkok with Roy 2026`,onFocus:w,onBlur:T})]}),(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`14px`,...g(3)},children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`label`,{style:C,children:`תאריך יציאה`}),(0,u.jsx)(`input`,{style:{...S,colorScheme:`dark`},type:`date`,value:i.start_date,onChange:e=>p(`start_date`,e.target.value),onFocus:w,onBlur:T})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`label`,{style:C,children:`תאריך חזרה`}),(0,u.jsx)(`input`,{style:{...S,colorScheme:`dark`},type:`date`,value:i.end_date,onChange:e=>p(`end_date`,e.target.value),onFocus:w,onBlur:T})]})]}),(0,u.jsxs)(`div`,{style:{background:`rgba(255,255,255,0.03)`,borderRadius:`14px`,padding:`18px`,border:`1px solid rgba(255,255,255,0.06)`,...g(4)},children:[(0,u.jsx)(`div`,{style:{fontSize:`11px`,fontWeight:700,color:x.textDim,marginBottom:`14px`,textTransform:`uppercase`,letterSpacing:`1.5px`},children:`יעד ראשון -- אפשרי`}),(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:`12px`},children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`label`,{style:C,children:`עיר`}),(0,u.jsx)(`input`,{style:S,value:i.city,onChange:e=>p(`city`,e.target.value),placeholder:`Bangkok`,onFocus:w,onBlur:T})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`label`,{style:C,children:`מדינה`}),(0,u.jsx)(`input`,{style:S,value:i.country,onChange:e=>p(`country`,e.target.value),placeholder:`Thailand`,onFocus:w,onBlur:T})]})]})]})]}),(0,u.jsx)(`button`,{onClick:h,disabled:o||!i.name_he&&!i.name,className:`tv-press`,style:{width:`100%`,marginTop:`28px`,background:`#2563eb`,border:`none`,color:`white`,padding:`15px`,borderRadius:`12px`,fontSize:`15px`,fontWeight:700,cursor:`pointer`,fontFamily:x.font,opacity:!i.name_he&&!i.name?.4:1,transition:`transform 160ms ${b.out}, box-shadow 220ms ${b.out}, background 180ms ${b.out}`,boxShadow:`0 4px 14px rgba(37,99,235,0.3)`,...g(5)},onMouseEnter:e=>{e.currentTarget.disabled||(e.currentTarget.style.background=`#1d4ed8`,e.currentTarget.style.boxShadow=`0 8px 22px rgba(37,99,235,0.45)`)},onMouseLeave:e=>{e.currentTarget.style.background=`#2563eb`,e.currentTarget.style.boxShadow=`0 4px 14px rgba(37,99,235,0.3)`},children:o?`יוצר...`:`צור נסיעה`})]})})}function O(){return(0,u.jsxs)(`svg`,{width:`64`,height:`64`,viewBox:`0 0 64 64`,fill:`none`,style:{marginBottom:`12px`,animation:`tv-breathe 4s ${b.inOut} infinite`,transformOrigin:`center`},children:[(0,u.jsx)(`circle`,{cx:`32`,cy:`32`,r:`28`,stroke:`#64748b`,strokeWidth:`2`,strokeDasharray:`4 4`}),(0,u.jsx)(`path`,{d:`M22 38c0-5.523 4.477-10 10-10s10 4.477 10 10`,stroke:`#64748b`,strokeWidth:`2`,strokeLinecap:`round`}),(0,u.jsx)(`circle`,{cx:`26`,cy:`28`,r:`2`,fill:`#64748b`}),(0,u.jsx)(`circle`,{cx:`38`,cy:`28`,r:`2`,fill:`#64748b`}),(0,u.jsx)(`path`,{d:`M20 20l4 4M44 20l-4 4`,stroke:`#64748b`,strokeWidth:`1.5`,strokeLinecap:`round`})]})}var k=[`/upcoming/assets/person.png`,`/upcoming/assets/person-2.png`,`/upcoming/assets/person-3.png`,`/upcoming/assets/person-4.png`,`/upcoming/assets/person-5.png`,`/upcoming/assets/person-6.png`,`/upcoming/assets/person-7.png`,`/upcoming/assets/person-8.png`,`/upcoming/assets/person-9.png`,`/upcoming/assets/person-10.png`,`/upcoming/assets/person-11.png`,`/upcoming/assets/person-12.png`,`/upcoming/assets/person-13.png`,`/upcoming/assets/person-14.png`,`/upcoming/assets/person-15.png`,`/upcoming/assets/person-16.png`,`/upcoming/assets/person-17.png`,`/upcoming/assets/person-18.png`,`/upcoming/assets/person-19.png`,`/upcoming/assets/person-20.png`,`/upcoming/assets/person-21.png`];function A(e){return e<=7?{num:`#f87171`,glow:`rgba(248,113,113,0.15)`,label:`כבר פה`}:e<=30?{num:`#fbbf24`,glow:`rgba(251,191,36,0.12)`,label:`ממש בקרוב`}:e<=90?{num:`#38bdf8`,glow:`rgba(56,189,248,0.10)`,label:`בדרך`}:{num:`#818cf8`,glow:`rgba(129,140,248,0.10)`,label:`בהמשך`}}function j(e,t){return Math.ceil((new Date(t)-new Date(e))/864e5)}function M(e){return`@${(e.cities&&e.cities[0]||`trip`).toLowerCase().replace(/[^a-z]/g,``)}_${_(e.startDate,e.endDate)||1}d`}function N(e,t){return F(e,t)}function P(e,t){return F(e,-t)}function F(e,t){let n=e.replace(`#`,``),r=n.length===3?n.split(``).map(e=>e+e).join(``):n,i=parseInt(r.slice(0,2),16),a=parseInt(r.slice(2,4),16),o=parseInt(r.slice(4,6),16),s=e=>Math.round(t>0?e+(255-e)*t:e*(1+t)),c=e=>Math.max(0,Math.min(255,e)).toString(16).padStart(2,`0`);return`#`+c(s(i))+c(s(a))+c(s(o))}var I=`/upcoming/assets/dest/cruise.jpg`,L=`royal caribbean.celebrity cruise.msc.carnival.norwegian cruise.ncl.princess cruise.holland america.costa cruise.costa crociere.disney cruise.cunard.virgin voyages.oceania cruise.regent seven seas.silversea.viking ocean.viking cruise.seabourn.azamara.marella.aida.tui cruises.explora journeys.windstar.hurtigruten.ponant.mano maritime.of the seas.cruise`.split(`.`);function R(e){let t=`${e?.booking_site||``} ${e?.hotel_name||``}`.toLowerCase();return L.some(e=>t.includes(e))}function z(e){return e.isCruise?`center 40%`:`center`}function B(e){if(e.isCruise)return I;let t=(e.cities&&e.cities[0]||``).toLowerCase(),n=(e.countries&&e.countries[0]||``).toLowerCase();for(let[e,n]of[[`paris`,`/upcoming/assets/dest/paris.avif`],[`london`,`/upcoming/assets/dest/london.avif`],[`berlin`,`/upcoming/assets/dest/berlin.webp`],[`amsterdam`,`/upcoming/assets/dest/amsterdam.webp`],[`barcelona`,`/upcoming/assets/dest/barcelona.jpg`],[`madrid`,`/upcoming/assets/dest/madrid.webp`],[`budapest`,`/upcoming/assets/dest/budapest.jpg`],[`new york`,`/upcoming/assets/dest/newyork.jpg`],[`bangkok`,`/upcoming/assets/dest/bangkok.jpg`],[`phuket`,`/upcoming/assets/dest/bangkok.jpg`],[`sydney`,`/upcoming/assets/dest/sydney.jpeg`],[`las vegas`,`/upcoming/assets/dest/lasvegas.jpg`],[`los angeles`,`/upcoming/assets/dest/losangeles.jpg`],[`warsaw`,`/upcoming/assets/dest/warsaw.jpg`],[`prague`,`/upcoming/assets/dest/prague.webp`],[`bucharest`,`/upcoming/assets/dest/bucharest.jpg`],[`vienna`,`/upcoming/assets/dest/vienna.jpg`],[`lisbon`,`/upcoming/assets/dest/lisbon.jpeg`],[`brussels`,`/upcoming/assets/dest/brussels.jpg`],[`utah`,`/upcoming/assets/dest/utah.jpg`],[`salt lake`,`/upcoming/assets/dest/utah.jpg`],[`tokyo`,`/upcoming/assets/dest/tokyo.jpg`],[`florence`,`/upcoming/assets/dest/florence.jpeg`],[`naples`,`/upcoming/assets/dest/naples.jpg`],[`rome`,`/upcoming/assets/dest/rome.jpeg`],[`palma de mallorca`,`/upcoming/assets/dest/palmademallorca.avif`]])if(t.includes(e))return n;for(let[e,t]of[[`france`,`/upcoming/assets/dest/paris.avif`],[`uk`,`/upcoming/assets/dest/london.avif`],[`england`,`/upcoming/assets/dest/london.avif`],[`germany`,`/upcoming/assets/dest/berlin.webp`],[`netherlands`,`/upcoming/assets/dest/amsterdam.webp`],[`spain`,`/upcoming/assets/dest/barcelona.jpg`],[`hungary`,`/upcoming/assets/dest/budapest.jpg`],[`new york`,`/upcoming/assets/dest/newyork.jpg`],[`japan`,`/upcoming/assets/dest/tokyo.jpg`],[`thailand`,`/upcoming/assets/dest/bangkok.jpg`],[`australia`,`/upcoming/assets/dest/sydney.jpeg`],[`poland`,`/upcoming/assets/dest/warsaw.jpg`],[`czech`,`/upcoming/assets/dest/prague.webp`],[`romania`,`/upcoming/assets/dest/bucharest.jpg`],[`austria`,`/upcoming/assets/dest/vienna.jpg`],[`portugal`,`/upcoming/assets/dest/lisbon.jpeg`],[`belgium`,`/upcoming/assets/dest/brussels.jpg`],[`utah`,`/upcoming/assets/dest/utah.jpg`],[`korea`,`/upcoming/assets/dest/korea.jpg`],[`colombia`,`/upcoming/assets/dest/colombia.jpg`],[`italy`,`/upcoming/assets/dest/rome.jpeg`]])if(n.includes(e))return t;return null}function V(e){let t=(e.cities&&e.cities[0]||``+(e.countries&&e.countries[0])||``).toLowerCase(),n={paris:[`#f4c9b5`,`#c88a9a`,`#6b4a6b`],london:[`#aec4d2`,`#6a7f93`,`#2f3d4f`],berlin:[`#d9d4c7`,`#8a8a7a`,`#3b3d3a`],amsterdam:[`#c7d8cf`,`#7aa38c`,`#2f4b42`],barcelona:[`#f7d49a`,`#e08a5a`,`#7b3a2f`],madrid:[`#f3c27a`,`#c46a3a`,`#5a2a22`],budapest:[`#e8d5b0`,`#c4935a`,`#6b4a2f`],warsaw:[`#c8d4d8`,`#7a9aa8`,`#2f4a5a`],prague:[`#d4c8c0`,`#9a8878`,`#4a3830`],vienna:[`#d8cfc0`,`#a89070`,`#5a4030`],bangkok:[`#f0c48a`,`#d46a5a`,`#3e2a4a`],phuket:[`#a7e0d0`,`#3aa08a`,`#1a4a5a`],"new york":[`#2a3d66`,`#4a6aa0`,`#c0d4ea`],sydney:[`#9ad0d8`,`#3a80a0`,`#1a3050`],lisbon:[`#f0c890`,`#d0885a`,`#703828`],brussels:[`#c8d4a8`,`#7a9a68`,`#3a5a28`]},r=null;for(let e of Object.keys(n))if(t.includes(e)){r=n[e];break}if(!r){let t=y(e.continents&&e.continents[0]);r=[N(t,.35),t,P(t,.35)]}return{background:`linear-gradient(180deg,${r[0]} 0%,${r[1]} 55%,${r[2]} 100%)`,stops:r}}function H(){return(0,u.jsx)(`span`,{style:{display:`inline-flex`,alignItems:`center`,justifyContent:`center`,width:`13px`,height:`13px`,borderRadius:`50%`,background:`#38bdf8`,color:`#fff`,fontSize:`9px`,fontWeight:900,boxShadow:`0 0 0 1.5px rgba(255,255,255,0.6)`},children:`✓`})}function U(){return(0,u.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,style:{filter:`drop-shadow(0 1px 2px rgba(0,0,0,0.5))`},children:(0,u.jsx)(`path`,{d:`M4 5h16v10H8l-4 4V5z`,stroke:`#fff`,strokeWidth:`1.8`,strokeLinejoin:`round`})})}function W({side:e,text:t,time:n,delay:r}){let i=e===`user`,a=i?`#FFCC1D`:`#66CFFE`;return(0,u.jsx)(`div`,{style:{display:`flex`,justifyContent:i?`flex-start`:`flex-end`,animation:`gridchat-bubble-in 260ms ${b.out} ${r}ms both`},children:(0,u.jsxs)(`div`,{style:{maxWidth:`82%`,position:`relative`,padding:`6px 10px`,borderRadius:`14px`,background:a,color:`#0a0a0a`,fontSize:`11.5px`,lineHeight:1.35,fontWeight:500,boxShadow:`0 1px 2px rgba(0,0,0,0.25)`,borderBottomRightRadius:i?`14px`:`4px`,borderBottomLeftRadius:i?`4px`:`14px`},children:[t,n&&(0,u.jsx)(`span`,{style:{display:`block`,fontSize:`8.5px`,color:`rgba(0,0,0,0.5)`,marginTop:`1px`,textAlign:i?`left`:`right`,fontFamily:`ui-monospace,Menlo,monospace`},children:n})]})})}function G({trip:e,today:t,onNavigate:n}){let r=j(t,e.startDate),i=_(e.startDate,e.endDate),a=e.cities&&e.cities[0]||``,o=e.companions&&e.companions.length?e.companions.length===1?`עם ${e.companions[0]} 😎`:`עם ${e.companions.join(`, `)} — חגיגה 🔥`:`לבד. חבילה שקטה 🎒`,s=[{side:`user`,text:`היי אחי`},{side:`user`,text:`מה הראש?`},{side:`trip`,text:`היי... ${e.name_he||e.name}. תחכה לי? 🍆🍑`},{side:`user`,text:`וואללה, מתי אתה מגיע?`},{side:`trip`,text:`אני מגיע ל${f[a]||a} בעוד ${r} ימים`},{side:`user`,text:`אש! כמה זמן תהיה פה?`},{side:`trip`,text:`${i} ימים. עד ה־${g(e.endDate)}.`},{side:`user`,text:`מגיע לבד או חגיגה?`},{side:`trip`,text:o},{side:`user`,text:`מחכה לך 🤙`}];return(0,u.jsxs)(`div`,{onMouseDown:e=>e.stopPropagation(),style:{position:`absolute`,top:`10px`,bottom:`10px`,left:`10px`,right:`10px`,borderRadius:`12px`,background:`rgba(8,14,28,0.75)`,backdropFilter:`blur(14px) saturate(140%)`,WebkitBackdropFilter:`blur(14px) saturate(140%)`,border:`1px solid rgba(255,255,255,0.14)`,boxShadow:`0 20px 50px rgba(0,0,0,0.55)`,padding:`10px 10px 8px`,display:`flex`,flexDirection:`column`,gap:`5px`,animation:`gridchat-pop 220ms ${b.out} both`,overflow:`hidden`},children:[(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`8px`,paddingBottom:`8px`,borderBottom:`1px solid rgba(255,255,255,0.08)`,cursor:`pointer`},onClick:e=>{e.stopPropagation(),n()},children:[(0,u.jsx)(`div`,{style:{width:`22px`,height:`22px`,borderRadius:`50%`,background:`#66CFFE`,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`10px`,fontWeight:900,color:`#0a0a0a`},children:(f[a]||a).slice(0,1)||`T`}),(0,u.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,u.jsx)(`div`,{style:{fontSize:`11px`,fontWeight:700,color:`#fff`,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:f[a]||a}),(0,u.jsxs)(`div`,{style:{fontSize:`9px`,color:`#66CFFE`,display:`flex`,alignItems:`center`,gap:`4px`},children:[(0,u.jsx)(`span`,{style:{width:`5px`,height:`5px`,borderRadius:`50%`,background:`#4ade80`,display:`inline-block`}}),`פעיל`]})]}),(0,u.jsx)(`div`,{style:{fontSize:`9px`,color:`#64748b`,fontFamily:`ui-monospace,Menlo,monospace`},children:`hover`})]}),(0,u.jsx)(`div`,{style:{flex:1,overflow:`hidden`,display:`flex`,flexDirection:`column`,gap:`4px`},children:s.map((e,t)=>(0,u.jsx)(W,{side:e.side,text:e.text,time:e.time,delay:60+t*60},t))})]})}function K(e=768){let[t,n]=(0,c.useState)(()=>typeof window>`u`?!1:window.matchMedia(`(max-width: ${e}px)`).matches);return(0,c.useEffect)(()=>{let t=window.matchMedia(`(max-width: ${e}px)`),r=e=>n(e.matches);return t.addEventListener?t.addEventListener(`change`,r):t.addListener(r),()=>{t.removeEventListener?t.removeEventListener(`change`,r):t.removeListener(r)}},[e]),t}function q({trip:e,today:t,idx:n,personSrc:r,hovered:i,isNearest:a,onEnter:o,onLeave:s,onTap:c,onNavigate:l}){let d=j(t,e.startDate),p=A(d),h=e.cities&&e.cities[0]||``,v=e.countries&&e.countries[0]||``,y=V(e),x=B(e),S=K();function C(e){window.matchMedia(`(hover: none)`).matches?(e.stopPropagation(),c()):o()}return(0,u.jsxs)(`div`,{onMouseEnter:o,onMouseLeave:s,onFocus:o,onBlur:s,onClick:C,tabIndex:0,style:{position:`relative`,aspectRatio:`3/4`,borderRadius:`16px`,overflow:`hidden`,cursor:`pointer`,outline:`none`,background:x?`#0b1222`:y.background,boxShadow:(()=>{let e=i?`0 14px 40px rgba(0,0,0,0.5)`:`0 2px 10px rgba(0,0,0,0.4)`;return a?`${e}, 0 0 0 3px #FFCC1D, 0 0 18px rgba(255,204,29,0.35)`:`${e}, ${i?`0 0 0 1px rgba(255,255,255,0.12)`:`0 0 0 1px rgba(255,255,255,0.05)`}`})(),transform:i?`translateY(-3px)`:`translateY(0)`,transition:`transform 240ms ${b.out},box-shadow 240ms ${b.out}`,animation:`tv-fade-up 480ms ${b.out} ${160+n*60}ms both`,isolation:`isolate`,zIndex:i?20:1},children:[x&&(0,u.jsx)(`img`,{src:x,alt:``,"aria-hidden":!0,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,objectFit:`cover`,objectPosition:z(e),transform:i?`scale(1.06)`:`scale(1.01)`,transition:`transform 600ms ${b.out}`,pointerEvents:`none`}}),!x&&(0,u.jsx)(`div`,{"aria-hidden":!0,style:{position:`absolute`,left:`50%`,bottom:`32%`,transform:`translateX(-50%)`,width:`70%`,height:`70%`,borderRadius:`50%`,background:`radial-gradient(circle,${y.stops[0]}aa 0%,${y.stops[0]}00 60%)`,filter:`blur(6px)`,pointerEvents:`none`}}),(0,u.jsx)(`img`,{src:r,alt:``,style:{position:`absolute`,bottom:0,left:`50%`,transform:`translateX(-50%) scale(${i?1.03:1})`,transition:`transform 500ms ${b.out}`,height:`82%`,width:`auto`,objectFit:`contain`,objectPosition:`bottom center`,pointerEvents:`none`,filter:`drop-shadow(0 10px 14px rgba(0,0,0,0.45))`}}),(0,u.jsx)(`div`,{"aria-hidden":!0,style:{position:`absolute`,inset:0,background:`linear-gradient(180deg,rgba(0,0,0,0.45) 0%,rgba(0,0,0,0) 35%,rgba(0,0,0,0) 65%,rgba(0,0,0,0.55) 100%)`,pointerEvents:`none`}}),S?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(`div`,{style:{position:`absolute`,top:0,left:0,right:0,padding:`10px 12px`,color:`#fff`},children:[(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`13px`,fontWeight:700,textShadow:`0 1px 3px rgba(0,0,0,0.5)`,minWidth:0},children:[(0,u.jsx)(H,{}),(0,u.jsx)(`span`,{style:{whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`,flex:1},children:f[h]||h||m(v)})]}),(0,u.jsx)(`div`,{style:{marginTop:`6px`},children:(0,u.jsx)(`span`,{style:{display:`inline-block`,padding:`3px 9px`,borderRadius:`999px`,background:p.num,color:`#0f172a`,fontSize:`10.5px`,fontWeight:800,letterSpacing:`0.3px`,boxShadow:`0 2px 8px ${p.glow}`,whiteSpace:`nowrap`},children:d>0?d:p.label})})]}),(0,u.jsxs)(`div`,{style:{position:`absolute`,bottom:0,left:0,right:0,padding:`10px 12px`,color:`#fff`,display:`flex`,alignItems:`flex-end`,justifyContent:`space-between`,gap:`8px`},children:[(0,u.jsxs)(`div`,{style:{fontSize:`11px`,fontWeight:600,textShadow:`0 1px 3px rgba(0,0,0,0.6)`,lineHeight:1.3},children:[g(e.startDate),` – `,g(e.endDate)]}),(0,u.jsx)(U,{})]})]}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(`div`,{style:{position:`absolute`,top:0,left:0,right:0,padding:`10px 12px`,display:`flex`,alignItems:`flex-start`,justifyContent:`space-between`,gap:`8px`,color:`#fff`},children:[(0,u.jsxs)(`div`,{style:{minWidth:0,flex:1},children:[(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`13px`,fontWeight:700,textShadow:`0 1px 3px rgba(0,0,0,0.5)`},children:[(0,u.jsx)(H,{}),(0,u.jsx)(`span`,{style:{whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:f[h]||h||m(v)})]}),(0,u.jsx)(`div`,{style:{fontSize:`10.5px`,color:`rgba(255,255,255,0.78)`,letterSpacing:`0.2px`,marginTop:`2px`,fontFamily:`ui-monospace,Menlo,monospace`,textShadow:`0 1px 2px rgba(0,0,0,0.5)`},children:M(e)})]}),(0,u.jsx)(`div`,{style:{padding:`3px 7px`,borderRadius:`999px`,background:p.num,color:`#0f172a`,fontSize:`10px`,fontWeight:800,letterSpacing:`0.3px`,boxShadow:`0 2px 8px ${p.glow}`,whiteSpace:`nowrap`},children:d>0?`-${d}ד`:p.label})]}),(0,u.jsxs)(`div`,{style:{position:`absolute`,bottom:0,left:0,right:0,padding:`10px 12px`,color:`#fff`,display:`flex`,alignItems:`flex-end`,justifyContent:`space-between`,gap:`8px`},children:[(0,u.jsxs)(`div`,{style:{fontSize:`11px`,fontWeight:600,textShadow:`0 1px 3px rgba(0,0,0,0.6)`,lineHeight:1.3},children:[g(e.startDate),` – `,g(e.endDate),(0,u.jsxs)(`div`,{style:{fontSize:`10px`,fontWeight:500,color:`rgba(255,255,255,0.78)`,marginTop:`2px`},children:[_(e.startDate,e.endDate),` ימים`]})]}),(0,u.jsx)(U,{})]})]}),i&&(0,u.jsx)(G,{trip:e,today:t,onNavigate:()=>l(e.id)})]})}function J({trip:e,today:t,onClose:n,onNavigate:r}){let i=j(t,e.startDate),a=A(i),o=e.cities&&e.cities[0]||``,s=_(e.startDate,e.endDate),c=e.companions&&e.companions.length?e.companions.length===1?`עם ${e.companions[0]} 😎`:`עם ${e.companions.join(`, `)} — חגיגה 🔥`:`לבד. חבילה שקטה 🎒`,d=[{side:`user`,text:`היי אחי`},{side:`user`,text:`מה הראש?`},{side:`trip`,text:`היי... ${e.name_he||e.name}. תחכה לי? 🍆🍑`},{side:`user`,text:`וואללה, מתי אתה מגיע?`},{side:`trip`,text:`אני מגיע ל${f[o]||m(e.countries&&e.countries[0]||``)} בעוד ${i} ימים`},{side:`user`,text:`אש! כמה זמן תהיה פה?`},{side:`trip`,text:`אני אהיה שם ${s} ימים`},{side:`trip`,text:`עד ה־${h(e.endDate,{day:`numeric`,month:`long`})}`},{side:`user`,text:`מעולה. מה הראש?`},{side:`user`,text:`מגיע לבד או חגיגה עם חברים?`},{side:`trip`,text:c},{side:`user`,text:`מחכה לך 🤙`}],p=`#66CFFE`,g=`#0a0a0a`;function v({side:e,text:t,delay:n}){let r=e===`user`;return(0,u.jsx)(`div`,{style:{display:`flex`,justifyContent:r?`flex-start`:`flex-end`,animation:`gridchat-bubble-in 260ms ${b.out} ${n}ms both`},children:(0,u.jsx)(`div`,{style:{maxWidth:`80%`,padding:`7px 11px`,borderRadius:`14px`,background:r?`#FFCC1D`:p,color:g,fontSize:`13px`,lineHeight:1.35,fontWeight:500,borderBottomRightRadius:r?`14px`:`4px`,borderBottomLeftRadius:r?`4px`:`14px`},children:t})})}return(0,l.createPortal)((0,u.jsxs)(`div`,{onClick:n,style:{position:`fixed`,top:0,left:0,right:0,bottom:0,zIndex:500,background:`rgba(8,14,28,0.97)`,backdropFilter:`blur(16px)`,WebkitBackdropFilter:`blur(16px)`,display:`flex`,flexDirection:`column`,overflow:`hidden`},dir:`rtl`,children:[(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`,padding:`16px 18px 14px`,borderBottom:`1px solid rgba(255,255,255,0.08)`,flexShrink:0,cursor:`pointer`},onClick:e=>{e.stopPropagation(),r()},children:[(0,u.jsx)(`div`,{style:{width:`36px`,height:`36px`,borderRadius:`50%`,background:p,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`16px`,fontWeight:900,color:g,flexShrink:0},children:o.slice(0,1)||`T`}),(0,u.jsxs)(`div`,{style:{flex:1,minWidth:0},children:[(0,u.jsxs)(`div`,{style:{fontSize:`16px`,fontWeight:700,color:`#fff`,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:[f[o]||m(e.countries&&e.countries[0]||``),` `]}),(0,u.jsxs)(`div`,{style:{fontSize:`11px`,color:p,display:`flex`,alignItems:`center`,gap:`4px`,marginTop:`1px`},children:[(0,u.jsx)(`span`,{style:{width:`6px`,height:`6px`,borderRadius:`50%`,background:`#4ade80`,display:`inline-block`}}),`פעיל`]})]}),(0,u.jsx)(`div`,{style:{padding:`3px 10px`,borderRadius:`999px`,background:a.num,color:`#0f172a`,fontSize:`12px`,fontWeight:800,flexShrink:0},children:i>0?`-${i}ד`:a.label}),(0,u.jsx)(`button`,{onClick:e=>{e.stopPropagation(),n()},style:{width:`36px`,height:`36px`,borderRadius:`50%`,background:`rgba(255,255,255,0.1)`,border:`1px solid rgba(255,255,255,0.2)`,color:`white`,fontSize:`18px`,display:`flex`,alignItems:`center`,justifyContent:`center`,cursor:`pointer`,flexShrink:0},children:`✕`})]}),(0,u.jsx)(`div`,{onClick:e=>e.stopPropagation(),style:{flex:1,display:`flex`,flexDirection:`column`,justifyContent:`flex-end`,gap:`6px`,padding:`12px 16px`,overflow:`hidden`},children:d.map((e,t)=>(0,u.jsx)(v,{side:e.side,text:e.text,delay:t*60},t))}),(0,u.jsxs)(`div`,{onClick:e=>e.stopPropagation(),style:{padding:`12px 18px`,borderTop:`1px solid rgba(255,255,255,0.08)`,display:`flex`,justifyContent:`space-between`,alignItems:`center`,flexShrink:0},children:[(0,u.jsxs)(`div`,{style:{fontSize:`12px`,color:`#64748b`},children:[h(e.startDate,{day:`numeric`,month:`long`}),` – `,h(e.endDate,{day:`numeric`,month:`long`,year:`numeric`})]}),(0,u.jsxs)(`div`,{style:{fontSize:`14px`,fontWeight:800,color:a.num},children:[s,` ימים`]})]})]}),document.body)}function Y({size:e=14,color:t=`#a855f7`}){return(0,u.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 36 36`,xmlns:`http://www.w3.org/2000/svg`,"aria-hidden":`true`,children:(0,u.jsx)(`path`,{fill:t,d:`M22.855.758L7.875 7.024l12.537 9.733c2.633 2.224 6.377 2.937 9.77 1.518c4.826-2.018 7.096-7.576 5.072-12.413C33.232 1.024 27.68-1.261 22.855.758zm-9.962 17.924L2.05 10.284L.137 23.529a7.993 7.993 0 0 0 2.958 7.803a8.001 8.001 0 0 0 9.798-12.65zm15.339 7.015l-8.156-4.69l-.033 9.223c-.088 2 .904 3.98 2.75 5.041a5.462 5.462 0 0 0 7.479-2.051c1.499-2.644.589-6.013-2.04-7.523z`})})}function X({trip:e,today:t,idx:n,onClick:r}){let[i,a]=(0,c.useState)(!1),o=j(t,e.startDate),s=A(o),l=e.cities&&e.cities[0]||``,d=e.countries&&e.countries[0]||``,p=f[l]||l||m(d),h=e.name_he||e.name||p,_=B(e),v=V(e);return(0,u.jsxs)(`button`,{onClick:r,onMouseEnter:()=>a(!0),onMouseLeave:()=>a(!1),onFocus:()=>a(!0),onBlur:()=>a(!1),style:{display:`flex`,alignItems:`center`,gap:`11px`,width:`100%`,padding:`7px 12px 7px 7px`,borderRadius:`12px`,cursor:`pointer`,fontFamily:`inherit`,textAlign:`right`,direction:`rtl`,background:i?`rgba(255,255,255,0.06)`:`rgba(255,255,255,0.03)`,border:`1px solid ${i?`rgba(255,255,255,0.14)`:`rgba(255,255,255,0.06)`}`,transition:`background 220ms ${b.out}, border-color 220ms ${b.out}`,animation:`tv-fade-up 420ms ${b.out} ${240+n*40}ms both`},children:[(0,u.jsxs)(`span`,{style:{position:`relative`,flexShrink:0,width:`32px`,aspectRatio:`3/4`,borderRadius:`7px`,overflow:`hidden`,background:_?`#0b1222`:v.background,boxShadow:`inset 0 0 0 1px rgba(255,255,255,0.10)`},children:[_?(0,u.jsx)(`img`,{src:_,alt:``,"aria-hidden":!0,loading:`lazy`,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,objectFit:`cover`,objectPosition:z(e),transform:i?`scale(1.08)`:`scale(1)`,transition:`transform 420ms ${b.out}`}}):(0,u.jsx)(`span`,{style:{position:`absolute`,inset:0,display:`flex`,alignItems:`center`,justifyContent:`center`,fontSize:`13px`,fontWeight:800,color:`rgba(255,255,255,0.85)`,textShadow:`0 1px 3px rgba(0,0,0,0.4)`},children:(p||h).slice(0,1)}),(0,u.jsx)(`span`,{"aria-hidden":!0,style:{position:`absolute`,inset:0,background:`linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,0.35) 100%)`}})]}),(0,u.jsxs)(`span`,{style:{flex:1,minWidth:0,display:`flex`,flexDirection:`column`,gap:`2px`},children:[(0,u.jsx)(`span`,{style:{fontSize:`13.5px`,fontWeight:700,lineHeight:1.25,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`,color:i?`#fff`:`#dbe3ec`,transition:`color 220ms ${b.out}`},children:h}),(0,u.jsxs)(`span`,{style:{fontSize:`11.5px`,color:`#64748b`,lineHeight:1.3,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`,fontVariantNumeric:`tabular-nums`},children:[g(e.startDate),` – `,g(e.endDate),p&&p!==h?`, ${p}`:``]})]}),(0,u.jsx)(`span`,{style:{flexShrink:0,fontSize:`11.5px`,fontWeight:800,color:s.num,whiteSpace:`nowrap`,fontVariantNumeric:`tabular-nums`},children:o>0?`${o} ימים`:s.label})]})}function Z({trips:e,currentTrip:t,today:n,onTripClick:r}){let i=[...e].sort((e,t)=>e.startDate.localeCompare(t.startDate)),[a,o]=(0,c.useState)(null),[s,l]=(0,c.useState)(null),d=(0,c.useState)(()=>{let e=[...k],t=[],n=Math.min(i.length,e.length);for(let r=0;r<n;r++){let n=Math.floor(Math.random()*e.length);t.push(e.splice(n,1)[0])}for(;t.length<i.length;)t.push(k[t.length%k.length]);return t})[0],p=s?i.find(e=>e.id===s):null,h=i.slice(0,Math.max(0,3-!!t)),v=i.slice(h.length),y=t?(()=>{let e=t.cities&&t.cities[0]||``,n=t.countries&&t.countries[0]||``,i=B(t),a=V(t),o=K();return(0,u.jsxs)(`div`,{onClick:()=>r(t.id),style:{position:`relative`,aspectRatio:`3/4`,borderRadius:`16px`,overflow:`hidden`,cursor:`pointer`,background:i?`#0b1222`:a.background,boxShadow:`0 2px 10px rgba(0,0,0,0.4), 0 0 0 3px #FFCC1D, 0 0 18px rgba(255,204,29,0.35)`,isolation:`isolate`},children:[i&&(0,u.jsx)(`img`,{src:i,alt:``,style:{position:`absolute`,inset:0,width:`100%`,height:`100%`,objectFit:`cover`,objectPosition:z(t),opacity:.85}}),!i&&(0,u.jsx)(`div`,{style:{position:`absolute`,inset:0,background:a.gradient||a.background}}),(0,u.jsx)(`div`,{style:{position:`absolute`,inset:0,background:`linear-gradient(180deg,rgba(0,0,0,0.45) 0%,rgba(0,0,0,0) 35%,rgba(0,0,0,0) 65%,rgba(0,0,0,0.55) 100%)`,pointerEvents:`none`}}),o?(0,u.jsxs)(u.Fragment,{children:[(0,u.jsx)(`div`,{style:{position:`absolute`,top:0,left:0,right:0,padding:`10px 12px`,color:`#fff`},children:(0,u.jsx)(`div`,{style:{fontSize:`13px`,fontWeight:700,textShadow:`0 1px 3px rgba(0,0,0,0.5)`,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:f[e]||e||m(n)})}),(0,u.jsxs)(`div`,{style:{position:`absolute`,bottom:0,left:0,right:0,padding:`8px 12px`,color:`#fff`},children:[(0,u.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`4px`,marginBottom:`4px`},children:[(0,u.jsx)(Y,{size:13,color:`#c084fc`}),(0,u.jsx)(`span`,{style:{fontSize:`11px`,fontWeight:800,color:`#c084fc`,textShadow:`0 1px 4px rgba(0,0,0,0.5)`,letterSpacing:`0.04em`},children:`עכשיו`})]}),(0,u.jsxs)(`div`,{style:{fontSize:`11px`,fontWeight:600,textShadow:`0 1px 3px rgba(0,0,0,0.6)`},children:[g(t.startDate),` – `,g(t.endDate)]})]})]}):(0,u.jsxs)(u.Fragment,{children:[(0,u.jsxs)(`div`,{style:{position:`absolute`,top:0,left:0,right:0,padding:`10px 12px`,color:`#fff`},children:[(0,u.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`6px`,fontSize:`13px`,fontWeight:700,textShadow:`0 1px 3px rgba(0,0,0,0.5)`},children:(0,u.jsx)(`span`,{style:{whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:f[e]||e||m(n)})}),(0,u.jsx)(`div`,{style:{fontSize:`10.5px`,color:`rgba(255,255,255,0.78)`,marginTop:`2px`,fontFamily:`ui-monospace,Menlo,monospace`},children:M(t)})]}),(0,u.jsxs)(`div`,{style:{position:`absolute`,bottom:0,left:0,right:0,padding:`10px 12px`,color:`#fff`},children:[(0,u.jsxs)(`div`,{style:{display:`inline-flex`,alignItems:`center`,gap:`5px`,marginBottom:`5px`},children:[(0,u.jsx)(Y,{size:15,color:`#c084fc`}),(0,u.jsx)(`span`,{style:{fontSize:`12px`,fontWeight:800,color:`#c084fc`,textShadow:`0 1px 4px rgba(0,0,0,0.6)`,letterSpacing:`0.04em`},children:`עכשיו`})]}),(0,u.jsxs)(`div`,{style:{fontSize:`11px`,fontWeight:600,textShadow:`0 1px 3px rgba(0,0,0,0.6)`,lineHeight:1.3},children:[g(t.startDate),` – `,g(t.endDate),(0,u.jsxs)(`div`,{style:{fontSize:`10px`,fontWeight:500,color:`rgba(255,255,255,0.78)`,marginTop:`2px`},children:[_(t.startDate,t.endDate),` ימים`]})]})]})]})]})})():null;return(0,u.jsxs)(`section`,{style:{marginBottom:`48px`},dir:`rtl`,children:[(0,u.jsx)(`div`,{style:{fontSize:`11px`,fontWeight:700,letterSpacing:`2px`,color:`#64748b`,marginBottom:`16px`,textTransform:`uppercase`,animation:`tv-fade-up 440ms ${b.out} 100ms both`},children:`קרובים`}),(0,u.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(3,1fr)`,gap:`10px`,animation:`tv-fade-up 520ms ${b.out} 120ms both`},children:[y,h.map((e,i)=>(0,u.jsx)(q,{trip:e,today:n,idx:i,personSrc:d[i],hovered:a===e.id,isNearest:!t&&i===0,onEnter:()=>o(e.id),onLeave:()=>o(t=>t===e.id?null:t),onTap:()=>l(e.id),onNavigate:r},e.id))]}),v.length>0&&(0,u.jsxs)(`div`,{style:{marginTop:`18px`,animation:`tv-fade-up 520ms ${b.out} 200ms both`},children:[(0,u.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`,marginBottom:`12px`},children:[(0,u.jsxs)(`span`,{style:{fontSize:`11.5px`,fontWeight:700,color:`#94a3b8`,letterSpacing:`0.4px`,whiteSpace:`nowrap`},children:[`ועוד `,v.length,` `,v.length===1?`טיול`:`טיולים`]}),(0,u.jsx)(`span`,{style:{flex:1,height:`1px`,background:`linear-gradient(90deg,rgba(255,255,255,0.10),rgba(255,255,255,0))`}})]}),(0,u.jsx)(`div`,{className:`up-more`,children:v.map((e,t)=>(0,u.jsx)(X,{trip:e,today:n,idx:t,onClick:()=>r(e.id)},e.id))})]}),(0,u.jsx)(`div`,{style:{fontSize:`11px`,color:`#64748b`,marginTop:`14px`,textAlign:`center`,letterSpacing:`0.4px`},children:`רחף מעל יעד לשיחה · לחץ בנייד לפתוח`}),p&&(0,u.jsx)(J,{trip:p,today:n,onClose:()=>l(null),onNavigate:()=>{l(null),r(p.id)}})]})}function Q({session:t}){let[n,i]=(0,c.useState)([]),[a,l]=(0,c.useState)(!0),[d,h]=(0,c.useState)(``),[v,S]=(0,c.useState)(!1),[C,w]=(0,c.useState)(!1),T=r(),k=new Date().toISOString().split(`T`)[0];async function A(){let[t,n,r]=await Promise.all([e.from(`trips`).select(`id, name, name_he, trip_segments(date_from, date_to, city, country, continent, segment_companions(companions(name)))`),e.from(`flights`).select(`trip_id`),e.from(`lodging`).select(`trip_id, hotel_name, booking_site`)]),a=new Set((n.data||[]).map(e=>e.trip_id)),o=new Set((r.data||[]).map(e=>e.trip_id)),s=new Set((r.data||[]).filter(R).map(e=>e.trip_id));if(t.data){let e=t.data.map(e=>{let t=[...e.trip_segments||[]].sort((e,t)=>(e.date_from||``).localeCompare(t.date_from||``)),n=t.map((e,n)=>{if(e.date_to)return e;let r=t[n+1];return{...e,date_to:r?.date_from||e.date_from}}),r=n.map(e=>e.date_from).filter(Boolean).sort(),i=n.map(e=>e.date_to).filter(Boolean).sort();return{...e,startDate:r[0]||null,endDate:i[i.length-1]||null,cities:[...new Set(n.map(e=>e.city).filter(Boolean))],countries:[...new Set(n.map(e=>e.country).filter(Boolean))],continents:[...new Set(n.map(e=>e.continent).filter(Boolean))],companions:[...new Set(n.flatMap(e=>e.segment_companions?.map(e=>e.companions?.name)||[]).filter(Boolean))],hasFlights:a.has(e.id),hasLodging:o.has(e.id),isCruise:s.has(e.id)}}).filter(e=>e.startDate).sort((e,t)=>e.startDate.localeCompare(t.startDate));i(e)}l(!1)}(0,c.useEffect)(()=>{A()},[]);let j=n.filter(e=>e.endDate&&e.endDate<k),M=n.find(e=>e.startDate<=k&&e.endDate>=k)||null,N=n.filter(e=>e.startDate>k),P=j.reduce((e,t)=>e+(_(t.startDate,t.endDate)||0),0),F=new Set(n.flatMap(e=>e.countries)).size;function I(e,t){if(!t)return!0;let n=t.toLowerCase(),r=(p[t]||``).toLowerCase(),i=[e.name_he||``,e.name||``,...e.countries,...e.countries.map(m),...e.cities,...e.cities.map(e=>f[e]||e),...e.companions].join(` `).toLowerCase();return i.includes(n)||r&&i.includes(r)}let L=d.trim(),z=L?j.filter(e=>I(e,L)):null,B=(z?[...z]:[...j]).reverse();return j.length,N.length,(0,u.jsxs)(`div`,{style:{minHeight:`100vh`,background:x.bg,fontFamily:x.font,position:`relative`,overflow:`hidden`},children:[(0,u.jsx)(`style`,{children:E}),v&&(0,u.jsx)(D,{onClose:()=>S(!1),onCreated:A}),C&&(0,u.jsx)(`div`,{style:{position:`fixed`,inset:0,background:`rgba(0,0,0,0.7)`,display:`flex`,alignItems:`center`,justifyContent:`center`,backdropFilter:`blur(8px)`,zIndex:200},onClick:()=>w(!1),children:(0,u.jsxs)(`div`,{style:{background:`#1e293b`,border:`1px solid rgba(255,255,255,0.1)`,borderRadius:`20px`,padding:`32px`,width:`540px`,maxWidth:`95vw`,maxHeight:`88vh`,overflowY:`auto`,boxShadow:`0 32px 80px rgba(0,0,0,0.5)`},onClick:e=>e.stopPropagation(),children:[(0,u.jsxs)(`div`,{style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`16px`},children:[(0,u.jsx)(`h3`,{style:{fontSize:`17px`,fontWeight:700,color:`#e2e8f0`},children:`ייבא טיול מ-TripIt`}),(0,u.jsx)(`button`,{style:{background:`none`,border:`none`,fontSize:`20px`,color:`#64748b`,cursor:`pointer`},onClick:()=>w(!1),children:`✕`})]}),(0,u.jsxs)(`div`,{style:{background:`rgba(59,130,246,0.08)`,border:`1px solid rgba(59,130,246,0.15)`,borderRadius:`10px`,padding:`12px 16px`,marginBottom:`20px`,fontSize:`13px`,color:`#93c5fd`,lineHeight:1.6},children:[(0,u.jsx)(`strong`,{children:`איך ייבאים?`}),(0,u.jsx)(`br`,{}),`פתח טיול ב-TripIt → לחץ Print → בחר הכל (Cmd+A) → העתק (Cmd+C) → הדבק כאן.`,(0,u.jsx)(`br`,{}),(0,u.jsx)(`span`,{style:{color:`#64748b`,fontSize:`12px`},children:`הטיול ייווצר אוטומטית עם כל הטיסות והמלונות.`})]}),(0,u.jsx)(s,{onClose:()=>w(!1),onCreated:A})]})}),(0,u.jsxs)(`div`,{style:{position:`fixed`,inset:0,pointerEvents:`none`,zIndex:0,overflow:`hidden`},children:[(0,u.jsx)(`div`,{style:{position:`absolute`,top:`-10%`,right:`-5%`,width:`500px`,height:`500px`,borderRadius:`50%`,background:`radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)`,animation:`tv-blob1 28s ${b.inOut} infinite`,filter:`blur(40px)`,willChange:`transform`}}),(0,u.jsx)(`div`,{style:{position:`absolute`,bottom:`-10%`,left:`-10%`,width:`600px`,height:`600px`,borderRadius:`50%`,background:`radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)`,animation:`tv-blob2 32s ${b.inOut} infinite`,filter:`blur(40px)`,willChange:`transform`}}),(0,u.jsx)(`div`,{style:{position:`absolute`,top:`40%`,left:`30%`,width:`400px`,height:`400px`,borderRadius:`50%`,background:`radial-gradient(circle, rgba(245,158,11,0.05) 0%, transparent 70%)`,animation:`tv-blob3 30s ${b.inOut} infinite`,filter:`blur(40px)`,willChange:`transform`}}),(0,u.jsx)(`div`,{style:{position:`absolute`,inset:0,backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,backgroundRepeat:`repeat`,opacity:.5}})]}),(0,u.jsxs)(`div`,{style:{position:`relative`,zIndex:1},children:[(0,u.jsx)(o,{title:`נסיעות`,subtitle:`יומן הטיולים שלי`,breadcrumbs:[{label:`נסיעות`,path:`/travels`}],actions:[{label:`יעדים`,onClick:()=>T(`/countries`)},{label:`סטטיסטיקות`,onClick:()=>T(`/stats`)},{label:`📋 TripIt`,onClick:()=>w(!0)},{label:`+ טיול`,onClick:()=>S(!0),primary:!0}]}),(0,u.jsxs)(`main`,{style:{maxWidth:`1100px`,margin:`0 auto`,padding:`32px 24px`},children:[(0,u.jsx)(`div`,{className:`toolbar`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`center`,marginBottom:`28px`,flexWrap:`wrap`,gap:`14px`,animation:`tv-fade-up 480ms ${b.out} both`},children:(0,u.jsx)(`h1`,{style:{fontSize:`22px`,fontWeight:800,color:x.text,letterSpacing:`-0.3px`,margin:0},children:`הנסיעות שלי`})}),(0,u.jsxs)(`section`,{className:`hero-stats`,children:[(0,u.jsxs)(`div`,{className:`hero-card hero-featured`,children:[(0,u.jsx)(`div`,{className:`featured-label`,children:`סה״כ בחו״ל`}),(0,u.jsxs)(`div`,{className:`featured-value`,children:[(0,u.jsx)(`span`,{className:`featured-num`,children:Math.round(P)}),(0,u.jsx)(`span`,{className:`featured-unit`,children:`ימים`})]}),(0,u.jsxs)(`div`,{style:{fontSize:`11px`,color:`#64748b`,marginTop:`2px`,marginBottom:`4px`,letterSpacing:`0.01em`},children:[`מתוך `,Math.floor((new Date-new Date(`1980-02-03`))/864e5).toLocaleString(`he-IL`),` ימים שאני חי`]}),(0,u.jsxs)(`div`,{className:`featured-caption`,children:[(0,u.jsx)(`b`,{children:j.length}),` טיולים · `,(0,u.jsx)(`b`,{children:F}),` מדינות · `,(0,u.jsx)(`b`,{children:new Set(j.flatMap(e=>e.continents)).size}),` יבשות`]})]}),(0,u.jsxs)(`div`,{className:`hero-upcoming`,children:[(0,u.jsxs)(`div`,{className:`up-head`,children:[(0,u.jsx)(`span`,{className:`up-label`,children:`קרובים`}),N.length>0&&(0,u.jsxs)(`span`,{className:`up-live`,children:[(0,u.jsx)(`span`,{className:`dot`}),`בדרך`]})]}),(0,u.jsxs)(`div`,{className:`up-body`,children:[(0,u.jsx)(`span`,{className:`up-num`,children:N.length}),(0,u.jsx)(`span`,{className:`up-num-label`,children:`טיסות`})]}),(0,u.jsx)(`div`,{className:`up-foot`,children:N.length>0?(0,u.jsxs)(u.Fragment,{children:[`הטיסה הבאה — `,(0,u.jsx)(`b`,{children:N[0].name_he||N[0].name}),` בעוד `,(0,u.jsx)(`b`,{children:Math.max(0,_(k,N[0].startDate))}),` ימים`]}):(0,u.jsx)(`span`,{style:{color:`#94a3b8`,fontWeight:500},children:`אין טיסות מתוכננות`})})]})]}),a?(0,u.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`},children:[1,2,3].map(e=>(0,u.jsx)(`div`,{style:{height:`80px`,borderRadius:`14px`,background:`rgba(255,255,255,0.03)`,border:x.glassBorder,overflow:`hidden`,position:`relative`},children:(0,u.jsx)(`div`,{style:{position:`absolute`,inset:0,background:`linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)`,filter:`blur(0.5px)`,animation:`tv-shimmer 1.2s ${b.inOut} infinite`}})},e))}):(0,u.jsxs)(`div`,{style:{animation:`tv-fade-blur-in 360ms ${b.out} both`},children:[(N.length>0||M)&&!L&&(0,u.jsx)(Z,{trips:N,currentTrip:M,today:k,onTripClick:e=>T(`/travels/${e}`)}),(0,u.jsx)(`section`,{style:{marginBottom:`36px`,animation:`tv-fade-up 480ms ${b.out} ${N.length>0&&!L?240:100}ms both`},children:(0,u.jsxs)(`div`,{className:`trips-panel`,children:[(0,u.jsxs)(`div`,{className:`panel-head`,children:[(0,u.jsxs)(`div`,{className:`panel-head-title`,children:[(0,u.jsx)(`h2`,{children:L?`תוצאות חיפוש`:`כל הטיולים`}),(0,u.jsx)(`span`,{className:`panel-count`,children:B.length})]}),(0,u.jsxs)(`div`,{className:`panel-search-wrap`,children:[(0,u.jsxs)(`div`,{className:`panel-search`,children:[(0,u.jsx)(`span`,{className:`icon`,children:`☌`}),(0,u.jsx)(`input`,{placeholder:`חיפוש -- עברית או אנגלית...`,value:d,onChange:e=>h(e.target.value)})]}),(0,u.jsx)(`button`,{className:`btn-advanced-sm`,onClick:()=>T(`/search`),children:`חיפוש מתקדם`}),(0,u.jsx)(`button`,{type:`button`,onClick:e=>{e.preventDefault(),e.stopPropagation(),T(`/travels/ask`)},style:{background:`rgba(59,130,246,0.12)`,border:`1px solid rgba(59,130,246,0.4)`,color:`#3b82f6`,padding:`8px 14px`,borderRadius:`8px`,fontFamily:`inherit`,fontSize:`13px`,fontWeight:600,cursor:`pointer`,marginInlineStart:`8px`,transition:`background 150ms cubic-bezier(0.23, 1, 0.32, 1)`,whiteSpace:`nowrap`},onMouseEnter:e=>{e.currentTarget.style.background=`rgba(59,130,246,0.2)`},onMouseLeave:e=>{e.currentTarget.style.background=`rgba(59,130,246,0.12)`},children:`AI-Travel`})]})]}),(0,u.jsxs)(`div`,{className:`trip-row header`,children:[(0,u.jsx)(`span`,{children:`תאריכים`}),(0,u.jsx)(`span`,{className:`hide-tablet`,children:`שם הטיול · יעדים`}),(0,u.jsx)(`span`,{children:`מדינות`}),(0,u.jsx)(`span`,{className:`hide-tablet`,children:`נסעו איתי`}),(0,u.jsx)(`span`,{style:{textAlign:`center`},children:`ימים`})]}),B.length===0?(0,u.jsxs)(`div`,{style:{padding:`60px`,textAlign:`center`,display:`flex`,flexDirection:`column`,alignItems:`center`,animation:`tv-fade-up 440ms ${b.out} both`},children:[(0,u.jsx)(O,{}),(0,u.jsx)(`div`,{style:{fontSize:`15px`,color:x.textDim,fontWeight:500},children:`לא נמצאו תוצאות`})]}):(()=>{let e={};return B.forEach(t=>{let n=String(t.startDate).slice(0,4);e[n]||(e[n]=[]),e[n].push(t)}),Object.entries(e).sort((e,t)=>t[0].localeCompare(e[0])).map(([e,t])=>{let n=t.reduce((e,t)=>e+(_(t.startDate,t.endDate)||0),0),r=new Set(t.flatMap(e=>e.countries)).size;return(0,u.jsxs)(`div`,{children:[(0,u.jsxs)(`div`,{className:`year-divider`,children:[(0,u.jsx)(`span`,{className:`year-label`,children:e}),(0,u.jsxs)(`span`,{className:`year-meta`,children:[(0,u.jsx)(`strong`,{children:t.length}),` טיולים`,(0,u.jsx)(`span`,{className:`dot`}),(0,u.jsx)(`strong`,{children:r}),` מדינות`,(0,u.jsx)(`span`,{className:`dot`}),(0,u.jsx)(`strong`,{children:n}),` ימים`]}),(0,u.jsx)(`span`,{className:`year-line`})]}),(0,u.jsxs)(`div`,{className:`year-divider-mobile`,children:[(0,u.jsx)(`span`,{className:`year-label-m`,children:e}),(0,u.jsxs)(`span`,{className:`year-meta-m`,children:[t.length,` טיולים · `,n,` ימים`]})]}),t.map(e=>{let t=_(e.startDate,e.endDate)||0,n=y(e.continents[0]),r=e.cities.slice(0,3).map(e=>f[e]||e).join(` · `),i=t>14?`long`:t>7?`mid`:``,a=e.companions.slice(0,3).join(`, `),o=e.companions.length>3?` +${e.companions.length-3}`:``;return(0,u.jsxs)(c.Fragment,{children:[(0,u.jsxs)(`div`,{className:`trip-row`,style:{"--cont-color":n},onClick:()=>T(`/travels/${e.id}`),children:[(0,u.jsxs)(`div`,{className:`row-dates`,children:[(0,u.jsxs)(`div`,{className:`row-date-range`,children:[g(e.startDate),(0,u.jsx)(`span`,{className:`arrow`,children:`←`}),g(e.endDate)]}),(0,u.jsx)(`div`,{className:`row-date-year`,children:String(e.startDate).slice(0,4)})]}),(0,u.jsxs)(`div`,{className:`row-title hide-tablet`,children:[(0,u.jsxs)(`div`,{className:`row-title-main`,children:[(0,u.jsx)(`span`,{className:`flag`}),e.name_he||e.name]}),r&&(0,u.jsx)(`div`,{className:`row-title-sub`,children:r})]}),(0,u.jsx)(`div`,{className:`row-countries`,children:e.countries.map(e=>(0,u.jsx)(`span`,{className:`country-pill`,children:m(e)},e))}),(0,u.jsx)(`div`,{className:`row-comp-names hide-tablet ${e.companions.length===0?`empty`:``}`,children:e.companions.length>0?(0,u.jsxs)(u.Fragment,{children:[a,o&&(0,u.jsx)(`span`,{className:`more`,children:o})]}):`לבד`}),(0,u.jsxs)(`div`,{className:`row-days`,children:[(0,u.jsx)(`div`,{className:`days-num ${i}`,children:t}),(0,u.jsx)(`div`,{className:`days-label`,children:`ימים`})]})]}),(0,u.jsxs)(`div`,{className:`trip-card-mobile`,style:{"--cont-color":n},onClick:()=>T(`/travels/${e.id}`),children:[(0,u.jsxs)(`div`,{className:`m-top`,children:[(0,u.jsx)(`div`,{className:`m-title`,children:e.name_he||e.name}),(0,u.jsxs)(`div`,{className:`m-days ${t>14?`long`:``}`,children:[(0,u.jsx)(`span`,{className:`n`,children:t}),(0,u.jsx)(`span`,{className:`u`,children:`ימים`})]})]}),(0,u.jsxs)(`div`,{className:`m-dates`,children:[(0,u.jsx)(`span`,{children:g(e.startDate)}),(0,u.jsx)(`span`,{className:`arrow`,children:`←`}),(0,u.jsx)(`span`,{children:g(e.endDate)}),(0,u.jsx)(`span`,{className:`year-tag`,children:String(e.startDate).slice(0,4)})]}),(0,u.jsxs)(`div`,{className:`m-tags`,children:[e.countries.slice(0,3).map(e=>(0,u.jsx)(`span`,{className:`m-tag`,children:m(e)},e)),e.countries.length>3&&(0,u.jsxs)(`span`,{className:`m-tag more`,children:[`+`,e.countries.length-3]}),e.companions.length>0?(0,u.jsxs)(`span`,{className:`m-tag comp`,children:[e.companions.slice(0,3).join(`, `),e.companions.length>3?` +${e.companions.length-3}`:``]}):(0,u.jsx)(`span`,{className:`m-tag`,style:{color:`#64748b`},children:`לבד`}),!e.hasFlights&&(0,u.jsx)(`span`,{className:`m-tag warn-flights`,children:`אין טיסות`})]})]})]},e.id)})]},e)})})()]})})]},L||`all`)]})]})]})}export{Q as default};