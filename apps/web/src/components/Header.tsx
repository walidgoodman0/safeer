import Link from "next/link";
import { Logo } from "./Logo";
import { ThemeToggle } from "./ThemeToggle";

const NAV = [
  { href: "/", label: "الرئيسية" },
  { href: "/medical", label: "السياحة العلاجية" },
  { href: "/plan", label: "خطط رحلتك" },
  { href: "/offers", label: "العروض" },
];

export function Header({ active }: { active?: string }) {
  return (
    <header className="bg-ocean text-white">
      <nav aria-label="التنقل الرئيسي" className="container-site flex flex-wrap items-center gap-5 py-4">
        <Logo />
        <div className="flex flex-1 flex-wrap justify-center gap-1">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active === n.href ? "page" : undefined}
              className={`rounded-lg px-3.5 py-2.5 text-[15px] ${active === n.href ? "bg-white/10 font-bold text-white" : "text-[#D5DEE8] hover:text-white"}`}>
              {n.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link href="/plan" className="btn-gold">خطّط رحلتك معنا</Link>
        </div>
      </nav>
    </header>
  );
}
