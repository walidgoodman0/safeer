import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Check, WhatsApp, X } from "@/components/icons";
import { formatMoney, getOffer } from "@/lib/data";
import { SITE_URL, waLink } from "@/lib/env";
import { TRIP_TYPE_LABELS } from "@/lib/types";
import { photoForOffer } from "@/lib/places";
import { Photo } from "@/components/Photo";
import { durationLabel } from "@/components/OfferCard";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = await getOffer((await params).slug);
  if (!o) return {};
  return { title: o.title, description: `${o.title} · ${o.nights} ليالٍ · ${o.destination}، ${o.country}` };
}

export default async function OfferPage({ params }: Props) {
  const o = await getOffer((await params).slug);
  if (!o) notFound();
  const price = o.is_safeer ? formatMoney(o.price_per_person, o.currency) : null;
  const photo = photoForOffer(o);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Trip", name: o.title, url: `${SITE_URL}/offers/${o.slug}`,
    itinerary: o.itinerary.map((d) => ({ "@type": "TouristAttraction", name: d.title })),
    ...(o.is_safeer && o.price_per_person != null
      ? { offers: { "@type": "Offer", price: o.price_per_person, priceCurrency: o.currency } } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header active="/offers" />
      <main className="container-site flex flex-col gap-7 pb-24 pt-7">
        <nav aria-label="مسار التنقل" className="flex gap-2 text-sm muted">
          <Link href="/">الرئيسية</Link><span aria-hidden>/</span><Link href="/offers">برامجنا</Link><span aria-hidden>/</span><span className="text-ocean dark:text-white">{o.title}</span>
        </nav>
        <div className="relative flex h-72 items-end overflow-hidden rounded-[26px] p-7 text-white md:h-[420px]" style={{ background: o.cover_color }}>
          {photo && <Photo id={photo} alt={`${o.destination}، ${o.country}`} priority sizes="100vw" className="absolute inset-0 h-full w-full" />}
          <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span className="badge absolute right-5 top-5 z-10 bg-kiwi text-ink">برنامج من سفير</span>
          <div className="relative flex flex-col gap-1">
            <span className="opacity-85">{o.country} · {TRIP_TYPE_LABELS[o.trip_type]}</span>
            <h1 className="text-3xl font-extrabold md:text-5xl">{o.title}</h1>
            <span className="text-lg font-bold text-kiwi-light">{durationLabel(o.nights)} · {o.destination}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-start gap-7">
          <div className="flex min-w-0 flex-[999_1_560px] flex-col gap-7">
            {o.description && (
              <section aria-labelledby="about-h" className="flex flex-col gap-3">
                <h2 id="about-h" className="text-2xl font-extrabold">عن البرنامج</h2>
                <p className="text-lg leading-9 body">{o.description}</p>
              </section>
            )}
            <div className="flex flex-wrap gap-2">
              {o.highlights.map((h) => <span key={h} className="card px-3 py-2 text-sm font-medium">✓ {h}</span>)}
            </div>
            {o.itinerary.length > 0 && (
              <section aria-labelledby="it-h" className="flex flex-col gap-3">
                <h2 id="it-h" className="text-2xl font-extrabold">البرنامج يوماً بيوم</h2>
                {o.itinerary.map((d, i) => (
                  <details key={d.day} open={i === 0} className="card group overflow-hidden">
                    <summary className="flex min-h-[62px] cursor-pointer list-none items-center gap-3.5 px-4">
                      <span className="min-w-[64px] rounded-lg bg-ocean px-2.5 py-1.5 text-center text-[13px] font-extrabold text-gold">{d.day}</span>
                      <span className="flex-1 text-lg font-bold">{d.title}</span>
                      <span aria-hidden className="font-en text-2xl text-teal-ink group-open:rotate-45 dark:text-teal-light">+</span>
                    </summary>
                    <p className="px-4 pb-4 leading-8 body md:pr-24">{d.text}</p>
                  </details>
                ))}
              </section>
            )}
            {(o.includes.length > 0 || o.excludes.length > 0) && (
              <section aria-label="ما يشمله البرنامج" className="grid gap-4 sm:grid-cols-2">
                <div className="card flex flex-col gap-3 p-5"><h3 className="text-lg font-extrabold">يشمل</h3>
                  <ul className="flex flex-col gap-2.5">{o.includes.map((x) => <li key={x} className="flex gap-2.5 body"><Check className="mt-1 flex-none text-teal" size={18} />{x}</li>)}</ul></div>
                <div className="card flex flex-col gap-3 p-5"><h3 className="text-lg font-extrabold">لا يشمل</h3>
                  <ul className="flex flex-col gap-2.5">{o.excludes.map((x) => <li key={x} className="flex gap-2.5 body"><X className="mt-1 flex-none muted" size={18} />{x}</li>)}</ul></div>
              </section>
            )}
          </div>

          <aside aria-label="الحجز" className="card sticky top-24 flex flex-[1_1_340px] flex-col gap-4 border-2 border-kiwi/60 p-6 shadow-glow">
            <span className="flex flex-col gap-1">
              <span className="text-[13px] muted">{durationLabel(o.nights)}</span>
              {price ? (
                <><span className="text-[13px] muted">يبدأ من · للشخص</span><span className="font-en text-4xl font-bold text-kiwi">{price}</span></>
              ) : (
                <><span className="text-2xl font-extrabold">السعر عند الطلب</span><span className="text-sm muted">نرسل لك السعر حسب موعدك وعدد المسافرين.</span></>
              )}
            </span>
            <a href={waLink(`مرحباً سفير، أريد حجز برنامج: ${o.title} (${durationLabel(o.nights)})`)} target="_blank" rel="noopener noreferrer" className="btn-gold min-h-[54px] text-[17px]">
              <WhatsApp size={20} /> احجز عبر واتساب
            </a>
            <Link href={`/plan?offer=${o.slug}&destination=${encodeURIComponent(o.destination)}&days=${o.nights + 1}&type=${o.trip_type}`} className="btn-outline">
              أرسل طلب حجز بالتفاصيل
            </Link>
            <Link href={`/plan?destination=${encodeURIComponent(o.destination)}&type=${o.trip_type}`} className="text-center text-sm font-bold text-kiwi-light">تريد تعديلاً على البرنامج؟ صمّم رحلتك بنفسك</Link>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
