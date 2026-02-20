// ─── Data Model ───────────────────────────────────────────────────────────────
// Mirrors a Flutter class / Freezed model
// v2: Added Arabic localisation fields (name_ar, description_ar, location_ar)

export type Category = "Football" | "Padel" | "Office";

export interface Facility {
  icon: string;
  label_en: string;
  label_ar: string;
}

export interface Space {
  id: string;
  name_en: string;
  name_ar: string;
  category: Category;
  location_en: string;
  location_ar: string;
  rating: number;
  reviewCount: number;
  pricePerHour: number;
  currency: string;
  imageUrl: string;
  description_en: string;
  description_ar: string;
  facilities: Facility[];
  tags_en: string[];
  tags_ar: string[];
}

// ─── Mock JSON Data (6 spaces — bilingual) ────────────────────────────────────
export const mockSpaces: Space[] = [
  {
    id: "1",
    name_en: "Arena Pro Football Pitch",
    name_ar: "ملعب أرينا برو لكرة القدم",
    category: "Football",
    location_en: "Downtown District, Block 4",
    location_ar: "حي وسط المدينة، بلوك 4",
    rating: 4.9,
    reviewCount: 218,
    pricePerHour: 80,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?w=800&q=80",
    description_en:
      "A full-sized FIFA-standard artificial turf pitch with floodlights, ideal for 5-a-side and 7-a-side matches. Fully fenced with dedicated team benches and an electronic scoreboard.",
    description_ar:
      "ملعب عشب صناعي بمواصفات فيفا مع إضاءة قوية، مثالي لمباريات 5 و7 لاعبين. محاط بسياج متكامل مع مقاعد للفرق ولوحة نتائج إلكترونية.",
    facilities: [
      { icon: "💡", label_en: "Floodlights", label_ar: "إضاءة ليلية" },
      { icon: "🚿", label_en: "Showers", label_ar: "دوش" },
      { icon: "🅿️", label_en: "Parking", label_ar: "موقف سيارات" },
      { icon: "🔒", label_en: "Lockers", label_ar: "خزائن" },
    ],
    tags_en: ["5-a-side", "7-a-side", "Turf"],
    tags_ar: ["5 لاعبين", "7 لاعبين", "عشب صناعي"],
  },
  {
    id: "2",
    name_en: "Smash Padel Club",
    name_ar: "نادي سماش للبادل",
    category: "Padel",
    location_en: "Sports City, Zone B",
    location_ar: "مدينة رياضية، المنطقة ب",
    rating: 4.8,
    reviewCount: 134,
    pricePerHour: 60,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80",
    description_en:
      "Premium panoramic padel courts with professional-grade glass walls and a rubberized anti-slip floor. Equipment rental available on-site. Perfect for beginners and pros alike.",
    description_ar:
      "ملاعب بادل بانورامية بجدران زجاجية احترافية وأرضية مطاطية مانعة للانزلاق. يتوفر تأجير المعدات في الموقع. مثالي للمبتدئين والمحترفين.",
    facilities: [
      { icon: "❄️", label_en: "AC Lounge", label_ar: "صالة مكيّفة" },
      { icon: "🎾", label_en: "Equipment Rental", label_ar: "تأجير معدات" },
      { icon: "🅿️", label_en: "Parking", label_ar: "موقف سيارات" },
      { icon: "📶", label_en: "WiFi", label_ar: "واي فاي" },
    ],
    tags_en: ["Panoramic", "Glass Wall", "Pro"],
    tags_ar: ["بانورامي", "جدار زجاجي", "احترافي"],
  },
  {
    id: "3",
    name_en: "Nexus Coworking Hub",
    name_ar: "مركز نيكسس للعمل المشترك",
    category: "Office",
    location_en: "Business Bay, Tower 12",
    location_ar: "خليج الأعمال، برج 12",
    rating: 4.7,
    reviewCount: 89,
    pricePerHour: 25,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description_en:
      "A modern open-plan coworking space with high-speed fiber internet, ergonomic seating, private phone booths, and a fully stocked coffee bar. Great for freelancers and remote teams.",
    description_ar:
      "مساحة عمل مشتركة مفتوحة بإنترنت فائق السرعة، مقاعد مريحة، كابينات خاصة للمكالمات وبار قهوة متكامل. رائعة للمستقلين والفرق عن بُعد.",
    facilities: [
      { icon: "📶", label_en: "Fiber WiFi", label_ar: "واي فاي فائق السرعة" },
      { icon: "☕", label_en: "Coffee Bar", label_ar: "بار قهوة" },
      { icon: "🖨️", label_en: "Printing", label_ar: "طباعة" },
      { icon: "❄️", label_en: "AC", label_ar: "تكييف" },
    ],
    tags_en: ["Open Plan", "Fiber", "24/7"],
    tags_ar: ["مفتوح", "فايبر", "24/7"],
  },
  {
    id: "4",
    name_en: "Elite Padel Arena",
    name_ar: "أرينا إيليت للبادل",
    category: "Padel",
    location_en: "Marina Walk, Gate 3",
    location_ar: "ممشى المارينا، بوابة 3",
    rating: 4.6,
    reviewCount: 201,
    pricePerHour: 70,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?w=800&q=80",
    description_en:
      "Waterfront padel courts with stunning marina views. LED-lit playing surface and a lounge area serving fresh juices and sports snacks post-match.",
    description_ar:
      "ملاعب بادل على الواجهة البحرية بإطلالة رائعة على المارينا. إضاءة LED وصالة استراحة تقدم العصائر والوجبات الخفيفة بعد المباريات.",
    facilities: [
      { icon: "💡", label_en: "LED Lights", label_ar: "إضاءة LED" },
      { icon: "🥤", label_en: "Juice Bar", label_ar: "بار عصائر" },
      { icon: "🚿", label_en: "Showers", label_ar: "دوش" },
      { icon: "📶", label_en: "WiFi", label_ar: "واي فاي" },
    ],
    tags_en: ["Waterfront", "LED", "Lounge"],
    tags_ar: ["واجهة بحرية", "LED", "استراحة"],
  },
  {
    id: "5",
    name_en: "The Grid Private Office",
    name_ar: "مكتب ذا غريد الخاص",
    category: "Office",
    location_en: "Financial District, Level 8",
    location_ar: "الحي المالي، الطابق 8",
    rating: 4.9,
    reviewCount: 56,
    pricePerHour: 45,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&q=80",
    description_en:
      "Fully enclosed private offices available by the hour, with floor-to-ceiling glass, 4K display screens, video conferencing setup, and a dedicated receptionist service.",
    description_ar:
      "مكاتب خاصة مغلقة بالساعة مع واجهات زجاجية كاملة، شاشات 4K، منظومة مؤتمرات مرئية وخدمة استقبال مخصصة.",
    facilities: [
      { icon: "🖥️", label_en: "4K Display", label_ar: "شاشة 4K" },
      { icon: "📹", label_en: "Video Conf.", label_ar: "مؤتمر مرئي" },
      { icon: "📶", label_en: "Fiber WiFi", label_ar: "واي فاي فائق" },
      { icon: "🅿️", label_en: "Parking", label_ar: "موقف سيارات" },
    ],
    tags_en: ["Private", "VC Ready", "Premium"],
    tags_ar: ["خاص", "مرئي", "مميز"],
  },
  {
    id: "6",
    name_en: "Champions Football Ground",
    name_ar: "ملعب تشامبيونز لكرة القدم",
    category: "Football",
    location_en: "Suburb Sports Park, Gate 1",
    location_ar: "حديقة رياضية الضاحية، بوابة 1",
    rating: 4.5,
    reviewCount: 312,
    pricePerHour: 55,
    currency: "$",
    imageUrl:
      "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?w=800&q=80",
    description_en:
      "A spacious outdoor grass pitch maintaining FIFA regulation standards with natural turf. Ideal for full 11-a-side matches, training sessions, and corporate football events.",
    description_ar:
      "ملعب عشب طبيعي واسع بمقاييس فيفا، مثالي لمباريات 11 لاعباً والتدريبات والفعاليات الشركاتية.",
    facilities: [
      { icon: "🌱", label_en: "Natural Grass", label_ar: "عشب طبيعي" },
      { icon: "🚿", label_en: "Showers", label_ar: "دوش" },
      { icon: "🅿️", label_en: "Free Parking", label_ar: "موقف مجاني" },
      { icon: "🏆", label_en: "Scoreboard", label_ar: "لوحة نتائج" },
    ],
    tags_en: ["11-a-side", "Grass", "Outdoor"],
    tags_ar: ["11 لاعب", "عشب", "خارجي"],
  },
];

// ─── Localisation helpers ──────────────────────────────────────────────────────
import { Lang } from "../i18n/translations";

export function spaceName(space: Space, lang: Lang) {
  return lang === "ar" ? space.name_ar : space.name_en;
}
export function spaceLocation(space: Space, lang: Lang) {
  return lang === "ar" ? space.location_ar : space.location_en;
}
export function spaceDescription(space: Space, lang: Lang) {
  return lang === "ar" ? space.description_ar : space.description_en;
}
export function facilityLabel(f: Facility, lang: Lang) {
  return lang === "ar" ? f.label_ar : f.label_en;
}
export function spaceTags(space: Space, lang: Lang) {
  return lang === "ar" ? space.tags_ar : space.tags_en;
}
export function categoryLabel(cat: Category | "All", lang: Lang): string {
  const map: Record<Category | "All", { en: string; ar: string }> = {
    All:      { en: "All",      ar: "الكل" },
    Football: { en: "Football", ar: "كرة قدم" },
    Padel:    { en: "Padel",    ar: "بادل" },
    Office:   { en: "Office",   ar: "مكتب" },
  };
  return lang === "ar" ? map[cat].ar : map[cat].en;
}
