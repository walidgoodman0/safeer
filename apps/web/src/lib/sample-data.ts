import type { Offer, Plan, TripRequest } from "./types";

// Used in DEMO mode (no Supabase) and as seed reference. Prices are placeholders: set real ones in the DB.
export const SAMPLE_OFFERS: Offer[] = [
  {
    id: "o1", slug: "istanbul-family", title: "إسطنبول العائلية", destination: "إسطنبول", country: "تركيا",
    trip_type: "family", nights: 6, is_safeer: true, price_per_person: null, currency: "USD",
    highlights: ["6 ليالٍ", "فندق 4★ قرب الترام", "طيران ذهاب وعودة", "مرشد عربي", "مناسب للأطفال"],
    includes: ["تذاكر الطيران ذهاباً وإياباً", "6 ليالٍ في فندق 4★ مع الإفطار", "النقل من المطار وإليه", "جولة البوسفور وتذاكر المعالم المذكورة", "مرشد يتحدث العربية في أيام الجولات"],
    excludes: ["رسوم التأشيرة إن وُجدت", "وجبات الغداء والعشاء", "المصاريف الشخصية", "تأمين السفر (إضافة اختيارية)"],
    itinerary: [
      { day: "اليوم 1", title: "الوصول والاستقرار", text: "استقبال في المطار ونقل خاص إلى الفندق، ثم مساء حر في منطقة السلطان أحمد." },
      { day: "اليوم 2", title: "قلب إسطنبول التاريخي", text: "آيا صوفيا والمسجد الأزرق مع مرشد عربي، وغداء في سيركجي." },
      { day: "اليوم 3", title: "رحلة البوسفور", text: "جولة بحرية بين القارتين وزيارة قصر دولمه بهتشه." },
      { day: "اليوم 4", title: "جزيرة بيوك أضه", text: "عبّارة إلى الجزيرة وجولة بالعربة الكهربائية." },
      { day: "اليوم 5", title: "يوم للأطفال", text: "أكواريوم إسطنبول صباحاً ثم مدينة ألعاب." },
      { day: "اليوم 6–7", title: "الأسواق والعودة", text: "البازار الكبير وسوق التوابل ثم النقل للمطار." },
    ],
    company_name: null, cover_color: "#0A2540",
  },
  {
    id: "o2", slug: "trabzon-black-sea", title: "طرابزون والبحر الأسود", destination: "طرابزون", country: "تركيا",
    trip_type: "nature", nights: 7, is_safeer: true, price_per_person: null, currency: "USD",
    highlights: ["7 ليالٍ", "سائق خاص", "جولات يومية"], includes: ["فندق 4★ مع الإفطار", "سيارة مع سائق", "جولات أوزنجول وأيدر"],
    excludes: ["الطيران", "الوجبات الرئيسية"], itinerary: [], company_name: null, cover_color: "#1F6F66",
  },
  {
    id: "o3", slug: "dental-istanbul", title: "باقة زراعة أسنان", destination: "إسطنبول", country: "تركيا",
    trip_type: "medical", nights: 5, is_safeer: true, price_per_person: null, currency: "USD",
    highlights: ["استشارة + علاج", "مترجم طبي", "إقامة قرب المركز"], includes: ["الإقامة", "النقل للمواعيد", "مترجم طبي"],
    excludes: ["الطيران", "أي إجراءات إضافية يقررها الطبيب"], itinerary: [], company_name: null, cover_color: "#1E293B",
  },
  {
    id: "o4", slug: "umrah-ramadan", title: "عمرة رمضان", destination: "مكة · المدينة", country: "السعودية",
    trip_type: "religious", nights: 10, is_safeer: false, price_per_person: null, currency: "USD",
    highlights: ["10 ليالٍ", "قرب الحرم", "مرشد ديني"], includes: [], excludes: [], itinerary: [],
    company_name: "[شركة شريكة]", cover_color: "#7A3E12",
  },
  {
    id: "o5", slug: "langkawi-penang", title: "لنكاوي وبينانغ", destination: "ماليزيا", country: "ماليزيا",
    trip_type: "honeymoon", nights: 9, is_safeer: false, price_per_person: null, currency: "USD",
    highlights: ["9 ليالٍ", "منتجع 5★", "جولة جزر"], includes: [], excludes: [], itinerary: [],
    company_name: "[شركة شريكة]", cover_color: "#14496B",
  },
  {
    id: "o6", slug: "dead-sea-wellness", title: "منتجعات البحر الميت", destination: "البحر الميت", country: "الأردن",
    trip_type: "wellness", nights: 4, is_safeer: false, price_per_person: null, currency: "USD",
    highlights: ["علاج طيني", "سبا", "إقامة كاملة"], includes: [], excludes: [], itinerary: [],
    company_name: "[شركة شريكة]", cover_color: "#5B3A1E",
  },
];

export const SAMPLE_REQUEST: TripRequest = {
  id: "demo-request", created_at: new Date().toISOString(), name: "أحمد", whatsapp: "9639XXXXXXXX",
  destination: "إسطنبول", start_date: null, days: 6, flexible: true, adults: 2, children: 1, infants: 0,
  trip_types: ["family", "cultural"], budget_level: "mid", budget_note: null,
  notes: "فندق قريب من الترام، مطاعم حلال، نشاطات للأطفال", status: "new",
};

export const SAMPLE_PLAN: Plan = {
  id: "demo-plan", request_id: "demo-request", public_token: "demo", title: "رحلة إسطنبول العائلية",
  summary: "برنامج متوازن لعائلة مع طفل: أيام بإيقاع مريح وفندق قريب من الترام.",
  days: [
    { day: 1, title: "قلب إسطنبول التاريخي", items: [
      { time: "09:30", title: "آيا صوفيا", note: "ادخلوا مبكراً لتجنب الطوابير" },
      { time: "11:30", title: "المسجد الأزرق", note: "خارج أوقات الصلاة" },
      { time: "13:00", title: "غداء في سيركجي", note: "مطاعم حلال قرب الترام" } ] },
    { day: 2, title: "رحلة البوسفور", items: [
      { time: "10:00", title: "رحلة بحرية في البوسفور", note: "احجز مسبقاً" },
      { time: "13:00", title: "قصر دولمه بهتشه", note: "جولة قصيرة" } ] },
  ],
  costs: [], currency: "USD", status: "drafting", sent_at: null, customer_response: null,
};
