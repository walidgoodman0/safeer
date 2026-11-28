import { NextResponse, type NextRequest } from "next/server";

/** City/airport autocomplete (Travelpayouts public endpoint, no token needed). */
export async function GET(req: NextRequest) {
  const term = (req.nextUrl.searchParams.get("q") ?? "").trim();
  if (term.length < 2) return NextResponse.json({ data: [] });
  const url = `https://autocomplete.travelpayouts.com/places2?locale=ar&types[]=city&types[]=airport&term=${encodeURIComponent(term)}`;
  try {
    const res = await fetch(url, { next: { revalidate: 86400 } });
    const raw = (await res.json()) as { code: string; name: string; country_name?: string; type: string; city_name?: string }[];
    const data = raw.slice(0, 8).map((p) => ({
      code: p.code, type: p.type,
      label: p.type === "airport" ? `${p.name} (${p.code}) · ${p.city_name ?? ""}` : `${p.name}${p.country_name ? `، ${p.country_name}` : ""} (${p.code})`,
    }));
    return NextResponse.json({ data }, { headers: { "cache-control": "public, max-age=3600" } });
  } catch {
    return NextResponse.json({ data: [] });
  }
}
