import { useEffect, useState } from 'react'

// ─── שערי מטבע חיים ───────────────────────────────────────────────────────────
//
// מחזיר { fx, date, live, error }.
//   fx    — { ILS:1, USD:…, EUR:…, GBP:…, HUF:… }  כמה שקלים ליחידה אחת
//   date  — תאריך השער שהתקבל (YYYY-MM-DD)
//   live  — true רק אם באמת התקבלו שערים מהרשת. אף פעם לא נחשים.
//           אם הרשת נכשלה: השער האחרון שנמשך בדפדפן הזה, עם התאריך שלו, ו-live=false.
//   error — הודעת שגיאה אם שני המקורות נכשלו
//
// ⚠️ אין להמיר מטבע בתוך load() או כל פונקציית טעינה אחרת — היא רצה לפני
// שה-hook סיים למשוך, והערך ננעל על ה-fallback לצמיתות.
// ההמרה תמיד ב-useMemo שתלוי ב-fx. ראה BARONS_SKILL §20.

const CURRENCIES = ['USD', 'EUR', 'GBP', 'HUF']

// שערי גיבוי — רק בדפדפן שמעולם לא הצליח למשוך שער. live יחזור false. (ECB, 31/12/2026)
const FALLBACK = { ILS: 1, USD: 3.38, EUR: 3.58, HUF: 0.0098, GBP: 4.29 }

const CACHE_KEY = 'barons_fx_v2'
const CACHE_TTL = 6 * 60 * 60 * 1000   // 6 שעות

// השער האחרון שנמשך בהצלחה, גם אם הוא ישן
function readLast() {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const c = JSON.parse(raw)
    return c?.fx?.USD ? c : null
  } catch { return null }
}

const isFresh = c => !!c && Date.now() - c.ts <= CACHE_TTL

// מצב לא-חי: השער האחרון שנמשך, ואם אין כזה — שערי הגיבוי
function offline(error = null) {
  const last = readLast()
  return { fx: last?.fx || FALLBACK, date: last?.date || null, live: false, error }
}

function writeCache(fx, date) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ fx, date, ts: Date.now() }))
  } catch { /* מצב פרטי או אחסון מלא — לא קריטי */ }
}

// ─── מקור 1: Frankfurter (נתוני ECB, ללא מפתח) ───────────────────────────────
async function fetchFrankfurter(signal) {
  const url = `https://api.frankfurter.dev/v1/latest?base=ILS&symbols=${CURRENCIES.join(',')}`
  const res = await fetch(url, { signal })
  if (!res.ok) throw new Error(`frankfurter ${res.status}`)
  const data = await res.json()
  if (!data?.rates?.USD) throw new Error('frankfurter: no rates')

  // ה-API מחזיר כמה מטבע-זר לשקל אחד. אנחנו רוצים את ההפך.
  const fx = { ILS: 1 }
  CURRENCIES.forEach(c => { if (data.rates[c]) fx[c] = 1 / data.rates[c] })
  return { fx, date: data.date }
}

// ─── מקור 2: open.er-api.com (גיבוי, ללא מפתח) ───────────────────────────────
async function fetchErApi(signal) {
  const res = await fetch('https://open.er-api.com/v6/latest/ILS', { signal })
  if (!res.ok) throw new Error(`er-api ${res.status}`)
  const data = await res.json()
  if (data?.result !== 'success' || !data?.rates?.USD) throw new Error('er-api: no rates')

  const fx = { ILS: 1 }
  CURRENCIES.forEach(c => { if (data.rates[c]) fx[c] = 1 / data.rates[c] })
  const date = (data.time_last_update_utc
    ? new Date(data.time_last_update_utc)
    : new Date()
  ).toISOString().slice(0, 10)
  return { fx, date }
}

export function useFxRates() {
  const [state, setState] = useState(() => {
    const last = readLast()
    return isFresh(last)
      ? { fx: last.fx, date: last.date, live: true, error: null }
      : offline()
  })

  useEffect(() => {
    // מטמון תקף — לא מטריחים את הרשת
    if (isFresh(readLast())) return

    const ctrl = new AbortController()
    let alive = true

    ;(async () => {
      for (const fetcher of [fetchFrankfurter, fetchErApi]) {
        try {
          const { fx, date } = await fetcher(ctrl.signal)
          if (!alive) return
          writeCache(fx, date)
          setState({ fx, date, live: true, error: null })
          return
        } catch (err) {
          if (err?.name === 'AbortError') return
          console.warn('[useFxRates]', err.message)
        }
      }
      if (alive) {
        setState(offline('לא ניתן למשוך שערים עדכניים'))
      }
    })()

    return () => { alive = false; ctrl.abort() }
  }, [])

  return state
}

export { FALLBACK as FALLBACK_FX }
export default useFxRates
