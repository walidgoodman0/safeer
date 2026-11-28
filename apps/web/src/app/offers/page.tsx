import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OfferCard } from "@/components/OfferCard";
import { listOffers } from "@/lib/data";
import { TRIP_TYPE_LABELS, type TripType } from "@/lib/types";

export const metadata: Metadata = {
  title: "سوق العروض",
  description: "عروض سفير بأسعار مُعلنة ومضمونة، وبرامج الشركات الشريكة الموثّقة.",
};
export const revalidate = 300;

const TYPES: TripType[] = ["family", "medical", "religious", "honeymoon", "adventure", "wellness", "nature", "cultural"];
const SOURCES = [{ v: "", label: "كل العروض" }, { v: "safeer", label: "عروض سفير" }, { v: "partners", label: "شركات شريكة" }];

export default async function OffersPage({ searchParams }: { searchParams: Promise<{ type?: string; source?: string }> }) {
  const { type, source } = await searchParams;
  const all = await listOffers({ type: type && type in TRIP_TYPE_LABELS ? type : undefined });
  const offers = all.filter((o) => (source === "safeer" ? o.is_safeer : source === "partners" ? !o.is_safeer : true));
  const href = (p: { type?: string; source?: string }) => {
    const q = new URLSearchParams();
    const t = p.type ?? type; const s = p.source ?? source;
    if (t) q.set("type", t); if (s) q.set("source", s);
    const qs = q.toString(); return qs ? `/offers?${qs}` : "/offers";
  };

  return (
    <>
      <Header active="/offers" />
      <section className="bg-ocean pb-10 text-white">
        <div className="container-site flex flex-col gap-2.5 pt-5">
          <h1 className="text-4xl font-extrabold md:text-5xl">سوق العروض</h1>
          <p className="max-w-2xl text-lg leading-9 text-slate-body">عروض سفير بأسعار مُعلنة ومضمونة، وبرامج الشركات الشريكة الموثّقة — اطلب سعرها على واتساب.</p>
        </div>
      </section>
      <main className="container-site flex flex-col gap-5 pb-24 pt-7">
        <nav aria-label="مصدر العرض" className="flex gap-1 self-start rounded-2xl bg-slate-soft p-1 dark:bg-night-soft">
          {SOURCES.map((s) => (
            <Link key={s.v} href={href({ source: s.v })} aria-current={(source ?? "") === s.v ? "page" : undefined}
              className={`min-h-[44px] content-center rounded-xl px-4 font-bold ${(source ?? "") === s.v ? "bg-white shadow-card dark:bg-night-surface" : "muted"}`}>{s.label}</Link>
          ))}
        </nav>
        <nav aria-label="نوع الرحلة" className="flex flex-wrap gap-2">
          <Link href={href({ type: "" })} className={!type ? "chip-on" : "chip-off"}>الكل</Link>
          {TYPES.map((t) => <Link key={t} href={href({ type: t })} className={type === t ? "chip-on" : "chip-off"}>{TRIP_TYPE_LABELS[t]}</Link>)}
        </nav>
        {offers.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{offers.map((o) => <OfferCard key={o.id} o={o} />)}</div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-slate-line2 p-14 text-center dark:border-night-line2">
            <span className="text-xl font-extrabold">لا توجد عروض بهذه الفلاتر حالياً</span>
            <span className="body">أخبرنا بما تريد ونجهّز لك برنامجاً خاصاً.</span>
            <Link href={type ? `/plan?type=${type}` : "/plan"} className="btn-gold">خطّط رحلتك معنا</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
