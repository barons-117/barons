// חישובים משותפים לרשימת הנכסים ולעמוד הנכס. מקור אמת יחיד — לא להעתיק לעמודים.
import { FALLBACK_FX } from './useFxRates'

export const INTERNAL = ['erez', 'roi', 'erez_roi', 'reuven_private', 'reuven_company']

export const ENTITY_LABELS = {
  erez: 'ארז', roi: 'רועי', erez_roi: 'ארז ורועי',
  reuven_private: 'ראובן, פרטי', reuven_company: 'ראובן, חברה', external: 'חיצוני',
}
export const TYPE_LABELS = {
  residential: 'מגורים', commercial: 'עסקי', real_estate_abroad: 'נדל"ן בחו"ל',
  equity: 'מניות וחברות', land: 'קרקע', investment: 'השקעות', income: 'הכנסה קבועה',
}
export const STATUS_LABELS = { active: 'פעיל', sold: 'נמכר', archived: 'ארכיון' }
export const FREQ_LABELS = { monthly: 'לחודש', quarterly: 'לרבעון', 'semi-annual': 'לחצי שנה', annual: 'לשנה' }
const FREQ_DIV = { monthly: 1, quarterly: 3, 'semi-annual': 6, annual: 12 }

export const toILS = (amount, currency, fx) => amount * ((fx || FALLBACK_FX)[currency] || 1)
export const sumILS = (rows, fx) => (rows || []).reduce((t, r) => t + toILS(parseFloat(r.amount) || 0, r.currency || 'ILS', fx), 0)

// הכנסה חודשית נטו בשקלים מרשומת income אחת
export function incomeMonthlyILS(inc, fx) {
  const gross = parseFloat(inc.gross_amount) || 0
  const net = inc.vat_type === 'included' ? gross / 1.18 : gross
  return toILS(net / (FREQ_DIV[inc.payment_frequency] || 1), inc.currency || 'ILS', fx)
}

// חלק של ישות ברשומת הכנסה. split_by_ownership ריק = חלוקה לפי אחוזי הבעלות.
function incomeShare(inc, partners, entity) {
  if (inc.split_by_ownership !== false) return partners.find(p => p.entity === entity)?.percentage || 0
  return (inc.splits || []).find(s => s.entity === entity)?.percentage || 0
}
export function entityIncomeILS(inc, partners, entity, fx) {
  return incomeMonthlyILS(inc, fx) * incomeShare(inc, partners, entity)
}
export function entitiesMonthlyILS(income, partners, entities, fx) {
  return entities.reduce((t, e) => t + income.filter(i => i.is_active)
    .reduce((s, i) => s + entityIncomeILS(i, partners, e, fx), 0), 0)
}

export const pctOf = (partners, entities) => partners.filter(p => entities.includes(p.entity)).reduce((s, p) => s + p.percentage, 0)
export const internalPct = partners => partners.filter(p => p.entity !== 'external').reduce((s, p) => s + p.percentage, 0)

// שווי הנכס המלא בשקלים. אין הערכת שווי? משוער מהרכישות:
// הרכישות הן רק החלק של הישויות הפנימיות, לכן מחלקים באחוז הפנימי.
export function assetValue(asset, partners, fx) {
  if (asset.asset_type === 'investment') return { total: asset._totalInvestmentsILS || 0, implied: false }
  if (asset.asset_type === 'income') return { total: 0, implied: false }
  if (asset.estimated_value) return { total: toILS(asset.estimated_value, asset.estimated_value_currency || 'ILS', fx), implied: false }
  const pct = internalPct(partners)
  if (!asset._totalPurchasesILS || pct <= 0) return { total: 0, implied: false }
  return { total: asset._totalPurchasesILS / pct, implied: true }
}

// ── תצוגה ────────────────────────────────────────────────────────────────────
const SYM = { ILS: '₪', USD: '$', EUR: '€', GBP: '£', HUF: 'HUF ' }
export const fmtMoney = (n, currency = 'ILS') => (SYM[currency] ?? currency + ' ') + Math.round(Number(n)).toLocaleString('he-IL')
export const fmtILS = n => (n ? fmtMoney(n) : '—')
export const fmtPct = p => (p * 100).toLocaleString('he-IL', { maximumFractionDigits: 2 }) + '%'
export const fmtDate = d => (d ? new Date(d).toLocaleDateString('he-IL', { year: 'numeric', month: 'short', day: 'numeric' }) : '')
export const countText = (n, one, many) => (n === 1 ? one : `${n} ${many}`)

// מצב החוזה ביחס להיום
export function leaseState(end) {
  if (!end) return null
  const days = Math.ceil((new Date(end) - new Date()) / 864e5)
  if (days < 0) return { text: `החוזה הסתיים ב-${fmtDate(end)}`, tone: 'late' }
  if (days <= 90) return { text: `החוזה מסתיים ב-${fmtDate(end)}`, tone: 'soon' }
  return { text: `חוזה עד ${fmtDate(end)}`, tone: '' }
}
