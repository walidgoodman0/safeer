import Link from "next/link";
import { Logo } from "./Logo";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/medical", label: "السياحة العلاجية" },
  { href: "/flights", label: "طيران بأرخص سعر" },
  { href: "/plan", label: "خطط رحلتك" },
  { href: "/offers", label: "العروض" },
];

export function Header({ active }: { active?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-ink/80 text-white backdrop-blur-xl">
      <nav aria-label="التنقل الرئيسي" className="container-site flex flex-wrap items-center gap-5 py-4">
        <Logo />
        <div className="flex flex-1 flex-wrap justify-center gap-1">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined}
              className={`rounded-lg px-3.5 py-2.5 text-[15px] transition ${active === n.href ? "bg-violet/20 font-bold text-white ring-1 ring-violet/50" : "text-slate-body hover:text-white"}`}>
              {n.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <Link href="/plan" className="btn-gold">خطّط رحلتك معنا</Link>
        </div>
      </nav>
    </header>
  );
}
