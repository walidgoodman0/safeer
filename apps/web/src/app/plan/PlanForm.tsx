"use client";

import { useActionState, useState } from "react";
import { submitTripRequest, type PlanState } from "./actions";
import { FORM_TYPES } from "@/lib/trip-types";
import { TRIP_TYPE_LABELS, type TripType } from "@/lib/types";
import { WhatsApp } from "@/components/icons";

const STEPS = ["الوجهة والموعد", "المسافرون والنوع", "المستوى والتفاصيل", "التواصل"];
const BUDGETS = [
  { v: "economy", label: "اقتصادية", sub: "أفضل قيمة، فنادق 3★ ومواصلات عامة" },
  { v: "mid", label: "متوسطة", sub: "توازن بين الراحة والسعر، فنادق 4★" },
  { v: "comfort", label: "مريحة", sub: "فنادق 5★، تنقلات خاصة وتجارب مميزة" },
] as const;

function Counter({ name, label, sub, value, set, min }: { name: string; label: string; sub: string; value: number; set: (n: number) => void; min: number }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl border border-slate-line bg-paper p-4 dark:border-night-line dark:bg-night-bg">
      <span className="flex flex-col"><span className="font-bold">{label}</span><span className="text-[13px] muted">{sub}</span></span>
      <span className="flex items-center justify-between">
        <button type="button" aria-label={`إنقاص ${label}`} onClick={() => set(Math.max(min, value - 1))}
          className="h-11 w-11 rounded-xl border-[1.5px] border-slate-line2 text-xl dark:border-night-line2">−</button>
        <output aria-live="polite" className="font-en text-2xl font-bold">{value}</output>
        <button type="button" aria-label={`زيادة ${label}`} onClick={() => set(Math.min(50, value + 1))}
          className="h-11 w-11 rounded-xl bg-violet text-xl text-white shadow-glow">+</button>
      </span>
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

export function PlanForm({ initial }: { initial: { destination?: string; days?: string; adults?: string; type?: string; offer?: string } }) {
  const [step, setStep] = useState(0);
  const [adults, setAdults] = useState(Math.max(1, Number(initial.adults) || 2));
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [types, setTypes] = useState<TripType[]>(initial.type ? [initial.type as TripType] : ["family"]);
  const [budget, setBudget] = useState<(typeof BUDGETS)[number]["v"]>("mid");
  const [state, action, pending] = useActionState<PlanState, FormData>(submitTripRequest, undefined);

  const toggleType = (t: TripType) => setTypes((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const last = step === STEPS.length - 1;

  return (
    <form action={action} className="card overflow-hidden shadow-card" noValidate>
      <ol aria-label="مراحل الطلب" className="grid grid-cols-4 gap-2.5 border-b border-slate-line p-6 dark:border-night-line">
        {STEPS.map((s, i) => (
          <li key={s} className="flex flex-col gap-2" aria-current={i === step ? "step" : undefined}>
            <span className={`h-1.5 rounded ${i <= step ? "bg-gold" : "bg-slate-line dark:bg-night-line"}`} />
            <span className={`text-sm ${i === step ? "font-extrabold" : "muted"}`}>{i + 1} · {s}</span>
          </li>
        ))}
      </ol>

      <div className="flex min-h-[420px] flex-col gap-6 p-6 md:p-7">
        {/* Each step stays mounted (hidden) so all fields are submitted together. */}
        <fieldset hidden={step !== 0} className="flex flex-col gap-5">
          <legend className="mb-5 text-2xl font-extrabold">إلى أين، ومتى؟</legend>
          <label className="flex flex-col gap-2 font-bold">الوجهة
            <input name="destination" required defaultValue={initial.destination} className="field font-normal" placeholder="مثال: إسطنبول، أو «لا أعرف بعد — اقترحوا عليّ»" />
          </label>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 font-bold">تاريخ السفر<input name="start_date" type="date" className="field font-en font-normal" /></label>
            <label className="flex flex-col gap-2 font-bold">عدد الأيام<input name="days" type="number" min={1} max={60} defaultValue={initial.days} placeholder="6" className="field font-en font-normal" /></label>
          </div>
          <label className="flex items-center gap-2.5 body"><input type="checkbox" name="flexible" value="true" className="h-5 w-5 accent-teal" />تواريخي مرنة (± أسبوع)</label>
        </fieldset>

        <fieldset hidden={step !== 1} className="flex flex-col gap-5">
          <legend className="mb-5 text-2xl font-extrabold">من سيسافر، وما نوع الرحلة؟</legend>
          <div className="grid gap-3 sm:grid-cols-3">
            <Counter name="adults" label="بالغون" sub="12 سنة فأكثر" value={adults} set={setAdults} min={1} />
            <Counter name="children" label="أطفال" sub="2–11 سنة" value={children} set={setChildren} min={0} />
            <Counter name="infants" label="رُضّع" sub="أقل من سنتين" value={infants} set={setInfants} min={0} />
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-bold">نوع الرحلة (اختر واحداً أو أكثر)</span>
            <div className="flex flex-wrap gap-2">
              {FORM_TYPES.map((t) => (
                <button key={t} type="button" aria-pressed={types.includes(t)} onClick={() => toggleType(t)}
                  className={types.includes(t) ? "chip border-gold bg-gold font-bold text-ocean" : "chip-off"}>{TRIP_TYPE_LABELS[t]}</button>
              ))}
            </div>
            {types.map((t) => <input key={t} type="hidden" name="trip_types" value={t} />)}
          </div>
        </fieldset>

        <fieldset hidden={step !== 2} className="flex flex-col gap-5">
          <legend className="mb-5 text-2xl font-extrabold">ما مستوى الرحلة الذي يناسبك؟</legend>
          <div role="radiogroup" aria-label="مستوى الميزانية" className="grid gap-3 sm:grid-cols-3">
            {BUDGETS.map((b) => (
              <button key={b.v} type="button" role="radio" aria-checked={budget === b.v} onClick={() => setBudget(b.v)}
                className={`flex flex-col gap-1.5 rounded-2xl border-[1.5px] p-4 text-right ${budget === b.v ? "border-violet bg-violet/20 text-white shadow-glow" : "border-night-line2 hover:border-violet/60"}`}>
                <span className="text-lg font-extrabold">{b.label}</span><span className="text-sm leading-6 opacity-85">{b.sub}</span>
              </button>
            ))}
          </div>
          <input type="hidden" name="budget_level" value={budget} />
          <label className="flex flex-col gap-2 font-bold">ميزانية تقريبية (اختياري)<input name="budget_note" className="field font-normal" placeholder="مثال: حوالي 3000 دولار للعائلة" /></label>
          <label className="flex flex-col gap-2 font-bold">أي تفاصيل تهمّنا معرفتها؟
            <textarea name="notes" rows={4} className="field py-3 font-normal" placeholder="مثال: فندق قريب من البحر، مطاعم حلال، نشاطات للأطفال" /></label>
        </fieldset>

        <fieldset hidden={step !== 3} className="flex flex-col gap-5">
          <legend className="mb-5 text-2xl font-extrabold">أين نرسل لك الخطة؟</legend>
          <div className="grid gap-3.5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 font-bold">الاسم<input name="name" required autoComplete="given-name" className="field font-normal" placeholder="اسمك الأول" /></label>
            <label className="flex flex-col gap-2 font-bold">رقم واتساب<input name="whatsapp" type="tel" required dir="ltr" autoComplete="tel" className="field text-right font-en font-normal" placeholder="+963 9xx xxx xxx" /></label>
          </div>
          <div className="flex gap-3 rounded-2xl bg-teal-soft p-4 leading-8 dark:bg-teal/15">
            <WhatsApp className="mt-1 flex-none text-whatsapp" size={22} />
            تصلك الخطة الكاملة مع التكاليف على هذا الرقم. لن نحجز أو نطلب أي دفعة قبل موافقتك.
          </div>
          <label className="flex items-start gap-2.5 text-sm leading-7 body"><input type="checkbox" name="consent" className="mt-1.5 h-5 w-5 accent-teal" />أوافق على تواصل فريق سفير معي عبر واتساب بخصوص هذا الطلب.</label>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          {initial.offer && <input type="hidden" name="offer_slug" value={initial.offer} />}
        </fieldset>

        {state?.error && <p role="alert" className="rounded-xl bg-[#FDECEC] p-3 font-bold text-[#B42318]">{state.error}</p>}
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-line p-5 dark:border-night-line">
        <button type="button" onClick={() => setStep((s) => Math.max(0, s - 1))} className={`btn-outline ${step === 0 ? "invisible" : ""}`}>→ السابق</button>
        {last ? (
          <button type="submit" disabled={pending} className="btn-wa min-h-[52px] px-7 text-[17px]">{pending ? "جارٍ الإرسال…" : "أرسل الطلب"}</button>
        ) : (
          <button type="button" onClick={() => setStep((s) => s + 1)} className="btn-gold min-h-[52px] px-7 text-[17px]">التالي ←</button>
        )}
      </div>
    </form>
  );
}
