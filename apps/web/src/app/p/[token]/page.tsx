import { notFound } from "next/navigation";
import { revalidatePath } from "next/cache";
import { Logo } from "@/components/Logo";
import { Check, WhatsApp } from "@/components/icons";
import { isDemo, waLink } from "@/lib/env";
import { recordResponse } from "@/lib/plan-response";
import { SAMPLE_PLAN } from "@/lib/sample-data";
import { supabaseAdmin } from "@/lib/supabase/server";
import type { Plan } from "@/lib/types";
import { placeFor, PHOTOS } from "@/lib/places";
import { Photo } from "@/components/Photo";

export const metadata = { title: "خطة رحلتك", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

type Row = Plan & { trip_requests: { name: string; destination?: string } | null };

async function load(token: string): Promise<Row | null> {
  if (isDemo) return token === "demo" ? { ...SAMPLE_PLAN, costs: [{ label: "الطيران", amount: 0 }], trip_requests: { name: "أحمد", destination: "إسطنبول" } } : null;
  const { data } = await supabaseAdmin().from("plans").select("*, trip_requests(name, destination)").eq("public_token", token)
    .in("status", ["sent", "approved", "changes_requested", "booked"]).maybeSingle();
  return (data as Row) ?? null;
}

export default async function CustomerPlan({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const plan = await load(token);
  if (!plan) notFound();
  const total = plan.costs.reduce((s, c) => s + Number(c.amount || 0), 0);
  const fmt = (n: number) => new Intl.NumberFormat("ar", { style: "currency", currency: plan.currency, maximumFractionDigits: 0 }).format(n);

  async function respond(form: FormData) {
    "use server";
    const answer = form.get("answer") === "approved" ? "approved" : "changes";
    if (isDemo) return;
    const p = await load(token);
    if (!p || p.customer_response) return;
    await recordResponse(p.id, p.request_id, answer);
    revalidatePath(`/p/${token}`);
  }

  return (
    <main className="min-h-screen pb-20">
      <header className="relative overflow-hidden bg-ocean">
        <Photo id={(placeFor(`${plan.trip_requests?.destination ?? ""} ${plan.title}`) ?? PHOTOS.hero).photo} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black/60 to-ink" />
        <div className="container-site relative flex max-w-3xl flex-col gap-16 pb-8 pt-5"><Logo />
          <span className="badge self-start bg-kiwi text-ink">خطتك الخاصة</span>
        </div>
      </header>
      <div className="container-site flex max-w-3xl flex-col gap-6 pt-8">
        <div className="flex flex-col gap-2">
          <span className="muted">أهلاً {plan.trip_requests?.name}، هذه خطة رحلتك</span>
          <h1 className="text-3xl font-extrabold md:text-4xl">{plan.title}</h1>
          {plan.summary && <p className="text-lg leading-9 body">{plan.summary}</p>}
        </div>

        <section aria-labelledby="days-h" className="flex flex-col gap-3">
          <h2 id="days-h" className="text-xl font-extrabold">البرنامج اليومي</h2>
          {plan.days.map((d) => (
            <div key={d.day} className="card flex flex-col gap-3 p-5">
              <div className="flex items-center gap-3">
                <span className="rounded-lg bg-ocean px-2.5 py-1.5 text-xs font-extrabold text-gold">اليوم {d.day}</span>
                <span className="text-lg font-bold">{d.title}</span>
              </div>
              {d.items.length > 0 && (
                <ul className="flex flex-col gap-2.5">
                  {d.items.map((it, i) => (
                    <li key={i} className="flex gap-3"><span className="w-14 flex-none font-en font-bold">{it.time}</span>
                      <span className="flex flex-col"><span className="font-bold">{it.title}</span>{it.note && <span className="text-sm muted">{it.note}</span>}</span></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        <section aria-labelledby="cost-h" className="card flex flex-col gap-2.5 p-5">
          <h2 id="cost-h" className="text-xl font-extrabold">التكاليف</h2>
          {plan.costs.map((c) => (
            <div key={c.label} className="flex justify-between border-t border-slate-line pt-2.5 dark:border-night-line"><span className="body">{c.label}</span><span className="font-en font-bold">{fmt(Number(c.amount))}</span></div>
          ))}
          <div className="flex justify-between border-t-2 border-ocean pt-3 text-xl font-extrabold dark:border-white"><span>الإجمالي</span><span className="font-en">{fmt(total)}</span></div>
        </section>

        {plan.customer_response === "approved" ? (
          <div role="status" className="flex items-center gap-3 rounded-2xl bg-teal-soft p-5 font-bold text-teal-ink"><Check />شكراً لموافقتك! سيتواصل معك فريقنا على واتساب لإتمام الحجز والدفع.</div>
        ) : plan.customer_response === "changes" ? (
          <div role="status" className="flex flex-col gap-3 rounded-2xl bg-[#FFF1E4] p-5 text-[#8A4B1F]">
            <span className="font-bold">وصلنا طلب التعديل. أخبرنا بما تريد تغييره على واتساب.</span>
            <a href={waLink(`أريد تعديلاً على خطتي: ${plan.title}`)} target="_blank" rel="noopener noreferrer" className="btn-wa self-start"><WhatsApp size={18} /> اكتب التعديل</a>
          </div>
        ) : (
          <form action={respond} className="flex flex-col gap-3 rounded-3xl bg-ocean p-6 text-white">
            <span className="text-lg font-extrabold">هل تناسبك الخطة؟</span>
            <span className="text-sm text-slate-body">لن نحجز أو نطلب أي دفعة قبل موافقتك.</span>
            <div className="grid gap-2.5 sm:grid-cols-2">
              <button name="answer" value="approved" className="btn-wa min-h-[52px]">موافق، احجزوا</button>
              <button name="answer" value="changes" className="btn min-h-[52px] border border-white/30 text-white">أريد تعديلاً</button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
