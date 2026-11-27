import { NextResponse, type NextRequest } from "next/server";
import { listOffers } from "@/lib/data";

export const revalidate = 300;

/** Public REST: GET /api/v1/offers?type=family&source=safeer — documented in docs/openapi.yaml */
export async function GET(req: NextRequest) {
  const type = req.nextUrl.searchParams.get("type") ?? undefined;
  const source = req.nextUrl.searchParams.get("source");
  const offers = await listOffers({ type, safeerOnly: source === "safeer" });
  const data = offers.map((o) => ({
    slug: o.slug, title: o.title, destination: o.destination, country: o.country, trip_type: o.trip_type,
    nights: o.nights, source: o.is_safeer ? "safeer" : "partner",
    price: o.is_safeer && o.price_per_person != null ? { amount: o.price_per_person, currency: o.currency } : null,
    highlights: o.highlights, url: `/offers/${o.slug}`,
  }));
  return NextResponse.json({ data }, { headers: { "access-control-allow-origin": "*" } });
}
