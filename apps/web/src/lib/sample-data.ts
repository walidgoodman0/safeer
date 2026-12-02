import type { Offer, Plan, TripRequest } from "./types";

import { SAFEER_PROGRAMS } from "./programs";

// Used in DEMO mode (no Supabase): Safeer programs.
export const SAMPLE_OFFERS: Offer[] = SAFEER_PROGRAMS;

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
