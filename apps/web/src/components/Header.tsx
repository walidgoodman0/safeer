import Link from "next/link";
import { Logo } from "./Logo";
import { NavMenu, type NavGroup } from "./NavMenu";

export const NAV: NavGroup[] = [
  { label: "الرئيسية", href: "/" },
  {
    label: "اكتشف",
    items: [
      { href: "/#destinations", label: "الوجهات", desc: "إسطنبول، دبي، طرابزون والمزيد" },
      { href: "/offers", label: "العروض", desc: "عروض سفير وبرامج الشركاء" },
      { href: "/medical", label: "السياحة العلاجية", desc: "مراكز معتمدة وتقدير تكلفة" },
    ],
  },
  {
    label: "احجز",
    items: [
      { href: "/flights", label: "طيران بأرخص سعر", desc: "أرخص الأسعار لكل شهر" },
      { href: "/plan", label: "خطّط رحلتك معنا", desc: "خطة وتكاليف على واتساب" },
    ],
  },
];

export function Header({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/85 text-white backdrop-blur-xl">
      <div className="container-site flex items-center gap-4 py-3.5">
        <Logo />
        <NavMenu groups={NAV} active={active} />
        <Link href="/plan" className="btn-gold hidden sm:inline-flex">خطّط رحلتك</Link>
      </div>
    </header>
  );
}
