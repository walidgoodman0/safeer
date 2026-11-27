"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireStaff } from "@/lib/admin";
import { draftPlan, type Draft } from "@/lib/ai";
import { SITE_URL } from "@/lib/env";
import { SAMPLE_REQUEST } from "@/lib/sample-data";
import { supabaseAdmin } from "@/lib/supabase/server";
import type { TripRequest } from "@/lib/types";
import { sendPlanTemplate, whatsappConfigured } from "@/lib/whatsapp";

const PlanInput = z.object({
  title: z.string().max(200),
  summary: z.string().max(2000),
  currency: z.string().length(3),
  internal_notes: z.string().max(4000).optional(),
  days: z.array(z.object({
    day: z.number().int(),
    title: z.string().max(200),
    items: z.array(z.object({ time: z.string().max(20), title: z.string().max(200), note: z.string().max(500) })).max(20),
  })).max(60),
  costs: z.array(z.object({ label: z.string().max(120), amount: z.number().nonnegative() })).max(30),
});
export type PlanInput = z.infer<typeof PlanInput>;
type Result<T = undefined> = { ok: true; data?: T; message?: string } | { ok: false; error: string };

async function loadRequest(id: string): Promise<TripRequest> {
  const { demo } = await requireStaff();
  if (demo) return SAMPLE_REQUEST;
  const { data, error } = await supabaseAdmin().from("trip_requests").select("*").eq("id", id).single();
  if (error || !data) throw new Error("الطلب غير موجود");
  return data as TripRequest;
}

/** Internal AI draft. The result is only loaded into the editor — nothing is saved or sent. */
export async function generateDraft(id: string, extra: string): Promise<Result<Draft>> {
  try {
    const r = await loadRequest(id);
    const draft = await draftPlan(r, extra || undefined);
    return { ok: true, data: draft };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "تعذّر توليد المسودة" };
  }
}

async function upsertPlan(id: string, input: PlanInput, extra: Record<string, unknown> = {}) {
  const sb = supabaseAdmin();
  const { data, error } = await sb.from("plans")
    .upsert({ request_id: id, ...input, ...extra, updated_at: new Date().toISOString() }, { onConflict: "request_id" })
    .select("public_token").single();
  if (error) throw error;
  return data.public_token as string;
}

export async function savePlan(id: string, raw: PlanInput): Promise<Result> {
  const { demo } = await requireStaff();
  const parsed = PlanInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "بيانات الخطة غير صالحة" };
  if (demo) return { ok: true, message: "وضع العرض: لم يُحفظ شيء" };
  try {
    await upsertPlan(id, parsed.data);
    await supabaseAdmin().from("trip_requests").update({ status: "drafting" }).eq("id", id).in("status", ["new"]);
    revalidatePath(`/admin/requests/${id}`);
    return { ok: true, message: "حُفظت المسودة" };
  } catch {
    return { ok: false, error: "تعذّر الحفظ" };
  }
}

export async function approveAndSend(id: string, raw: PlanInput): Promise<Result<{ link: string }>> {
  const { demo } = await requireStaff();
  const parsed = PlanInput.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "بيانات الخطة غير صالحة" };
  if (parsed.data.costs.length === 0) return { ok: false, error: "أضف التكاليف قبل الإرسال" };
  if (demo) return { ok: true, data: { link: `${SITE_URL}/p/demo` }, message: "وضع العرض: لم تُرسل رسالة" };

  try {
    const r = await loadRequest(id);
    const token = await upsertPlan(id, parsed.data, { status: "sent", sent_at: new Date().toISOString() });
    const link = `${SITE_URL}/p/${token}`;
    const sb = supabaseAdmin();
    await sb.from("trip_requests").update({ status: "sent" }).eq("id", id);

    if (!whatsappConfigured()) {
      revalidatePath(`/admin/requests/${id}`);
      return { ok: true, data: { link }, message: "حُفظت كمُرسلة. واتساب غير مُعدّ — أرسل الرابط يدوياً." };
    }
    const res = await sendPlanTemplate(r.whatsapp, r.name, link);
    await sb.from("whatsapp_messages").insert({
      direction: "out", phone: r.whatsapp, request_id: id, wa_message_id: res.messages?.[0]?.id ?? null,
      body: { type: "template", link },
    });
    revalidatePath(`/admin/requests/${id}`);
    return { ok: true, data: { link }, message: "أُرسلت الخطة على واتساب" };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "تعذّر الإرسال" };
  }
}
