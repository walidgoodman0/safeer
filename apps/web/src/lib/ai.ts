import "server-only";
import { z } from "zod";
import type { PlanDay, TripRequest } from "./types";
import { BUDGET_LABELS, TRIP_TYPE_LABELS } from "./types";

/**
 * INTERNAL planner. Called only from admin server actions — the customer never sees
 * that an AI drafted the plan. A human reviews, edits and approves before anything is sent.
 */

const DraftSchema = z.object({
  title: z.string(),
  summary: z.string(),
  days: z.array(z.object({
    day: z.number(),
    title: z.string(),
    items: z.array(z.object({ time: z.string(), title: z.string(), note: z.string() })),
  })),
});
export type Draft = z.infer<typeof DraftSchema>;

function prompt(r: TripRequest, extra?: string) {
  const types = r.trip_types.map((t) => TRIP_TYPE_LABELS[t]).join("، ");
  return `أنت مخطط رحلات خبير في شركة سياحة عربية. جهّز مسودة برنامج يومي يراجعها موظف قبل إرسالها للعميل.
الوجهة: ${r.destination}
المدة: ${r.days ?? "غير محددة"} أيام ${r.flexible ? "(التواريخ مرنة)" : ""}
المسافرون: ${r.adults} بالغين، ${r.children} أطفال، ${r.infants} رُضّع
نوع الرحلة: ${types}
مستوى الميزانية: ${BUDGET_LABELS[r.budget_level]} ${r.budget_note ? `— ${r.budget_note}` : ""}
ملاحظات العميل: ${r.notes ?? "لا يوجد"}
${extra ? `تعليمات إضافية من الموظف: ${extra}` : ""}

القواعد: اكتب بالعربية الفصحى البسيطة. لا تذكر أسعاراً. راعِ إيقاعاً مريحاً إن وُجد أطفال أو كبار سن.
أجب بـ JSON فقط بهذا الشكل دون أي نص آخر:
{"title":"...","summary":"جملتان","days":[{"day":1,"title":"...","items":[{"time":"09:30","title":"...","note":"..."}]}]}`;
}

async function callAnthropic(text: string) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": process.env.ANTHROPIC_API_KEY ?? "",
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL,
      max_tokens: 4000,
      messages: [{ role: "user", content: text }],
    }),
  });
  if (!res.ok) throw new Error(`AI request failed (${res.status}): ${await res.text()}`);
  const json = await res.json();
  return (json.content ?? []).map((c: { text?: string }) => c.text ?? "").join("");
}

async function callOpenAI(text: string) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "content-type": "application/json", authorization: `Bearer ${process.env.OPENAI_API_KEY ?? ""}` },
    body: JSON.stringify({
      model: process.env.AI_MODEL,
      response_format: { type: "json_object" },
      messages: [{ role: "user", content: text }],
    }),
  });
  if (!res.ok) throw new Error(`AI request failed (${res.status}): ${await res.text()}`);
  const json = await res.json();
  return json.choices?.[0]?.message?.content ?? "";
}

export function aiConfigured() {
  const p = process.env.AI_PROVIDER ?? "anthropic";
  const key = p === "openai" ? process.env.OPENAI_API_KEY : process.env.ANTHROPIC_API_KEY;
  return Boolean(key && process.env.AI_MODEL);
}

export async function draftPlan(r: TripRequest, extra?: string): Promise<Draft> {
  if (!aiConfigured()) {
    // Fallback skeleton so the admin flow works without an AI key.
    const n = Math.max(1, Math.min(r.days ?? 3, 14));
    const days: PlanDay[] = Array.from({ length: n }, (_, i) => ({ day: i + 1, title: `اليوم ${i + 1}`, items: [] }));
    return { title: `رحلة ${r.destination}`, summary: "", days };
  }
  const text = prompt(r, extra);
  const raw = (process.env.AI_PROVIDER ?? "anthropic") === "openai" ? await callOpenAI(text) : await callAnthropic(text);
  const jsonText = raw.slice(raw.indexOf("{"), raw.lastIndexOf("}") + 1);
  return DraftSchema.parse(JSON.parse(jsonText));
}
