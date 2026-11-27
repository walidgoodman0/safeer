import Link from "next/link";
import { isDemo } from "@/lib/env";
import { supabaseServer } from "@/lib/supabase/server";
import { SAMPLE_REQUEST } from "@/lib/sample-data";
import { STATUS_LABELS, TRIP_TYPE_LABELS, type TripRequest } from "@/lib/types";

const STATUS_STYLE: Record<string, string> = {
  new: "bg-gold text-ocean", drafting: "bg-slate-soft text-slate-body", sent: "bg-[#E8EEF6] text-ocean",
  approved: "bg-teal-soft text-teal-ink", changes_requested: "bg-[#FFF1E4] text-[#8A4B1F]",
  booked: "bg-teal text-ocean", cancelled: "bg-[#FDECEC] text-[#B42318]",
};

export default async function AdminRequests({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  let rows: TripRequest[] = [SAMPLE_REQUEST];
  if (!isDemo) {
    const sb = await supabaseServer();
    let q = sb.from("trip_requests").select("*").order("created_at", { ascending: false }).limit(200);
    if (status) q = q.eq("status", status);
    const { data } = await q;
    rows = (data ?? []) as TripRequest[];
  }

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-3xl font-extrabold">طلبات الرحلات</h1>
      <nav aria-label="تصفية الحالة" className="flex flex-wrap gap-2">
        <Link href="/admin" className={!status ? "chip-on" : "chip-off"}>الكل</Link>
        {Object.entries(STATUS_LABELS).map(([k, v]) => <Link key={k} href={`/admin?status=${k}`} className={status === k ? "chip-on" : "chip-off"}>{v}</Link>)}
      </nav>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="text-right muted">
            <tr>{["التاريخ", "العميل", "الوجهة", "المسافرون", "النوع", "الحالة", ""].map((h) => <th key={h} scope="col" className="p-3 font-medium">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-line dark:border-night-line">
                <td className="p-3 font-en">{new Date(r.created_at).toLocaleDateString("ar")}</td>
                <td className="p-3 font-bold">{r.name}<span className="block font-en text-xs font-normal muted" dir="ltr">+{r.whatsapp}</span></td>
                <td className="p-3">{r.destination}{r.days ? ` · ${r.days} أيام` : ""}</td>
                <td className="p-3">{r.adults} + {r.children} + {r.infants}</td>
                <td className="p-3">{r.trip_types.map((t) => TRIP_TYPE_LABELS[t] ?? t).join("، ")}</td>
                <td className="p-3"><span className={`badge ${STATUS_STYLE[r.status]}`}>{STATUS_LABELS[r.status]}</span></td>
                <td className="p-3"><Link href={`/admin/requests/${r.id}`} className="btn-ocean min-h-[36px] px-3 text-xs">فتح</Link></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="p-10 text-center muted">لا توجد طلبات بهذه الحالة.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
