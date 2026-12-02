import Link from "next/link";
import { waLink } from "@/lib/env";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ocean-deep text-slate-muted">
      <div className="container-site grid gap-9 py-14 sm:grid-cols-3">
        <div className="flex flex-col gap-3">
          <span className="text-2xl font-extrabold text-white">سفير <span className="font-en text-sm text-kiwi-light">Safeer Travel</span></span>
          <p className="leading-8">نخطط رحلتك ونحجزها لك — من الفكرة حتى العودة، بكل أنواع السياحة.</p>
        </div>
        <nav aria-label="المنصة" className="flex flex-col gap-2.5">
          <span className="mb-1 font-bold text-white">المنصة</span>
          <Link href="/plan">صمّم رحلتك بنفسك</Link>
          <Link href="/flights">طيران بأرخص سعر</Link>
          <Link href="/offers">برامجنا</Link>
          <Link href="/medical">السياحة العلاجية</Link>
        </nav>
        <nav aria-label="تواصل" className="flex flex-col gap-2.5">
          <span className="mb-1 font-bold text-white">تواصل معنا</span>
          <a href={waLink("مرحباً سفير")} target="_blank" rel="noopener noreferrer">واتساب</a>
        </nav>
      </div>
      <div className="container-site flex flex-wrap justify-between gap-3 border-t border-white/10 py-6 text-sm">
        <span>© {new Date().getFullYear()} Safeer Travel. جميع الحقوق محفوظة.</span>
        <span className="font-en">العربية</span>
      </div>
    </footer>
  );
}
