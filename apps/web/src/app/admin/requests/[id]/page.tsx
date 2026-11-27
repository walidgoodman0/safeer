import Link from "next/link";
import { notFound } from "next/navigation";
import { requireStaff } from "@/lib/admin";
import { aiConfigured } from "@/lib/ai";
import { SITE_URL } from "@/lib/env";
import { SAMPLE_PLAN, SAMPLE_REQUEST } from "@/lib/sample-data";
import { supabaseAdmin } from "@/lib/supabase/server";
import { BUDGET_LABELS, STATUS_LABELS, TRIP_TYPE_LABELS, type Plan, type TripRequest } from "@/lib/types";
import { whatsappConfigured } from "@/lib/whatsapp";
import { PlanEditor } from "./PlanEditor";

export default async function RequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { demo } = await requireStaff();
  let r: TripRequest = SAMPLE_REQUEST;
  let plan: (Plan & { internal_notes?: string | null }) | null = SAMPLE_PLAN;
  if (!demo) {
    const sb = supabaseAdmin();
    const { data } = await sb.from("trip_requests").select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    r = data as TripRequest;
    const { data: p } = await sb.from("plans").select("*").eq("request_id", id).maybeSingle();
    plan = (p as Plan) ?? null;
  }

  return (
    <div className="flex flex-col gap-5">
      <Link href="/admin" className="text-sm font-bold muted">→ كل الطلبات</Link>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold">{r.name} · {r.destination}</h1>
        <span className="badge bg-gold text-ocean">{STATUS_LABELS[r.status]}</span>
        <span className="badge bg-ocean text-gold">داخلي · لا يراه العميل</span>
      </div>
      <dl className="card grid gap-4 p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["واتساب", <span key="w" dir="ltr" className="font-en">+{r.whatsapp}</span>],
          ["المدة", `${r.days ?? "—"} أيام${r.flexible ? " · مرنة" : ""}${r.start_date ? ` · من ${r.start_date}` : ""}`],
          ["المسافرون", `${r.adults} بالغين · ${r.children} أطفال · ${r.infants} رُضّع`],
          ["الميزانية", `${BUDGET_LABELS[r.budget_level]}${r.budget_note ? ` — ${r.budget_note}` : ""}`],
          ["النوع", r.trip_types.map((t) => TRIP_TYPE_LABELS[t] ?? t).join("، ")],
          ["ملاحظات العميل", r.notes ?? "—"],
        ].map(([k, v]) => (
          <div key={String(k)} className="flex flex-col gap-1"><dt className="muted">{k}</dt><dd className="font-bold">{v}</dd></div>
        ))}
      </dl>
      <PlanEditor
        requestId={r.id}
        initial={plan ? { title: plan.title, summary: plan.summary, currency: plan.currency, days: plan.days, costs: plan.costs, internal_notes: plan.internal_notes ?? "" }
          : { title: `رحلة ${r.destination}`, summary: "", currency: "USD", days: [], costs: [], internal_notes: "" }}
        sentLink={plan?.sent_at ? `${SITE_URL}/p/${plan.public_token}` : null}
        customerName={r.name}
        aiReady={aiConfigured()}
        waReady={whatsappConfigured()}
      />
    </div>
  );
}
