import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="container-site flex flex-col items-center gap-4 py-28 text-center">
        <h1 className="text-4xl font-extrabold">الصفحة غير موجودة</h1>
        <p className="body">ربما انتقلت أو انتهت صلاحية الرابط.</p>
        <div className="flex gap-3"><Link href="/" className="btn-ocean">الرئيسية</Link><Link href="/plan" className="btn-gold">خطّط رحلتك معنا</Link></div>
      </main>
      <Footer />
    </>
  );
}
