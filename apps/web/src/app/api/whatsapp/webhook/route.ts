import { NextResponse, type NextRequest } from "next/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { isDemo } from "@/lib/env";
import { recordResponse } from "@/lib/plan-response";
import { supabaseAdmin } from "@/lib/supabase/server";
import { normalizePhone } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

/** Meta webhook verification handshake. */
export function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  if (p.get("hub.mode") === "subscribe" && p.get("hub.verify_token") === process.env.WHATSAPP_VERIFY_TOKEN) {
    return new NextResponse(p.get("hub.challenge") ?? "", { status: 200 });
  }
  return new NextResponse("forbidden", { status: 403 });
}

function validSignature(raw: string, header: string | null) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  if (!secret) return true; // set WHATSAPP_APP_SECRET in production to enforce
  if (!header?.startsWith("sha256=")) return false;
  const expected = createHmac("sha256", secret).update(raw).digest("hex");
  const a = Buffer.from(header.slice(7)); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

type Msg = { from: string; id: string; type: string; text?: { body: string }; button?: { text: string }; interactive?: { button_reply?: { title: string } } };

export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!validSignature(raw, req.headers.get("x-hub-signature-256"))) return new NextResponse("bad signature", { status: 401 });
  if (isDemo) return NextResponse.json({ ok: true });

  const body = JSON.parse(raw);
  const messages: Msg[] = body?.entry?.flatMap((e: { changes?: { value?: { messages?: Msg[] } }[] }) =>
    e.changes?.flatMap((c) => c.value?.messages ?? []) ?? []) ?? [];
  const sb = supabaseAdmin();

  for (const m of messages) {
    const phone = normalizePhone(m.from);
    const text = m.button?.text ?? m.interactive?.button_reply?.title ?? m.text?.body ?? "";
    // Latest plan sent to this number and still waiting for an answer.
    const { data: plan } = await sb.from("plans").select("id, request_id, trip_requests!inner(whatsapp)")
      .eq("trip_requests.whatsapp", phone).eq("status", "sent").is("customer_response", null)
      .order("sent_at", { ascending: false }).limit(1).maybeSingle();

    await sb.from("whatsapp_messages").insert({ direction: "in", phone, request_id: plan?.request_id ?? null, wa_message_id: m.id, body: m });

    if (plan && /موافق|احجز/.test(text)) await recordResponse(plan.id, plan.request_id, "approved");
    else if (plan && /تعديل/.test(text)) await recordResponse(plan.id, plan.request_id, "changes");
  }
  return NextResponse.json({ ok: true });
}
