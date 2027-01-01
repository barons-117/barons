import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Home from './pages/Home'
import HebrewClock from './components/HebrewClock'
import RequireBiometric from './components/RequireBiometric'
import { clearAllUnlocks } from './lib/biometricLock'

// ─── טעינת דפים ───────────────────────────────────────────────────────────────
// כל דף בקובץ משלו. אחרי שהאתר עלה, השאר נמשכים ברקע כדי שהמעבר יהיה מיידי.
const loaders = []
function page(load) {
  loaders.push(load)
  return lazy(() => load().catch(err => {
    // אחרי פריסה חדשה, לשונית ישנה מחפשת קובץ שכבר לא קיים — טוענים מחדש פעם אחת
    const last = Number(sessionStorage.getItem('barons_reload') || 0)
    if (Date.now() - last < 60000) throw err
    sessionStorage.setItem('barons_reload', String(Date.now()))
    window.location.reload()
    return new Promise(() => {})
  }))
}

const Travels = page(() => import('./pages/Travels'))
const TripDetail = page(() => import('./pages/TripDetail'))
const TravelsAsk = page(() => import('./pages/TravelsAsk'))
const Search = page(() => import('./pages/Search'))
const Stats = page(() => import('./pages/Stats'))
const Vouchers = page(() => import('./pages/Vouchers'))
const Recipes = page(() => import('./pages/Recipes'))
const RecipeDetail = page(() => import('./pages/RecipeDetail'))
const Marathon = page(() => import('./pages/Marathon'))
const Gym = page(() => import('./pages/Gym'))
const Shopping = page(() => import('./pages/Shopping'))
const ShoppingQuick = page(() => import('./pages/ShoppingQuick'))
const Assets = page(() => import('./pages/Assets'))
const AssetDetail = page(() => import('./pages/AssetDetail'))
const School = page(() => import('./pages/School'))
const SmartHome = page(() => import('./pages/SmartHome'))
const AliExpressOrders = page(() => import('./pages/AliExpressOrders'))
const Expiry = page(() => import('./pages/expiry/Expiry'))
const ExpiryDetail = page(() => import('./pages/expiry/ExpiryDetail'))
const EinavVouchers = page(() => import('./pages/EinavVouchers'))
const EinavQuickAdd = page(() => import('./pages/EinavQuickAdd'))
const Countries = page(() => import('./pages/Countries'))
const CountryDetail = page(() => import('./pages/CountryDetail'))
const Profile = page(() => import('./pages/Profile'))

async function preloadPages() {
  for (const load of loaders) await load().catch(() => {})
}

const Blank = () => <div style={{ minHeight:'100vh', background:'#FAF8F4' }} />


// ─── Permissions ──────────────────────────────────────────────────────────────
const SUPER_ADMIN = 'erez@barons.co.il'

const ROUTE_PERMISSIONS = {
  '/travels':    [SUPER_ADMIN],
  '/search':     [SUPER_ADMIN],
  '/stats':      [SUPER_ADMIN],
  '/assets':     [SUPER_ADMIN, 'roy@barons.co.il'],
  '/vouchers':   [SUPER_ADMIN, 'roy@barons.co.il'],
  '/recipes':    [SUPER_ADMIN, 'roy@barons.co.il', 'user@barons.co.il'],
  '/marathon':   [SUPER_ADMIN, 'roy@barons.co.il'],
  '/gym':        [SUPER_ADMIN],
  '/shopping':   [SUPER_ADMIN, 'roy@barons.co.il', 'user@barons.co.il'],
  '/school':     [SUPER_ADMIN, 'roy@barons.co.il', 'daphna@barons.co.il', 'danielle@barons.co.il'],
  '/smarthome':  [SUPER_ADMIN, 'roy@barons.co.il'],
  '/aliexpress': [SUPER_ADMIN],
  '/expiry':     [SUPER_ADMIN],
}

function canAccess(email, route) {
  if (!email) return false
  if (email === SUPER_ADMIN) return true
  return (ROUTE_PERMISSIONS[route] || []).includes(email)
}

function Guard({ session, route, children }) {
  if (!session) return <Navigate to="/" replace />
  if (!canAccess(session.user.email, route)) return <Navigate to="/" replace />
  return children
}

// Guard for routes that just require a logged-in user (no per-user route permissions)
function AuthOnly({ session, children }) {
  if (!session) return <Navigate to="/" replace />
  return children
}

// ─── Analytics ────────────────────────────────────────────────────────────────
const GA_ID = 'G-DLFH9B6GWW'

const ROUTE_NAMES = {
  '/':              'Home',
  '/travels':       'נסיעות — רשימה',
  '/travels/ask':   'AI-Travel',
  '/search':        'חיפוש',
  '/stats':         'סטטיסטיקות',
  '/school':        'אקדמיה',
  '/smarthome':     'בית חכם',
  '/aliexpress':    'הזמנות AliExpress',
  '/expiry':        'תוקף',
  '/countries':     'יעדים',
  '/country':       'עמוד יעד',
  '/vouchers':      'שוברים',
  '/gym':           'כושר',
  '/assets':        'נכסים',
  '/recipes':       'מתכונים',
  '/marathon':      'מרתון',
  '/shopping':      'קניות',
  '/einav':         'שוברים עינב',
  '/shopping-quick':'קניות מהירות',
  '/profile':       'פרופיל',
}

function initAnalyticsUser(user) {
  if (typeof window.gtag !== 'function' || !user?.email) return
  const memberName = user.email.split('@')[0] // 'erez', 'roy', וכו'
  window.gtag('config', GA_ID, { user_id: user.email })
  window.gtag('set', 'user_properties', { family_member: memberName })
}

function clearAnalyticsUser() {
  if (typeof window.gtag !== 'function') return
  window.gtag('config', GA_ID, { user_id: undefined })
  window.gtag('set', 'user_properties', { family_member: 'guest' })
}

function trackPageView(path, title) {
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title,
    send_to: GA_ID,
  })
}

// קומפוננט פנימי — חייב להיות בתוך <HashRouter> כדי להשתמש ב-useLocation
function AnalyticsTracker({ session }) {
  const location = useLocation()
  const enterTimeRef = useRef(Date.now())
  const prevPathRef = useRef(null)

  // מעקב auth — מגדיר User ID כשמשתמש מתחבר/מתנתק
  useEffect(() => {
    if (session?.user) {
      initAnalyticsUser(session.user)
    } else {
      clearAnalyticsUser()
    }
  }, [session])

  // מעקב page views + זמן ששהינו בכל עמוד
  useEffect(() => {
    // חישוב base path (ללא /travels/some-uuid — רק /travels)
    const fullPath = location.pathname
    const basePath = '/' + fullPath.split('/').filter(Boolean)[0] || '/'
    const name = ROUTE_NAMES[basePath] || fullPath

    // שלח זמן ששהינו בעמוד הקודם (מינימום 3 שניות)
    if (prevPathRef.current !== null && prevPathRef.current !== fullPath) {
      const seconds = Math.round((Date.now() - enterTimeRef.current) / 1000)
      if (seconds >= 3) {
        window.gtag?.('event', 'time_on_section', {
          section: ROUTE_NAMES['/' + prevPathRef.current.split('/').filter(Boolean)[0]] || prevPathRef.current,
          seconds_spent: seconds,
        })
      }
    }

    // איפוס טיימר לעמוד החדש
    enterTimeRef.current = Date.now()
    prevPathRef.current = fullPath

    // שלח page_view
    trackPageView(fullPath, `BARONS — ${name}`)
  }, [location.pathname])

  return null // קומפוننט ללא UI
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  const lastUserRef = useRef(null)

  const signedIn = !!session
  useEffect(() => {
    if (!signedIn) return
    const t = setTimeout(preloadPages, 1500)
    return () => clearTimeout(t)
  }, [signedIn])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      lastUserRef.current = session?.user?.id || null
      setSession(session); setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, newSession) => {
      // On sign-out, clear all biometric unlock state for the previous user
      if (event === 'SIGNED_OUT' && lastUserRef.current) clearAllUnlocks(lastUserRef.current)
      lastUserRef.current = newSession?.user?.id || null
      setSession(newSession)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (loading) return (
    <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh', background:'#0f1a2e', color:'white', fontSize:'20px' }}>BARONS</div>
  )

  const G = (route, el) => <Guard session={session} route={route}>{el}</Guard>

  return (
    <HashRouter>
      {/* מעקב אנליטיקס — חייב להיות בתוך HashRouter */}
      <AnalyticsTracker session={session} />

      <Suspense fallback={<Blank />}>
      <Routes>
        <Route path="/"                element={<Home session={session} />} />
        <Route path="/travels"         element={G('/travels',     <RequireBiometric session={session} route="/travels"><Travels        session={session} /></RequireBiometric>)} />
        <Route path="/travels/ask"     element={G('/travels',     <RequireBiometric session={session} route="/travels"><TravelsAsk     session={session} /></RequireBiometric>)} />
        <Route path="/travels/ask/:chatId" element={G('/travels', <RequireBiometric session={session} route="/travels"><TravelsAsk     session={session} /></RequireBiometric>)} />
        <Route path="/travels/:id"     element={G('/travels',     <RequireBiometric session={session} route="/travels"><TripDetail     session={session} /></RequireBiometric>)} />
        <Route path="/assets"          element={G('/assets',      <RequireBiometric session={session} route="/assets"><Assets         session={session} /></RequireBiometric>)} />
        <Route path="/assets/:id"      element={G('/assets',      <RequireBiometric session={session} route="/assets"><AssetDetail    session={session} /></RequireBiometric>)} />
        <Route path="/search"          element={G('/search',      <Search         session={session} />)} />
        <Route path="/stats"           element={G('/stats',       <Stats          session={session} />)} />
        <Route path="/vouchers"        element={G('/vouchers',    <RequireBiometric session={session} route="/vouchers"><Vouchers       session={session} /></RequireBiometric>)} />
        <Route path="/recipes"         element={G('/recipes',     <Recipes        session={session} />)} />
        <Route path="/recipes/:id"     element={G('/recipes',     <RecipeDetail   session={session} />)} />
        <Route path="/marathon"        element={G('/marathon',    <Marathon       session={session} />)} />
        <Route path="/gym"             element={G('/gym',         <Gym            session={session} />)} />
        <Route path="/shopping"        element={G('/shopping',    <Shopping       session={session} />)} />
        <Route path="/school"          element={G('/school',      <School         session={session} />)} />
        <Route path="/smarthome"       element={G('/smarthome',   <SmartHome      session={session} />)} />
        <Route path="/aliexpress"      element={G('/aliexpress',  <AliExpressOrders session={session} />)} />
        <Route path="/expiry"          element={G('/expiry',      <RequireBiometric session={session} route="/expiry"><Expiry         session={session} /></RequireBiometric>)} />
        <Route path="/expiry/:id"      element={G('/expiry',      <RequireBiometric session={session} route="/expiry"><ExpiryDetail   session={session} /></RequireBiometric>)} />
        <Route path="/profile"         element={<AuthOnly session={session}><Profile session={session} /></AuthOnly>} />
        <Route path="/countries"       element={G('/travels',     <Countries        session={session} />)} />
        <Route path="/country/:country" element={G('/travels',    <CountryDetail    session={session} />)} />
        <Route path="/einav/add"       element={<EinavQuickAdd />} />
        <Route path="/einav"           element={<EinavVouchers />} />
        <Route path="/shopping-quick"  element={<ShoppingQuick />} />
        <Route path="/clock"           element={<HebrewClock />} />
        <Route path="*"                element={<Navigate to="/" replace />} />
      </Routes>
      </Suspense>
    </HashRouter>
  )
}
