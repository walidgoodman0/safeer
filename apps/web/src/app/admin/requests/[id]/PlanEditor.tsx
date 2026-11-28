"use client";

import { useMemo, useState, useTransition } from "react";
import { approveAndSend, generateDraft, savePlan, type PlanInput } from "./actions";
import { WhatsApp } from "@/components/icons";

type Props = { requestId: string; initial: PlanInput; sentLink: string | null; customerName: string; aiReady: boolean; waReady: boolean };

export function PlanEditor({ requestId, initial, sentLink, customerName, aiReady, waReady }: Props) {
  const [plan, setPlan] = useState<PlanInput>(initial);
  const [extra, setExtra] = useState("");
  const [msg, setMsg] = useState<{ kind: "ok" | "err"; text: string } | null>(null);
  const [link, setLink] = useState(sentLink);
  const [pending, start] = useTransition();

  const total = useMemo(() => plan.costs.reduce((s, c) => s + (Number(c.amount) || 0), 0), [plan.costs]);
  const fmt = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: plan.currency || "USD", maximumFractionDigits: 0 }).format(n);

  const set = <K extends keyof PlanInput>(k: K, v: PlanInput[K]) => setPlan((p) => ({ ...p, [k]: v }));
  const setDay = (i: number, d: PlanInput["days"][number]) => set("days", plan.days.map((x, j) => (j === i ? d : x)));
  const moveDay = (i: number, dir: -1 | 1) => {
    const j = i + dir; if (j < 0 || j >= plan.days.length) return;
    const days = [...plan.days]; [days[i], days[j]] = [days[j], days[i]];
    set("days", days.map((d, k) => ({ ...d, day: k + 1 })));
  };

  function run(fn: () => Promise<{ ok: boolean; error?: string; message?: string }>) {
    setMsg(null);
    start(async () => {
      const r = await fn();
      setMsg(r.ok ? { kind: "ok", text: r.message ?? "تم" } : { kind: "err", text: r.error ?? "خطأ" });
    });
  }

  return (
    <div className="flex flex-wrap items-start gap-5">
      {/* Internal assistant */}
      <section aria-labelledby="ai-h" className="card flex flex-[1_1_300px] flex-col gap-3 p-5">
        <h2 id="ai-h" className="text-lg font-extrabold">المساعد الداخلي (AI)</h2>
        <p className="text-sm leading-7 muted">يجهّز مسودة من بيانات الطلب. لا يراه العميل، ولا يُحفظ أو يُرسل شيء قبل مراجعتك.</p>
        {!aiReady && <p className="rounded-lg bg-[#FFF1E4] p-2.5 text-xs text-[#8A4B1F]">مفتاح AI غير مُعدّ — ستحصل على هيكل أيام فارغ فقط.</p>}
        <label className="flex flex-col gap-2 text-sm font-bold">تعليمات إضافية (اختياري)
          <textarea value={extra} onChange={(e) => setExtra(e.target.value)} rows={3} className="field py-2.5 font-normal" placeholder="مثال: ركّز على أنشطة الأطفال، اجعل اليوم الرابع حراً" />
        </label>
        <button type="button" disabled={pending} className="btn-ocean"
          onClick={() => run(async () => {
            const r = await generateDraft(requestId, extra);
            if (r.ok && r.data) setPlan((p) => ({ ...p, title: r.data!.title, summary: r.data!.summary, days: r.data!.days }));
            return r.ok ? { ok: true, message: "جُهّزت المسودة — راجعها قبل الحفظ" } : r;
          })}>
          {pending ? "جارٍ التجهيز…" : "جهّز مسودة البرنامج"}
        </button>
      </section>

      {/* Plan editor */}
      <section aria-labelledby="plan-h" className="flex min-w-0 flex-[999_1_520px] flex-col gap-4">
        <h2 id="plan-h" className="sr-only">البرنامج</h2>
        <div className="card flex flex-col gap-3 p-5">
          <label className="flex flex-col gap-2 text-sm font-bold">عنوان الخطة<input value={plan.title} onChange={(e) => set("title", e.target.value)} className="field font-normal" /></label>
          <label className="flex flex-col gap-2 text-sm font-bold">ملخص للعميل<textarea value={plan.summary} onChange={(e) => set("summary", e.target.value)} rows={2} className="field py-2.5 font-normal" /></label>
        </div>
        {plan.days.map((d, i) => (
          <div key={i} className="card flex flex-col gap-3 p-4">
            <div className="flex items-center gap-2">
              <span className="rounded-lg bg-ocean px-2.5 py-1.5 text-xs font-extrabold text-gold">اليوم {d.day}</span>
              <input aria-label={`عنوان اليوم ${d.day}`} value={d.title} onChange={(e) => setDay(i, { ...d, title: e.target.value })} className="field min-h-[44px] flex-1 font-bold" />
              <button type="button" aria-label="انقل اليوم للأعلى" onClick={() => moveDay(i, -1)} className="btn-outline min-h-[40px] px-3">↑</button>
              <button type="button" aria-label="انقل اليوم للأسفل" onClick={() => moveDay(i, 1)} className="btn-outline min-h-[40px] px-3">↓</button>
              <button type="button" aria-label="احذف اليوم" onClick={() => set("days", plan.days.filter((_, j) => j !== i).map((x, k) => ({ ...x, day: k + 1 })))} className="btn-outline min-h-[40px] px-3 text-[#B42318]">×</button>
            </div>
            {d.items.map((it, k) => (
              <div key={k} className="grid grid-cols-[80px_1fr_1fr_auto] gap-2">
                <input aria-label="الوقت" value={it.time} onChange={(e) => setDay(i, { ...d, items: d.items.map((x, m) => (m === k ? { ...x, time: e.target.value } : x)) })} className="field min-h-[42px] px-2 font-en" />
                <input aria-label="النشاط" value={it.title} onChange={(e) => setDay(i, { ...d, items: d.items.map((x, m) => (m === k ? { ...x, title: e.target.value } : x)) })} className="field min-h-[42px]" />
                <input aria-label="ملاحظة" value={it.note} onChange={(e) => setDay(i, { ...d, items: d.items.map((x, m) => (m === k ? { ...x, note: e.target.value } : x)) })} className="field min-h-[42px]" />
                <button type="button" aria-label="احذف النشاط" onClick={() => setDay(i, { ...d, items: d.items.filter((_, m) => m !== k) })} className="btn-outline min-h-[42px] px-3">×</button>
              </div>
            ))}
            <button type="button" onClick={() => setDay(i, { ...d, items: [...d.items, { time: "", title: "", note: "" }] })} className="self-start text-sm font-bold text-teal-ink dark:text-teal-light">+ نشاط</button>
          </div>
        ))}
        <button type="button" onClick={() => set("days", [...plan.days, { day: plan.days.length + 1, title: "", items: [] }])} className="btn-outline border-dashed">+ أضف يوماً</button>
        <label className="card flex flex-col gap-2 p-5 text-sm font-bold">ملاحظات داخلية (لا تُرسل)
          <textarea value={plan.internal_notes ?? ""} onChange={(e) => set("internal_notes", e.target.value)} rows={2} className="field py-2.5 font-normal" /></label>
      </section>

      {/* Costs + send */}
      <aside className="flex flex-[1_1_320px] flex-col gap-4">
        <section aria-labelledby="cost-h" className="card flex flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <h2 id="cost-h" className="text-lg font-extrabold">التكاليف</h2>
            <select aria-label="العملة" value={plan.currency} onChange={(e) => set("currency", e.target.value)} className="field min-h-[40px] w-auto px-2 font-en text-sm">
              {["USD", "EUR", "SAR", "AED", "TRY", "SYP"].map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>
          {plan.costs.map((c, i) => (
            <div key={i} className="flex gap-2">
              <input aria-label="البند" value={c.label} onChange={(e) => set("costs", plan.costs.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} className="field min-h-[42px] flex-1" />
              <input aria-label="المبلغ" type="number" min={0} value={c.amount} dir="ltr" onChange={(e) => set("costs", plan.costs.map((x, j) => (j === i ? { ...x, amount: Number(e.target.value) } : x)))} className="field min-h-[42px] w-28 font-en" />
              <button type="button" aria-label="احذف البند" onClick={() => set("costs", plan.costs.filter((_, j) => j !== i))} className="btn-outline min-h-[42px] px-3">×</button>
            </div>
          ))}
          <div className="flex flex-wrap gap-1.5">
            {["الطيران", "الفندق", "الجولات والأنشطة", "النقل", "التأمين", "رسوم الخدمة"].filter((l) => !plan.costs.some((c) => c.label === l)).map((l) => (
              <button key={l} type="button" onClick={() => set("costs", [...plan.costs, { label: l, amount: 0 }])} className="chip-off min-h-[34px] px-3 text-xs">+ {l}</button>
            ))}
          </div>
          <div className="flex justify-between border-t border-slate-line pt-3 text-lg font-extrabold dark:border-night-line"><span>الإجمالي للعميل</span><span className="font-en">{fmt(total)}</span></div>
        </section>

        <section aria-labelledby="wa-h" className="flex flex-col gap-3 rounded-xl2 bg-ocean p-5 text-white">
          <h2 id="wa-h" className="font-extrabold">الإرسال للعميل</h2>
          <p className="whitespace-pre-line rounded-xl bg-white p-3 text-sm leading-7 text-ocean">{`أهلاً ${customerName}، خطة رحلتك من سفير جاهزة مع التكاليف كاملة. راجعها ووافق من هنا: [رابط الخطة]`}</p>
          {!waReady && <p className="text-xs text-cyan-light">واتساب غير مُعدّ: سيُحفظ الرابط لترسله يدوياً.</p>}
          {link && <a href={link} target="_blank" rel="noopener noreferrer" className="break-all font-en text-xs text-teal-light underline">{link}</a>}
          <div className="flex gap-2">
            <button type="button" disabled={pending} onClick={() => run(() => savePlan(requestId, plan))} className="btn flex-1 border border-white/25 text-white">حفظ كمسودة</button>
            <button type="button" disabled={pending} className="btn-wa flex-[1.4]"
              onClick={() => run(async () => {
                const r = await approveAndSend(requestId, plan);
                if (r.ok && r.data) setLink(r.data.link);
                return r;
              })}><WhatsApp size={18} /> اعتمد وأرسل</button>
          </div>
          {msg && <p role="status" className={`rounded-lg p-2.5 text-sm font-bold ${msg.kind === "ok" ? "bg-teal-soft text-teal-ink" : "bg-[#FDECEC] text-[#B42318]"}`}>{msg.text}</p>}
        </section>
      </aside>
    </div>
  );
}
