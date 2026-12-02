import Link from "next/link";
import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Cross, Shield, WhatsApp } from "@/components/icons";
import { waLink } from "@/lib/env";
import { PHOTOS } from "@/lib/places";
import { Photo } from "@/components/Photo";

export const metadata: Metadata = {
  title: "السياحة العلاجية",
  description: "قارن المستشفيات والمراكز الطبية، واحصل على تقدير تكلفة، واحجز العلاج مع الطيران والإقامة والمترجم — بالعربية من البداية للنهاية.",
};

const SPECIALTIES = ["طب وتجميل الأسنان", "التجميل", "زراعة الشعر", "العيون والليزك", "العظام والمفاصل", "القلب والأوعية", "الخصوبة وأطفال الأنابيب", "الأورام — رأي ثانٍ", "جراحة السمنة", "الفحص الشامل", "العلاج الطبيعي", "الاستشفاء والمنتجعات"];
const STEPS = [
  ["أرسل حالتك", "صف حالتك وارفع تقاريرك إن وُجدت."],
  ["قارن العروض", "تقديرات التكلفة والمدة من أكثر من مركز."],
  ["استشارة عن بُعد", "مكالمة مع الطبيب قبل السفر لتأكيد الخطة."],
  ["احجز باقتك", "العلاج والطيران والفندق والمترجم والنقل."],
  ["علاج ومتابعة", "منسّق يرافقك، ومتابعة بعد عودتك."],
];
const FAQ = [
  ["لماذا لا تظهر الأسعار مباشرة؟", "لأن تكلفة العلاج تختلف حسب كل حالة. بعد مراجعة تقاريرك يرسل لك المركز تقديراً مفصّلاً مكتوباً قبل أي دفع."],
  ["من يطّلع على تقاريري الطبية؟", "المراكز التي تختارها أنت فقط، ولغرض تقدير التكلفة. يمكنك طلب حذف ملفاتك في أي وقت."],
  ["هل يوجد مترجم عربي داخل المستشفى؟", "يمكنك إضافة مترجم طبي عربي لباقتك يرافقك في الاستشارات والإجراءات."],
  ["ماذا لو احتجت للبقاء مدة أطول؟", "يعدّل المنسّق الفندق والطيران حسب توصية الطبيب، وتظهر لك أي فروقات قبل اعتمادها."],
];

export default function Medical() {
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Header active="/medical" />
      <section className="relative overflow-hidden bg-ink text-white">
        <Photo id={PHOTOS.medical.photo} alt="" priority sizes="100vw" className="absolute inset-0 h-full w-full" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/40" />
        <div className="container-site relative flex flex-col gap-5 py-20 md:py-28">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">علاجك في المركز المناسب،<br /><span className="neon-text">ورحلتك منظّمة بالكامل.</span></h1>
          <p className="max-w-2xl text-lg leading-9 text-slate-body">قارن المستشفيات والمراكز الطبية، واستلم تقديرات تكلفة من أكثر من مركز، ثم احجز العلاج مع الطيران والإقامة والمترجم في باقة واحدة.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/plan?type=medical" className="btn-gold min-h-[52px]">اطلب تقدير تكلفة العلاج</Link>
            <a href={waLink("مرحباً، أستفسر عن السياحة العلاجية")} target="_blank" rel="noopener noreferrer" className="btn-wa min-h-[52px]"><WhatsApp size={18} /> تحدّث مع منسّق</a>
          </div>
        </div>
      </section>
      <main className="container-site flex flex-col gap-20 py-20">
        <section aria-labelledby="sp-h">
          <span className="eyebrow">التخصصات</span>
          <h2 id="sp-h" className="h2 mt-2">ما الذي تبحث عن علاجه؟</h2>
          <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {SPECIALTIES.map((s) => (
              <Link key={s} href="/plan?type=medical" className="card flex items-center gap-3 p-4 font-bold">
                <span className="flex h-11 w-11 flex-none items-center justify-center rounded-xl bg-teal-soft text-teal-ink dark:bg-teal/20 dark:text-teal-light"><Cross size={20} /></span>{s}
              </Link>
            ))}
          </div>
        </section>
        <section aria-labelledby="how-h" className="rounded-[28px] border border-kiwi/25 bg-kiwi-deep p-8 md:p-10">
          <h2 id="how-h" className="h2">خمس خطوات، ومنسّق واحد يتابعك</h2>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="card flex flex-col gap-2.5 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ocean font-en font-bold text-teal-light">{i + 1}</span>
                <span className="text-lg font-extrabold">{t}</span><span className="text-sm leading-7 body">{d}</span>
              </li>
            ))}
          </ol>
        </section>
        <section aria-labelledby="tr-h" className="grid gap-4 md:grid-cols-3">
          <h2 id="tr-h" className="sr-only">الثقة والخصوصية</h2>
          {[["مراكز موثّقة", "نراجع تراخيص المراكز واعتماداتها قبل التعامل معها."], ["خصوصية بياناتك", "لا تُشارك ملفاتك إلا بموافقتك ومع من تختار."], ["منسّق بالعربية", "شخص واحد يتابع رحلتك من الطلب حتى العودة."]].map(([t, d]) => (
            <div key={t} className="card flex flex-col gap-2.5 p-6"><Shield className="text-teal" size={28} /><span className="text-lg font-extrabold">{t}</span><span className="leading-7 body">{d}</span></div>
          ))}
        </section>
        <section aria-labelledby="faq-h" className="mx-auto w-full max-w-3xl">
          <h2 id="faq-h" className="h2 text-center">أسئلة شائعة</h2>
          <div className="mt-6 flex flex-col gap-2.5">
            {FAQ.map(([q, a]) => (
              <details key={q} className="card group">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-3 px-5 text-lg font-bold">{q}<span aria-hidden className="font-en text-2xl text-teal-ink group-open:rotate-45 dark:text-teal-light">+</span></summary>
                <p className="px-5 pb-5 leading-8 body">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm muted">المعلومات على المنصة للمقارنة والتنظيم ولا تغني عن استشارة الطبيب المعالج.</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
