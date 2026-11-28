import "server-only";

/**
 * Cheapest fares from Travelpayouts (Aviasales Data API).
 * Prices are the lowest fares found by Aviasales users in the last days — cached, not live.
 * Sign up free at travelpayouts.com → Aviasales program → API token + your partner marker.
 */

const API = "https://api.travelpayouts.com/aviasales/v3/prices_for_dates";

export type Fare = {
  origin: string; destination: string; origin_airport: string; destination_airport: string;
  price: number; airline: string; flight_number: string;
  departure_at: string; return_at?: string; transfers: number; return_transfers?: number;
  duration?: number; duration_to?: number; link: string;
};

export function flightsConfigured() {
  return Boolean(process.env.TRAVELPAYOUTS_TOKEN);
}

export async function cheapestFares(q: {
  origin: string; destination?: string; month?: string; returnMonth?: string; direct?: boolean; currency?: string;
}): Promise<Fare[]> {
  const p = new URLSearchParams({
    origin: q.origin.toUpperCase(),
    currency: (q.currency ?? "usd").toLowerCase(),
    sorting: "price",
    limit: "30",
    one_way: q.returnMonth ? "false" : "true",
    direct: q.direct ? "true" : "false",
  });
  if (q.destination) p.set("destination", q.destination.toUpperCase());
  if (q.month) p.set("departure_at", q.month);
  if (q.returnMonth) p.set("return_at", q.returnMonth);
  if (process.env.TRAVELPAYOUTS_MARKET) p.set("market", process.env.TRAVELPAYOUTS_MARKET);

  const res = await fetch(`${API}?${p}`, {
    headers: { "X-Access-Token": process.env.TRAVELPAYOUTS_TOKEN ?? "" },
    next: { revalidate: 1800 },
  });
  if (!res.ok) throw new Error(`Flights API ${res.status}`);
  const json = (await res.json()) as { success: boolean; data?: Fare[]; error?: string | null };
  if (!json.success) throw new Error(json.error ?? "Flights API error");
  return (json.data ?? []).sort((a, b) => a.price - b.price);
}

/** Absolute Aviasales link with the partner marker, so bookings earn commission. */
export function bookingLink(f: Fare) {
  const url = new URL(f.link, "https://www.aviasales.com");
  if (process.env.TRAVELPAYOUTS_MARKER) url.searchParams.set("marker", process.env.TRAVELPAYOUTS_MARKER);
  return url.toString();
}

export function minutesToText(min?: number) {
  if (!min) return "";
  const h = Math.floor(min / 60), m = min % 60;
  return `${h}س ${m ? `${m}د` : ""}`.trim();
}
