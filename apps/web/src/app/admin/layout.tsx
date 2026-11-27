import Link from "next/link";
import { requireStaff } from "@/lib/admin";
import { Compass } from "@/components/icons";

export const metadata = { title: "لوحة الإدارة", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { demo } = await requireStaff();
  return (
    <div className="flex min-h-screen flex-wrap">
      <nav aria-label="قائمة الإدارة" className="flex w-full flex-col gap-1.5 bg-ocean p-4 text-white md:w-64">
        <span className="flex items-center gap-2.5 px-2 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold text-ocean"><Compass /></span>
          <span className="flex flex-col leading-tight"><span className="text-lg font-extrabold">سفير</span><span className="text-xs font-bold text-gold">لوحة الإدارة · داخلي</span></span>
        </span>
        <Link href="/admin" className="rounded-lg px-3 py-2.5 hover:bg-white/10">طلبات الرحلات</Link>
        <span className="rounded-lg px-3 py-2.5 text-white/50">العروض (قريباً)</span>
        <span className="rounded-lg px-3 py-2.5 text-white/50">المحاسبة (قريباً)</span>
        {demo && <span className="mt-auto rounded-lg bg-[#FFF1E4] p-2.5 text-xs text-[#8A4B1F]">وضع العرض: بيانات تجريبية</span>}
      </nav>
      <main className="min-w-0 flex-1 p-5 md:p-8">{children}</main>
    </div>
  );
}
