"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type NavItem = { href: string; label: string; desc?: string };
export type NavGroup = { label: string; href?: string; items?: NavItem[] };

function Chevron({ open }: { open: boolean }) {
  return (
    <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"
      className={`transition-transform ${open ? "rotate-180" : ""}`}><path d="M6 9l6 6 6-6" /></svg>
  );
}

/** Desktop: grouped drop-down menus. Mobile: one menu button with all groups. */
export function NavMenu({ groups, active }: { groups: NavGroup[]; active?: string }) {
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) { setOpen(null); setMobile(false); } };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(null); setMobile(false); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, []);

  const isActive = (g: NavGroup) => (g.href ? g.href === active : g.items?.some((i) => i.href === active));

  return (
    <div ref={ref} className="flex flex-1 items-center justify-end md:justify-center">
      {/* Desktop */}
      <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-1 md:flex">
        {groups.map((g) =>
          g.items ? (
            <div key={g.label} className="relative">
              <button type="button" aria-expanded={open === g.label} aria-haspopup="true"
                onClick={() => setOpen(open === g.label ? null : g.label)}
                className={`flex min-h-[44px] items-center gap-1.5 rounded-lg px-3.5 text-[15px] transition ${isActive(g) || open === g.label ? "bg-white/5 text-white" : "text-slate-body hover:text-white"}`}>
                {g.label}<Chevron open={open === g.label} />
              </button>
              {open === g.label && (
                <ul className="absolute right-0 top-full mt-2 w-72 rounded-2xl border border-night-line2 bg-night-surface p-2 shadow-lift">
                  {g.items.map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} onClick={() => setOpen(null)} aria-current={i.href === active ? "page" : undefined}
                        className={`flex flex-col gap-0.5 rounded-xl px-3.5 py-3 transition hover:bg-night-soft ${i.href === active ? "bg-kiwi/10" : ""}`}>
                        <span className={`font-bold ${i.href === active ? "text-kiwi" : "text-white"}`}>{i.label}</span>
                        {i.desc && <span className="text-[13px] muted">{i.desc}</span>}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : (
            <Link key={g.label} href={g.href!} aria-current={g.href === active ? "page" : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3.5 text-[15px] transition ${g.href === active ? "text-kiwi" : "text-slate-body hover:text-white"}`}>{g.label}</Link>
          ),
        )}
      </nav>

      {/* Mobile */}
      <button type="button" aria-expanded={mobile} aria-controls="mobile-menu" aria-label={mobile ? "إغلاق القائمة" : "فتح القائمة"}
        onClick={() => setMobile((m) => !m)}
        className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white md:hidden">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {mobile && (
        <nav id="mobile-menu" aria-label="القائمة" className="absolute inset-x-0 top-full border-b border-night-line bg-ink/95 backdrop-blur-xl md:hidden">
          <div className="container-site flex flex-col gap-4 py-5">
            {groups.map((g) => (
              <div key={g.label} className="flex flex-col gap-1">
                {g.items ? (
                  <>
                    <span className="px-1 text-xs font-bold tracking-wide text-kiwi">{g.label}</span>
                    {g.items.map((i) => (
                      <Link key={i.href} href={i.href} onClick={() => setMobile(false)}
                        className={`flex min-h-[48px] flex-col justify-center rounded-xl px-3 ${i.href === active ? "bg-kiwi/10 text-kiwi" : "text-white hover:bg-night-soft"}`}>
                        <span className="font-bold">{i.label}</span>
                        {i.desc && <span className="text-[13px] muted">{i.desc}</span>}
                      </Link>
                    ))}
                  </>
                ) : (
                  <Link href={g.href!} onClick={() => setMobile(false)} className="flex min-h-[48px] items-center rounded-xl px-3 font-bold text-white hover:bg-night-soft">{g.label}</Link>
                )}
              </div>
            ))}
            <Link href="/plan" onClick={() => setMobile(false)} className="btn-gold min-h-[52px]">خطّط رحلتك معنا</Link>
          </div>
        </nav>
      )}
    </div>
  );
}
