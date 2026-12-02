import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OfferCard } from "@/components/OfferCard";
import { Photo } from "@/components/Photo";
import { listOffers } from "@/lib/data";
import { PHOTOS, PLACES, placeFor } from "@/lib/places";
import { TRIP_TYPE_LABELS, type TripType } from "@/lib/types";

export const metadata: Metadata = {
  title: "برامجنا",
  description: "برامج سفير السياحية المتكاملة: إسطنبول، طرابزون، دبي، عمرة، ماليزيا، جورجيا، باكو، البحر الميت والسياحة العلاجية — يوماً بيوم مع كل ما يشمله البرنامج.",
};
export const revalidate = 300;

export default async function ProgramsPage({ searchParams }: { searchParams: Promise<{ type?: string; dest?: string }> }) {
  const { type, dest } = await searchParams;
  const all = await listOffers({ safeerOnly: true });
  const types = Array.from(new Set(all.map((p) => p.trip_type))) as TripType[];
  const dests = PLACES.filter((pl) => all.some((p) => placeFor(`${p.destination} ${p.title} ${p.country}`)?.key === pl.key));
  const programs = all
    .filter((p) => !type || p.trip_type === type)
    .filter((p) => !dest || placeFor(`${p.destination} ${p.title} ${p.country}`)?.key === dest);
  const destPlace = dest ? PLACES.find((p) => p.key === dest) : null;

  const href = (p: { type?: string; dest?: string }) => {
    const q = new URLSearchParams();
    const t = p.type ?? type; const d = p.dest ?? dest;
    if (t) q.set("type", t); if (d) q.set("dest", d);
    const qs = q.toString(); return qs ? `/offers?${qs}` : "/offers";
  };

  return (
    <>
      <Header active="/offers" />
      <section className="relative overflow-hidden bg-ink pb-12 text-white">
        <Photo id={(destPlace ?? PHOTOS.istanbulAlt).photo} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/80 to-ink" />
        <div className="container-site relative flex flex-col gap-3 pt-14">
          <span className="eyebrow">برامجنا</span>
          <h1 className="text-4xl font-extrabold md:text-5xl">{destPlace ? `برامجنا في ${destPlace.name}` : "برامج صمّمها فريق سفير"}</h1>
          <p className="max-w-2xl text-lg leading-9 text-slate-body">كل برنامج يشمل الإقامة والتنقلات والجولات المذكورة، يوماً بيوم. احجز كما هو، أو اطلب تعديله على مقاسك.</p>
        </div>
      </section>

      <main className="container-site flex flex-col gap-5 pb-24 pt-7">
        <nav aria-label="نوع البرنامج" className="flex flex-wrap gap-2">
          <Link href={href({ type: "" })} className={!type ? "chip-on" : "chip-off"}>كل الأنواع</Link>
          {types.map((t) => <Link key={t} href={href({ type: t })} className={type === t ? "chip-on" : "chip-off"}>{TRIP_TYPE_LABELS[t]}</Link>)}
        </nav>
        <nav aria-label="الوجهة" className="flex flex-wrap gap-2">
          <Link href={href({ dest: "" })} className={!dest ? "chip-on" : "chip-off"}>كل الوجهات</Link>
          {dests.map((d) => <Link key={d.key} href={href({ dest: d.key })} className={dest === d.key ? "chip-on" : "chip-off"}>{d.name}</Link>)}
        </nav>

        {programs.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{programs.map((o) => <OfferCard key={o.id} o={o} />)}</div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-3xl border-2 border-dashed border-night-line2 p-14 text-center">
            <span className="text-xl font-extrabold">لا يوجد برنامج جاهز بهذا الاختيار بعد</span>
            <span className="body">نصمّم لك برنامجاً خاصاً ونرسله على واتساب مع التكاليف.</span>
            <Link href={`/plan?${new URLSearchParams({ ...(type ? { type } : {}), ...(destPlace ? { destination: destPlace.name } : {}) })}`} className="btn-gold">صمّم رحلتك بنفسك</Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
