import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import BaronsHeader from './BaronsHeader'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useFxRates } from '../lib/useFxRates'
import { ASSETS_CSS } from '../lib/assetsTheme'
import {
  INTERNAL, ENTITY_LABELS, TYPE_LABELS, STATUS_LABELS, FREQ_LABELS,
  sumILS, toILS, incomeMonthlyILS, entityIncomeILS, entitiesMonthlyILS, internalPct, assetValue,
  fmtILS, fmtMoney, fmtPct, fmtDate, countText, leaseState,
} from '../lib/assetMath'

// ─── Constants ────────────────────────────────────────────────────────────────

const VAT_LABELS = { none: 'ללא מע"מ', included: 'כולל מע"מ', plus: 'בתוספת מע"מ' }
const FREQ_OPTIONS = [['monthly', 'חודשי'], ['quarterly', 'רבעוני'], ['semi-annual', 'חצי שנתי'], ['annual', 'שנתי']]
const CURRENCY_OPTIONS = ['ILS', 'USD', 'EUR', 'HUF', 'GBP'].map(c => [c, c])
const ENTITY_OPTIONS = Object.entries(ENTITY_LABELS)

// סוגי הכנסות קבועות — רלוונטי רק לנכסי asset_type === 'income'
const INCOME_KINDS = [
  ['national_insurance', 'ביטוח לאומי'],
  ['pension_fund', 'קרן פנסיה'],
  ['provident_fund', 'קרן גמל / השתלמות'],
  ['state_pension', 'קרן גמלאות'],
  ['other', 'אחר'],
]
const INCOME_KIND_LABELS = Object.fromEntries(INCOME_KINDS)
const FILE_TYPES = [['image', 'תמונה'], ['plan', 'תרשים'], ['contract', 'חוזה / PDF'], ['other', 'אחר']]
const FILE_TYPE_LABELS = Object.fromEntries(FILE_TYPES)
const IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
const ACCEPTED = '.jpg,.jpeg,.png,.webp,.gif,.pdf,.doc,.docx,.xls,.xlsx'
const COVER_KEYS = ['cover_image_path', 'cover_image_path2', 'cover_image_path3']

const SAVE_FAILED = 'השמירה נכשלה. אל תסגרו את הטופס: הנתונים עדיין כאן, בדקו את החיבור ולחצו שוב על שמירה.'
const isAbstract = a => a.asset_type === 'investment' || a.asset_type === 'income'

// ─── UI primitives ────────────────────────────────────────────────────────────

function Card({ id, title, count, action, children }) {
  return (
    <section className="as-card" id={`sec-${id}`} aria-label={title}>
      <div className="as-card-head">
        <h2>{title}{count > 0 && <span> {count}</span>}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function EditBtn({ onClick, hidden, children = 'עריכה' }) {
  return hidden ? null : <button type="button" className="as-btn ghost small" onClick={onClick}>{children}</button>
}

function FormActions({ onSave, onCancel, saving, error, children, label = 'שמירה' }) {
  return (
    <div className="as-actions">
      {error && <p className="as-error" role="alert">{error}</p>}
      <button type="button" className="as-btn" onClick={onSave} disabled={saving}>{saving ? 'שומר…' : label}</button>
      <button type="button" className="as-btn ghost" onClick={onCancel}>ביטול</button>
      {children}
    </div>
  )
}

function Field({ label, value, onChange, type = 'text', options, rows, wide, ...rest }) {
  const props = { value: value ?? '', onChange: e => onChange(e.target.value), autoComplete: 'off', ...rest }
  return (
    <label className={`as-field${wide ? ' wide' : ''}`}>{label}
      {options ? <select {...props}>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
        : rows ? <textarea rows={rows} {...props} />
          : <input type={type} {...props} />}
    </label>
  )
}

function Check({ label, checked, onChange }) {
  return <label className="as-check"><input type="checkbox" checked={!!checked} onChange={e => onChange(e.target.checked)} />{label}</label>
}

function RemoveBtn({ onClick }) {
  return <button type="button" className="as-link danger" onClick={onClick}>הסרה</button>
}

function OwnBar({ partners }) {
  return (
    <span className="as-own" aria-hidden="true">
      {partners.map((p, i) => <i key={p.id || i} className={p.entity === 'external' ? 'ext' : ''} style={{ width: `${p.percentage * 100}%` }} />)}
    </span>
  )
}

// רשימת שורות בעריכה: החזר פונקציה שמעדכנת שדה בשורה i
const rowSetter = setRows => i => patch => setRows(r => r.map((x, j) => (j === i ? { ...x, ...patch } : x)))
const today = () => new Date().toISOString().split('T')[0]

function Lightbox({ url, onClose }) {
  useEffect(() => {
    function onKey(e) { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])
  return createPortal(
    <div className="as-light" onClick={onClose} role="dialog" aria-modal="true" aria-label="תמונה">
      <button type="button" onClick={onClose} autoFocus>סגירה</button>
      <img src={url} onClick={e => e.stopPropagation()} alt="" />
    </div>,
    document.body
  )
}

// ─── עובדות מרכזיות ───────────────────────────────────────────────────────────

function KeyFacts({ asset, partners, income, investments, childAssets, fx }) {
  const { total, implied } = assetValue(asset, partners, fx)
  const pct = internalPct(partners)
  const inside = partners.filter(p => INTERNAL.includes(p.entity))
  const active = income.filter(i => i.is_active)
  const all = active.reduce((t, i) => t + incomeMonthlyILS(i, fx), 0)
  const ours = entitiesMonthlyILS(income, partners, INTERNAL, fx)
  const ends = active.map(i => i.contract_end_date).filter(Boolean).sort()
  const foreign = asset.estimated_value && asset.estimated_value_currency && asset.estimated_value_currency !== 'ILS'
  const note = [
    foreign && fmtMoney(asset.estimated_value, asset.estimated_value_currency),
    implied && 'משוער לפי מחיר הרכישה',
    asset.estimated_value && asset.value_basis === 'cost' && 'לפי עלות',
  ].filter(Boolean).join(', ')
  const lastBalance = investments.map(i => i.balance_date).filter(Boolean).sort().pop()

  return (
    <dl className="as-facts">
      {pct > 0 && (
        <div className="as-fact ours">
          <dt>{total > 0 ? 'שווי החלק שלנו' : 'החלק שלנו'}</dt>
          <dd>
            <span className="as-num">{total > 0 ? fmtILS(total * pct) : fmtPct(pct)}</span>
            <span className="as-own"><i style={{ width: `${Math.min(pct, 1) * 100}%` }} /></span>
            <small>{inside.map(p => `${ENTITY_LABELS[p.entity]} ${fmtPct(p.percentage)}`).join(' | ')}</small>
          </dd>
        </div>
      )}
      {asset.asset_type !== 'income' && (total > 0 || !asset.parent_asset_id) && (
        <div className="as-fact">
          <dt>{asset.asset_type === 'investment' ? 'סך ההשקעות' : 'שווי מלא'}</dt>
          <dd><span className="as-num">{fmtILS(total)}</span>{note && <small>{note}</small>}{lastBalance && <small>יתרה ל-{fmtDate(lastBalance)}</small>}</dd>
        </div>
      )}
      {asset.asset_type !== 'investment' && (active.length > 0 || !childAssets.length) && (
        <div className="as-fact">
          <dt>הכנסה לחודש</dt>
          <dd>
            <span className="as-num">{all > 0 ? fmtILS(all) : 'אין'}</span>
            {all > 0 && Math.round(all) !== Math.round(ours) && <small>מתוכה שלנו {fmtILS(ours)}</small>}
          </dd>
        </div>
      )}
      {ends.length > 0 && (
        <div className="as-fact">
          <dt>{new Date(ends[0]) < new Date() ? 'חוזה שהסתיים' : 'החוזה הקרוב לסיום'}</dt>
          <dd><span className="as-num">{fmtDate(ends[0])}</span>{ends.length > 1 && <small>מתוך {ends.length} חוזים עם תאריך סיום</small>}</dd>
        </div>
      )}
      {asset.mortgage_balance > 0 && (
        <div className="as-fact">
          <dt>יתרת משכנתה</dt>
          <dd><span className="as-num">{fmtMoney(asset.mortgage_balance, asset.mortgage_currency || 'ILS')}</span>{asset.mortgage_balance_date && <small>נכון ל-{fmtDate(asset.mortgage_balance_date)}</small>}</dd>
        </div>
      )}
    </dl>
  )
}

// ─── תמונות הנכס ──────────────────────────────────────────────────────────────

function CoverImages({ asset, onSave, readOnly }) {
  const [urls,      setUrls]      = useState([])   // [{key, path, url}]
  const [editing,   setEditing]   = useState(false)
  const [uploading, setUploading] = useState(false)
  const [lightbox,  setLightbox]  = useState(null)
  const PATHS = COVER_KEYS

  useEffect(() => {
    let alive = true
    async function load() {
      const loaded = []
      for (const key of COVER_KEYS) {
        const path = asset[key]
        if (!path) continue
        const { data } = await supabase.storage.from('assets').createSignedUrl(path, 3600)
        if (data?.signedUrl) loaded.push({ key, path, url: data.signedUrl })
      }
      if (alive) setUrls(loaded)
    }
    load()
    return () => { alive = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [asset.cover_image_path, asset.cover_image_path2, asset.cover_image_path3])

  async function handleUpload(file) {
    if (!file) return
    const filled = PATHS.filter(k => asset[k])
    if (filled.length >= 3) return
    const nextKey = PATHS.find(k => !asset[k])
    setUploading(true)
    const ext  = file.name.split('.').pop().toLowerCase()
    const path = asset.id + '/cover_' + nextKey + '_' + Date.now() + '.' + ext
    const { error } = await supabase.storage.from('assets').upload(path, file)
    if (!error) {
      await supabase.from('assets').update({ [nextKey]: path }).eq('id', asset.id)
      const { data } = await supabase.storage.from('assets').createSignedUrl(path, 3600)
      if (data?.signedUrl) setUrls(u => [...u, { key: nextKey, path, url: data.signedUrl }])
      onSave({ [nextKey]: path })
    }
    setUploading(false)
  }

  async function removeImage(item) {
    await supabase.storage.from('assets').remove([item.path])
    await supabase.from('assets').update({ [item.key]: null }).eq('id', asset.id)
    setUrls(u => u.filter(x => x.key !== item.key))
    onSave({ [item.key]: null })
  }

  return (
    <>
      {urls.length > 0 && (
        <div className={`as-photos${urls.length === 1 ? ' single' : ''}`}>
          {urls.map(item => (
            <div key={item.key}>
              <button type="button" className={`as-photo${urls.length === 1 ? ' single' : ''}`} style={{ width: '100%' }} onClick={() => setLightbox(item.url)} aria-label="הגדלת התמונה">
                <img src={item.url} alt="" />
              </button>
              {editing && <RemoveBtn onClick={() => { if (window.confirm('למחוק את התמונה?')) removeImage(item) }} />}
            </div>
          ))}
        </div>
      )}
      {!readOnly && (
        <div className="as-actions" style={{ borderTop: 0, marginTop: 6, paddingTop: 0 }}>
          {editing && urls.length < 3 && (
            <label className="as-btn ghost small as-file-btn">{uploading ? 'מעלה…' : 'העלאת תמונה'}
              <input type="file" accept=".jpg,.jpeg,.png,.webp" disabled={uploading} onChange={e => handleUpload(e.target.files[0])} />
            </label>
          )}
          <button type="button" className="as-link" onClick={() => setEditing(e => !e)}>{editing ? 'סיום' : urls.length ? 'עריכת התמונות' : 'הוספת תמונה'}</button>
        </div>
      )}
      {lightbox && <Lightbox url={lightbox} onClose={() => setLightbox(null)} />}
    </>
  )
}

function MapEmbed({ asset }) {
  const addr = [asset.address_street, asset.address_city, asset.address_country].filter(Boolean).join(', ')
  if (!addr || asset.asset_type === 'equity' || isAbstract(asset)) return null
  return (
    <div className="as-map">
      <iframe title="מפה" src={`https://maps.google.com/maps?q=${encodeURIComponent(addr)}&output=embed&z=15`}
        loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
    </div>
  )
}

// הסיפור של הנכס: כל שורה פסקה, ופתיח קצר ("שכירות:") מודגש ככותרת
function Story({ text }) {
  const [open, setOpen] = useState(false)
  const paras = text.split(/\n+/).map(t => t.trim()).filter(Boolean)
  // מציגים פסקאות עד כ-700 תווים, והשאר נפתח בלחיצה
  const before = i => paras.slice(0, i).reduce((n, t) => n + t.length, 0)
  const head = paras.filter((t, i) => i === 0 || before(i) + t.length <= 700)
  const long = head.length < paras.length
  return (
    <div className="as-story">
      {(open ? paras : head).map((t, i) => {
        const m = t.match(/^([^:.,]{2,45}?)(:| —)\s/)
        return <p key={i}>{m ? <><b>{m[1]}{m[2]}</b> {t.slice(m[0].length)}</> : t}</p>
      })}
      {long && <button type="button" className="as-link" aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? 'הצגה מקוצרת' : 'המשך הקריאה'}</button>}
    </div>
  )
}

// ─── Section: General Info ────────────────────────────────────────────────────

const GENERAL_KEYS = ['name', 'address_street', 'address_city', 'address_country', 'asset_type', 'gush', 'helka', 'status', 'description', 'estimated_value']

function GeneralSection({ asset, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [form,    setForm]    = useState({})
  const [saving,  setSaving]  = useState(false)
  const [error,   setError]   = useState('')
  const set = key => v => setForm(f => ({ ...f, [key]: v }))

  function startEdit() {
    setForm({
      ...Object.fromEntries(GENERAL_KEYS.map(k => [k, asset[k]])),
      estimated_value_currency: asset.estimated_value_currency || 'ILS',
    })
    setError('')
    setEditing(true)
  }

  async function save() {
    setSaving(true)
    const values = { ...form, estimated_value: form.estimated_value === '' ? null : form.estimated_value }
    const { error: err } = await supabase.from('assets').update(values).eq('id', asset.id)
    setSaving(false)
    if (err) { console.error(err); return setError(SAVE_FAILED) }
    onSave(values)
    setEditing(false)
  }

  if (editing) return (
    <Card id="general" title="פרטי הנכס">
      <div className="as-form">
        <Field wide label="שם הנכס" value={form.name} onChange={set('name')} />
        <Field label="רחוב" value={form.address_street} onChange={set('address_street')} />
        <Field label="עיר" value={form.address_city} onChange={set('address_city')} />
        <Field label="מדינה" value={form.address_country} onChange={set('address_country')} />
        <Field label="סוג" value={form.asset_type} onChange={set('asset_type')} options={Object.entries(TYPE_LABELS)} />
        <Field label="סטטוס" value={form.status} onChange={set('status')} options={Object.entries(STATUS_LABELS)} />
        <Field label="גוש" value={form.gush} onChange={set('gush')} />
        <Field label="חלקה" value={form.helka} onChange={set('helka')} />
        <Field label="שווי מוערך" type="number" value={form.estimated_value} onChange={set('estimated_value')} />
        <Field label="מטבע השווי" value={form.estimated_value_currency} onChange={set('estimated_value_currency')} options={CURRENCY_OPTIONS} />
        <Field wide label="תיאור ורקע" rows={12} value={form.description} onChange={set('description')} />
      </div>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error} />
    </Card>
  )

  const address = [asset.address_street, asset.address_city, asset.address_country].filter(Boolean).join(', ')
  const facts = [
    ['סוג', TYPE_LABELS[asset.asset_type]],
    !isAbstract(asset) && ['כתובת', address],
    !isAbstract(asset) && asset.gush && ['גוש', asset.gush],
    !isAbstract(asset) && asset.helka && ['חלקה', asset.helka],
    asset.status !== 'active' && ['סטטוס', STATUS_LABELS[asset.status]],
    !isAbstract(asset) && asset.updated_at && ['עודכן', fmtDate(asset.updated_at)],
  ].filter(f => f && f[1])

  return (
    <Card id="general" title="פרטי הנכס" action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      <div className="as-over">
        <dl className="as-dl">{facts.map(([k, v]) => <div key={k} style={{ display: 'contents' }}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div>{!isAbstract(asset) && <CoverImages asset={asset} onSave={onSave} readOnly={readOnly} />}</div>
      </div>
      {asset.description && <Story text={asset.description} />}
      <MapEmbed asset={asset} />
    </Card>
  )
}

// ─── Section: Hierarchy (נכסי בת של חברת החזקות) ──────────────────────────────

function ChildrenSection({ items }) {
  return (
    <Card id="children" title="נכסים בבעלות החברה" count={items.length}>
      <ul className="as-files">
        {items.map(c => (
          <li key={c.id}>
            <Link to={`/assets/${c.id}`} className="as-hit" style={{ textDecoration: 'none' }}>
              <span><b>{c.name}</b>{c.address_city && <small>{c.address_city}</small>}</span>
              {c.status !== 'active' && <span className="as-tag">{STATUS_LABELS[c.status]}</span>}
            </Link>
          </li>
        ))}
      </ul>
      <p className="as-sub" style={{ marginTop: 12 }}>השווי והרכישות מנוהלים ברמת החברה, כדי שלא ייספרו פעמיים.</p>
    </Card>
  )
}

// ─── Section: Partners ────────────────────────────────────────────────────────

function PartnersSection({ assetId, partners, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const setRow = rowSetter(setRows)

  function startEdit() {
    setRows(partners.map(p => ({ ...p, pct: Math.round(p.percentage * 10000) / 100 })))
    setError('')
    setEditing(true)
  }

  async function save() {
    setSaving(true); setError('')
    await supabase.from('asset_partners').delete().eq('asset_id', assetId)
    // eslint-disable-next-line no-unused-vars
    const toInsert = rows.filter(r => parseFloat(r.pct) > 0).map(({ id, pct, ...r }) => ({
      ...r, asset_id: assetId, percentage: parseFloat(pct) / 100,
    }))
    if (toInsert.length > 0) {
      const { error: err } = await supabase.from('asset_partners').insert(toInsert)
      if (err) { console.error(err); setError(SAVE_FAILED); setSaving(false); return }
    }
    setSaving(false)
    onSave()
    setEditing(false)
  }

  if (editing) {
    const total = rows.reduce((s, r) => s + (parseFloat(r.pct) || 0), 0)
    const ok = Math.abs(total - 100) < 0.5
    return (
      <Card id="partners" title="שותפים">
        {rows.map((row, i) => (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="בעלים" value={row.entity} options={ENTITY_OPTIONS}
                onChange={v => setRow(i)({ entity: v, name: v !== 'external' ? '' : row.name })} />
              {row.entity === 'external' && <Field label="שם השותף" value={row.name} onChange={v => setRow(i)({ name: v })} />}
              <Field label="אחוז" type="number" min="0" max="100" step="0.01" value={row.pct} onChange={v => setRow(i)({ pct: v })} />
              <Field wide label="הערה" value={row.notes} onChange={v => setRow(i)({ notes: v })} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        ))}
        <button type="button" className="as-btn ghost small" onClick={() => setRows(r => [...r, { id: null, asset_id: assetId, entity: 'external', name: '', percentage: 0, pct: '', notes: '' }])}>הוספת שותף</button>
        <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error}>
          <span className={`as-tag${ok ? '' : ' late'}`}>
            סה"כ {total.toFixed(2)}%{!ok && total > 0 && (total < 100 ? `, חסרים ${(100 - total).toFixed(2)}%` : `, עודף של ${(total - 100).toFixed(2)}%`)}
          </span>
        </FormActions>
      </Card>
    )
  }

  // קודם החלק שלנו, ואז החיצוניים מהגדול לקטן
  const sorted = [...partners].sort((a, b) => (a.entity === 'external') - (b.entity === 'external') || b.percentage - a.percentage)
  const total = partners.reduce((s, p) => s + p.percentage, 0)
  return (
    <Card id="partners" title="שותפים" count={partners.length} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {partners.length === 0 ? <p className="as-none">עדיין לא הוגדרו בעלים לנכס.</p> : (
        <>
          <div className="as-bigbar"><OwnBar partners={sorted} /></div>
          <ul className="as-partners">
            {sorted.map((p, i) => (
              <li key={p.id || i} className={p.entity === 'external' ? '' : 'in'}>
                <i aria-hidden="true" />
                <span>{p.entity === 'external' ? (p.name || 'חיצוני') : <b>{ENTITY_LABELS[p.entity]}</b>}</span>
                <b>{fmtPct(p.percentage)}</b>
                {p.notes && <p>{p.notes}</p>}
              </li>
            ))}
          </ul>
          {Math.abs(total - 1) > 0.005 && <span className="as-tag late">סכום האחוזים הוא {fmtPct(total)}</span>}
        </>
      )}
    </Card>
  )
}

// ─── Section: Income ──────────────────────────────────────────────────────────

function Phone({ value }) { return value ? <a href={`tel:${value.replace(/[^\d+]/g, '')}`}><bdi dir="ltr">{value}</bdi></a> : null }
function Email({ value }) { return value ? <a href={`mailto:${value}`}><bdi dir="ltr">{value}</bdi></a> : null }

function TenantLine({ inc, partners, fx }) {
  const names = [inc.tenant_name, inc.tenant_name2].filter(Boolean).join(' ו')
  const monthly = incomeMonthlyILS(inc, fx)
  const lease = inc.is_active ? leaseState(inc.contract_end_date) : null
  const shares = partners.filter(p => INTERNAL.includes(p.entity))
    .map(p => ({ entity: p.entity, amount: entityIncomeILS(inc, partners, p.entity, fx) })).filter(s => s.amount > 0)
  const partial = internalPct(partners) < 0.9999 || shares.length > 1
  const dates = [
    inc.start_date && `מ-${fmtDate(inc.start_date)}`,
    !inc.is_active && inc.contract_end_date && `חוזה עד ${fmtDate(inc.contract_end_date)}`,
    !inc.is_active && (inc.vacated_date ? `עזב ב-${fmtDate(inc.vacated_date)}` : 'לא פעיל'),
  ].filter(Boolean).join(', ')
  const contact = (phone, email, name) => (phone || email) && (
    <p>{name && `${name}: `}<Phone value={phone} />{phone && email && ' | '}<Email value={email} /></p>
  )
  return (
    <div className={`as-line${inc.is_active ? '' : ' off'}`}>
      <div>
        <h3>{names || 'שוכר ללא שם'}</h3>
        {lease && <span className={`as-tag ${lease.tone}`}>{lease.text}</span>}
        {dates && <p>{dates}</p>}
        {contact(inc.tenant_phone, inc.tenant_email, inc.tenant_name2 && inc.tenant_name)}
        {contact(inc.tenant_phone2, inc.tenant_email2, inc.tenant_name2)}
      </div>
      <div className="as-amt">
        <b>{fmtMoney(inc.gross_amount || 0, inc.currency || 'ILS')}</b>
        <span>{FREQ_LABELS[inc.payment_frequency]}, {VAT_LABELS[inc.vat_type]}</span>
        {(inc.currency !== 'ILS' || inc.payment_frequency !== 'monthly') && <span>כ-{fmtILS(monthly)} לחודש</span>}
        {inc.is_active && partial && shares.map(s => <span key={s.entity} className="mine">{ENTITY_LABELS[s.entity]}: {fmtILS(s.amount)}</span>)}
      </div>
      {inc.notes && <p className="as-note">{inc.notes}</p>}
    </div>
  )
}

function IncomeSection({ assetId, income, partners, fx, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const [showPast, setShowPast] = useState(false)
  const setRow = rowSetter(setRows)

  function startEdit() { setRows(income.map(i => ({ ...i }))); setError(''); setEditing(true) }

  function addRow() {
    setRows(r => [...r, {
      id: null, asset_id: assetId,
      tenant_name:'', tenant_name2:'',
      tenant_phone:'', tenant_email:'',
      tenant_phone2:'', tenant_email2:'',
      gross_amount:0, vat_type:'none', currency:'ILS',
      payment_frequency:'monthly', start_date:'', contract_end_date:'',
      vacated_date:'', split_by_ownership: true, is_active: true, notes:'',
    }])
  }

  async function save() {
    setSaving(true); setError('')
    await supabase.from('asset_income').delete().eq('asset_id', assetId)
    // מסנן רק עמודות שקיימות ב-DB
    const ALLOWED = [
      'asset_id','tenant_name','tenant_name2',
      'tenant_phone','tenant_email','tenant_phone2','tenant_email2',
      'gross_amount','vat_type','currency','payment_frequency',
      'start_date','contract_end_date','vacated_date',
      'split_by_ownership','is_active','notes','income_kind',
    ]
    const toInsert = rows.map(r => {
      const row = { id: r.id || crypto.randomUUID() }   // מזהה קבוע, כדי שהחלוקות יישארו מחוברות
      // ריק → null, אבל false ו-0 נשמרים: split_by_ownership=false הוא בחירה, לא "ריק"
      ALLOWED.forEach(k => { if (k in r) row[k] = r[k] === '' || r[k] === undefined ? null : r[k] })
      row.asset_id = assetId
      return row
    })
    if (toInsert.length > 0) {
      const { error: err } = await supabase.from('asset_income').insert(toInsert)
      if (err) { console.error('income insert error:', err); setError(SAVE_FAILED); setSaving(false); return }
    }
    // מחיקת ההכנסות מוחקת גם את החלוקות המיוחדות שלהן (cascade) — מחזירים אותן
    const splits = rows.flatMap((r, i) => (r.splits || []).map(({ entity, partner_name, percentage, fixed_amount }) =>
      ({ income_id: toInsert[i].id, entity, partner_name, percentage, fixed_amount })))
    if (splits.length > 0) {
      const { error: err } = await supabase.from('asset_income_splits').insert(splits)
      if (err) { console.error('splits insert error:', err); setError(SAVE_FAILED); setSaving(false); return }
    }
    setSaving(false)
    onSave()
    setEditing(false)
  }

  if (editing) return (
    <Card id="income" title="הכנסות ושוכרים">
      {rows.map((row, i) => {
        const f = key => ({ value: row[key], onChange: v => setRow(i)({ [key]: v }) })
        return (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="שם השוכר" {...f('tenant_name')} />
              <Field label="שוכר נוסף" {...f('tenant_name2')} />
              <Field label="טלפון" type="tel" {...f('tenant_phone')} />
              <Field label="מייל" type="email" {...f('tenant_email')} />
              {row.tenant_name2 && <Field label={`טלפון של ${row.tenant_name2}`} type="tel" {...f('tenant_phone2')} />}
              {row.tenant_name2 && <Field label={`מייל של ${row.tenant_name2}`} type="email" {...f('tenant_email2')} />}
              <Field label="סכום" type="number" {...f('gross_amount')} />
              <Field label="מטבע" options={CURRENCY_OPTIONS} {...f('currency')} />
              <Field label={'מע"מ'} options={Object.entries(VAT_LABELS)} {...f('vat_type')} />
              <Field label="תדירות" options={FREQ_OPTIONS} {...f('payment_frequency')} />
              <Field label="תחילת חוזה" type="date" {...f('start_date')} />
              <Field label="סיום חוזה" type="date" {...f('contract_end_date')} />
              <Field label="תאריך עזיבה" type="date" value={row.vacated_date} onChange={v => setRow(i)({ vacated_date: v, is_active: v ? false : row.is_active })} />
              <Check label="שוכר פעיל" checked={row.is_active} onChange={v => setRow(i)({ is_active: v })} />
              <Field wide label="הערות" rows={3} {...f('notes')} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        )
      })}
      <button type="button" className="as-btn ghost small" onClick={addRow}>הוספת שוכר</button>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error} />
    </Card>
  )

  const active = income.filter(i => i.is_active)
  const past = income.filter(i => !i.is_active)
  const total = active.reduce((s, i) => s + incomeMonthlyILS(i, fx), 0)
  const shares = partners.filter(p => INTERNAL.includes(p.entity))
    .map(p => ({ entity: p.entity, amount: entitiesMonthlyILS(income, partners, [p.entity], fx) })).filter(s => s.amount > 0)
  return (
    <Card id="income" title="הכנסות ושוכרים" count={active.length} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {active.length === 0 && <p className="as-none">אין כרגע שוכר פעיל.</p>}
      {active.map((inc, i) => <TenantLine key={inc.id || i} inc={inc} partners={partners} fx={fx} />)}
      {active.length > 0 && (
        <div className="as-total">
          <div><span>סך ההכנסה לחודש, לפני מע"מ</span><b>{fmtILS(total)}</b></div>
          {(internalPct(partners) < 0.9999 || shares.length > 1) && shares.map(s => (
            <div key={s.entity} className="mine"><span>{ENTITY_LABELS[s.entity]}</span><b>{fmtILS(s.amount)}</b></div>
          ))}
        </div>
      )}
      {past.length > 0 && (
        <>
          <button type="button" className="as-link" style={{ marginTop: 12 }} aria-expanded={showPast} onClick={() => setShowPast(o => !o)}>
            {showPast ? 'הסתרת השוכרים הלא פעילים' : `הצגת ${countText(past.length, 'שוכר לא פעיל אחד', 'שוכרים לא פעילים')}`}
          </button>
          {showPast && past.map((inc, i) => <TenantLine key={inc.id || i} inc={inc} partners={partners} fx={fx} />)}
        </>
      )}
    </Card>
  )
}

// ─── Section: Purchases ───────────────────────────────────────────────────────

function PurchasesSection({ assetId, purchases, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const setRow = rowSetter(setRows)

  function startEdit() { setRows(purchases.map(p => ({ ...p }))); setError(''); setEditing(true) }

  async function save() {
    setSaving(true); setError('')
    await supabase.from('asset_purchases').delete().eq('asset_id', assetId)
    // eslint-disable-next-line no-unused-vars
    const toInsert = rows.map(({ id, ...r }) => ({ ...r, asset_id: assetId, purchase_date: r.purchase_date || null, amount: r.amount === '' ? null : r.amount }))
    const { error: err } = toInsert.length ? await supabase.from('asset_purchases').insert(toInsert) : {}
    setSaving(false)
    if (err) { console.error(err); return setError(SAVE_FAILED) }
    onSave(); setEditing(false)
  }

  if (editing) return (
    <Card id="purchases" title="רכישה">
      {rows.map((row, i) => {
        const f = key => ({ value: row[key], onChange: v => setRow(i)({ [key]: v }) })
        return (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="תאריך" type="date" {...f('purchase_date')} />
              <Field label="סכום" type="number" {...f('amount')} />
              <Field label="מטבע" options={CURRENCY_OPTIONS} {...f('currency')} />
              <Field label="ממי נרכש" {...f('from_whom')} />
              <Field wide label="הערות" rows={2} {...f('notes')} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        )
      })}
      <button type="button" className="as-btn ghost small" onClick={() => setRows(r => [...r, { id: null, purchase_date: '', amount: '', currency: 'ILS', from_whom: '', notes: '' }])}>הוספת רכישה</button>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error} />
    </Card>
  )

  return (
    <Card id="purchases" title="רכישה" count={purchases.length > 1 ? purchases.length : 0} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {purchases.length === 0 && <p className="as-none">לא נרשמו רכישות.</p>}
      {purchases.map((p, i) => (
        <div key={p.id || i} className="as-line">
          <div>
            <h3>{p.from_whom ? `נרכש מ${/^[֐-׿]/.test(p.from_whom) ? '' : '-'}${p.from_whom}` : 'רכישה'}</h3>
            {p.purchase_date && <p>{fmtDate(p.purchase_date)}</p>}
          </div>
          <div className="as-amt"><b>{p.amount ? fmtMoney(p.amount, p.currency || 'ILS') : '—'}</b></div>
          {p.notes && <p className="as-note">{p.notes}</p>}
        </div>
      ))}
    </Card>
  )
}

// ─── Section: Events ──────────────────────────────────────────────────────────

const EVENTS_SHOWN = 8

function EventsSection({ assetId, events, onSave }) {
  const [newText, setNewText] = useState('')
  const [newDate, setNewDate] = useState(today)
  const [adding, setAdding]   = useState(false)
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const [all, setAll]         = useState(false)

  async function addEvent() {
    if (!newText.trim()) return
    setSaving(true); setError('')
    const { error: err } = await supabase.from('asset_events').insert({
      asset_id: assetId, event_date: newDate, description: newText.trim()
    })
    setSaving(false)
    if (err) { console.error(err); return setError(SAVE_FAILED) }
    setNewText(''); onSave(); setAdding(false)
  }

  async function deleteEvent(ev) {
    if (!window.confirm(`למחוק את האירוע מ-${fmtDate(ev.event_date)}?`)) return
    await supabase.from('asset_events').delete().eq('id', ev.id)
    onSave()
  }

  const sorted = [...events].sort((a, b) => new Date(b.event_date) - new Date(a.event_date))
  const years = []
  sorted.slice(0, all ? undefined : EVENTS_SHOWN).forEach(ev => {
    const y = ev.event_date ? new Date(ev.event_date).getFullYear() : 'ללא תאריך'
    if (years.at(-1)?.y !== y) years.push({ y, items: [] })
    years.at(-1).items.push(ev)
  })

  return (
    <Card id="events" title="אירועים" count={events.length} action={!adding && <EditBtn onClick={() => setAdding(true)}>הוספת אירוע</EditBtn>}>
      {adding && (
        <div style={{ marginBottom: 20 }}>
          <div className="as-form">
            <Field label="תאריך" type="date" value={newDate} onChange={setNewDate} />
            <Field wide label="מה קרה" rows={3} value={newText} onChange={setNewText} />
          </div>
          <FormActions onSave={addEvent} onCancel={() => setAdding(false)} saving={saving} error={error} label="הוספה" />
        </div>
      )}
      {sorted.length === 0 && !adding && <p className="as-none">לא נרשמו אירועים.</p>}
      {years.map(({ y, items }) => (
        <div key={y} className="as-year">
          <h3>{y}</h3>
          <div>
            {items.map(ev => (
              <div key={ev.id} className="as-event">
                <time dateTime={ev.event_date}>{ev.event_date && new Date(ev.event_date).toLocaleDateString('he-IL', { day: 'numeric', month: 'short' })}</time>
                <p>{ev.description}</p>
                <button type="button" onClick={() => deleteEvent(ev)} aria-label={`מחיקת האירוע מ-${fmtDate(ev.event_date)}`} title="מחיקה">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" /></svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
      {sorted.length > EVENTS_SHOWN && (
        <button type="button" className="as-link" aria-expanded={all} onClick={() => setAll(a => !a)}>{all ? 'הצגת האחרונים בלבד' : `הצגת כל ${sorted.length} האירועים`}</button>
      )}
    </Card>
  )
}

// ─── Section: Contacts ────────────────────────────────────────────────────────

function ContactsSection({ assetId, contacts, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const setRow = rowSetter(setRows)

  function startEdit() { setRows(contacts.map(c => ({ ...c }))); setError(''); setEditing(true) }

  async function save() {
    setSaving(true); setError('')
    await supabase.from('contacts').delete().eq('asset_id', assetId)
    // eslint-disable-next-line no-unused-vars
    const toInsert = rows.map(({ id, ...r }) => ({ ...r, asset_id: assetId }))
    if (toInsert.length > 0) {
      const { error: err } = await supabase.from('contacts').insert(toInsert)
      if (err) { console.error(err); setError(SAVE_FAILED); setSaving(false); return }
    }
    setSaving(false)
    onSave(); setEditing(false)
  }

  if (editing) return (
    <Card id="contacts" title="אנשי קשר">
      {rows.map((row, i) => {
        const f = key => ({ value: row[key], onChange: v => setRow(i)({ [key]: v }) })
        return (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="שם" {...f('name')} />
              <Field label="תפקיד" {...f('role')} />
              <Field label="טלפון" type="tel" {...f('phone')} />
              <Field label="מייל" type="email" {...f('email')} />
              <Field wide label="הערות" rows={2} {...f('notes')} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        )
      })}
      <button type="button" className="as-btn ghost small" onClick={() => setRows(r => [...r, { id: null, name: '', role: '', phone: '', email: '', notes: '' }])}>הוספת איש קשר</button>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error} />
    </Card>
  )

  return (
    <Card id="contacts" title="אנשי קשר" count={contacts.length} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {contacts.length === 0 && <p className="as-none">אין אנשי קשר.</p>}
      <div className="as-people">
        {contacts.map((c, i) => (
          <div key={c.id || i} className="as-person">
            <h3>{c.name}</h3>
            {c.role && <p>{c.role}</p>}
            {(c.phone || c.email) && <div><Phone value={c.phone} /><Email value={c.email} /></div>}
            {c.notes && <p>{c.notes}</p>}
          </div>
        ))}
      </div>
    </Card>
  )
}

// ─── Section: Investments — תיק השקעות (asset_type === 'investment') ─────────

function InvestmentsSection({ assetId, investments, fx, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const setRow = rowSetter(setRows)

  function startEdit() {
    setRows(investments.map(inv => ({ ...inv, balance_date: inv.balance_date || today() })))
    setError('')
    setEditing(true)
  }

  async function save() {
    setSaving(true)
    await supabase.from('asset_investments').delete().eq('asset_id', assetId)
    const ALLOWED = ['asset_id','manager_name','amount','currency','balance_date','notes','sort_order']
    const toInsert = rows
      .filter(r => (r.manager_name || '').trim() && parseFloat(r.amount) > 0)
      .map((r, i) => {
        const row = { asset_id: assetId, sort_order: i }
        ALLOWED.forEach(k => {
          if (k === 'asset_id' || k === 'sort_order') return
          if (k === 'amount') row[k] = parseFloat(r[k]) || 0
          else if (k in r) row[k] = r[k] || null
        })
        return row
      })
    if (toInsert.length > 0) {
      const { error } = await supabase.from('asset_investments').insert(toInsert)
      if (error) { console.error('investments insert error:', error); setError(SAVE_FAILED); setSaving(false); return }
    }
    setSaving(false)
    onSave()
    setEditing(false)
  }

  if (editing) return (
    <Card id="investments" title="השקעות">
      {rows.map((row, i) => {
        const f = key => ({ value: row[key], onChange: v => setRow(i)({ [key]: v }) })
        return (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="הגוף המנהל" {...f('manager_name')} />
              <Field label="סכום" type="number" {...f('amount')} />
              <Field label="מטבע" options={CURRENCY_OPTIONS} {...f('currency')} />
              <Field label="תאריך היתרה" type="date" {...f('balance_date')} />
              <Field wide label="מידע נוסף (חשבון, יועץ, סוג השקעה)" rows={3} {...f('notes')} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        )
      })}
      <button type="button" className="as-btn ghost small" onClick={() => setRows(r => [...r, { id: null, asset_id: assetId, manager_name: '', amount: '', currency: 'ILS', balance_date: today(), notes: '', sort_order: r.length }])}>הוספת השקעה</button>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error}><span className="as-tag">סה"כ {fmtILS(sumILS(rows, fx))}</span></FormActions>
    </Card>
  )

  // החדש למעלה
  const sorted = [...investments].sort((a, b) => new Date(b.balance_date || 0) - new Date(a.balance_date || 0))
  return (
    <Card id="investments" title="השקעות" count={investments.length} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {investments.length === 0 && <p className="as-none">לא נרשמו השקעות.</p>}
      {sorted.map((inv, i) => (
        <div key={inv.id || i} className="as-line">
          <div>
            <h3>{inv.manager_name}</h3>
            {inv.balance_date && <p>יתרה ל-{fmtDate(inv.balance_date)}</p>}
          </div>
          <div className="as-amt">
            <b>{fmtMoney(inv.amount || 0, inv.currency || 'ILS')}</b>
            {inv.currency && inv.currency !== 'ILS' && <span>כ-{fmtILS(toILS(parseFloat(inv.amount) || 0, inv.currency, fx))}</span>}
          </div>
          {inv.notes && <p className="as-note">{inv.notes}</p>}
        </div>
      ))}
      {investments.length > 1 && <div className="as-total"><div><span>סך ההשקעות</span><b>{fmtILS(sumILS(investments, fx))}</b></div></div>}
    </Card>
  )
}

// ─── Section: Fixed Income — קצבאות ופנסיות (asset_type === 'income') ─────────
// אותה טבלה asset_income כמו השכירויות, עם income_kind ובלי מע"מ ו-splits.

function FixedIncomeSection({ assetId, income, fx, onSave, readOnly }) {
  const [editing, setEditing] = useState(false)
  const [rows, setRows]       = useState([])
  const [saving, setSaving]   = useState(false)
  const [error, setError]     = useState('')
  const setRow = rowSetter(setRows)

  function startEdit() { setRows(income.map(inc => ({ ...inc }))); setError(''); setEditing(true) }

  function addRow() {
    setRows(r => [...r, {
      id: null, asset_id: assetId, tenant_name: '', income_kind: 'national_insurance',
      gross_amount: '', currency: 'ILS', payment_frequency: 'monthly', vat_type: 'none',
      split_by_ownership: true, is_active: true, start_date: null, contract_end_date: null, notes: '',
    }])
  }

  async function save() {
    setSaving(true)
    // קודם — מחק splits של רשומות שהולכות להימחק (FK)
    const existingIds = income.map(i => i.id).filter(Boolean)
    if (existingIds.length > 0) {
      await supabase.from('asset_income_splits').delete().in('income_id', existingIds)
    }
    await supabase.from('asset_income').delete().eq('asset_id', assetId)

    const ALLOWED = [
      'asset_id','tenant_name','income_kind','gross_amount','currency',
      'payment_frequency','vat_type','split_by_ownership','is_active',
      'start_date','contract_end_date','notes',
    ]
    const toInsert = rows
      .filter(r => parseFloat(r.gross_amount) > 0)
      .map(r => {
        const row = { asset_id: assetId }
        ALLOWED.forEach(k => {
          if (k === 'asset_id') return
          if (k === 'gross_amount') row[k] = parseFloat(r[k]) || 0
          else if (k === 'split_by_ownership' || k === 'is_active') row[k] = !!r[k]
          else if (k in r) row[k] = r[k] === '' ? null : r[k]
        })
        // ברירות מחדל הגנתיות לעמודות שעלולות להיות NOT NULL
        if (!row.tenant_name)       row.tenant_name       = INCOME_KIND_LABELS[row.income_kind] || 'הכנסה'
        if (!row.currency)          row.currency          = 'ILS'
        if (!row.payment_frequency) row.payment_frequency = 'monthly'
        if (!row.vat_type)          row.vat_type          = 'none'
        return row
      })
    if (toInsert.length > 0) {
      const { error } = await supabase.from('asset_income').insert(toInsert)
      if (error) {
        console.error('fixed income insert error:', error)
        setError(SAVE_FAILED)
        setSaving(false)
        return
      }
    }
    setSaving(false)
    onSave()
    setEditing(false)
  }

  const totalOf = list => list.filter(i => i.is_active).reduce((s, i) => s + incomeMonthlyILS(i, fx), 0)

  if (editing) return (
    <Card id="fixed" title="הכנסות קבועות">
      {rows.map((row, i) => {
        const f = key => ({ value: row[key], onChange: v => setRow(i)({ [key]: v }) })
        return (
          <div key={i} className="as-rowbox">
            <div className="as-form">
              <Field label="מקור ההכנסה" {...f('tenant_name')} />
              <Field label="סוג" options={INCOME_KINDS} value={row.income_kind || 'other'} onChange={v => setRow(i)({ income_kind: v })} />
              <Field label="סכום" type="number" {...f('gross_amount')} />
              <Field label="מטבע" options={CURRENCY_OPTIONS} value={row.currency || 'ILS'} onChange={v => setRow(i)({ currency: v })} />
              <Field label="תדירות" options={FREQ_OPTIONS} value={row.payment_frequency || 'monthly'} onChange={v => setRow(i)({ payment_frequency: v })} />
              <Field label="תחילה" type="date" value={row.start_date} onChange={v => setRow(i)({ start_date: v || null })} />
              <Field label="סיום, אם הסתיים" type="date" value={row.contract_end_date} onChange={v => setRow(i)({ contract_end_date: v || null })} />
              <Check label="הכנסה פעילה" checked={row.is_active} onChange={v => setRow(i)({ is_active: v })} />
              <Field wide label="הערות" rows={2} {...f('notes')} />
            </div>
            <RemoveBtn onClick={() => setRows(r => r.filter((_, j) => j !== i))} />
          </div>
        )
      })}
      <button type="button" className="as-btn ghost small" onClick={addRow}>הוספת הכנסה</button>
      <FormActions onSave={save} onCancel={() => setEditing(false)} saving={saving} error={error}><span className="as-tag">{fmtILS(totalOf(rows))} לחודש</span></FormActions>
    </Card>
  )

  // פעילות קודם, ואז לפי סכום יורד
  const sorted = [...income].sort((a, b) => (b.is_active ? 1 : 0) - (a.is_active ? 1 : 0) || (parseFloat(b.gross_amount) || 0) - (parseFloat(a.gross_amount) || 0))
  return (
    <Card id="fixed" title="הכנסות קבועות" count={income.length} action={<EditBtn onClick={startEdit} hidden={readOnly} />}>
      {income.length === 0 && <p className="as-none">לא נרשמו הכנסות.</p>}
      {sorted.map((inc, i) => {
        const kind = INCOME_KIND_LABELS[inc.income_kind]
        const meta = [
          inc.tenant_name && kind,
          inc.start_date && `מ-${fmtDate(inc.start_date)}`,
          inc.contract_end_date && `עד ${fmtDate(inc.contract_end_date)}`,
          !inc.is_active && 'לא פעיל',
        ].filter(Boolean).join(', ')
        return (
          <div key={inc.id || i} className={`as-line${inc.is_active ? '' : ' off'}`}>
            <div><h3>{inc.tenant_name || kind || 'הכנסה'}</h3>{meta && <p>{meta}</p>}</div>
            <div className="as-amt">
              <b>{fmtMoney(inc.gross_amount || 0, inc.currency || 'ILS')}</b>
              <span>{FREQ_LABELS[inc.payment_frequency] || 'לחודש'}</span>
              {(inc.currency !== 'ILS' || (inc.payment_frequency || 'monthly') !== 'monthly') && <span>כ-{fmtILS(incomeMonthlyILS(inc, fx))} לחודש</span>}
            </div>
            {inc.notes && <p className="as-note">{inc.notes}</p>}
          </div>
        )
      })}
      {income.length > 0 && <div className="as-total"><div><span>סך ההכנסה לחודש</span><b>{fmtILS(totalOf(income))}</b></div></div>}
    </Card>
  )
}

// ─── Section: Files ───────────────────────────────────────────────────────────

function FileThumb({ file }) {
  const [url, setUrl] = useState(file.external_url || null)
  useEffect(() => {
    if (file.external_url || file.file_type !== 'image') return
    let alive = true
    supabase.storage.from('assets').createSignedUrl(file.storage_path, 3600)
      .then(({ data }) => { if (alive) setUrl(data?.signedUrl) })
    return () => { alive = false }
  }, [file.storage_path, file.external_url, file.file_type])
  return (
    <span className="as-thumb" aria-hidden="true">
      {file.file_type === 'image' && url ? <img src={url} alt="" loading="lazy" /> : (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" /></svg>
      )}
    </span>
  )
}

function FilesSection({ assetId, files, onSave, readOnly }) {
  const [editing,     setEditing]     = useState(false)
  const [uploading,   setUploading]   = useState(false)
  const [lightbox,    setLightbox]    = useState(null)
  const [dragOver,    setDragOver]    = useState(false)
  const [showUrlInput,setShowUrlInput]= useState(false)
  const [urlInput,    setUrlInput]    = useState('')
  const [urlCaption,  setUrlCaption]  = useState('')
  const [urlType,     setUrlType]     = useState('other')
  const [savingUrl,   setSavingUrl]   = useState(false)
  const [editName,    setEditName]    = useState(null)  // { id, value }

  async function getUrl(file) {
    if (file.external_url) return file.external_url
    const { data } = await supabase.storage.from('assets').createSignedUrl(file.storage_path, 3600)
    return data?.signedUrl
  }

  async function openFile(file) {
    const url = await getUrl(file)
    if (!url) return
    if (file.file_type === 'image') setLightbox(url)
    else window.open(url, '_blank')
  }

  async function uploadFiles(fileList) {
    if (!fileList?.length) return
    setUploading(true)
    for (const file of Array.from(fileList)) {
      const ext      = file.name.split('.').pop().toLowerCase()
      const path     = assetId + '/' + Date.now() + '_' + Math.random().toString(36).slice(2) + '.' + ext
      const isImage  = IMAGE_TYPES.includes(file.type)
      const fileType = isImage ? 'image' : ext === 'pdf' ? 'contract' : 'other'
      const { error: upErr } = await supabase.storage.from('assets').upload(path, file)
      if (upErr) { console.error(upErr); continue }
      await supabase.from('asset_files').insert({
        asset_id: assetId, storage_path: path, external_url: null,
        file_type: fileType, caption: file.name.replace(/\.[^.]+$/, ''),
        sort_order: files.length,
      })
    }
    setUploading(false)
    onSave()
  }

  async function deleteFile(file) {
    if (!window.confirm('למחוק קובץ זה?')) return
    if (!file.external_url && file.storage_path) {
      await supabase.storage.from('assets').remove([file.storage_path])
    }
    await supabase.from('asset_files').delete().eq('id', file.id)
    onSave()
  }

  async function saveName(id, value) {
    await supabase.from('asset_files').update({ caption: value }).eq('id', id)
    setEditName(null)
    onSave()
  }

  async function saveExternalUrl() {
    if (!urlInput.trim()) return
    setSavingUrl(true)
    const isImg = /\.(jpg|jpeg|png|webp|gif)(\?|$)/i.test(urlInput)
    await supabase.from('asset_files').insert({
      asset_id: assetId, storage_path: '', external_url: urlInput.trim(),
      file_type: isImg ? 'image' : urlType,
      caption: urlCaption.trim() || urlInput.split('/').pop().split('?')[0],
      sort_order: files.length,
    })
    setSavingUrl(false)
    setUrlInput(''); setUrlCaption(''); setShowUrlInput(false)
    onSave()
  }

  const fileName = f => f.caption || f.storage_path?.split('/').pop() || f.external_url
  const sorted = [...files].sort((a, b) => (a.file_type === 'image') - (b.file_type === 'image'))

  return (
    <Card id="files" title="קבצים" count={files.length}
      action={<EditBtn onClick={() => { setEditing(e => !e); setShowUrlInput(false); setEditName(null) }} hidden={readOnly}>{editing ? 'סיום' : 'עריכה'}</EditBtn>}>
      {lightbox && <Lightbox url={lightbox} onClose={() => setLightbox(null)} />}
      {editing && (
        <>
          <div className={`as-drop${dragOver ? ' over' : ''}`}
            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
            onDragLeave={() => setDragOver(false)}
            onDrop={e => { e.preventDefault(); setDragOver(false); uploadFiles(e.dataTransfer.files) }}>
            <p style={{ marginBottom: 12 }}>גררו לכאן קבצים, או:</p>
            <label className="as-btn small as-file-btn">{uploading ? 'מעלה…' : 'בחירת קבצים'}
              <input type="file" multiple accept={ACCEPTED} disabled={uploading} onChange={e => uploadFiles(e.target.files)} />
            </label>{' '}
            <button type="button" className="as-btn ghost small" onClick={() => { setShowUrlInput(u => !u); setUrlInput(''); setUrlCaption('') }}>הוספת קישור</button>
          </div>
          {showUrlInput && (
            <div style={{ marginBottom: 20 }}>
              <div className="as-form">
                <Field wide label="כתובת הקישור" type="url" value={urlInput} onChange={setUrlInput} placeholder="https://…" dir="ltr" />
                <Field label="שם" value={urlCaption} onChange={setUrlCaption} />
                <Field label="סוג" value={urlType} onChange={setUrlType} options={FILE_TYPES} />
              </div>
              <FormActions onSave={saveExternalUrl} onCancel={() => setShowUrlInput(false)} saving={savingUrl} label="הוספה" />
            </div>
          )}
        </>
      )}
      {files.length === 0 && <p className="as-none">אין קבצים.</p>}
      <ul className="as-files">
        {sorted.map(f => (
          <li key={f.id}>
            {editName?.id === f.id ? (
              <form className="as-hit" onSubmit={e => { e.preventDefault(); saveName(f.id, editName.value) }}>
                <FileThumb file={f} />
                <label className="as-field" style={{ flex: 1 }}>שם הקובץ
                  <input autoFocus value={editName.value} onChange={e => setEditName(n => ({ ...n, value: e.target.value }))} />
                </label>
                <button type="submit" className="as-btn small">שמירה</button>
              </form>
            ) : (
              <button type="button" className="as-hit" onClick={() => openFile(f)}>
                <FileThumb file={f} />
                <span style={{ minWidth: 0 }}><b>{fileName(f)}</b><small>{f.external_url ? 'קישור' : FILE_TYPE_LABELS[f.file_type]}</small></span>
              </button>
            )}
            {editing && editName?.id !== f.id && (
              <>
                <button type="button" className="as-link" onClick={() => setEditName({ id: f.id, value: f.caption || '' })}>שינוי שם</button>
                <button type="button" className="as-link danger" onClick={() => deleteFile(f)}>מחיקה</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </Card>
  )
}

// ─── תפריט חלקים צמוד ─────────────────────────────────────────────────────────

function Toc({ items }) {
  const [current, setCurrent] = useState(items[0]?.id)
  const navRef = useRef(null)
  const ids = items.map(i => i.id).join()

  useEffect(() => {
    const els = ids.split(',').map(id => document.getElementById(`sec-${id}`)).filter(Boolean)
    const onScroll = () => {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      const passed = els.filter(el => el.getBoundingClientRect().top < 160)
      setCurrent((atEnd ? els.at(-1) : passed.at(-1) || els[0])?.id.slice(4))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [ids])

  // בטלפון התפריט נגלל לרוחב — שומרים את החלק הנוכחי גלוי
  useEffect(() => {
    const nav = navRef.current
    const btn = nav?.querySelector('[aria-current="true"]')
    if (btn && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: btn.offsetLeft + btn.offsetWidth / 2 - nav.clientWidth / 2, behavior: 'smooth' })
  }, [current])

  return (
    <nav className="as-toc" ref={navRef} aria-label="חלקי העמוד">
      {items.map(i => (
        <button key={i.id} type="button" aria-current={current === i.id}
          onClick={() => document.getElementById(`sec-${i.id}`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })}>
          {i.label}{i.count > 0 && <span>{i.count}</span>}
        </button>
      ))}
    </nav>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function AssetDetail({ session }) {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const { fx }    = useFxRates()
  const isRoi     = (session?.user?.email || '') === 'roy@barons.co.il'

  const [rawAsset,  setAsset]     = useState(null)
  const [partners,  setPartners]  = useState([])
  const [income,    setIncome]    = useState([])
  const [purchases, setPurchases] = useState([])
  const [events,    setEvents]    = useState([])
  const [contacts,  setContacts]  = useState([])
  const [files,     setFiles]     = useState([])
  const [investments, setInvestments] = useState([])
  const [parentAsset,   setParentAsset]   = useState(null)
  const [childAssets,   setChildAssets]   = useState([])
  const [loading,   setLoading]   = useState(true)

  // המרה לשקלים כנגזרת — מתעדכנת לבד ברגע שהשערים החיים מגיעים
  const asset = useMemo(() => rawAsset && {
    ...rawAsset,
    _totalPurchasesILS:   sumILS(rawAsset._purchasesRaw, fx),
    _totalInvestmentsILS: sumILS(rawAsset._investmentsRaw, fx),
  }, [rawAsset, fx])

  async function load() {
    // אם זה /assets/new — צור נכס ריק וניווט אליו (replace)
    if (id === 'new') {
      const { data: created, error: createErr } = await supabase
        .from('assets')
        .insert({
          name: 'נכס חדש',
          asset_type: 'residential',
          status: 'active',
          address_country: 'ישראל',
        })
        .select()
        .single()
      if (createErr || !created) {
        console.error('Failed to create asset:', createErr)
        navigate('/assets')
        return
      }
      navigate(`/assets/${created.id}`, { replace: true })
      return
    }

    const [
      { data: a },
      { data: p },
      { data: inc },
      { data: pur },
      { data: ev },
      { data: con },
      { data: fil },
      { data: invs },
    ] = await Promise.all([
      supabase.from('assets').select('*').eq('id', id).single(),
      supabase.from('asset_partners').select('*').eq('asset_id', id),
      supabase.from('asset_income').select('*, splits:asset_income_splits(*)').eq('asset_id', id),
      supabase.from('asset_purchases').select('*').eq('asset_id', id).order('purchase_date'),
      supabase.from('asset_events').select('*').eq('asset_id', id).order('event_date', { ascending: false }),
      supabase.from('contacts').select('*').eq('asset_id', id),
      supabase.from('asset_files').select('*').eq('asset_id', id).order('sort_order'),
      supabase.from('asset_investments').select('*').eq('asset_id', id).order('sort_order'),
    ])

    // ─── היררכיה: נכסי בת של הנכס הנוכחי, ונכס האם אם קיים ────────────────
    // נעטף ב-try כדי שהעמוד ימשיך לעבוד גם אם עמודת parent_asset_id
    // עדיין לא הורצה בסביבה כלשהי.
    try {
      const { data: kids } = await supabase
        .from('assets')
        .select('id, name, address_city, address_country, status, asset_type')
        .eq('parent_asset_id', id)
        .order('name')
      setChildAssets(kids || [])

      if (a?.parent_asset_id) {
        const { data: par } = await supabase
          .from('assets')
          .select('id, name, address_city, address_country, status, asset_type')
          .eq('id', a.parent_asset_id)
          .single()
        setParentAsset(par || null)
      } else {
        setParentAsset(null)
      }
    } catch (hierErr) {
      console.warn('hierarchy fetch skipped:', hierErr)
      setChildAssets([]); setParentAsset(null)
    }

    const purData  = pur || []
    const prtData  = p   || []
    // ⚠️ לא ממירים לשקלים כאן — load() רץ לפני ש-useFxRates מחזיר שערים חיים.
    // שומרים את השורות הגולמיות, וההמרה נעשית ב-useMemo שתלוי ב-fx.
    const investData = invs || []
    setAsset(a && {
      ...a,
      _purchasesRaw:        purData.map(pu  => ({ amount: pu.amount,  currency: pu.currency })),
      _investmentsRaw:      investData.map(iv => ({ amount: iv.amount, currency: iv.currency })),
    })
    setPartners(prtData); setIncome(inc || [])
    setPurchases(purData); setEvents(ev || []); setContacts(con || []); setFiles(fil || [])
    setInvestments(investData)
    // בדיקת הרשאה לרועי — רק נכסים עם erez_roi
    if (isRoi) {
      const hasAccess = (p || []).some(pt =>
        pt.entity === 'erez_roi' ||
        ((p || []).some(x => x.entity === 'erez') && (p || []).some(x => x.entity === 'roi'))
      )
      if (!hasAccess) { navigate('/assets'); return }
    }
    setLoading(false)
  }

  // eslint-disable-next-line react-hooks/exhaustive-deps, react-hooks/set-state-in-effect
  useEffect(() => { window.scrollTo(0, 0); load() }, [id])

  // מעבר בין נכסים: הנכס הקודם עדיין ב-state עד שהחדש נטען
  const ready = !loading && asset?.id === id

  if (!ready) return (
    <div className="as">
      <style>{ASSETS_CSS}</style>
      <BaronsHeader breadcrumbs={[{ label: 'נכסים', path: '/assets' }]} />
      <main className="as-in">
        {loading || asset ? <div className="as-skel" aria-label="טוען">{[0, 1, 2, 3].map(i => <i key={i} />)}</div> : (
          <div className="as-table as-empty"><p>הנכס לא נמצא. ייתכן שנמחק.</p><Link to="/assets" className="as-btn">לכל הנכסים</Link></div>
        )}
      </main>
    </div>
  )

  const shared = { assetId: id, onSave: load, readOnly: isRoi }
  const kind = asset.asset_type
  const place = isAbstract(asset) ? '' : [asset.address_street, asset.address_city, asset.address_country !== 'ישראל' && asset.address_country].filter(Boolean).join(', ')
  const toc = [
    { id: 'general', label: 'פרטי הנכס' },
    childAssets.length > 0 && { id: 'children', label: 'נכסי החברה', count: childAssets.length },
    kind === 'investment' && { id: 'investments', label: 'השקעות', count: investments.length },
    kind === 'income' && { id: 'fixed', label: 'הכנסות קבועות', count: income.length },
    !isAbstract(asset) && { id: 'income', label: 'שוכרים', count: income.filter(i => i.is_active).length },
    !isAbstract(asset) && { id: 'purchases', label: 'רכישה', count: purchases.length },
    { id: 'partners', label: 'שותפים', count: partners.length },
    { id: 'events', label: 'אירועים', count: events.length },
    { id: 'contacts', label: 'אנשי קשר', count: contacts.length },
    { id: 'files', label: 'קבצים', count: files.length },
  ].filter(Boolean)

  return (
    <div className="as">
      <style>{ASSETS_CSS}</style>
      <BaronsHeader
        breadcrumbs={[
          { label: 'נכסים', path: '/assets' },
          ...(parentAsset ? [{ label: parentAsset.name, path: `/assets/${parentAsset.id}` }] : []),
          { label: asset.name },
        ]}
      />
      <main className="as-in">
        {parentAsset
          ? <Link to={`/assets/${parentAsset.id}`} className="as-back">מוחזק דרך {parentAsset.name}</Link>
          : <Link to="/assets" className="as-back">לכל הנכסים</Link>}
        <div className="as-title">
          <h1>{asset.name}</h1>
          {asset.status !== 'active' && <span className="as-tag">{STATUS_LABELS[asset.status]}</span>}
        </div>
        <p className="as-sub">{[TYPE_LABELS[kind], place].filter(Boolean).join(', ')}</p>

        <KeyFacts asset={asset} partners={partners} income={income} investments={investments} childAssets={childAssets} fx={fx} />

        <div className="as-body" key={id}>
          <Toc items={toc} />
          <div>
            <GeneralSection asset={asset} onSave={d => setAsset(a => ({ ...a, ...d }))} readOnly={isRoi} />
            {childAssets.length > 0 && <ChildrenSection items={childAssets} />}
            {kind === 'investment' ? <InvestmentsSection {...shared} investments={investments} fx={fx} />
              : kind === 'income' ? <FixedIncomeSection {...shared} income={income} fx={fx} />
                : (
                  <>
                    <IncomeSection {...shared} income={income} partners={partners} fx={fx} />
                    <PurchasesSection {...shared} purchases={purchases} />
                  </>
                )}
            <PartnersSection {...shared} partners={partners} />
            <EventsSection {...shared} events={events} />
            <ContactsSection {...shared} contacts={contacts} />
            <FilesSection {...shared} files={files} />
          </div>
        </div>
      </main>
    </div>
  )
}
