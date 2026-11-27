"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isDemo } from "@/lib/env";
import { supabaseAdmin } from "@/lib/supabase/server";
import { normalizePhone } from "@/lib/whatsapp";

const Schema = z.object({
  destination: z.string().trim().min(2, "اكتب الوجهة").max(120),
  start_date: z.string().optional().transform((v) => (v ? v : null)),
  days: z.coerce.number().int().min(1).max(60).optional().catch(undefined),
  flexible: z.coerce.boolean().default(false),
  adults: z.coerce.number().int().min(1).max(50),
  children: z.coerce.number().int().min(0).max(50),
  infants: z.coerce.number().int().min(0).max(20),
  trip_types: z.array(z.string()).max(12),
  budget_level: z.enum(["economy", "mid", "comfort"]),
  budget_note: z.string().max(200).optional(),
  notes: z.string().max(2000).optional(),
  name: z.string().trim().min(2, "اكتب اسمك").max(80),
  whatsapp: z.string().transform(normalizePhone).refine((v) => v.length >= 8 && v.length <= 15, "رقم واتساب غير صحيح"),
  consent: z.literal("on", { errorMap: () => ({ message: "يجب الموافقة على التواصل عبر واتساب" }) }),
  offer_slug: z.string().optional(),
  website: z.string().max(0).optional(), // honeypot
});

export type PlanState = { error?: string } | undefined;

export async function submitTripRequest(_prev: PlanState, form: FormData): Promise<PlanState> {
  const parsed = Schema.safeParse({
    ...Object.fromEntries(form.entries()),
    trip_types: form.getAll("trip_types"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "تحقق من البيانات" };
  const { consent, website, ...data } = parsed.data;
  void website;

  if (!isDemo) {
    const { error } = await supabaseAdmin().from("trip_requests").insert({ ...data, consent: consent === "on" });
    if (error) {
      console.error("trip_requests insert", error);
      return { error: "تعذّر إرسال الطلب، حاول مرة أخرى أو راسلنا على واتساب." };
    }
  }
  redirect("/plan/sent");
}
