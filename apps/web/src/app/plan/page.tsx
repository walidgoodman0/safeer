import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsApp } from "@/components/icons";
import { waLink } from "@/lib/env";
import { PlanForm } from "./PlanForm";

export const metadata: Metadata = {
  title: "صمّم رحلتك بنفسك",
  description: "أجب عن أربعة أسئلة سريعة، ويجهّز فريق سفير خطتك الكاملة مع التكاليف ويرسلها لك على واتساب.",
};

const HOW = [
  { n: "1", title: "نراجع طلبك", text: "يدرس فريقنا تفاصيل رحلتك واحتياجات كل مسافر." },
  { n: "2", title: "نجهّز خطتك", text: "برنامج يومي مع الفنادق والأنشطة والتنقلات والتكاليف." },
  { n: "3", title: "تصلك على واتساب", text: "رابط خاص بخطتك الكاملة." },
  { n: "4", title: "توافق ونحجز", text: "لا حجز ولا دفع قبل موافقتك — ويمكنك طلب أي تعديل." },
];

export default async function PlanPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  return (
    <>
      <Header active="/plan" />
      <section className="bg-ocean pb-16 text-white">
        <div className="container-site flex flex-col gap-3 pt-6">
          <h1 className="text-4xl font-extrabold md:text-5xl">صمّم رحلتك بنفسك</h1>
          <p className="max-w-2xl text-lg leading-9 text-slate-body">أجب عن أربعة أسئلة سريعة، ويجهّز فريقنا خطتك الكاملة مع التكاليف ويرسلها لك على واتساب.</p>
        </div>
      </section>
      <main className="container-site -mt-7 flex flex-wrap items-start gap-6 pb-24">
        <div className="min-w-0 flex-[999_1_560px]">
          <PlanForm initial={{ destination: sp.destination, days: sp.days, adults: sp.adults, type: sp.type, offer: sp.offer }} />
        </div>
        <aside className="flex flex-[1_1_320px] flex-col gap-4">
          <div className="card flex flex-col gap-4 p-6">
            <h2 className="text-lg font-extrabold">ماذا يحدث بعد الإرسال؟</h2>
            <ol className="flex flex-col gap-3.5">
              {HOW.map((h) => (
                <li key={h.n} className="flex gap-3">
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-ocean font-en text-sm font-bold text-gold">{h.n}</span>
                  <span className="flex flex-col"><span className="font-bold">{h.title}</span><span className="text-sm leading-7 body">{h.text}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="flex flex-col gap-3 rounded-3xl bg-ocean p-6 text-white">
            <span className="text-lg font-extrabold">تفضّل الحديث مباشرة؟</span>
            <span className="leading-8 text-slate-body">راسلنا على واتساب وسيساعدك أحد أفراد فريقنا.</span>
            <a href={waLink("مرحباً، أريد التخطيط لرحلة")} target="_blank" rel="noopener noreferrer" className="btn-wa"><WhatsApp /> راسلنا على واتساب</a>
          </div>
        </aside>
      </main>
      <Footer />
    </>
  );
}
