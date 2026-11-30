// junction — תמונת מצב של צומת לוי אשכול (HOME117)
// העמוד הציבורי קורא ל-state ול-refresh; Home Assistant קורא ל-upload ול-enabled (עם טוקן).
// התמונה נשמרת תמיד באותו קובץ (junction/live.jpg) ודורסת את הקודמת.
import { createClient } from "jsr:@supabase/supabase-js@2";

const sb = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

const LIMIT_SEC = 300; // רענון ציבורי: לכל היותר פעם ב-5 דקות
const PENDING_SEC = 150; // כמה זמן מחכים לתמונה לפני שמציגים "לא התקבלה"
const FILE = "live.jpg";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-junction-token",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

async function load() {
  const [{ data: s }, { data: p }] = await Promise.all([
    sb.from("junction_state").select("*").eq("id", 1).single(),
    sb.from("junction_private").select("*").eq("id", 1).single(),
  ]);
  return { s, p };
}

function view(s: any) {
  const now = Date.now();
  const taken = s.taken_at ? Date.parse(s.taken_at) : 0;
  const req = s.requested_at ? Date.parse(s.requested_at) : 0;
  const waiting = req > taken;
  const sinceReq = (now - req) / 1000;
  const image = taken
    ? `${Deno.env.get("SUPABASE_URL")}/storage/v1/object/public/junction/${FILE}?t=${taken}`
    : null;
  return {
    enabled: s.enabled,
    taken_at: s.taken_at,
    image: s.enabled ? image : null,
    pending: s.enabled && waiting && sinceReq < PENDING_SEC,
    failed: s.enabled && waiting && sinceReq >= PENDING_SEC,
    wait: req ? Math.max(0, Math.ceil(LIMIT_SEC - sinceReq)) : 0,
    now: new Date(now).toISOString(),
  };
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const url = new URL(req.url);
  const a = url.searchParams.get("a") || "state";
  const { s, p } = await load();
  if (!s || !p) return json({ error: "not_configured" }, 500);

  // ---- קריאות מהבית (Home Assistant) ----
  if (a === "upload" || a === "enabled") {
    if (req.headers.get("x-junction-token") !== p.upload_token) return json({ error: "forbidden" }, 403);

    if (a === "enabled") {
      const v = url.searchParams.get("v") === "1";
      await sb.from("junction_state").update({ enabled: v, updated_at: new Date().toISOString() }).eq("id", 1);
      return json({ ok: true, enabled: v });
    }

    const bytes = new Uint8Array(await req.arrayBuffer());
    if (bytes.length < 2000 || bytes.length > 2_000_000 || bytes[0] !== 0xff || bytes[1] !== 0xd8) {
      return json({ error: "bad_image", size: bytes.length }, 400);
    }
    const { error } = await sb.storage.from("junction").upload(FILE, bytes, {
      upsert: true,
      contentType: "image/jpeg",
      cacheControl: "60",
    });
    if (error) return json({ error: "storage", detail: error.message }, 500);
    const nowIso = new Date().toISOString();
    await sb.from("junction_state").update({ taken_at: nowIso, updated_at: nowIso }).eq("id", 1);
    return json({ ok: true, taken_at: nowIso, size: bytes.length });
  }

  // ---- קריאות מהעמוד הציבורי ----
  if (url.searchParams.get("k") !== p.page_key) return json({ error: "not_found" }, 404);

  if (a === "state") return json(view(s));

  if (a === "refresh" && req.method === "POST") {
    if (!s.enabled) return json({ ...view(s), error: "disabled" }, 403);
    const now = new Date();
    const cutoff = new Date(now.getTime() - LIMIT_SEC * 1000).toISOString();
    // עדכון אטומי: רק אם עברו 5 דקות מהבקשה הקודמת
    const { data: won } = await sb
      .from("junction_state")
      .update({ requested_at: now.toISOString(), updated_at: now.toISOString() })
      .eq("id", 1)
      .or(`requested_at.is.null,requested_at.lt.${cutoff}`)
      .select();
    if (!won || !won.length) return json({ ...view(s), error: "too_soon" }, 429);

    try {
      const r = await fetch(p.ha_webhook_url, { method: "POST", signal: AbortSignal.timeout(8000) });
      if (!r.ok) throw new Error("ha " + r.status);
    } catch (_e) {
      // הבית לא ענה: מחזירים את המונה כדי שאפשר יהיה לנסות שוב
      await sb.from("junction_state").update({ requested_at: s.requested_at }).eq("id", 1);
      return json({ ...view(s), error: "home_unreachable" }, 502);
    }
    return json(view(won[0]));
  }

  return json({ error: "bad_request" }, 400);
});
