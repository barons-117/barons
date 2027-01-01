import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import BaronsHeader from './BaronsHeader'
import { supabase } from '../lib/supabase'
import { useFxRates } from '../lib/useFxRates'
import { ASSETS_CSS } from '../lib/assetsTheme'
import {
  INTERNAL, ENTITY_LABELS, TYPE_LABELS, STATUS_LABELS,
  sumILS, entitiesMonthlyILS, pctOf, assetValue,
  fmtILS, fmtMoney, fmtPct, fmtDate, countText,
} from '../lib/assetMath'

// ─── בעלים ────────────────────────────────────────────────────────────────────

const OWNERS = [
  {
    key: 'erez_only', label: 'ארז', entities: ['erez'],
    // רק erez, בלי roi ובלי erez_roi
    match: e => e.includes('erez') && !e.includes('roi') && !e.includes('erez_roi'),
  },
  {
    key: 'erez_roi', label: 'ארז ורועי', entities: ['erez', 'roi', 'erez_roi'],
    match: e => e.includes('erez_roi') || (e.includes('erez') && e.includes('roi')),
  },
  { key: 'reuven_private', label: 'ראובן ברון, פרטי', entities: ['reuven_private'], match: e => e.includes('reuven_private') },
  { key: 'reuven_company', label: 'ראובן ברון פיתוח וניהול', entities: ['reuven_company'], match: e => e.includes('reuven_company') },
]
const owns = (owner, partners) => owner.match((partners || []).map(p => p.entity))

const STATUS_TABS = [['active', 'פעיל'], ['archived', 'ארכיון'], ['sold', 'נמכרו'], ['all', 'הכול']]

const nAssets = n => countText(n, 'נכס אחד', 'נכסים')

// ─── שורת נכס ─────────────────────────────────────────────────────────────────

function AssetRow({ asset, partners, income, owner, fx }) {
  const isInvestment = asset.asset_type === 'investment'
  const isIncome = asset.asset_type === 'income'
  const pct = pctOf(partners, owner.entities)
  const monthly = entitiesMonthlyILS(income, partners, owner.entities, fx)
  const { total, implied } = assetValue(asset, partners, fx)
  const inside = partners.filter(p => INTERNAL.includes(p.entity))

  const meta = [TYPE_LABELS[asset.asset_type]]
  if (isInvestment) {
    if (asset._investmentCount) meta.push(countText(asset._investmentCount, 'השקעה אחת', 'השקעות'))
    if (asset._lastBalanceDate) meta.push(`יתרה ל-${fmtDate(asset._lastBalanceDate)}`)
  } else if (isIncome) {
    if (asset._activeIncomeCount) meta.push(countText(asset._activeIncomeCount, 'מקור אחד', 'מקורות'))
  } else if (asset.address_city) {
    meta.push(asset.address_city)
  }

  return (
    <Link to={`/assets/${asset.id}`} className="as-row">
      <span className="as-row-main">
        <span className="as-row-name">{asset.name}</span>
        <span className="as-row-meta">{meta.filter(Boolean).join(', ')}</span>
        {asset.status !== 'active' && <span className="as-tag">{STATUS_LABELS[asset.status]}</span>}
      </span>
      <span className="as-cell own">
        <span className="as-cell-label">בעלות</span>
        <b>{fmtPct(pct)}</b>
        <span className="as-own"><i style={{ width: `${Math.min(pct, 1) * 100}%` }} /></span>
        {inside.length > 1 && <span>{inside.map(p => `${ENTITY_LABELS[p.entity]} ${fmtPct(p.percentage)}`).join(' | ')}</span>}
      </span>
      <span className="as-cell">
        <span className="as-cell-label">הכנסה לחודש</span>
        <b>{monthly > 0 ? fmtILS(monthly) : isInvestment ? '—' : 'אין'}</b>
      </span>
      <span className="as-cell">
        <span className="as-cell-label">שווי החלק</span>
        <b>{fmtILS(total * pct)}</b>
        {total > 0 && pct > 0 && pct < 0.9999 && <span>מתוך {fmtILS(total)}</span>}
        {asset.estimated_value && !isInvestment && asset.estimated_value_currency && asset.estimated_value_currency !== 'ILS' &&
          <span>{fmtMoney(asset.estimated_value, asset.estimated_value_currency)}</span>}
        {implied && <span>משוער לפי הרכישה</span>}
      </span>
    </Link>
  )
}

// ─── נכס עם נכסי הבת שתחתיו ───────────────────────────────────────────────────

function AssetItem({ asset, kids, forceOpen, rowProps }) {
  const [open, setOpen] = useState(false)
  const shown = open || forceOpen
  const { owner, fx, allPartners, allIncome } = rowProps
  const row = a => <AssetRow key={a.id} asset={a} owner={owner} fx={fx} partners={allPartners[a.id] || []} income={allIncome[a.id] || []} />
  const kidsIncome = kids.reduce((t, k) => t + entitiesMonthlyILS(allIncome[k.id] || [], allPartners[k.id] || [], owner.entities, fx), 0)

  return (
    <div className="as-item">
      {row(asset)}
      {kids.length > 0 && (
        <>
          <button type="button" className="as-kids-btn" aria-expanded={shown} onClick={() => setOpen(o => !o)} disabled={forceOpen}>
            <svg className="as-chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M10 3 5 8l5 5" /></svg>
            <span>
              {kids.length === 1 ? 'נכס אחד שמוחזק דרך החברה' : `${kids.length} נכסים שמוחזקים דרך החברה`}
              {kidsIncome > 0 && `, הכנסה לחודש ${fmtILS(kidsIncome)}`}
            </span>
          </button>
          {shown && <div className="as-kids">{kids.map(row)}</div>}
        </>
      )}
    </div>
  )
}

function OwnerSection({ owner, assets, filtering, ...rowProps }) {
  if (!assets.length) return null
  // נכס בת מקונן רק אם נכס האם עבר את הסינון; אחרת הוא מוצג לבדו
  const ids = new Set(assets.map(a => a.id))
  const isKid = a => a.parent_asset_id && ids.has(a.parent_asset_id)
  return (
    <section className="as-sec" aria-label={owner.label}>
      <div className="as-sec-head">
        <h2>{owner.label}</h2>
        <span className="as-sub">{nAssets(assets.length)}</span>
      </div>
      <div className="as-table">
        <div className="as-cols" aria-hidden="true"><span>נכס</span><span>בעלות</span><span>הכנסה לחודש</span><span>שווי החלק</span></div>
        {assets.filter(a => !isKid(a)).map(a => (
          <AssetItem key={a.id} asset={a} kids={assets.filter(k => k.parent_asset_id === a.id)} forceOpen={filtering} rowProps={{ owner, ...rowProps }} />
        ))}
      </div>
    </section>
  )
}

function FxNote({ fx, date, live }) {
  const rates = [['USD', '$1'], ['EUR', '€1'], ['GBP', '£1']].filter(([c]) => fx[c]).map(([c, l]) => `${l} = ₪${fx[c].toFixed(2)}`)
  if (fx.HUF) rates.push(`100 HUF = ₪${(fx.HUF * 100).toFixed(2)}`)
  return (
    <p className={`as-fx${live ? '' : ' off'}`}>
      {live ? `שערי המרה${date ? ` מ-${fmtDate(date)}` : ''}: `
        : date ? `לא הצלחנו למשוך שערים עדכניים. החישוב לפי השער האחרון שנמשך, מ-${fmtDate(date)}: `
          : 'לא הצלחנו למשוך שערים עדכניים. החישוב לפי שערי גיבוי: '}
      {rates.map((r, i) => <span key={r}>{i > 0 && ' | '}<bdi dir="ltr">{r}</bdi></span>)}
    </p>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────

export default function Assets({ session }) {
  const isRoi = (session?.user?.email || '') === 'roy@barons.co.il'

  const [rawAssets,   setRawAssets] = useState([])
  const [allPartners, setPartners] = useState({})
  const [allIncome,   setIncome]   = useState({})
  const [loading,     setLoading]  = useState(true)
  const [error,       setError]    = useState(null)

  // הסינון נשמר בכתובת, כדי שחזרה מנכס תחזיר לאותו מצב
  const [params, setParams] = useSearchParams()
  const owner = params.get('owner') || ''
  const type = params.get('type') || ''
  const status = params.get('status') || 'active'
  const query = params.get('q') || ''
  const setParam = (key, value) => setParams(prev => {
    const next = new URLSearchParams(prev)
    if (value) next.set(key, value); else next.delete(key)
    return next
  }, { replace: true })

  const { fx, date: fxDate, live: fxLive } = useFxRates()

  // המרה לשקלים — נגזרת, מחושבת מחדש כשהשערים החיים מגיעים
  const assets = useMemo(() => rawAssets.map(a => ({
    ...a,
    _totalPurchasesILS:   sumILS(a._purchasesRaw, fx),
    _totalInvestmentsILS: sumILS(a._investmentsRaw, fx),
  })), [rawAssets, fx])

  useEffect(() => {
    async function load() {
      setLoading(true)
      try {
        const [
          { data: assetsData,      error: e1 },
          { data: partnersData,    error: e2 },
          { data: incomeData,      error: e3 },
          { data: splitsData,      error: e4 },
          { data: purchasesData,   error: e5 },
          { data: investmentsData, error: e6 },
        ] = await Promise.all([
          supabase.from('assets').select('*').order('address_city'),
          supabase.from('asset_partners').select('*'),
          supabase.from('asset_income').select('*'),
          supabase.from('asset_income_splits').select('*'),
          supabase.from('asset_purchases').select('asset_id, amount, currency'),
          supabase.from('asset_investments').select('asset_id, amount, currency, balance_date'),
        ])
        if (e1 || e2 || e3 || e4 || e5 || e6) throw e1 || e2 || e3 || e4 || e5 || e6

        const partnersMap = {}
        ;(partnersData || []).forEach(p => {
          if (!partnersMap[p.asset_id]) partnersMap[p.asset_id] = []
          partnersMap[p.asset_id].push(p)
        })

        const incomeMap = {}
        ;(incomeData || []).forEach(inc => {
          if (!incomeMap[inc.asset_id]) incomeMap[inc.asset_id] = []
          inc.splits = (splitsData || []).filter(s => s.income_id === inc.id)
          incomeMap[inc.asset_id].push(inc)
        })

        // ⚠️ ההמרה לשקלים לא מתבצעת כאן.
        // load() רץ ב-mount, לפני ש-useFxRates הספיק להביא שערים חיים —
        // כל חישוב כאן היה ננעל על שערי fallback ולא מתעדכן לעולם.
        // במקום זה שומרים את הסכומים במטבע המקור, וההמרה נעשית ב-useMemo
        // שתלוי ב-fx ומחושב מחדש אוטומטית ברגע שהשערים מגיעים.
        const purchaseRaw = {}
        ;(purchasesData || []).forEach(p => {
          if (!p.amount) return
          ;(purchaseRaw[p.asset_id] ||= []).push({ amount: p.amount, currency: p.currency })
        })

        const investmentRaw   = {}
        const investmentLastDate = {}
        const investmentCount = {}
        ;(investmentsData || []).forEach(inv => {
          if (!inv.amount) return
          ;(investmentRaw[inv.asset_id] ||= []).push({ amount: inv.amount, currency: inv.currency })
          investmentCount[inv.asset_id] = (investmentCount[inv.asset_id] || 0) + 1
          if (inv.balance_date) {
            const cur = investmentLastDate[inv.asset_id]
            if (!cur || new Date(inv.balance_date) > new Date(cur)) {
              investmentLastDate[inv.asset_id] = inv.balance_date
            }
          }
        })

        // חשב מספר הכנסות פעילות לכל נכס (משמש לתצוגה בכרטיסי 'income')
        const activeIncomeCount = {}
        ;(incomeData || []).forEach(inc => {
          if (!inc.is_active) return
          activeIncomeCount[inc.asset_id] = (activeIncomeCount[inc.asset_id] || 0) + 1
        })

        const assetsWithExtras = (assetsData || []).map(a => ({
          ...a,
          _purchasesRaw:        purchaseRaw[a.id]        || [],
          _investmentsRaw:      investmentRaw[a.id]      || [],
          _lastBalanceDate:     investmentLastDate[a.id] || null,
          _investmentCount:     investmentCount[a.id]    || 0,
          _activeIncomeCount:   activeIncomeCount[a.id]  || 0,
        }))
        setRawAssets(assetsWithExtras)
        setPartners(partnersMap)
        setIncome(incomeMap)
      } catch (err) {
        setError('שגיאה בטעינת הנתונים')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const owners = isRoi ? OWNERS.filter(o => o.key === 'erez_roi') : OWNERS

  const summaries = owners.map(o => {
    const mine = assets.filter(a => owns(o, allPartners[a.id]))
    return {
      ...o,
      count: mine.length,
      monthly: mine.reduce((t, a) => t + entitiesMonthlyILS(allIncome[a.id] || [], allPartners[a.id] || [], o.entities, fx), 0),
      value: mine.reduce((t, a) => t + assetValue(a, allPartners[a.id] || [], fx).total * pctOf(allPartners[a.id] || [], o.entities), 0),
    }
  })

  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const filtered = assets.filter(a => {
    if (type && a.asset_type !== type) return false
    if (status !== 'all' && a.status !== status) return false
    if (!words.length) return true
    const tenants = (allIncome[a.id] || []).map(i => `${i.tenant_name || ''} ${i.tenant_name2 || ''}`).join(' ')
    const people = (allPartners[a.id] || []).map(p => p.name || '').join(' ')
    const text = `${a.name} ${a.address_street || ''} ${a.address_city || ''} ${tenants} ${people}`.toLowerCase()
    return words.every(w => text.includes(w))
  })
  const sections = owners.filter(o => !owner || isRoi || o.key === owner)
    .map(o => ({ owner: o, assets: filtered.filter(a => owns(o, allPartners[a.id])) }))
  const types = Object.keys(TYPE_LABELS).filter(t => assets.some(a => a.asset_type === t))
  const found = sections.some(s => s.assets.length)
  const filtering = !!(type || words.length)

  return (
    <div className="as">
      <style>{ASSETS_CSS}</style>
      <BaronsHeader breadcrumbs={[{ label: 'נכסים', path: '/assets' }]} />

      <main className="as-in">
        <div className="as-top">
          <h1>נכסים</h1>
          {!isRoi && <Link to="/assets/new" className="as-btn">הוספת נכס</Link>}
        </div>

        {loading && <div className="as-skel" aria-label="טוען">{[0, 1, 2, 3, 4].map(i => <i key={i} />)}</div>}
        {error && (
          <div className="as-table as-empty" role="alert">
            <p>הנכסים לא נטענו. בדקו את החיבור לאינטרנט ונסו שוב.</p>
            <button type="button" className="as-btn" onClick={() => window.location.reload()}>טעינה מחדש</button>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className={`as-owners${owners.length === 1 ? ' one' : ''}`} role="group" aria-label="סינון לפי בעלים">
              {summaries.map(o => (
                <button key={o.key} type="button" className="as-owner" aria-pressed={!isRoi && owner === o.key}
                  disabled={isRoi} onClick={() => setParam('owner', owner === o.key ? '' : o.key)}>
                  <b>{o.label}</b>
                  <strong className="as-num">{fmtILS(o.value)}</strong>
                  <span>הכנסה לחודש {fmtILS(o.monthly)}</span>
                  <span>{nAssets(o.count)}</span>
                </button>
              ))}
            </div>

            <div className="as-filters">
              <input type="search" value={query} onChange={e => setParam('q', e.target.value)}
                placeholder="חיפוש נכס, עיר, שוכר או שותף" aria-label="חיפוש" autoComplete="off" />
              <select value={type} onChange={e => setParam('type', e.target.value)} aria-label="סוג נכס">
                <option value="">כל הסוגים</option>
                {types.map(t => <option key={t} value={t}>{TYPE_LABELS[t]}</option>)}
              </select>
              <div className="as-seg" role="group" aria-label="סטטוס">
                {STATUS_TABS.map(([k, label]) => (
                  <button key={k} type="button" aria-pressed={status === k} onClick={() => setParam('status', k === 'active' ? '' : k)}>{label}</button>
                ))}
              </div>
              {owner && !isRoi && <button type="button" className="as-link" onClick={() => setParam('owner', '')}>הצגת כל הבעלים</button>}
            </div>

            <div aria-live="polite">
              {sections.map(s => (
                <OwnerSection key={s.owner.key} owner={s.owner} assets={s.assets} filtering={filtering} fx={fx} allPartners={allPartners} allIncome={allIncome} />
              ))}
              {!found && (
                <div className="as-table as-empty">
                  <p>{assets.length ? 'אין נכסים שמתאימים לסינון.' : 'אין עדיין נכסים. אפשר להוסיף את הראשון.'}</p>
                  {assets.length > 0 && <button type="button" className="as-btn" onClick={() => setParams({}, { replace: true })}>ניקוי הסינון</button>}
                </div>
              )}
            </div>

            <FxNote fx={fx} date={fxDate} live={fxLive === true} />
          </>
        )}
      </main>
    </div>
  )
}
