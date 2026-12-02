import Link from "next/link";
import type { Offer } from "@/lib/types";
import { TRIP_TYPE_LABELS } from "@/lib/types";
import { formatMoney } from "@/lib/data";
import { photoForOffer } from "@/lib/places";
import { Photo } from "./Photo";

export function OfferCard({ o }: { o: Offer }) {
  const price = o.is_safeer ? formatMoney(o.price_per_person, o.currency) : null;
  const photo = photoForOffer(o);
  return (
    <article className={`card flex flex-col overflow-hidden ${o.is_safeer ? "border-gold dark:border-gold" : ""}`}>
      <Link href={`/offers/${o.slug}`} className="group relative flex h-48 items-end overflow-hidden p-4 text-white" style={{ background: o.cover_color }}>
        {photo && <Photo id={photo} alt={`${o.destination}، ${o.country}`} sizes="(max-width: 768px) 100vw, 33vw" className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
        <span className={`badge absolute right-3.5 top-3.5 z-10 ${o.is_safeer ? "bg-gold text-ocean" : "bg-white/90 text-ocean"}`}>
          {o.is_safeer ? "عرض سفير" : "شريك"}
        </span>
        <span className="absolute left-3.5 top-3.5 rounded-full bg-black/50 px-2.5 py-1 text-xs backdrop-blur">{TRIP_TYPE_LABELS[o.trip_type]}</span>
        <span className="relative flex flex-col">
          <span className="text-sm opacity-85">{o.destination} · {o.country}</span>
          <span className="text-xl font-extrabold leading-snug">{o.title}</span>
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="font-bold">{o.is_safeer ? "عرض من سفير" : o.company_name}</span>
          <span className="badge bg-teal-soft text-teal-ink dark:bg-teal/20 dark:text-teal-light">✓ {o.is_safeer ? "سعر مضمون" : "شركة موثّقة"}</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {o.highlights.slice(0, 3).map((h) => (
            <span key={h} className="rounded-lg bg-slate-soft px-2.5 py-1 text-[13px] body dark:bg-night-soft">{h}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-slate-line pt-3 dark:border-night-line">
          {o.is_safeer ? (
            <span className="flex flex-col"><span className="text-xs muted">للشخص</span>
              <span className="font-en text-xl font-bold">{price ?? "—"}</span></span>
          ) : (
            <span className="flex flex-col"><span className="font-extrabold">السعر عند الطلب</span>
              <span className="text-xs muted">يصلك على واتساب</span></span>
          )}
          <Link href={`/offers/${o.slug}`} className={o.is_safeer ? "btn-ocean text-sm" : "btn-wa text-sm"}>
            {o.is_safeer ? "التفاصيل" : "اطلب السعر"}
          </Link>
        </div>
      </div>
    </article>
  );
}
