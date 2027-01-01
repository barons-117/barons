import { useState, useEffect, useMemo, useRef, useCallback } from 'react'
import { supabase } from '../lib/supabase'
import BaronsHeader from './BaronsHeader'

const FONT = "'Open Sans Hebrew','Open Sans',Arial,sans-serif"
const TABLE = 'smart_home_devices'

// ── חדרים, לפי סדר ההצגה ─────────────────────────────────────────────────────
const ROOMS = [
  ['Entrance', 'כניסה'],
  ['Kitchen', 'מטבח'],
  ['Living Room', 'סלון'],
  ['Hallway', 'מסדרון'],
  ['Office', 'משרד'],
  ['Master Bedroom', 'חדר שינה ראשי'],
  ['Master Bathroom', 'אמבטיית הורים'],
  ["Danielle's Room", 'דניאל'],
  ["Daphna's Room", 'דפנה'],
  ['Kids Bathroom', 'אמבטיית ילדים'],
  ['Guest Toilet', 'שירותי אורחים'],
  ['Laundry Room', 'כביסה'],
  ['South Balcony', 'מרפסת דרום'],
  ['West Balcony', 'מרפסת מערב'],
  ['Storage', 'מחסן'],
  ['Parking', 'חניון'],
  ['Building Gate', 'שער הבניין'],
  ['All Rooms', 'בכל הבית'],
]
const ROOM_HE = Object.fromEntries(ROOMS)
const ROOM_KEYS = ROOMS.map(r => r[0])

// ── מערכות ───────────────────────────────────────────────────────────────────
const SYSTEMS = [
  ['bticino', 'BTicino', 'תאורה, תריסים ווילונות'],
  ['nuki', 'Matter', 'מנעול, שקעים, מתגים ותאורה'],
  ['sensors', 'חיישנים וכפתורים', 'Aqara, Zigbee ו-Tuya'],
  ['poe', 'מצלמות', 'מצלמות אבטחה ופעמון'],
  ['ir', 'BroadLink', 'שלט אוניברסלי, IR ו-RF'],
  ['bond', 'Bond', 'מאווררי תקרה והצללה, RF'],
  ['somfy', 'Somfy', 'פרגולה'],
  ['tuya', 'Tuya', 'מגבות, לד ומנעול המחסן'],
  ['wifi', 'WiFi', 'מכשירים שמחוברים ישירות לרשת'],
  ['apple', 'Apple', 'Apple Home ו-AirPlay'],
  ['ha', 'Home Assistant', 'מרכז האוטומציה'],
  ['net', 'רשת', 'אינטרנט ו-Deco'],
]
const SYSTEM_NAME = Object.fromEntries(SYSTEMS.map(s => [s[0], s[1]]))
const SYSTEM_KEYS = SYSTEMS.map(s => s[0])

// ── סוג המכשיר — נגזר מהשם, קובע אייקון ומקבץ מכשירים דומים ──────────────────
// הסדר חשוב: ההתאמה הראשונה קובעת
const KIND_RULES = [
  ['plug', /שקע|plug|POE Master/i],
  ['button', /כפתור|מתג אלחוטי/],
  ['sensor', /חיישן|גלאי|סירנה/],
  ['hub', /gateway|bridge|\bhub\b|M100|tahoma|ginnie|shelly/i],
  ['camera', /מצלמ|\bcam\b|G5 Pro|doorbell/i],
  ['lock', /מנעול|nuki|\block\b/i],
  ['gate', /\bgate\b|שער/i],
  ['remote', /broadlink/i],
  ['shade', /shutter|curtain|shade|תריס|וילון|פרגולה/i],
  ['light', /light|\bled\b|lamp|fixtures|מנורה|תאורת|לד/i],
  ['fan', /\bfan\b|מאוורר/i],
  ['heat', /heater|warmer|תנור/i],
  ['water', /jacuzzi|ג.?קוזי|השקיה|דוד|boiler/i],
  ['audio', /homepod|wiim|speaker/i],
  ['tv', /טלוויז|\btv\b/i],
  ['vacuum', /qrevo|roborock|שואב/i],
  ['printer', /מדפסת|printer/i],
]
const KIND_ORDER = ['light', 'shade', 'fan', 'heat', 'remote', 'plug', 'water', 'lock', 'gate', 'camera', 'sensor', 'button', 'tv', 'audio', 'vacuum', 'printer', 'hub', 'net', 'other']

function kindOf(d) {
  if (d.system_id === 'net') return 'net'
  const hit = KIND_RULES.find(([, re]) => re.test(d.name))
  return hit ? hit[0] : 'other'
}

const ICONS = {
  light: <><path d="M9 18h6M10 21h4" /><path d="M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.200-1 2v.5h-5v-.5c0-.8-.4-1.500-1-2Z" /></>,
  shade: <><path d="M3 4h18M5 4v13h14V4" /><path d="M5 8.300h14M5 12.700h14M12 17v3" /></>,
  fan: <><circle cx="12" cy="12" r="1.800" /><path d="M12 10.200C10 7 11 3 14 3s3.500 4-.6 7.600M13.600 12.900c3.800-.1 6.800 2.700 5.300 5.300s-5.200 1.100-6.300-4.300M10.400 12.900C8.600 16.300 4.700 17.500 3.200 14.900S5.600 10 10.700 11.100" /></>,
  heat: <path d="M7 4c-2 2.700 2 5.300 0 8s2 5.300 0 8M12.500 4c-2 2.700 2 5.300 0 8s2 5.300 0 8M18 4c-2 2.700 2 5.300 0 8s2 5.300 0 8" />,
  remote: <><rect x="7" y="9" width="10" height="12" rx="2.500" /><path d="M12 13v.01M10 17h4M8.500 6a5 5 0 0 1 7 0M6 3.500a8.500 8.500 0 0 1 12 0" /></>,
  plug: <><rect x="4" y="4" width="16" height="16" rx="4" /><path d="M9.500 10v3M14.500 10v3" /></>,
  water: <path d="M12 3s6.500 6.600 6.500 11.200a6.500 6.500 0 0 1-13 0C5.500 9.600 12 3 12 3Z" />,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2.500" /><path d="M8 11V7.500a4 4 0 0 1 8 0V11M12 15v2" /></>,
  gate: <path d="M4 21V5M20 21V5M4 9h16M4 17h16M9.300 9v8M14.700 9v8" />,
  camera: <><path d="M3 8.500 16 5l2 7-13 3.500Z" /><path d="m17.300 9.500 3.700-1M9 14.500l1 4.500H4M4 16v5" /></>,
  sensor: <><circle cx="12" cy="12" r="2" /><path d="M8 16a5.700 5.700 0 0 1 0-8M16 8a5.700 5.700 0 0 1 0 8M5 19a9.900 9.900 0 0 1 0-14M19 5a9.900 9.900 0 0 1 0 14" /></>,
  button: <><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.500" /></>,
  tv: <><rect x="3" y="5" width="18" height="12" rx="2" /><path d="M8 21h8" /></>,
  audio: <><rect x="6" y="3" width="12" height="18" rx="3" /><circle cx="12" cy="14" r="3" /><path d="M12 7v.01" /></>,
  vacuum: <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="9" r="2.500" /><path d="M5 16.500h14" /></>,
  printer: <><path d="M7 9V3h10v6M7 18H4v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7h-3" /><path d="M7 14h10v7H7z" /></>,
  hub: <><rect x="3" y="13" width="18" height="7" rx="2" /><path d="M7 16.500v.01M11 16.500v.01M8 13V8M16 13V8M12 13V4" /></>,
  net: <path d="M12 19v.01M8.500 15.500a5 5 0 0 1 7 0M5.500 12a9.300 9.300 0 0 1 13 0M2.500 8.500a13.500 13.500 0 0 1 19 0" />,
  other: <rect x="5" y="5" width="14" height="14" rx="3" />,
}

function Icon({ kind }) {
  return (
    <svg className="sm-icon" viewBox="0 0 24 24" width="26" height="26" fill="none"
      stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[kind] || ICONS.other}
    </svg>
  )
}

const countText = n => (n === 1 ? 'מכשיר אחד' : `${n} מכשירים`)

// ── Styles ───────────────────────────────────────────────────────────────────
// פלטה: קיר #E6EAED · לבן · כחול-לילה #0B1628 · טקסט משני #3A4856 · נורית #F5A524
const STYLE_ID = 'smarthome-v5-styles'
const CSS = `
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
  font-family: ${FONT};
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
`

// ── Device dialog: add, edit, delete ─────────────────────────────────────────
function DeviceDialog({ device, initialRoom, onClose, onSaved, onDeleted }) {
  const ref = useRef(null)
  const isNew = !device.id
  const [name, setName] = useState(device.name || '')
  const [room, setRoom] = useState(device.room || initialRoom)
  const [system, setSystem] = useState(device.system_id || 'bticino')
  const [busy, setBusy] = useState(false)
  const [armed, setArmed] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const el = ref.current
    if (el && !el.open) el.showModal()
  }, [])

  const save = async e => {
    e.preventDefault()
    if (!name.trim() || busy) return
    setBusy(true); setError('')
    const values = { name: name.trim(), room, system_id: system }
    const q = isNew
      ? supabase.from(TABLE).insert({ ...values, sort_order: 100 })
      : supabase.from(TABLE).update(values).eq('id', device.id)
    const { data, error: err } = await q.select().single()
    setBusy(false)
    if (err || !data) return setError('השמירה נכשלה. בדקו את החיבור ונסו שוב.')
    onSaved(data)
  }

  const remove = async () => {
    if (!armed) return setArmed(true)
    setBusy(true); setError('')
    const { data, error: err } = await supabase.from(TABLE).delete().eq('id', device.id).select()
    setBusy(false)
    if (err || !data?.length) return setError('המחיקה נכשלה. בדקו את החיבור ונסו שוב.')
    onDeleted(device.id)
  }

  return (
    <dialog ref={ref} className="sm-dialog" onClose={onClose} aria-labelledby="sm-dialog-title"
      onClick={e => { if (e.target === ref.current) ref.current.close() }}>
      <form onSubmit={save}>
        <h2 id="sm-dialog-title">{isNew ? 'הוספת מכשיר' : 'עריכת מכשיר'}</h2>
        <label className="sm-field">שם
          <input value={name} onChange={e => setName(e.target.value)} dir="auto" autoFocus={isNew} required />
        </label>
        <label className="sm-field">חדר
          <select value={room} onChange={e => setRoom(e.target.value)}>
            {ROOMS.map(([k, he]) => <option key={k} value={k}>{he}</option>)}
          </select>
        </label>
        <label className="sm-field">מערכת
          <select value={system} onChange={e => setSystem(e.target.value)}>
            {SYSTEMS.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
          </select>
        </label>
        {error && <p className="sm-err" role="alert">{error}</p>}
        <div className="sm-actions">
          <button type="submit" className="sm-btn" disabled={busy || !name.trim()}>{isNew ? 'הוספה' : 'שמירה'}</button>
          <button type="button" className="sm-btn ghost" onClick={() => ref.current.close()}>ביטול</button>
          {!isNew && (
            <button type="button" className={`sm-btn danger${armed ? ' armed' : ''}`} onClick={remove} disabled={busy}>
              {armed ? 'למחוק סופית' : 'מחיקה'}
            </button>
          )}
        </div>
      </form>
    </dialog>
  )
}

function Switch({ label, count, on, onClick }) {
  return (
    <button type="button" className="sm-switch" aria-pressed={on} onClick={onClick}>
      <span>{label}</span>
      <i className="sm-lamp" />
      <span className="sm-switch-n">{count}</span>
    </button>
  )
}

function NetworkPath({ devices }) {
  const modem = devices.find(d => /fiber/i.test(d.name))
  const main = devices.find(d => d.name.includes('ארון'))
  if (!modem || !main) return null
  const ends = devices.filter(d => d !== modem && d !== main)
  const node = d => (
    <div className="sm-net-node" key={d.id}><b>{d.name}</b><span>{ROOM_HE[d.room] || d.room}</span></div>
  )
  return (
    <section className="sm-net">
      <h2>רשת הבית, WiFi 7</h2>
      <div className="sm-net-path">
        {node(modem)}<div className="sm-net-wire" />{node(main)}<div className="sm-net-wire" />
        <div className="sm-net-ends">{ends.map(node)}</div>
      </div>
    </section>
  )
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default function SmartHome({ session }) {
  const [devices, setDevices] = useState([])
  const [status, setStatus] = useState('loading') // loading | ready | error
  const [room, setRoom] = useState('')
  const [query, setQuery] = useState('')
  const [groupBy, setGroupBy] = useState('room')
  const [editing, setEditing] = useState(null)
  const resultsRef = useRef(null)

  useEffect(() => {
    const el = document.createElement('style')
    el.id = STYLE_ID
    el.textContent = CSS
    document.head.appendChild(el)
    return () => el.remove()
  }, [])

  const load = useCallback(async () => {
    const { data, error } = await supabase.from(TABLE).select('*').order('sort_order', { ascending: true })
    if (error) return setStatus('error')
    setDevices(data || [])
    setStatus('ready')
  }, [])
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { load() }, [load])

  const counts = useMemo(() => {
    const c = {}
    devices.forEach(d => { c[d.room] = (c[d.room] || 0) + 1 })
    return c
  }, [devices])
  const rooms = ROOM_KEYS.filter(k => counts[k] && k !== 'All Rooms')

  const visible = useMemo(() => {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return devices.filter(d => {
      if (room && d.room !== room) return false
      const text = `${d.name} ${ROOM_HE[d.room] || d.room} ${SYSTEM_NAME[d.system_id] || ''}`.toLowerCase()
      return words.every(w => text.includes(w))
    })
  }, [devices, room, query])

  const groups = useMemo(() => {
    const field = groupBy === 'room' ? 'room' : 'system_id'
    const order = groupBy === 'room' ? ROOM_KEYS : SYSTEM_KEYS
    const map = new Map()
    visible.forEach(d => { map.set(d[field], [...(map.get(d[field]) || []), d]) })
    const rank = (list, k) => { const i = list.indexOf(k); return i < 0 ? list.length : i }
    return [...map.entries()]
      .sort((a, b) => rank(order, a[0]) - rank(order, b[0]))
      .map(([key, items]) => ({
        key,
        items: items
          .map(d => ({ ...d, kind: kindOf(d) }))
          .sort((a, b) => groupBy === 'room'
            ? rank(KIND_ORDER, a.kind) - rank(KIND_ORDER, b.kind) || a.sort_order - b.sort_order
            : rank(ROOM_KEYS, a.room) - rank(ROOM_KEYS, b.room) || a.sort_order - b.sort_order),
      }))
  }, [visible, groupBy])

  const pickRoom = key => {
    setRoom(prev => (prev === key ? '' : key))
    // בטלפון הרשימה מתחת לקפל — מביאים אותה למסך אחרי הבחירה
    if (window.matchMedia('(max-width: 760px)').matches) {
      requestAnimationFrame(() => resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }

  const handleSaved = saved => {
    setDevices(prev => prev.some(d => d.id === saved.id) ? prev.map(d => (d.id === saved.id ? saved : d)) : [...prev, saved])
    setEditing(null)
  }
  const handleDeleted = id => { setDevices(prev => prev.filter(d => d.id !== id)); setEditing(null) }

  const isHome = !room && !query.trim()
  // חדר יחיד כבר מופיע בכותרת שמעל הרשימה
  const solo = !!room && groupBy === 'room'
  const scope = room ? ROOM_HE[room] : 'כל הבית'

  return (
    <div className="sm" dir="rtl">
      <BaronsHeader session={session} title="בית חכם" />
      <main className="sm-in">
        <div className="sm-top">
          <h1>{status === 'ready' ? `${countText(devices.length)} ב-${rooms.length} חדרים ואזורים` : 'המכשירים בבית'}</h1>
          <div className="sm-tools">
            <label className="sm-search">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.500" /><path d="m16 16 4.500 4.500" /></svg>
              <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="חיפוש מכשיר" aria-label="חיפוש מכשיר" />
            </label>
            <button type="button" className="sm-btn" onClick={() => setEditing({})}>הוספת מכשיר</button>
          </div>
        </div>

        {status === 'ready' && (
          <div className="sm-wall" role="group" aria-label="סינון לפי חדר">
            <Switch label="כל הבית" count={devices.length} on={!room} onClick={() => pickRoom('')} />
            {rooms.map(k => <Switch key={k} label={ROOM_HE[k]} count={counts[k]} on={room === k} onClick={() => pickRoom(k)} />)}
          </div>
        )}

        <div className="sm-bar" ref={resultsRef}>
          <p aria-live="polite">{status === 'ready' ? isHome ? 'כל המכשירים' : `${scope}, ${countText(visible.length)}` : ''}</p>
          <div className="sm-seg" role="group" aria-label="סידור הרשימה">
            <button type="button" aria-pressed={groupBy === 'room'} onClick={() => setGroupBy('room')}>לפי חדר</button>
            <button type="button" aria-pressed={groupBy === 'system'} onClick={() => setGroupBy('system')}>לפי מערכת</button>
          </div>
        </div>

        <div className="sm-sheet">
          {status === 'loading' && <div className="sm-skel" aria-label="טוען">{[0, 1, 2, 3, 4].map(i => <i key={i} />)}</div>}
          {status === 'error' && (
            <div className="sm-note" role="alert">
              <p>הרשימה לא נטענה. בדקו את החיבור לאינטרנט.</p>
              <button type="button" className="sm-btn" onClick={() => { setStatus('loading'); load() }}>טעינה מחדש</button>
            </div>
          )}
          {status === 'ready' && groups.length === 0 && (
            <div className="sm-note">
              <p>{query.trim() ? `אין מכשיר שמתאים ל"${query.trim()}" (${scope}).` : 'אין עדיין מכשירים ברשימה.'}</p>
              {query.trim() && <button type="button" className="sm-btn" onClick={() => { setQuery(''); setRoom('') }}>הצגת כל המכשירים</button>}
            </div>
          )}
          {groups.map(({ key, items }) => (
            <section className={`sm-group${solo ? ' solo' : ''}`} key={key}>
              {!solo && <div className="sm-group-head">
                <h2>{groupBy === 'room' ? ROOM_HE[key] || key : SYSTEM_NAME[key] || key}</h2>
                <p>{countText(items.length)}</p>
                {groupBy === 'system' && <p>{SYSTEMS.find(s => s[0] === key)?.[2]}</p>}
              </div>}
              <ul className="sm-list">
                {items.map(d => (
                  <li key={d.id}>
                    <button type="button" className="sm-row" onClick={() => setEditing(d)} title="עריכת המכשיר">
                      <Icon kind={d.kind} />
                      <span>
                        <bdi className="sm-row-name">{d.name}</bdi>
                        <span className="sm-row-sub">{groupBy === 'room' ? SYSTEM_NAME[d.system_id] || d.system_id : ROOM_HE[d.room] || d.room}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {status === 'ready' && isHome && <NetworkPath devices={devices.filter(d => d.system_id === 'net')} />}
      </main>

      {editing && (
        <DeviceDialog key={editing.id || 'new'} device={editing} initialRoom={room || 'Living Room'}
          onClose={() => setEditing(null)} onSaved={handleSaved} onDeleted={handleDeleted} />
      )}
    </div>
  )
}
