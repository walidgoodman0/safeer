/**
 * City & place photos (Unsplash — free to use under the Unsplash License; credit kept as courtesy).
 * To swap a photo: open it on unsplash.com, copy the "photo-XXXX" id from the image address, paste it here.
 */
export type Place = {
  key: string;
  name: string;
  country: string;
  photo: string;        // images.unsplash.com id
  credit: string;
  tagline: string;
  match: string[];      // words that map a destination text to this place
};

export const PLACES: Place[] = [
  { key: "istanbul", name: "إسطنبول", country: "تركيا", photo: "1589561454226-796a8aa89b05", credit: "Engin Yapici", tagline: "البوسفور والأسواق والتاريخ", match: ["إسطنبول", "اسطنبول", "istanbul", "IST", "SAW"] },
  { key: "trabzon", name: "طرابزون", country: "تركيا", photo: "1599424010719-581072ca8d80", credit: "Sadra Hakim", tagline: "بحيرة أوزنجول والجبال الخضراء", match: ["طرابزون", "أوزنجول", "trabzon", "uzungol", "TZX"] },
  { key: "dubai", name: "دبي", country: "الإمارات", photo: "1512453979798-5ea266f8880c", credit: "David Rodrigo", tagline: "فخامة وتسوّق وعائلة", match: ["دبي", "dubai", "DXB", "الإمارات"] },
  { key: "makkah", name: "مكة المكرمة", country: "السعودية", photo: "1591004272853-1462c050dca8", credit: "Ömer F. Arslan", tagline: "عمرة وزيارات", match: ["مكة", "المدينة", "عمرة", "makkah", "mecca", "JED", "MED"] },
  { key: "malaysia", name: "لنكاوي", country: "ماليزيا", photo: "1622665645573-b0b5dea09d98", credit: "Manish Tulaskar", tagline: "جزر وغابات استوائية", match: ["ماليزيا", "لنكاوي", "كوالالمبور", "بينانغ", "malaysia", "langkawi", "KUL", "LGK"] },
  { key: "tbilisi", name: "تبليسي", country: "جورجيا", photo: "1603350576276-24747f7bbf40", credit: "K T", tagline: "مدينة قديمة وجبال القوقاز", match: ["تبليسي", "جورجيا", "tbilisi", "georgia", "TBS"] },
  { key: "baku", name: "باكو", country: "أذربيجان", photo: "1596306499300-0b7b1689b9f6", credit: "Lloyd Alozie", tagline: "أبراج اللهب وبحر قزوين", match: ["باكو", "أذربيجان", "baku", "GYD"] },
  { key: "cairo", name: "القاهرة", country: "مصر", photo: "1503177119275-0aa32b3a9368", credit: "Jeremy Bishop", tagline: "الأهرامات والنيل", match: ["القاهرة", "مصر", "الأهرامات", "cairo", "egypt", "CAI"] },
  { key: "deadsea", name: "البحر الميت", country: "الأردن", photo: "1635686900258-b85e14a988d0", credit: "sander traa", tagline: "استشفاء ومنتجعات", match: ["البحر الميت", "الأردن", "dead sea", "jordan", "AMM"] },
];

export const PHOTOS = {
  hero: { photo: "1636537511494-c3e558e0702b", credit: "Ibrahim Uzun" },
  medical: { photo: "1629909613654-28e377c37b09", credit: "Benyamin Bohlouli" },
  flights: { photo: "1529947327457-8f5cb53bc1b6", credit: "Nicolas J Leclercq" },
  istanbulAlt: { photo: "1524231757912-21f4fe3a7200", credit: "Anna Berdnik" },
};

export function unsplash(id: string, w = 1200) {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
}

/** Photo for an offer: its own cover_image, else medical/destination photo. */
export function photoForOffer(o: { cover_image?: string | null; trip_type: string; destination: string; title: string; country: string }) {
  if (o.cover_image && /^\d{10,}-[\w]+$/.test(o.cover_image)) return o.cover_image;
  if (o.trip_type === "medical") return PHOTOS.medical.photo;
  return placeFor(`${o.destination} ${o.title} ${o.country}`)?.photo ?? null;
}

/** Best-matching place for free text like "إسطنبول، تركيا" or an IATA code. */
export function placeFor(text?: string | null): Place | null {
  if (!text) return null;
  const t = text.toLowerCase();
  return PLACES.find((p) => p.match.some((m) => t.includes(m.toLowerCase()))) ?? null;
}
