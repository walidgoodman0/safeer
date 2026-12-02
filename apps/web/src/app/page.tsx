import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { OfferCard } from "@/components/OfferCard";
import { ArrowLeft, Calendar, Cross, Pin, Users } from "@/components/icons";
import { listOffers } from "@/lib/data";
import { TYPE_META } from "@/lib/trip-types";
import { PHOTOS, PLACES } from "@/lib/places";
import { Photo } from "@/components/Photo";
import { SITE_NAME, SITE_URL } from "@/lib/env";

export const revalidate = 300;

const STEPS = [
  { n: "01", title: "أرسل طلبك", text: "الوجهة، المدة، عدد المسافرين، الميزانية ونوع الرحلة — في دقيقتين." },
  { n: "02", title: "نجهّز خطتك", text: "خبراؤنا يبنون برنامجاً يومياً مع الفنادق والأنشطة والتنقلات والتكاليف." },
  { n: "03", title: "تصلك على واتساب", text: "راجع الخطة والتكاليف، اطلب تعديلاً أو وافق — ونتولى الحجز كاملاً." },
];

export default async function Home() {
  const offers = (await listOffers({ safeerOnly: true })).slice(0, 3);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "TravelAgency", name: SITE_NAME, url: SITE_URL,
    areaServed: "Middle East", availableLanguage: ["ar", "en"],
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
          <div className="container-site relative flex flex-col items-center gap-5 py-20 text-center md:py-28">
            <span className="rounded-full border border-kiwi/40 bg-kiwi/10 px-4 py-2 text-sm text-kiwi-light">رحلات مصمّمة على مقاسك من فريق خبير</span>
            <h1 className="max-w-4xl text-4xl font-extrabold leading-tight md:text-6xl">سافر بذكاء.<br /><span className="neon-text">رحلتك كاملة</span> في دقائق.</h1>
            <p className="max-w-2xl text-lg leading-9 text-slate-body">أخبرنا بوجهتك وميزانيتك واهتماماتك، ويجهّز لك فريق سفير برنامجاً يومياً كاملاً مع التكاليف — يصلك على واتساب لتوافق عليه قبل أي حجز.</p>

            <form action="/plan" method="get" role="search" aria-label="ابدأ طلب رحلة"
              className="mt-4 w-full max-w-5xl rounded-3xl border border-kiwi/30 bg-white/5 p-2.5 text-right shadow-glow backdrop-blur">
              <div className="grid overflow-hidden rounded-2xl bg-night-surface text-ink-text sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto]">
                <label className="flex items-center gap-3 border-slate-line p-4 lg:border-l">
                  <Pin className="text-teal-ink" />
                  <span className="flex flex-1 flex-col"><span className="text-[13px] text-slate-muted">الوجهة</span>
                    <input name="destination" placeholder="إسطنبول، تركيا" className="bg-transparent text-[17px] font-bold outline-none" /></span>
                </label>
                <label className="flex items-center gap-3 border-slate-line p-4 lg:border-l">
                  <Calendar className="text-teal-ink" />
                  <span className="flex flex-1 flex-col"><span className="text-[13px] text-slate-muted">عدد الأيام</span>
                    <input name="days" type="number" min={1} placeholder="6" className="bg-transparent font-en text-[17px] font-bold outline-none" /></span>
                </label>
                <label className="flex items-center gap-3 border-slate-line p-4 lg:border-l">
                  <Users className="text-teal-ink" />
                  <span className="flex flex-1 flex-col"><span className="text-[13px] text-slate-muted">المسافرون (بالغون)</span>
                    <input name="adults" type="number" min={1} placeholder="2" className="bg-transparent font-en text-[17px] font-bold outline-none" /></span>
                </label>
                <div className="p-2.5"><button className="btn-gold h-full min-h-[60px] w-full text-[17px]">خطّط رحلتك معنا <ArrowLeft /></button></div>
              </div>
            </form>
            <Link href="/flights" className="text-sm font-bold text-kiwi-light hover:text-white">أو ابحث عن أرخص سعر طيران لكل شهر ←</Link>
          </div>
        </section>

        {/* DESTINATIONS */}
        <section id="destinations" className="container-site pt-20" aria-labelledby="dest-h">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><span className="eyebrow">وجهات شائعة</span><h2 id="dest-h" className="h2 mt-2">وجهات يحبها المسافرون</h2></div>
            <Link href="/plan" className="eyebrow min-h-[44px] content-center">خطّط لوجهة أخرى ←</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {PLACES.map((p, i) => (
              <Link key={p.key} href={`/plan?destination=${encodeURIComponent(p.name)}`}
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
          <h2 id="types-h" className="h2 mt-2">كل أنواع السياحة في منصة واحدة</h2>
          <Link href="/medical" className="mt-8 flex flex-wrap items-center gap-6 rounded-3xl border border-kiwi/30 bg-kiwi-deep p-8 transition hover:shadow-glow">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-kiwi text-ink"><Cross size={28} /></span>
            <span className="flex flex-1 flex-col gap-1">
              <span className="text-2xl font-extrabold">السياحة العلاجية</span>
              <span className="body">قارن المراكز الطبية، واحصل على تقدير تكلفة، واحجز العلاج مع الطيران والإقامة والمترجم.</span>
            </span>
            <span className="btn-ocean">اطلب تقدير تكلفة العلاج</span>
          </Link>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {TYPE_META.map((t) => (
              <Link key={t.type} href={`/plan?type=${t.type}`} className="card flex flex-col gap-2.5 p-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-kiwi-deep text-kiwi-light">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={t.icon} /></svg>
                </span>
                <span className="font-bold">{t.name}</span>
                <span className="text-[13px] leading-6 muted">{t.sub}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="container-site pt-24" aria-labelledby="how-h">
          <div className="flex flex-wrap items-center gap-12">
            <div className="flex flex-[1_1_420px] flex-col gap-5">
              <span className="eyebrow">خطط رحلتك معنا</span>
              <h2 id="how-h" className="h2 leading-snug">أرسل فكرتك، وتصلك خطتك كاملة على واتساب</h2>
              <ol className="flex flex-col gap-3.5">
                {STEPS.map((s) => (
                  <li key={s.n} className="card flex gap-4 p-4">
                    <span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-ocean font-en font-bold text-gold">{s.n}</span>
                    <span className="flex flex-col gap-1"><span className="font-bold">{s.title}</span><span className="body leading-7">{s.text}</span></span>
                  </li>
                ))}
              </ol>
              <Link href="/plan" className="btn-ocean self-start">خطّط رحلتك معنا الآن <ArrowLeft size={18} /></Link>
            </div>
            <div aria-label="مثال رسالة واتساب" className="flex flex-[1_1_420px] flex-col gap-3.5 rounded-[28px] border border-night-line bg-night-surface p-6 shadow-lift">
              <div className="flex items-center gap-3 text-white">
                <span className="flex flex-1 flex-col"><span className="font-bold">سفير للسفر</span><span className="text-[13px] text-slate-muted">حساب أعمال على واتساب</span></span>
                <span className="badge bg-whatsapp text-ocean">واتساب</span>
              </div>
              <div className="self-end max-w-[90%] rounded-2xl rounded-bl-md bg-white p-4 leading-8 text-ocean">
                أهلاً أحمد، خطة رحلتكم إلى إسطنبول جاهزة مع التكاليف كاملة. راجعوها ووافقوا من الرابط.
                <div className="mt-3 grid grid-cols-2 gap-2 text-sm font-bold">
                  <span className="rounded-lg bg-teal-soft py-2.5 text-center text-teal-ink">موافق، احجزوا</span>
                  <span className="rounded-lg bg-slate-soft py-2.5 text-center">أريد تعديلاً</span>
                </div>
              </div>
              <span className="text-center text-[13px] text-slate-muted">لا نحجز ولا ندفع أي شيء قبل موافقتك على الخطة والتكاليف.</span>
            </div>
          </div>
        </section>

        {/* SAFEER OFFERS */}
        {offers.length > 0 && (
          <section className="container-site pt-24" aria-labelledby="off-h">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div><span className="eyebrow">عروض سفير</span><h2 id="off-h" className="h2 mt-2">عروض حصرية بأسعار مُعلنة</h2></div>
              <Link href="/offers" className="eyebrow min-h-[44px] content-center">كل العروض ←</Link>
            </div>
            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{offers.map((o) => <OfferCard key={o.id} o={o} />)}</div>
          </section>
        )}

        {/* CTA */}
        <section className="container-site py-24">
          <div className="flex flex-wrap items-center justify-between gap-8 rounded-[32px] bg-kiwi p-10 text-ink shadow-glow md:p-14">
            <div className="flex flex-[1_1_480px] flex-col gap-3">
              <h2 className="text-3xl font-extrabold md:text-4xl">رحلتك القادمة على بُعد رسالة واحدة</h2>
              <p className="text-lg">أرسل طلبك الآن — لا حجز ولا دفع قبل موافقتك على الخطة.</p>
            </div>
            <Link href="/plan" className="btn min-h-[60px] bg-ink px-7 text-lg text-white hover:bg-black">خطّط رحلتك معنا <ArrowLeft /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
