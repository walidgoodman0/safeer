import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OfferCard } from "@/components/OfferCard";
import { ArrowLeft, Cross, WhatsApp } from "@/components/icons";
import { Photo } from "@/components/Photo";
import { listOffers } from "@/lib/data";
import { SITE_NAME, SITE_URL, waLink } from "@/lib/env";
import { PHOTOS, PLACES } from "@/lib/places";
import { TYPE_META } from "@/lib/trip-types";
import { TRIP_TYPE_LABELS, type TripType } from "@/lib/types";

export const revalidate = 300;

const DESIGN_STEPS = [
  { n: "01", title: "أرسل فكرتك", text: "الوجهة، المدة، عدد المسافرين، الميزانية ونوع الرحلة — في دقيقتين." },
  { n: "02", title: "نصمّم برنامجك", text: "خبراؤنا يبنون برنامجاً يومياً مع الفنادق والأنشطة والتنقلات والتكاليف." },
  { n: "03", title: "تصلك على واتساب", text: "راجع الخطة والتكاليف، اطلب تعديلاً أو وافق — ونتولى الحجز كاملاً." },
];

export default async function Home() {
  const programs = await listOffers({ safeerOnly: true });
  const types = Array.from(new Set(programs.map((p) => p.trip_type))) as TripType[];
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TravelAgency", name: SITE_NAME, url: SITE_URL,
    areaServed: "Middle East", availableLanguage: ["ar", "en"],
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: "برامج سفير",
      itemListElement: programs.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Trip", name: p.title, url: `${SITE_URL}/offers/${p.slug}` } })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header active="/" />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-ink text-white">
          <Photo id={PHOTOS.hero.photo} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-ink/80 via-ink/70 to-ink" />
          <div className="container-site relative flex flex-col items-center gap-5 py-24 text-center md:py-32">
            <span className="rounded-full border border-kiwi/40 bg-kiwi/10 px-4 py-2 text-sm text-kiwi-light">برامج سياحية متكاملة من فريق سفير</span>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">سافر بذكاء.<br /><span className="neon-text">برنامجك جاهز</span> من البداية للنهاية.</h1>
            <p className="max-w-2xl text-lg leading-9 text-slate-body">فنادق وجولات وتنقلات ومرشد عربي في حجز واحد. اختر أحد برامجنا، أو دعنا نصمّم رحلتك الخاصة.</p>
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              <Link href="#programs" className="btn-gold min-h-[56px] px-7 text-lg">تصفّح برامجنا <ArrowLeft /></Link>
              <Link href="#design" className="btn-ocean min-h-[56px] px-7 text-lg">صمّم رحلتك بنفسك</Link>
            </div>
            <Link href="/flights" className="text-sm font-bold text-kiwi-light hover:text-white">أو ابحث عن أرخص سعر طيران لكل شهر ←</Link>
          </div>
        </section>

        {/* PROGRAMS */}
        <section id="programs" className="container-site scroll-mt-24 pt-20" aria-labelledby="prog-h">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex max-w-2xl flex-col gap-2">
              <span className="eyebrow">برامجنا</span>
              <h2 id="prog-h" className="h2">برامج صمّمناها لك بعناية</h2>
              <p className="body leading-8">كل برنامج يشمل الإقامة والتنقلات والجولات المذكورة، ويوماً بيوم كما في الوصف.</p>
            </div>
            <Link href="/offers" className="eyebrow min-h-[44px] content-center">كل البرامج ←</Link>
          </div>
          <nav aria-label="نوع البرنامج" className="mt-6 flex flex-wrap gap-2">
            {types.map((t) => <Link key={t} href={`/offers?type=${t}`} className="chip-off">{TRIP_TYPE_LABELS[t]}</Link>)}
          </nav>
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{programs.slice(0, 6).map((o) => <OfferCard key={o.id} o={o} />)}</div>
          {programs.length > 6 && (
            <div className="mt-6 flex justify-center"><Link href="/offers" className="btn-outline">عرض كل البرامج ({programs.length})</Link></div>
          )}
        </section>

        {/* DESTINATIONS */}
        <section id="destinations" className="container-site scroll-mt-24 pt-24" aria-labelledby="dest-h">
          <span className="eyebrow">وجهات شائعة</span>
          <h2 id="dest-h" className="h2 mt-2">وجهات يحبها المسافرون</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {PLACES.map((p, i) => (
              <Link key={p.key} href={`/offers?dest=${p.key}`}
                className={`group relative flex items-end overflow-hidden rounded-2xl bg-night-soft ${i === 0 ? "col-span-2 row-span-2 min-h-[320px] md:min-h-[440px]" : "min-h-[200px]"}`}>
                <Photo id={p.photo} alt={`${p.name}، ${p.country}`} sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
                  className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                <span className="relative flex w-full items-end justify-between gap-2 p-4">
                  <span className="flex flex-col">
                    <span className="text-xs text-white/80">{p.country}</span>
                    <span className={`${i === 0 ? "text-3xl" : "text-xl"} font-extrabold text-white`}>{p.name}</span>
                    <span className="text-sm text-white/80">{p.tagline}</span>
                  </span>
                  <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-kiwi text-ink transition group-hover:scale-110"><ArrowLeft size={18} /></span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* TYPES */}
        <section className="container-site pt-24" aria-labelledby="types-h">
          <span className="eyebrow">اكتشف حسب نوع الرحلة</span>
          <h2 id="types-h" className="h2 mt-2">كل أنواع السياحة في مكان واحد</h2>
          <Link href="/medical" className="mt-8 flex flex-wrap items-center gap-6 rounded-3xl border border-kiwi/30 bg-kiwi-deep p-8 transition hover:shadow-glow">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kiwi text-ink"><Cross size={28} /></span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-2xl font-extrabold">السياحة العلاجية</span>
              <span className="body">قارن المراكز الطبية، واحصل على تقدير تكلفة، واحجز العلاج مع الطيران والإقامة والمترجم.</span>
            </span>
            <span className="btn-gold">اطلب تقدير تكلفة العلاج</span>
          </Link>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {TYPE_META.map((t) => (
              <Link key={t.type} href={`/offers?type=${t.type}`} className="card flex flex-col gap-2.5 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-kiwi-deep text-kiwi-light">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={t.icon} /></svg>
                </span>
                <span className="font-bold">{t.name}</span>
                <span className="text-[13px] leading-6 muted">{t.sub}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* DESIGN YOUR OWN — the only custom-planning section */}
        <section id="design" className="container-site scroll-mt-24 pt-24" aria-labelledby="design-h">
          <div className="flex flex-wrap items-center gap-12 rounded-[32px] border border-night-line bg-night-surface p-7 md:p-12">
            <div className="flex flex-[1_1_420px] flex-col gap-5">
              <span className="eyebrow">صمّم رحلتك بنفسك</span>
              <h2 id="design-h" className="h2 leading-snug">لم تجد البرنامج المناسب؟ نصمّم رحلتك على مقاسك</h2>
              <ol className="flex flex-col gap-3.5">
                {DESIGN_STEPS.map((s) => (
                  <li key={s.n} className="flex gap-4 rounded-2xl border border-night-line bg-ink p-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-kiwi font-en font-bold text-ink">{s.n}</span>
                    <span className="flex flex-col gap-1"><span className="font-bold">{s.title}</span><span className="body leading-7">{s.text}</span></span>
                  </li>
                ))}
              </ol>
              <Link href="/plan" className="btn-gold self-start min-h-[52px]">صمّم رحلتك الآن <ArrowLeft size={18} /></Link>
            </div>
            <div aria-label="مثال رسالة واتساب" className="flex flex-[1_1_380px] flex-col gap-3.5 rounded-[28px] border border-night-line bg-ink p-6">
              <div className="flex items-center gap-3 text-white">
                <span className="flex flex-1 flex-col"><span className="font-bold">سفير للسفر</span><span className="text-[13px] text-slate-muted">حساب أعمال على واتساب</span></span>
                <span className="badge bg-whatsapp text-ink">واتساب</span>
              </div>
              <div className="self-end max-w-[90%] rounded-2xl rounded-bl-md bg-white p-4 leading-8 text-ink">
                أهلاً أحمد، خطة رحلتكم إلى إسطنبول جاهزة مع التكاليف كاملة. راجعوها ووافقوا من الرابط.
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold">
                  <span className="rounded-lg bg-kiwi py-2.5 text-center text-ink">موافق، احجزوا</span>
                  <span className="rounded-lg bg-[#EDEDED] py-2.5 text-center">أريد تعديلاً</span>
                </div>
              </div>
              <span className="text-center text-[13px] text-slate-muted">لا نحجز ولا ندفع أي شيء قبل موافقتك على الخطة والتكاليف.</span>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container-site py-24">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-kiwi p-10 text-ink shadow-glow md:p-14">
            <div className="flex flex-[1_1_480px] flex-col gap-3">
              <h2 className="text-3xl font-extrabold md:text-4xl">جاهز للحجز؟</h2>
              <p className="text-lg">اختر برنامجك، أو راسلنا مباشرة وسنساعدك خلال دقائق.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/offers" className="btn min-h-[56px] bg-ink px-7 text-lg text-white hover:bg-black">برامجنا <ArrowLeft /></Link>
              <a href={waLink("مرحباً سفير، أريد الاستفسار عن برامجكم")} target="_blank" rel="noopener noreferrer" className="btn min-h-[56px] border-2 border-ink px-7 text-lg text-ink hover:bg-ink hover:text-white"><WhatsApp /> واتساب</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
