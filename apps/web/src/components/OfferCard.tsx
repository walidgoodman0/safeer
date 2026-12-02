import Link from "next/link";
import type { Offer } from "@/lib/types";
import { TRIP_TYPE_LABELS } from "@/lib/types";
import { formatMoney } from "@/lib/data";
import { photoForOffer } from "@/lib/places";
import { Photo } from "./Photo";

export function durationLabel(nights: number) {
  return `${nights + 1} أيام / ${nights} ليالٍ`;
}

/** Card for a Safeer program: photo, duration, description excerpt, highlights, price or "on request". */
export function OfferCard({ o }: { o: Offer }) {
  const price = o.is_safeer ? formatMoney(o.price_per_person, o.currency) : null;
  const photo = photoForOffer(o);
  return (
    <article className="card group flex flex-col overflow-hidden hover:border-kiwi/50">
      <Link href={`/offers/${o.slug}`} className="relative flex h-52 items-end overflow-hidden p-4 text-white" style={{ background: o.cover_color }}>
        {photo && <Photo id={photo} alt={`${o.destination}، ${o.country}`} sizes="(max-width: 768px) 100vw, 33vw" className="absolute inset-0 h-full w-full transition duration-500 group-hover:scale-105" />}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
        <span className="badge absolute right-3.5 top-3.5 z-10 bg-kiwi text-ink">{TRIP_TYPE_LABELS[o.trip_type]}</span>
        <span className="absolute left-3.5 top-3.5 rounded-full bg-black/55 px-2.5 py-1 text-xs backdrop-blur">{durationLabel(o.nights)}</span>
        <span className="relative flex flex-col">
          <span className="text-sm opacity-85">{o.destination} · {o.country}</span>
          <span className="text-xl font-extrabold leading-snug">{o.title}</span>
        </span>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        {o.description && <p className="line-clamp-3 text-[15px] leading-7 body">{o.description}</p>}
        <div className="flex flex-wrap gap-1.5">
          {o.highlights.filter((h) => !/ليال|أيام/.test(h)).slice(0, 3).map((h) => (
            <span key={h} className="rounded-lg bg-night-soft px-2.5 py-1 text-[13px] body">{h}</span>
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between gap-2 border-t border-night-line pt-3">
          {price ? (
            <span className="flex flex-col"><span className="text-xs muted">يبدأ من · للشخص</span>
              <span className="font-en text-xl font-bold text-kiwi">{price}</span></span>
          ) : (
            <span className="flex flex-col"><span className="font-extrabold">السعر عند الطلب</span>
              <span className="text-xs muted">يصلك على واتساب</span></span>
          )}
          <Link href={`/offers/${o.slug}`} className="btn-gold min-h-[42px] px-4 text-sm">تفاصيل البرنامج</Link>
        </div>
      </div>
    </article>
  );
}
