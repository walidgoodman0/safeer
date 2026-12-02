export type TripType =
  | "family" | "honeymoon" | "medical" | "wellness" | "religious" | "cultural" | "beach"
  | "adventure" | "nature" | "shopping" | "business" | "educational" | "sports" | "food"
  | "cruise" | "winter" | "desert" | "rural" | "accessible" | "other";

export const TRIP_TYPE_LABELS: Record<TripType, string> = {
  family: "عائلية", honeymoon: "شهر عسل", medical: "علاجية", wellness: "استشفائية",
  religious: "دينية", cultural: "ثقافية", beach: "شاطئية", adventure: "مغامرات",
  nature: "طبيعة", shopping: "تسوق", business: "أعمال ومؤتمرات", educational: "تعليمية",
  sports: "رياضية", food: "طعام وتذوق", cruise: "رحلات بحرية", winter: "شتوية",
  desert: "صحراوية", rural: "ريفية", accessible: "سياحة ميسّرة", other: "أخرى",
};

export type BudgetLevel = "economy" | "mid" | "comfort";
export const BUDGET_LABELS: Record<BudgetLevel, string> = { economy: "اقتصادية", mid: "متوسطة", comfort: "مريحة" };

export type RequestStatus = "new" | "drafting" | "sent" | "approved" | "changes_requested" | "booked" | "cancelled";
export const STATUS_LABELS: Record<RequestStatus, string> = {
  new: "جديد", drafting: "قيد التجهيز", sent: "أُرسلت للعميل", approved: "وافق العميل",
  changes_requested: "طلب تعديل", booked: "تم الحجز", cancelled: "ملغى",
};

export interface Offer {
  id: string;
  slug: string;
  title: string;
  destination: string;
  country: string;
  trip_type: TripType;
  nights: number;
  /** Full program description shown on cards (trimmed) and the program page. */
  description?: string | null;
  /** true = Safeer's own offer (price shown). false = partner offer (price on request). */
  is_safeer: boolean;
  price_per_person: number | null;
  currency: string;
  highlights: string[];
  includes: string[];
  excludes: string[];
  itinerary: { day: string; title: string; text: string }[];
  company_name: string | null;
  cover_color: string;
  /** Unsplash photo id ("1589561454226-796a8aa89b05"). Empty → picked from the destination. */
  cover_image?: string | null;
}

export interface TripRequest {
  id: string;
  created_at: string;
  name: string;
  whatsapp: string;
  destination: string;
  start_date: string | null;
  days: number | null;
  flexible: boolean;
  adults: number;
  children: number;
  infants: number;
  trip_types: TripType[];
  budget_level: BudgetLevel;
  budget_note: string | null;
  notes: string | null;
  status: RequestStatus;
}

export interface PlanDay { day: number; title: string; items: { time: string; title: string; note: string }[] }
export interface CostLine { label: string; amount: number }

export interface Plan {
  id: string;
  request_id: string;
  public_token: string;
  title: string;
  summary: string;
  days: PlanDay[];
  costs: CostLine[];
  currency: string;
  status: RequestStatus;
  sent_at: string | null;
  customer_response: "approved" | "changes" | null;
}
