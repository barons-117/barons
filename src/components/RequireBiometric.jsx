import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { startAuthentication, browserSupportsWebAuthn, WebAuthnAbortService } from '@simplewebauthn/browser'
import { matchProtectedRoute, isUnlocked, markUnlocked, readLockMethods, writeLockMethods } from '../lib/biometricLock'

const FONT = "'Open Sans Hebrew', 'Open Sans', Arial, sans-serif"
const PIN_LENGTH = 6
const PIN_MAX_ATTEMPTS = 5
const PIN_LOCKOUT_MINUTES = 15

const EDGE_FN_URL = `${import.meta.env.VITE_SUPABASE_URL || 'https://cwewsfuswiiliritikvh.supabase.co'}/functions/v1/webauthn`

// ─── Inline crypto helpers (mirrors Profile.jsx) ─────────────────────
function bytesToHex(bytes) {
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')
}
async function hashPin(pin, salt) {
  const data = new TextEncoder().encode(pin + ':' + salt)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return bytesToHex(new Uint8Array(buf))
}

// ─── Lockout helpers (shared with Profile.jsx) ──────────────────────
function getLockoutInfo(userId) {
  try {
    const raw = localStorage.getItem(`barons_pin_attempts_${userId}`)
    if (!raw) return { attempts: 0, lockedUntil: 0 }
    return JSON.parse(raw)
  } catch { return { attempts: 0, lockedUntil: 0 } }
}
function setLockoutInfo(userId, info) {
  localStorage.setItem(`barons_pin_attempts_${userId}`, JSON.stringify(info))
}
function clearLockoutInfo(userId) {
  localStorage.removeItem(`barons_pin_attempts_${userId}`)
}

// ─── Animations ─────────────────────────────────────────────────────
const LOCK_STYLE = `
  @keyframes lock-fade-in {
    from { opacity: 0; transform: translateY(8px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes lock-spin {
    from { transform: rotate(0deg); } to { transform: rotate(360deg); }
  }
  @keyframes lock-pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.05); opacity: 0.85; }
  }
  .lock-screen-enter { animation: lock-fade-in 0.4s cubic-bezier(0.23,1,0.32,1) both; }
  .lock-icon-pulse { animation: lock-pulse 2s ease-in-out infinite; }
  .lock-spinner {
    width: 14px; height: 14px; border: 2px solid #fff;
    border-top-color: transparent; border-radius: 50%;
    animation: lock-spin 0.7s linear infinite;
    display: inline-block;
  }
  .lock-btn-primary {
    transition: transform 180ms cubic-bezier(0.23,1,0.32,1), box-shadow 180ms;
  }
  .lock-btn-primary:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 6px 18px rgba(26,26,26,0.18);
  }
  .lock-btn-primary:active:not(:disabled) { transform: translateY(0) scale(0.98); }
  .lock-btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
  .lock-key {
    height: 60px; border: none; border-radius: 30px; background: #F4F0E8; color: #1A1A1A;
    font: 600 24px ${FONT}; cursor: pointer; padding: 0;
    touch-action: manipulation; user-select: none; -webkit-user-select: none;
    -webkit-tap-highlight-color: transparent;
  }
  .lock-key:active:not(:disabled) { background: #E6DCC8 !important; }
  .lock-key:focus-visible { outline: 2px solid #B8872D; outline-offset: 2px; }
`

// ─── PinPad ──────────────────────────────────────────────────────────
// לוח מקשים על המסך + הקלדה מהמקלדת, בלי שדות <input>:
// כך אין מקלדת אייפון שצריך לפתוח, ומנהלי סיסמאות (RoboForm, Apple) לא נצמדים למסך.
function PinPad({ value, onDigit, onDelete, length = 6, disabled = false, error = false }) {
  useEffect(() => {
    if (disabled) return
    function onKey(e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); onDigit(e.key) }
      else if (e.key === 'Backspace') { e.preventDefault(); onDelete() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [disabled, onDigit, onDelete])

  return (
    <div style={{ direction:'ltr' }}>
      <div role="status" aria-label={`הוקלדו ${value.length} מתוך ${length} ספרות`}
        style={{ display:'flex', gap:14, justifyContent:'center', marginBottom:22 }}>
        {Array.from({ length }).map((_, i) => (
          <span key={i} style={{
            width:14, height:14, borderRadius:'50%',
            border:`1.5px solid ${error ? '#dc2626' : '#B8872D'}`,
            background: i < value.length ? '#B8872D' : 'transparent',
          }} />
        ))}
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3, 68px)', gap:'10px 18px', justifyContent:'center' }}>
        {['1','2','3','4','5','6','7','8','9','','0','del'].map(k => k === '' ? <span key="gap" /> : (
          <button key={k} type="button" className="lock-key" disabled={disabled}
            aria-label={k === 'del' ? 'מחק ספרה' : k}
            onClick={() => k === 'del' ? onDelete() : onDigit(k)}
            style={k === 'del' ? { background:'transparent', fontSize:20, color:'#71717A' } : undefined}>
            {k === 'del' ? '⌫' : k}
          </button>
        ))}
      </div>
    </div>
  )
}

// ============================================================
// Main wrapper
// ============================================================
// אפשרויות ה-Face ID נמשכות מראש ותקפות בשרת 5 דקות
const OPTIONS_MAX_AGE_MS = 4 * 60 * 1000

async function webauthnCall(action, body) {
  const { data: { session } } = await supabase.auth.getSession()
  if (!session?.access_token) throw new Error('לא מחובר')
  const res = await fetch(`${EDGE_FN_URL}?action=${action}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${session.access_token}` },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || data.detail || 'שגיאה באימות')
  return data
}

// נעילה נפרדת לכל אזור ומשתמש: מעבר ישיר בין אזורים מתחיל ממצב נקי
export default function RequireBiometric({ route: explicitRoute, session, children }) {
  const location = useLocation()
  const route = explicitRoute || matchProtectedRoute(location.pathname)
  const userId = session?.user?.id
  if (!userId) return null      // Guard כבר מפנה לדף הכניסה
  if (!route) return children
  return <Lock key={`${userId}:${route}`} route={route} userId={userId}>{children}</Lock>
}

function Lock({ route, userId, children }) {
  const navigate = useNavigate()

  // הכול נקבע מיד מהדפדפן, בלי לחכות לרשת.
  const [unlocked, setUnlocked] = useState(() => isUnlocked(route, userId))
  const [methods, setMethods] = useState(() => readLockMethods(userId))   // { pin, passkey } | null
  const [loadError, setLoadError] = useState(false)

  // Biometric: 'idle' | 'prompting' | 'failed' | 'cancelled'
  const [bioStatus, setBioStatus] = useState('idle')
  const [bioError, setBioError] = useState('')
  const attemptRef = useRef(0)          // מספר הניסיון הפעיל; ניסיון שבוטל לא יקפיץ חלון
  const autoTriedRef = useRef(false)
  const optionsRef = useRef(null)       // { promise, at }
  const profileRef = useRef(null)       // Promise של { pin_hash, pin_salt }

  // PIN
  const [pin, setPin] = useState('')
  const [pinChecking, setPinChecking] = useState(false)
  const [pinError, setPinError] = useState('')

  const supported = browserSupportsWebAuthn()
  const canPin = !!methods?.pin
  const canBio = !!methods?.passkey && supported
  const checking = !unlocked && !methods && !loadError
  const noAuthMethods = !!methods && !canPin && !methods.passkey

  const loadProfile = useCallback(() => {
    const p = supabase.from('user_profiles').select('pin_hash, pin_salt').eq('user_id', userId).maybeSingle()
      .then(({ data, error }) => { if (error) throw error; return data })
    p.catch(() => { if (profileRef.current === p) profileRef.current = null })
    profileRef.current = p
    return p
  }, [userId])

  // ─── מה מוגדר למשתמש: שתי הבקשות במקביל, ברקע ───────────────────
  const loadMethods = useCallback(async () => {
    setLoadError(false)
    try {
      const [profile, keys] = await Promise.all([
        loadProfile(),
        supabase.from('user_passkeys').select('id').eq('user_id', userId).limit(1)
          .then(({ data, error }) => { if (error) throw error; return data }),
      ])
      const m = { pin: !!profile?.pin_hash, passkey: keys.length > 0 }
      writeLockMethods(userId, m)
      setMethods(m)
    } catch {
      if (!readLockMethods(userId)) setLoadError(true)
    }
  }, [userId, loadProfile])

  useEffect(() => {
    if (!unlocked) loadMethods()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadMethods])

  // ─── Face ID: האפשרויות נמשכות מראש, החלון עצמו נפתח רק בבקשה ───
  const prefetchOptions = useCallback(() => {
    const cur = optionsRef.current
    if (cur && Date.now() - cur.at < OPTIONS_MAX_AGE_MS) return cur.promise
    const promise = webauthnCall('authenticate-options', {})
    promise.catch(() => { if (optionsRef.current?.promise === promise) optionsRef.current = null })
    optionsRef.current = { promise, at: Date.now() }
    return promise
  }, [])

  useEffect(() => {
    if (!unlocked && canBio) prefetchOptions()
  }, [unlocked, canBio, prefetchOptions])

  const cancelBiometric = useCallback(() => {
    attemptRef.current++
    WebAuthnAbortService.cancelCeremony()
    setBioStatus('idle'); setBioError('')
  }, [])

  // יציאה מהמסך מבטלת חלון פתוח או כזה שעוד לא נפתח
  useEffect(() => () => {
    attemptRef.current++
    WebAuthnAbortService.cancelCeremony()
  }, [])

  const unlock = useCallback(() => {
    attemptRef.current++
    WebAuthnAbortService.cancelCeremony()
    markUnlocked(route, userId)
    setUnlocked(true)
  }, [route, userId])

  const triggerBiometric = useCallback(async () => {
    const attempt = ++attemptRef.current
    const stale = () => attempt !== attemptRef.current
    setBioStatus('prompting'); setBioError('')
    try {
      const { options } = await prefetchOptions()
      if (stale()) return
      optionsRef.current = null          // חד-פעמי
      let response
      try {
        response = await startAuthentication({ optionsJSON: options })
      } catch (e) {
        if (stale()) return
        if (e?.name === 'NotAllowedError') { setBioStatus('cancelled'); prefetchOptions(); return }
        throw new Error(e?.message || 'שגיאה בזיהוי הביומטרי')
      }
      if (stale()) return
      const { verified } = await webauthnCall('authenticate-verify', { response })
      if (stale()) return
      if (!verified) throw new Error('אימות נכשל')
      unlock()
    } catch (e) {
      if (stale()) return
      setBioStatus('failed')
      setBioError(e.message || 'שגיאה לא ידועה')
      prefetchOptions()
    }
  }, [prefetchOptions, unlock])

  // רק למי שאין לו קוד: Face ID נפתח לבד, כמו קודם
  useEffect(() => {
    if (unlocked || canPin || !canBio || autoTriedRef.current) return
    autoTriedRef.current = true
    triggerBiometric()
  }, [unlocked, canPin, canBio, triggerBiometric])

  // ─── PIN ────────────────────────────────────────────────────────
  const onDigit = useCallback(d => {
    cancelBiometric()                    // התחיל להקליד — Face ID לא יקפוץ יותר
    setPinError('')
    setPin(p => p.length < PIN_LENGTH ? p + d : p)
  }, [cancelBiometric])
  const onDelete = useCallback(() => setPin(p => p.slice(0, -1)), [])

  async function verifyPin() {
    const lockout = getLockoutInfo(userId)
    if (lockout.lockedUntil > Date.now()) {
      const minsLeft = Math.ceil((lockout.lockedUntil - Date.now()) / 60000)
      setPinError(`חסום עקב ניסיונות שגויים. נסה שוב בעוד ${minsLeft} דקות`)
      setPin('')
      return
    }
    setPinChecking(true)
    setPinError('')
    try {
      const profile = await (profileRef.current || loadProfile())
      if (!profile?.pin_hash || !profile?.pin_salt) {
        setPinError('לא הוגדר PIN. עבור לפרופיל להגדיר.')
        return
      }
      if (await hashPin(pin, profile.pin_salt) === profile.pin_hash) {
        clearLockoutInfo(userId)
        unlock()
        return
      }
      const attempts = lockout.attempts + 1
      if (attempts >= PIN_MAX_ATTEMPTS) {
        setLockoutInfo(userId, { attempts: 0, lockedUntil: Date.now() + PIN_LOCKOUT_MINUTES * 60000 })
        setPinError(`נחסמת ל-${PIN_LOCKOUT_MINUTES} דקות עקב ניסיונות שגויים`)
      } else {
        setLockoutInfo(userId, { attempts, lockedUntil: 0 })
        setPinError(`PIN שגוי (${PIN_MAX_ATTEMPTS - attempts} ניסיונות נותרו)`)
      }
    } catch {
      setPinError('אין חיבור כרגע. נסה שוב')
    } finally {
      setPin('')
      setPinChecking(false)
    }
  }

  useEffect(() => {
    if (pin.length === PIN_LENGTH && !pinChecking) verifyPin()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pin])

  // ─── Unlocked — render children normally ───────────────────────
  if (unlocked) return children

  // ─── If still checking initial state — silent loading ──────────
  if (checking) {
    return (
      <div dir="rtl" style={{
        minHeight:'100vh', background:'#FAF8F4',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:FONT,
      }}>
        <style>{LOCK_STYLE}</style>
        <div className="lock-spinner" style={{
          borderColor:'#B8872D', borderTopColor:'transparent',
          width:32, height:32, borderWidth:3,
        }} />
      </div>
    )
  }

  // ─── No auth methods configured — guide user to set up ─────────
  if (noAuthMethods) {
    return (
      <div dir="rtl" className="lock-screen-enter" style={{
        minHeight:'100vh', background:'#FAF8F4',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:FONT, padding:'24px',
      }}>
        <style>{LOCK_STYLE}</style>

        <div style={{
          width:'100%', maxWidth:380,
          background:'#FFFFFF', borderRadius:24,
          padding:'40px 32px',
          border:'1px solid rgba(0,0,0,0.06)',
          boxShadow:'0 12px 40px rgba(0,0,0,0.08)',
          textAlign:'center',
        }}>
          {/* Lock icon */}
          <div style={{
            width:64, height:64, borderRadius:'50%',
            background:'linear-gradient(135deg,#F5D88B,#B8872D)',
            margin:'0 auto 20px',
            display:'flex', alignItems:'center', justifyContent:'center',
            boxShadow:'0 8px 24px rgba(184,135,45,0.35)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white"
              strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </div>

          <div style={{ fontSize:11, fontWeight:500, color:'#B8872D', letterSpacing:'2px',
            textTransform:'uppercase', marginBottom:6 }}>
            נדרש אימות
          </div>
          <h1 style={{ fontSize:24, fontWeight:900, color:'#1A1A1A', margin:'0 0 8px',
            letterSpacing:'-0.02em' }}>
            הגדרת אבטחה
          </h1>
          <div style={{ fontSize:13, color:'#71717A', marginBottom:24, lineHeight:1.6 }}>
            העמוד הזה מוגן.<br/>
            עליך להגדיר זיהוי ביומטרי או קוד PIN לפני שתוכל לגשת.
          </div>

          <button
            className="lock-btn-primary"
            onClick={() => navigate('/profile')}
            style={{
              width:'100%',
              padding:'12px 20px', borderRadius:12, border:'none',
              background:'#1A1A1A', color:'#FFFFFF',
              fontSize:15, fontWeight:600, fontFamily:FONT,
              cursor:'pointer', marginBottom:12,
              display:'inline-flex', alignItems:'center', justifyContent:'center', gap:8,
            }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            עבור להגדרות פרופיל
          </button>

          <button
            onClick={() => navigate('/')}
            style={{
              width:'100%',
              padding:'10px 20px', borderRadius:12,
              border:'none', background:'transparent', color:'#71717A',
              fontSize:13, fontWeight:500, fontFamily:FONT,
              cursor:'pointer',
            }}>
            ← חזרה לעמוד הראשי
          </button>
        </div>
      </div>
    )
  }

  // ─── Lock screen ─────────────────────────────────────────────
  return (
    <div dir="rtl" className="lock-screen-enter" style={{
      minHeight:'100vh', background:'#FAF8F4',
      display:'flex', alignItems:'center', justifyContent:'center',
      fontFamily:FONT, padding:'24px',
    }}>
      <style>{LOCK_STYLE}</style>

      <div style={{
        width:'100%', maxWidth:380,
        background:'#FFFFFF', borderRadius:24,
        padding:'40px 32px',
        border:'1px solid rgba(0,0,0,0.06)',
        boxShadow:'0 12px 40px rgba(0,0,0,0.08)',
        textAlign:'center',
      }}>
        {/* Lock icon */}
        <div className={bioStatus === 'prompting' ? 'lock-icon-pulse' : ''} style={{
          width:64, height:64, borderRadius:'50%',
          background:'linear-gradient(135deg,#F5D88B,#B8872D)',
          margin:'0 auto 20px',
          display:'flex', alignItems:'center', justifyContent:'center',
          boxShadow:'0 8px 24px rgba(184,135,45,0.35)',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white"
            strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
          </svg>
        </div>

        {/* Title */}
        <div style={{ fontSize:11, fontWeight:500, color:'#B8872D', letterSpacing:'2px',
          textTransform:'uppercase', marginBottom:6 }}>
          נדרש אימות
        </div>
        <h1 style={{ fontSize:24, fontWeight:900, color:'#1A1A1A', margin:'0 0 8px',
          letterSpacing:'-0.02em' }}>
          {canPin ? 'הזן קוד PIN' : 'זיהוי ביומטרי'}
        </h1>
        <div style={{ fontSize:13, color:'#71717A', marginBottom:24 }}>
          העמוד הזה מוגן
        </div>

        {loadError && (
          <>
            <div style={{ fontSize:13, color:'#dc2626', marginBottom:18, fontWeight:500 }}>אין חיבור כרגע</div>
            <button className="lock-btn-primary" onClick={loadMethods} style={{ width:'100%',
              padding:'12px 20px', borderRadius:12,
              border:'1px solid rgba(0,0,0,0.12)',
              background:'transparent', color:'#1A1A1A',
              fontSize:15, fontWeight:600, fontFamily:FONT,
              cursor:'pointer', marginBottom:12, }}>נסה שוב</button>
          </>
        )}

        {canPin && (
          <div style={{ marginBottom:20 }}>
            <PinPad value={pin} onDigit={onDigit} onDelete={onDelete} length={PIN_LENGTH}
              disabled={pinChecking} error={!!pinError} />
            <div role="alert" style={{ fontSize:13, color:'#dc2626', fontWeight:500, minHeight:18, marginTop:14 }}>
              {pinError}
            </div>
          </div>
        )}

        {bioError && (
          <div style={{ fontSize:13, color:'#dc2626', marginBottom:14, fontWeight:500 }}>{bioError}</div>
        )}

        {canBio && (
          <button
            className="lock-btn-primary"
            disabled={bioStatus === 'prompting'}
            onClick={triggerBiometric}
            style={{ width:'100%',
              padding:'12px 20px', borderRadius:12,
              border:'1px solid rgba(0,0,0,0.12)',
              background:'transparent', color:'#1A1A1A',
              fontSize:15, fontWeight:600, fontFamily:FONT,
              cursor:'pointer', marginBottom:12, }}>
            {bioStatus === 'prompting' ? 'ממתין לזיהוי...' : 'כניסה עם Face ID / Touch ID'}
          </button>
        )}

        {!canPin && methods?.passkey && !supported && (
          <div style={{ fontSize:13, color:'#dc2626', marginBottom:18 }}>
            הדפדפן הזה לא תומך בזיהוי ביומטרי. אפשר להגדיר קוד PIN בפרופיל.
          </div>
        )}

        {/* ── Back to home ─────────────────────────────────── */}
        <button
          onClick={() => navigate('/')}
          style={{
            width:'100%',
            padding:'10px 20px', borderRadius:12,
            border:'none', background:'transparent', color:'#71717A',
            fontSize:13, fontWeight:500, fontFamily:FONT,
            cursor:'pointer',
          }}>
          ← חזרה לעמוד הראשי
        </button>
      </div>
    </div>
  )
}
