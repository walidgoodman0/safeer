import "server-only";
import { isDemo } from "./env";
import { SAMPLE_OFFERS } from "./sample-data";
import type { Offer } from "./types";
import { supabaseServer } from "./supabase/server";

/** Public offer reads. Partner prices are never selected for the public site. */
export async function listOffers(filter?: { safeerOnly?: boolean; type?: string }): Promise<Offer[]> {
  if (isDemo) {
    return SAMPLE_OFFERS.filter((o) =>
      (!filter?.safeerOnly || o.is_safeer) && (!filter?.type || o.trip_type === filter.type));
  }
  const sb = await supabaseServer();
  let q = sb.from("offers_public").select("*").eq("published", true).order("sort", { ascending: true });
  if (filter?.safeerOnly) q = q.eq("is_safeer", true);
  if (filter?.type) q = q.eq("trip_type", filter.type);
  const { data, error } = await q;
  if (error) throw error;
  return (data ?? []) as Offer[];
}

export async function getOffer(slug: string): Promise<Offer | null> {
  if (isDemo) return SAMPLE_OFFERS.find((o) => o.slug === slug) ?? null;
  const sb = await supabaseServer();
  const { data } = await sb.from("offers_public").select("*").eq("slug", slug).eq("published", true).maybeSingle();
  return (data as Offer) ?? null;
}

export function formatMoney(amount: number | null, currency = "USD") {
  if (amount == null) return null;
  return new Intl.NumberFormat("ar", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}
