import{a as e,d as t,t as n,u as r}from"./index-BNiOUp_4.js";var i=t(r(),1),a=n(),o=`voucher-images`,s=`
.qa{
  --paper:#F6F5F2; --card:#FFFFFF; --soft:#FAFAF9;
  --ink:#15161A; --ink2:#44484F; --ink3:#666B73;
  --hair:rgba(20,22,28,.14); --hairS:rgba(20,22,28,.08);
  --accent:#A8325A; --ok:#186B43; --okS:#E8F4EE; --danger:#B3243C; --dangerS:#FCEAEE;
  direction:rtl; background:var(--paper); color:var(--ink);
  font-family:'Assistant','Open Sans Hebrew','Open Sans',system-ui,sans-serif;
  font-size:16px; line-height:1.6; min-height:100dvh; -webkit-font-smoothing:antialiased;
}
.qa *{box-sizing:border-box;margin:0;padding:0}
.qa button{background:none;border:none;cursor:pointer;font:inherit;color:inherit}
.qa input,.qa select,.qa textarea{font:inherit;color:inherit}
.qa :focus-visible{outline:3px solid var(--accent);outline-offset:2px;border-radius:8px}

.qa-wrap{max-width:620px;margin:0 auto;padding:28px 18px 80px}
.qa-head{margin-bottom:24px}
.qa-head h1{font-size:34px;font-weight:800;letter-spacing:-.035em;line-height:1.1}
.qa-head p{color:var(--ink2);font-size:16px;margin-top:8px}

.qa-card{background:var(--card);border:1px solid var(--hair);border-radius:18px;
  box-shadow:0 1px 2px rgba(16,24,40,.05), 0 14px 30px -14px rgba(16,24,40,.18);padding:24px}

.qa-form{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.qa-f{display:flex;flex-direction:column;gap:7px}
.qa-f.full{grid-column:1/-1}
.qa-f label{font-size:14px;font-weight:700}
.qa-f input,.qa-f select,.qa-f textarea{background:var(--card);border:1.5px solid var(--hair);
  border-radius:11px;padding:12px 13px;outline:none;font-size:16px;min-height:48px}
.qa-f input:focus,.qa-f select:focus,.qa-f textarea:focus{border-color:var(--accent);box-shadow:0 0 0 3px rgba(168,50,90,.12)}
.qa-f .hint{font-size:13.5px;color:var(--ink2)}
.qa-sep{grid-column:1/-1;display:flex;align-items:center;gap:11px;margin-top:6px}
.qa-sep span{font-size:13px;font-weight:700;color:var(--ink2);white-space:nowrap}
.qa-sep i{flex:1;height:1px;background:var(--hair)}
.qa-drop{grid-column:1/-1;border:1.5px dashed var(--hair);border-radius:14px;padding:22px;
  text-align:center;color:var(--ink2);font-size:15px;cursor:pointer;background:var(--soft)}
.qa-drop:hover{border-color:var(--accent);color:var(--ink)}
.qa-drop input{display:none}
.qa-drop img{max-height:150px;border-radius:10px;margin-top:12px}
.qa-drop .hint{font-size:13.5px;color:var(--ink3)}

.qa-picks{grid-column:1/-1;display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
.qa-pick{position:relative;height:96px;border-radius:12px;overflow:hidden;border:1px solid var(--hair);background:var(--soft)}
.qa-pick img{width:100%;height:100%;object-fit:cover;display:block}
.qa-pick .rm{position:absolute;top:5px;inset-inline-end:5px;width:28px;height:28px;border-radius:8px;
  background:rgba(20,22,28,.72);color:#fff;display:grid;place-items:center}
.qa-pick .rm:hover{background:var(--danger)}

.qa-catrow{display:flex;align-items:center;gap:11px}
.qa-catrow select{flex:1}
.qa-logo{width:46px;height:46px;border-radius:12px;background:#fff;border:1px solid var(--hair);
  display:grid;place-items:center;flex:none;overflow:hidden}
.qa-logo img{width:100%;height:100%;object-fit:contain;padding:5px}
.qa-logo.empty{border:1.5px dashed #8A5A0E;background:#FBF1DF;color:#8A5A0E;font-size:20px;font-weight:800}

.qa-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 22px;
  border-radius:12px;font-weight:700;font-size:17px;min-height:54px;transition:all .2s cubic-bezier(.23,1,.32,1)}
.qa-btn.dark{background:var(--ink);color:#fff;width:100%;margin-top:22px}
.qa-btn.dark:hover{background:#33363D}
.qa-btn.ghost{background:var(--card);border:1.5px solid var(--hair);color:var(--ink)}
.qa-btn:active{transform:scale(.99)}
.qa-btn:disabled{opacity:.55;cursor:not-allowed}

.qa-err{background:var(--dangerS);border:1.5px solid var(--danger);color:var(--danger);
  border-radius:11px;padding:13px 15px;font-size:15px;font-weight:600;margin-bottom:18px}

.qa-done{text-align:center;padding:24px 8px}
.qa-done .tick{width:66px;height:66px;border-radius:50%;background:var(--okS);color:var(--ok);
  display:grid;place-items:center;margin:0 auto 18px}
.qa-done h2{font-size:26px;font-weight:800;letter-spacing:-.03em}
.qa-done p{color:var(--ink2);font-size:16px;margin-top:10px;margin-bottom:26px}
.qa-done .row{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}

@media (max-width:640px){
  .qa-form{grid-template-columns:1fr}
  .qa-card{padding:20px}
  .qa-head h1{font-size:29px}
}
@media (prefers-reduced-motion:reduce){.qa *{transition-duration:.01ms !important}}
`,c=()=>{let e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`},l=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[e,typeof t==`string`&&t.trim()===``?null:t])),u={category_id:``,place:``,item:``,amount:``,paid:``,seller:``,bought_on:``,expires_on:``,code:``,cvv:``,note:``};function d(){let[t,n]=(0,i.useState)([]),[r,d]=(0,i.useState)({...u,bought_on:c()}),[f,p]=(0,i.useState)([]),[m,h]=(0,i.useState)(!1),[g,_]=(0,i.useState)(``),[v,y]=(0,i.useState)(!1);(0,i.useEffect)(()=>{e.from(`voucher_categories`).select(`*`).order(`sort_order`,{ascending:!0}).then(({data:e,error:t})=>{if(t){_(`לא הצלחנו לטעון את הקטגוריות. נסו לרענן.`);return}n(e||[])})},[]);let b=t.find(e=>e.id===r.category_id),x=(e,t)=>d(n=>({...n,[e]:t}));function S(e){let t=Array.from(e.target.files||[]);t.length&&(p(e=>[...e,...t.map(e=>({file:e,url:URL.createObjectURL(e)}))]),e.target.value=``)}let C=e=>p(t=>t.filter((t,n)=>n!==e));async function w(t){if(t.preventDefault(),_(``),!r.category_id){_(`צריך לבחור קטגוריה`),document.getElementById(`q-cat`)?.focus(),window.scrollTo({top:0,behavior:`smooth`});return}let n=Number(r.amount||0),i=r.item.trim();if(!n&&!i){_(`צריך למלא סכום, או לכתוב מה השובר כולל`);return}h(!0);let a=[];for(let t of f){let n=(t.file.name.split(`.`).pop()||`jpg`).toLowerCase(),r=`${new Date().getFullYear()}/quick-${crypto.randomUUID()}.${n}`;if((await e.storage.from(o).upload(r,t.file)).error){h(!1),_(`העלאת התמונות נכשלה. אפשר לשמור בלי תמונות ולהוסיף אותן אחר כך.`);return}a.push(r)}let s=l({category_id:r.category_id||null,place:r.place,item:i,amount:n,used:0,paid:r.paid===``?null:Number(r.paid),seller:r.seller,bought_on:r.bought_on,expires_on:r.expires_on,code:r.code,cvv:r.cvv,note:r.note,images:a,image_url:a[0]||null,status:`active`,source:`quick`}),{error:c}=await e.from(`einav_vouchers`).insert(s);if(h(!1),c){_(`השמירה נכשלה: `+c.message);return}y(!0),window.scrollTo({top:0,behavior:`smooth`})}function T(){d({...u,bought_on:c()}),p([]),y(!1),_(``)}return v?(0,a.jsxs)(`div`,{className:`qa`,children:[(0,a.jsx)(`style`,{children:s}),(0,a.jsx)(`div`,{className:`qa-wrap`,children:(0,a.jsx)(`div`,{className:`qa-card`,children:(0,a.jsxs)(`div`,{className:`qa-done`,children:[(0,a.jsx)(`div`,{className:`tick`,children:(0,a.jsx)(`svg`,{width:`34`,height:`34`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`,strokeLinejoin:`round`,"aria-hidden":`true`,children:(0,a.jsx)(`path`,{d:`m4 12 5 5L20 6`})})}),(0,a.jsx)(`h2`,{children:`השובר נשמר`}),(0,a.jsx)(`p`,{children:`הוא כבר מופיע ברשימת השוברים.`}),(0,a.jsx)(`div`,{className:`row`,children:(0,a.jsx)(`button`,{className:`qa-btn ghost`,onClick:T,children:`הוספת שובר נוסף`})})]})})})]}):(0,a.jsxs)(`div`,{className:`qa`,children:[(0,a.jsx)(`style`,{children:s}),(0,a.jsxs)(`div`,{className:`qa-wrap`,children:[(0,a.jsxs)(`header`,{className:`qa-head`,children:[(0,a.jsx)(`h1`,{children:`הוספת שובר`}),(0,a.jsx)(`p`,{children:`קופונינב · ממלאים מה שיודעים ושומרים. אפשר להשלים פרטים אחר כך.`})]}),(0,a.jsxs)(`form`,{className:`qa-card`,onSubmit:w,children:[g&&(0,a.jsx)(`div`,{className:`qa-err`,children:g}),(0,a.jsxs)(`div`,{className:`qa-form`,children:[(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsxs)(`label`,{htmlFor:`q-cat`,children:[`קטגוריה `,(0,a.jsx)(`span`,{style:{color:`#B3243C`},children:`*`})]}),(0,a.jsxs)(`div`,{className:`qa-catrow`,children:[(0,a.jsx)(`span`,{className:`qa-logo`+(b?``:` empty`),children:b?b.logo_url?(0,a.jsx)(`img`,{src:b.logo_url,alt:``}):(0,a.jsx)(`span`,{style:{width:22,height:22,borderRadius:6,background:b.color||`#666B73`,display:`block`}}):`?`}),(0,a.jsxs)(`select`,{id:`q-cat`,value:r.category_id,required:!0,onChange:e=>x(`category_id`,e.target.value),style:r.category_id?void 0:{borderColor:`#8A5A0E`,color:`#44484F`},children:[(0,a.jsx)(`option`,{value:``,children:`בחר קטגוריה…`}),t.map(e=>(0,a.jsx)(`option`,{value:e.id,children:e.name},e.id))]})]}),!r.category_id&&(0,a.jsx)(`span`,{className:`hint`,style:{color:`#8A5A0E`,fontWeight:700},children:`שדה חובה`})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-place`,children:`שם המקום`}),(0,a.jsx)(`input`,{id:`q-place`,value:r.place,onChange:e=>x(`place`,e.target.value),placeholder:b?.name||``}),(0,a.jsx)(`span`,{className:`hint`,children:b?.place_label||`שם המקום או הסניף`})]}),(0,a.jsxs)(`div`,{className:`qa-f full`,children:[(0,a.jsx)(`label`,{htmlFor:`q-item`,children:`מה השובר כולל`}),(0,a.jsx)(`input`,{id:`q-item`,value:r.item,onChange:e=>x(`item`,e.target.value),placeholder:b?.item_example||`ארוחה זוגית עם קינוח`}),(0,a.jsx)(`span`,{className:`hint`,children:`אפשר להשאיר ריק בשובר כספי רגיל`})]}),(0,a.jsxs)(`div`,{className:`qa-sep`,children:[(0,a.jsx)(`span`,{children:`ערך ותוקף`}),(0,a.jsx)(`i`,{})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-amount`,children:`סכום השובר`}),(0,a.jsx)(`input`,{id:`q-amount`,type:`number`,inputMode:`decimal`,value:r.amount,onChange:e=>x(`amount`,e.target.value),placeholder:`400`}),(0,a.jsx)(`span`,{className:`hint`,children:`אפשר להשאיר ריק בשובר הטבה`})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-paid`,children:`בכמה נקנה`}),(0,a.jsx)(`input`,{id:`q-paid`,type:`number`,inputMode:`decimal`,value:r.paid,onChange:e=>x(`paid`,e.target.value),placeholder:`320`})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-seller`,children:`ממי נקנה`}),(0,a.jsx)(`input`,{id:`q-seller`,value:r.seller,onChange:e=>x(`seller`,e.target.value),placeholder:`לאב, ועד עובדים, חברה…`})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-bought`,children:`תאריך קנייה`}),(0,a.jsx)(`input`,{id:`q-bought`,type:`date`,value:r.bought_on,onChange:e=>x(`bought_on`,e.target.value)})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-exp`,children:`בתוקף עד`}),(0,a.jsx)(`input`,{id:`q-exp`,type:`date`,value:r.expires_on,onChange:e=>x(`expires_on`,e.target.value)})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-note`,children:`הערות`}),(0,a.jsx)(`input`,{id:`q-note`,value:r.note,onChange:e=>x(`note`,e.target.value),placeholder:`סניף אשקלון בלבד`})]}),(0,a.jsxs)(`div`,{className:`qa-sep`,children:[(0,a.jsx)(`span`,{children:`פרטי מימוש`}),(0,a.jsx)(`i`,{})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-code`,children:`מספר שובר`}),(0,a.jsx)(`input`,{id:`q-code`,dir:`ltr`,value:r.code,onChange:e=>x(`code`,e.target.value),placeholder:`6032 9012 4471 8830`})]}),(0,a.jsxs)(`div`,{className:`qa-f`,children:[(0,a.jsx)(`label`,{htmlFor:`q-cvv`,children:`CVV`}),(0,a.jsx)(`input`,{id:`q-cvv`,dir:`ltr`,value:r.cvv,onChange:e=>x(`cvv`,e.target.value),placeholder:`482`})]}),f.length>0&&(0,a.jsx)(`div`,{className:`qa-picks`,children:f.map((e,t)=>(0,a.jsxs)(`div`,{className:`qa-pick`,children:[(0,a.jsx)(`img`,{src:e.url,alt:`תצוגה מקדימה`}),(0,a.jsx)(`button`,{type:`button`,className:`rm`,"aria-label":`הסרת התמונה`,onClick:()=>C(t),children:(0,a.jsx)(`svg`,{width:`15`,height:`15`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`,"aria-hidden":`true`,children:(0,a.jsx)(`path`,{d:`M6 6l12 12M18 6 6 18`})})})]},e.url))}),(0,a.jsxs)(`label`,{className:`qa-drop`,children:[(0,a.jsx)(`input`,{type:`file`,accept:`image/*`,multiple:!0,onChange:S}),(0,a.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.6`,style:{color:`var(--ink2)`},"aria-hidden":`true`,children:[(0,a.jsx)(`rect`,{x:`3`,y:`4`,width:`18`,height:`16`,rx:`3`}),(0,a.jsx)(`circle`,{cx:`9`,cy:`10`,r:`2`}),(0,a.jsx)(`path`,{d:`m4 18 5-4 4 3 3-2 4 3`})]}),(0,a.jsx)(`div`,{style:{marginTop:8},children:f.length?`הוספת עוד תמונות`:`צילום של השובר או צילום מסך מוואטסאפ`}),(0,a.jsx)(`div`,{className:`hint`,style:{marginTop:4},children:`אפשר לבחור כמה קבצים יחד`})]})]}),(0,a.jsx)(`button`,{className:`qa-btn dark`,type:`submit`,disabled:m,children:m?`שומר…`:`שמירת השובר`})]})]})]})}export{d as default};