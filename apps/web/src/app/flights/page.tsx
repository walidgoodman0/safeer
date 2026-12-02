import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsApp } from "@/components/icons";
import { waLink } from "@/lib/env";
import { bookingLink, cheapestFares, flightsConfigured, minutesToText, type Fare } from "@/lib/flights";
import { PlaceInput } from "./PlaceInput";
import { PHOTOS, placeFor } from "@/lib/places";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "طيران بأرخص سعر",
  description: "ابحث عن أرخص أسعار الطيران لكل شهر من مدينتك إلى وجهتك، واحجز مباشرة أو اطلب من سفير تنظيم الرحلة كاملة.",
};

type SP = { from?: string; to?: string; month?: string; ret?: string; direct?: string };

const POPULAR = [
  { from: "DAM", to: "IST", label: "دمشق ← إسطنبول" },
  { from: "BEY", to: "IST", label: "بيروت ← إسطنبول" },
  { from: "AMM", to: "DXB", label: "عمّان ← دبي" },
  { from: "BEY", to: "TBS", label: "بيروت ← تبليسي" },
  { from: "DXB", to: "KUL", label: "دبي ← كوالالمبور" },
];

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("ar", { weekday: "short", day: "numeric", month: "long" });
const fmtPrice = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default async function FlightsPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const ready = flightsConfigured();
  const searched = Boolean(sp.from);
  let fares: Fare[] = [];
  let error = false;
  if (ready && sp.from) {
    try {
      fares = await cheapestFares({ origin: sp.from, destination: sp.to || undefined, month: sp.month || undefined, returnMonth: sp.ret || undefined, direct: sp.direct === "1" });
    } catch { error = true; }
  }
  const cheapest = fares[0]?.price;

  return (
    <>
      <Header active="/flights" />
      <section className="relative overflow-hidden bg-ink pb-14 text-white">
        <Photo id={PHOTOS.flights.photo} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/80 to-ink" />
        <div className="container-site relative flex flex-col gap-3 pt-10">
          <span className="eyebrow">طيران</span>
          <h1 className="text-4xl font-extrabold md:text-5xl">أرخص سعر طيران <span className="neon-text">لكل شهر</span></h1>
          <p className="max-w-2xl text-lg leading-9 text-slate-body">نبحث لك في أسعار مئات شركات الطيران ونرتّبها من الأرخص. احجز التذكرة مباشرة، أو دع سفير يجهّز رحلتك كاملة مع الفندق والبرنامج.</p>

          <form action="/flights" method="get" role="search" aria-label="بحث عن رحلات طيران"
            className="mt-5 grid gap-4 rounded-3xl border border-kiwi/30 bg-white/5 p-5 shadow-glow backdrop-blur md:grid-cols-[1fr_1fr_180px_180px_auto] md:items-end">
            <PlaceInput name="from" label="من" defaultCode={sp.from} placeholder="دمشق، بيروت، عمّان…" required />
            <PlaceInput name="to" label="إلى (اختياري)" defaultCode={sp.to} placeholder="إسطنبول، دبي…" />
            <label className="flex flex-col gap-2 font-bold">شهر الذهاب<input type="month" name="month" defaultValue={sp.month} className="field font-en font-normal" /></label>
            <label className="flex flex-col gap-2 font-bold">شهر العودة<input type="month" name="ret" defaultValue={sp.ret} className="field font-en font-normal" /></label>
            <button className="btn-gold min-h-[52px] px-7">ابحث</button>
            <label className="flex items-center gap-2 text-sm text-slate-body md:col-span-5"><input type="checkbox" name="direct" value="1" defaultChecked={sp.direct === "1"} className="h-5 w-5 accent-kiwi" />رحلات مباشرة فقط</label>
          </form>

          <nav aria-label="وجهات شائعة" className="mt-2 flex flex-wrap gap-2">
            {POPULAR.map((p) => <Link key={p.label} href={`/flights?from=${p.from}&to=${p.to}`} className="chip-off">{p.label}</Link>)}
          </nav>
        </div>
      </section>

      <main className="container-site flex flex-col gap-5 pb-24 pt-8">
        {!searched && (
          <section aria-labelledby="pop-h" className="flex flex-col gap-4">
            <h2 id="pop-h" className="text-2xl font-extrabold">رحلات شائعة</h2>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
              {POPULAR.map((p) => {
                const place = placeFor(p.to);
                return (
                  <Link key={p.label} href={`/flights?from=${p.from}&to=${p.to}`} className="group relative flex min-h-[180px] items-end overflow-hidden rounded-2xl bg-night-soft">
                    {place && <Photo id={place.photo} alt={place.name} sizes="(max-width: 768px) 50vw, 20vw" className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />}
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 to-transparent" />
                    <span className="relative p-3.5 font-bold text-white">{p.label}</span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
        {!ready && (
          <div role="status" className="card flex flex-col gap-3 p-6">
            <span className="text-lg font-extrabold">خدمة الأسعار المباشرة قيد التفعيل</span>
            <span className="body">إلى أن تُفعّل، أرسل لنا وجهتك ونرسل لك أرخص الأسعار المتاحة على واتساب.</span>
            <a href={waLink("مرحباً، أريد أرخص سعر طيران إلى…")} target="_blank" rel="noopener noreferrer" className="btn-wa self-start"><WhatsApp size={18} /> اطلب السعر على واتساب</a>
          </div>
        )}

        {ready && error && <p role="alert" className="card p-5 font-bold text-[#FCA5A5]">تعذّر جلب الأسعار الآن، حاول مرة أخرى بعد قليل.</p>}

        {ready && searched && !error && fares.length === 0 && (
          <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-night-line2 p-12 text-center">
            <span className="text-xl font-extrabold">لا توجد أسعار محفوظة لهذا البحث</span>
            <span className="body">جرّب شهراً آخر أو أزل الوجهة لعرض أرخص الوجهات من مدينتك.</span>
          </div>
        )}

        {fares.length > 0 && (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h2 className="text-2xl font-extrabold">{fares.length} رحلة مرتّبة من الأرخص</h2>
              <span className="text-sm muted">أسعار وجدها المسافرون مؤخراً وقد تتغيّر عند الحجز</span>
            </div>
            <ul className="flex flex-col gap-3">
              {fares.map((f, i) => (
                <li key={`${f.link}-${i}`} className={`card flex flex-wrap items-center gap-5 p-5 ${f.price === cheapest ? "border-kiwi/60 shadow-glow" : ""}`}>
                  <span className="flex min-w-[90px] flex-col items-center rounded-xl bg-night-soft px-3 py-2">
                    <span className="font-en text-lg font-bold">{f.airline}</span>
                    <span className="font-en text-xs muted">{f.flight_number}</span>
                  </span>
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-en text-lg font-bold" dir="ltr">{f.origin_airport} → {f.destination_airport}</span>
                    <span className="body">{fmtDate(f.departure_at)}{f.return_at ? ` · عودة ${fmtDate(f.return_at)}` : " · ذهاب فقط"}</span>
                    <span className="text-sm muted">{f.transfers === 0 ? "مباشرة" : `${f.transfers} توقف`}{f.duration_to ? ` · ${minutesToText(f.duration_to)}` : ""}</span>
                  </span>
                  <span className="flex flex-col items-end gap-2">
                    {f.price === cheapest && <span className="badge bg-kiwi text-ink">الأرخص</span>}
                    <span className="font-en text-2xl font-bold text-white">{fmtPrice(f.price)}</span>
                    <span className="flex gap-2">
                      <Link href={`/plan?destination=${f.destination}&type=other`} className="btn-ocean min-h-[40px] px-3 text-sm">رحلة كاملة مع سفير</Link>
                      <a href={bookingLink(f)} target="_blank" rel="noopener noreferrer sponsored" className="btn-gold min-h-[40px] px-4 text-sm">احجز التذكرة</a>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs muted">تُعرض الأسعار بالدولار الأمريكي. يتم الحجز على موقع شريكنا Aviasales.</p>
          </>
        )}
      </main>
      <Footer />
    </>
  );
}
