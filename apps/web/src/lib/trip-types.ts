import type { TripType } from "./types";

/** Display metadata for the 19 tourism types (icons are single stroke paths, 24×24). */
export const TYPE_META: { type: TripType; name: string; sub: string; icon: string }[] = [
  { type: "wellness", name: "استشفائية وعافية", sub: "منتجعات، ينابيع، سبا", icon: "M5 19c0-8 6-14 14-14 0 8-6 14-14 14zM5 19l7-7" },
  { type: "religious", name: "دينية", sub: "عمرة، حج، زيارات", icon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" },
  { type: "cultural", name: "ثقافية وتاريخية", sub: "متاحف، آثار، مدن قديمة", icon: "M3 21h18M4 10h16M12 3l8 5H4zM6 10v8M10 10v8M14 10v8M18 10v8" },
  { type: "beach", name: "شاطئية وترفيهية", sub: "بحر، منتجعات، استرخاء", icon: "M8 12a4 4 0 0 1 8 0M12 4v3M2 17c2 0 2-1.5 4-1.5s2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5" },
  { type: "adventure", name: "مغامرات", sub: "هايكنج، غوص، مظلات", icon: "M3 20l6-10 4 6 3-4 5 8z" },
  { type: "nature", name: "بيئية وطبيعية", sub: "غابات، محميات، أرياف", icon: "M12 22v-6M12 2l6 9h-3l4 5H5l4-5H6z" },
  { type: "family", name: "عائلية", sub: "أنشطة وفنادق للأطفال", icon: "M9 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c2 .7 3.2 2.5 3.5 5.2" },
  { type: "honeymoon", name: "شهر عسل", sub: "وجهات رومانسية وخصوصية", icon: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" },
  { type: "business", name: "أعمال ومؤتمرات", sub: "MICE، معارض، اجتماعات", icon: "M3 8h18v12H3zM9 8V5h6v3M3 13h18" },
  { type: "educational", name: "تعليمية ولغات", sub: "دورات لغة، معسكرات صيفية", icon: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5" },
  { type: "sports", name: "رياضية", sub: "بطولات، مباريات، ماراثون", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" },
  { type: "shopping", name: "تسوّق", sub: "أسواق، مولات، مواسم تخفيض", icon: "M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2" },
  { type: "food", name: "طعام وتذوّق", sub: "جولات مطاعم وطبخ محلي", icon: "M7 3v18M5 3v5a2 2 0 0 0 4 0V3M16 3c-2 1-3 4-3 7h3v11" },
  { type: "cruise", name: "رحلات بحرية", sub: "كروز، يخوت، جزر", icon: "M3 15l2 5h14l2-5zM6 15V9h12v6M12 9V4" },
  { type: "winter", name: "شتوية وتزلج", sub: "ثلوج، منتجعات جبلية", icon: "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7" },
  { type: "desert", name: "صحراوية وسفاري", sub: "تخييم، كثبان، حياة برية", icon: "M3 20L12 4l9 16zM9 20l3-6 3 6" },
  { type: "rural", name: "ريفية وزراعية", sub: "مزارع، قرى، مواسم قطاف", icon: "M12 22V8M12 8c-3 0-4-3-4-5 2 0 4 1 4 5zM12 8c3 0 4-3 4-5-2 0-4 1-4 5z" },
  { type: "accessible", name: "سياحة ميسّرة", sub: "لذوي الاحتياجات الخاصة", icon: "M12 3.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 1 0 0-3M7 9h10M12 9v5l-3 6M12 14l3 6" },
];

export const FORM_TYPES: TripType[] = ["family", "honeymoon", "medical", "wellness", "religious", "cultural", "beach", "adventure", "nature", "shopping", "business", "other"];
