// יצירת משימות לבית הספר דרך OpenAI. רק להורים מחוברים.
const ALLOWED = ["erez@barons.co.il", "roy@barons.co.il"]
const MODEL = "gpt-4o"
const MAX_BODY = 60_000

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

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders })
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405)
  try {
    const email = await callerEmail(req)
    if (!email) return json({ error: "Login required" }, 401)
    if (!ALLOWED.includes(email)) return json({ error: "Not allowed" }, 403)

    const raw = await req.text()
    if (raw.length > MAX_BODY) return json({ error: "Too long" }, 413)
    const { messages, response_format } = JSON.parse(raw)
    if (!Array.isArray(messages) || messages.length === 0) return json({ error: "messages required" }, 400)

    // רק השדות שהאתר באמת צריך. המודל נקבע כאן ולא אצל הקורא.
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${Deno.env.get("OPENAI_API_KEY")}` },
      body: JSON.stringify({ model: MODEL, messages, ...(response_format ? { response_format } : {}) }),
    })
    return json(await response.json(), response.status)
  } catch (e) {
    console.error("anthropic-proxy:", String(e))
    return json({ error: "Request failed" }, 500)
  }
})
