import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Check } from "@/components/icons";
import { isDemo } from "@/lib/env";

export const metadata = { title: "استلمنا طلبك", robots: { index: false } };

export default function Sent() {
  return (
    <>
      <Header />
      <main className="container-site py-20">
        <div className="card mx-auto flex max-w-2xl flex-col items-center gap-5 p-10 text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-whatsapp text-ocean"><Check size={40} strokeWidth={2.6} /></span>
          <h1 className="text-3xl font-extrabold">استلمنا طلبك!</h1>
          <p className="max-w-lg text-lg leading-9 body">يعمل فريقنا الآن على تجهيز خطتك، وستصلك على واتساب مع التكاليف كاملة. يمكنك الموافقة أو طلب أي تعديل من الرسالة نفسها.</p>
          <ol className="flex flex-wrap justify-center gap-2.5 text-sm font-bold">
            <li className="rounded-full bg-whatsapp px-4 py-2.5 text-ocean">✓ تم الإرسال</li>
            <li className="rounded-full bg-slate-soft px-4 py-2.5 dark:bg-night-soft">نجهّز الخطة</li>
            <li className="rounded-full bg-slate-soft px-4 py-2.5 font-normal muted dark:bg-night-soft">تصلك على واتساب</li>
            <li className="rounded-full bg-slate-soft px-4 py-2.5 font-normal muted dark:bg-night-soft">توافق ونحجز</li>
          </ol>
          {isDemo && <p className="rounded-xl bg-[#FFF1E4] p-3 text-sm text-[#8A4B1F]">وضع العرض التجريبي: لم يُحفظ الطلب لأن قاعدة البيانات غير مربوطة.</p>}
          <Link href="/" className="btn-ocean">العودة للرئيسية</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
