// מיילים של ועד הבית. שני מסלולים:
// 1. מנהל מחובר: שולח { to, subject, html } לכל נמען.
// 2. דייר לא מחובר: שולח רק { type, id } של פנייה שנוצרה עכשיו. הנמענים והתוכן נקבעים כאן, מתוך מסד הנתונים.
const ADMINS = ["erez@barons.co.il", "vaad@agnon.net", "admin@agnon.net"]
const REQUEST_TO = ["erez@barons.co.il", "Onone.finance@hightower.co.il", "onone.mgr@hightower.co.il"]
const GATE_TO = ["erez@barons.co.il"]
const FRESH_MS = 10 * 60 * 1000

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } })

// מי קורא לפונקציה? מאמת את החיבור מול Supabase ומחזיר את המייל, או null.
async function callerEmail(req: Request): Promise<string | null> {
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "")
  if (!token) return null
  const r = await fetch(`${Deno.env.get("SUPABASE_URL")}/auth/v1/user`, {
    headers: { apikey: Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, Authorization: `Bearer ${token}` },
  })
  if (!r.ok) return null
  const email = (await r.json())?.email
  return typeof email === "string" ? email.toLowerCase() : null
}

// שורה אחת ממסד הנתונים, רק אם נוצרה בעשר הדקות האחרונות
async function freshRow(table: string, id: string) {
  const since = new Date(Date.now() - FRESH_MS).toISOString()
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  const r = await fetch(
    `${Deno.env.get("SUPABASE_URL")}/rest/v1/${table}?select=*&id=eq.${encodeURIComponent(id)}&created_at=gte.${encodeURIComponent(since)}`,
    { headers: { apikey: key, Authorization: `Bearer ${key}` } },
  )
  if (!r.ok) throw new Error(`db ${r.status}`)
  return (await r.json())[0] ?? null
}

const esc = (v: unknown) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!))
const oneLine = (v: unknown) => String(v ?? "").replace(/\s+/g, " ").trim()
const sentAt = () => new Date().toLocaleString("he-IL", { timeZone: "Asia/Jerusalem", dateStyle: "short", timeStyle: "short" })
const row = (label: string, value: unknown) =>
  `<tr><td style="padding:8px 0;color:#64748b;width:120px">${esc(label)}</td><td style="font-weight:700">${esc(value) || "—"}</td></tr>`

const template = (content: string) => `
  <div dir="rtl" style="font-family:'Heebo',Arial,sans-serif;max-width:560px;margin:0 auto;background:#fff;border-radius:12px;overflow:hidden;border:1px solid #e2e8f0">
    <div style="background:#1B3A5C;background:linear-gradient(135deg,#1B3A5C,#2563EB);padding:24px 32px">
      <div style="color:white;font-size:20px;font-weight:800">🏢 שי עגנון 12 ו-14</div>
      <div style="color:#dbe4f0;font-size:13px;margin-top:4px">קריית אונו</div>
    </div>
    <div style="padding:28px 32px">${content}<div style="margin-top:16px;font-size:12px;color:#64748b">נשלח: ${sentAt()}</div></div>
    <div style="background:#f8fafc;padding:16px 32px;font-size:12px;color:#64748b;border-top:1px solid #e2e8f0">
      מייל זה נשלח אוטומטית ממערכת ועד בית שי עגנון. לפרטים נוספים פנו לחברת הניהול HIGH TOWER · 03-6440424
    </div>
  </div>`

function requestEmail(r: any) {
  return {
    to: REQUEST_TO,
    subject: oneLine(`פנייה חדשה #${r.id} — בניין ${r.building} דירה ${r.apartment}`),
    html: template(`
      <h2 style="color:#1B3A5C;margin:0 0 20px">📝 פנייה חדשה התקבלה</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${row("שם:", r.name)}${row("טלפון:", r.phone)}${row("מייל:", r.email)}${row("בניין:", r.building)}${row("דירה:", r.apartment)}
      </table>
      <div style="background:#f1f5f9;border-radius:8px;padding:16px;margin-top:16px;font-size:14px;line-height:1.7;white-space:pre-line">${esc(r.content)}</div>`),
  }
}

function gateEmail(r: any) {
  const entries = (Array.isArray(r.entries) ? r.entries : []).slice(0, 10)
  return {
    to: GATE_TO,
    subject: oneLine(`בקשת שער חדשה — עגנון ${r.building} דירה ${r.apt}`),
    html: template(`
      <h2 style="color:#1B3A5C;margin:0 0 20px">🔒 בקשה חדשה לעדכון מספרי שער</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px">
        ${row("בניין:", `עגנון ${r.building}`)}${row("דירה:", r.apt)}${r.floor != null ? row("קומה:", r.floor) : ""}${r.email ? row("מייל:", r.email) : ""}
      </table>
      <div style="background:#f1f5f9;border-radius:8px;padding:16px;margin-bottom:16px">
        <div style="font-weight:700;color:#1B3A5C;margin-bottom:10px;font-size:14px">מספרי טלפון לעדכון:</div>
        <table style="width:100%;border-collapse:collapse;font-size:14px">${entries.map((e: any) => row(e?.name, e?.phone)).join("")}</table>
      </div>
      ${r.notes ? `<div style="background:#fffbf0;border:1px solid #f5c97a;border-radius:8px;padding:12px 16px;font-size:14px;color:#7a5c00;margin-bottom:16px">📌 הערה: ${esc(r.notes)}</div>` : ""}
      <a href="https://agnon.net/#admin" style="display:inline-block;background:#1B3A5C;color:white;border-radius:100px;padding:10px 24px;font-size:14px;font-weight:700;text-decoration:none;margin-top:4px">עבור לממשק הניהול לאישור ←</a>`),
  }
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders })
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405)

  try {
    const body = await req.json()
    let mail: { to: string[]; subject: string; html: string }

    if (body.type === "new_request" && /^\d{1,12}$/.test(String(body.id))) {
      const r = await freshRow("requests", String(body.id))
      if (!r) return json({ error: "Not found" }, 404)
      mail = requestEmail(r)
    } else if (body.type === "gate_request" && /^[0-9a-f-]{36}$/i.test(String(body.id))) {
      const r = await freshRow("gate_phone_requests", String(body.id))
      if (!r) return json({ error: "Not found" }, 404)
      mail = gateEmail(r)
    } else {
      const email = await callerEmail(req)
      if (!email) return json({ error: "Login required" }, 401)
      if (!ADMINS.includes(email)) return json({ error: "Not allowed" }, 403)
      if (!body.to || !body.subject || !body.html) return json({ error: "Missing fields" }, 400)
      mail = { to: Array.isArray(body.to) ? body.to : [body.to], subject: body.subject, html: body.html }
    }

    const key = Deno.env.get("RESEND_API_KEY")
    if (!key) return json({ error: "No API key" }, 500)
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: "ועד בית שי עגנון <vaad@agnon.net>", reply_to: "vaad@agnon.net", ...mail }),
      signal: AbortSignal.timeout(10000),
    })
    const data = await res.json()
    console.log("Resend response:", res.status, JSON.stringify(data))
    // 502 ולא הקוד המקורי, כדי שלא ייראה כמו בעיית התחברות
    return json(data, res.ok ? 200 : 502)
  } catch (e) {
    console.error("send-email:", String(e))
    return json({ error: "Request failed" }, 500)
  }
})
