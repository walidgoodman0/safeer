export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME ?? "Safeer Travel";
export const PUBLIC_WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";

/** Demo mode: no Supabase configured → sample data, nothing persisted. */
export const isDemo = !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export function waLink(text?: string) {
  const base = `https://wa.me/${PUBLIC_WHATSAPP}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
