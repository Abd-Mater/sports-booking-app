// ─── View: Details Screen — Bilingual v2 ─────────────────────────────────────
import { useState, useEffect } from "react";
import { useBooking } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";
import {
  spaceName,
  spaceLocation,
  spaceDescription,
  facilityLabel,
  spaceTags,
} from "../models/Space";

export function DetailsScreen() {
  const { selectedSpace, navigateBack, navigateTo } = useBooking();
  const { t, lang, isRTL, toggleLang } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 40);
    return () => clearTimeout(timer);
  }, []);

  if (!selectedSpace) return null;
  const space = selectedSpace;

  return (
    <div
      className={`min-h-screen bg-[#0d0d0d] text-white transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* ── Hero Image ── */}
      <div className="relative h-72 overflow-hidden">
        {!imgLoaded && (
          <div className="absolute inset-0 bg-[#1a1a1a] animate-pulse" />
        )}
        <img
          src={space.imageUrl}
          alt={spaceName(space, lang)}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-opacity duration-700 ${
            imgLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d] via-[#0d0d0d]/30 to-transparent" />

        {/* Back button — flips with RTL */}
        <button
          onClick={navigateBack}
          className="absolute top-5 h-10 w-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:border-[#39ff14]/50 hover:text-[#39ff14] transition-all z-10 text-xl font-bold"
          style={{ [isRTL ? "right" : "left"]: "20px" }}
        >
          {isRTL ? "›" : "‹"}
        </button>

        {/* Lang switcher in hero */}
        <button
          onClick={toggleLang}
          className="absolute top-5 h-9 rounded-full bg-black/50 backdrop-blur-md border border-[#39ff14]/30 px-3 flex items-center gap-1.5 text-[#39ff14] text-xs font-bold hover:bg-[#39ff14]/10 transition-all z-10"
          style={{ [isRTL ? "left" : "right"]: "60px" }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
            <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
          </svg>
          {t("switchLang")}
        </button>

        {/* Favourite button */}
        <button
          className="absolute top-5 h-10 w-10 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-lg hover:border-[#39ff14]/50 transition-all z-10"
          style={{ [isRTL ? "left" : "right"]: "20px" }}
        >
          🤍
        </button>

        {/* Category Pill */}
        <div
          className="absolute bottom-5"
          style={{ [isRTL ? "right" : "left"]: "20px" }}
        >
          <span className="bg-[#39ff14] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {space.category}
          </span>
        </div>
      </div>

      {/* ── Content ── */}
      <div className="px-5 pb-36 -mt-2">
        {/* Name + Rating */}
        <div className="flex items-start justify-between gap-3 mt-4">
          <h1 className="text-xl font-extrabold leading-tight flex-1">
            {spaceName(space, lang)}
          </h1>
          <div className="flex items-center gap-1.5 bg-[#39ff14]/10 border border-[#39ff14]/20 rounded-xl px-3 py-1.5 flex-shrink-0">
            <span className="text-[#39ff14] text-sm">★</span>
            <span className="text-white font-bold text-sm">{space.rating}</span>
          </div>
        </div>

        {/* Location + Reviews */}
        <div className="flex items-center gap-3 mt-1.5">
          <p className="text-gray-400 text-sm">📍 {spaceLocation(space, lang)}</p>
          <span className="text-gray-700">·</span>
          <p className="text-gray-500 text-xs">
            {space.reviewCount} {t("reviews")}
          </p>
        </div>

        {/* Tags */}
        <div className="flex gap-2 mt-3 flex-wrap">
          {spaceTags(space, lang).map((tag) => (
            <span
              key={tag}
              className="text-xs bg-white/5 text-gray-300 border border-white/10 px-3 py-1 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="h-px bg-white/5 my-5" />

        {/* Description */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#39ff14] mb-2">
            {t("aboutSpace")}
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            {spaceDescription(space, lang)}
          </p>
        </div>

        <div className="h-px bg-white/5 my-5" />

        {/* Facilities Grid */}
        <div>
          <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#39ff14] mb-3">
            {t("facilities")}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            {space.facilities.map((f) => (
              <div
                key={f.label_en}
                className="flex items-center gap-3 bg-[#1a1a1a] border border-white/5 rounded-xl px-4 py-3"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-gray-300 text-sm font-medium">
                  {facilityLabel(f, lang)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-white/5 my-5" />

        {/* Reviews Teaser */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[11px] font-bold uppercase tracking-wider text-[#39ff14]">
              {t("reviewsTitle")}
            </h2>
            <button className="text-xs text-gray-400 underline">{t("seeAll")}</button>
          </div>
          <div className="flex flex-col gap-3">
            {MOCK_REVIEWS(lang === "ar").map((r) => (
              <div
                key={r.name}
                className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-3.5"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xl">{r.avatar}</span>
                  <div style={{ textAlign: isRTL ? "right" : "left" }}>
                    <p className="text-white font-semibold text-xs">{r.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: r.stars }).map((_, i) => (
                        <span key={i} className="text-[#39ff14] text-[10px]">★</span>
                      ))}
                    </div>
                  </div>
                  <p className="ml-auto text-gray-600 text-[10px]">{r.date}</p>
                </div>
                <p className="text-gray-400 text-xs leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Sticky Footer: Price + Book Now ── */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm z-40 bg-[#0d0d0d]/95 backdrop-blur-xl border-t border-white/5 px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-xs">{t("pricePerHour")}</p>
            <p className="text-[#39ff14] font-extrabold text-2xl">
              {space.currency}{space.pricePerHour}
              <span className="text-gray-500 font-normal text-xs">
                {lang === "ar" ? "/س" : "/hr"}
              </span>
            </p>
          </div>
          <button
            onClick={() => navigateTo("booking-confirm", space)}
            className="bg-[#39ff14] hover:bg-[#2de010] text-black font-extrabold text-sm px-8 py-3.5 rounded-2xl shadow-lg shadow-[#39ff14]/25 transition-all duration-200 hover:shadow-[#39ff14]/40 active:scale-95"
          >
            {t("bookNow")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Bilingual Mock Reviews ────────────────────────────────────────────────────
function MOCK_REVIEWS(isAr: boolean) {
  return [
    {
      name: isAr ? "علي ر." : "Alex R.",
      avatar: "😊",
      stars: 5,
      date: isAr ? "منذ يومين" : "2 days ago",
      text: isAr
        ? "منشأة رائعة! السطح بحالة ممتازة والطاقم متعاون جداً. سأحجز بالتأكيد مجدداً."
        : "Absolutely top-notch facility! The surface was in perfect condition and the staff was super helpful. Will definitely book again.",
    },
    {
      name: isAr ? "سارة م." : "Sara M.",
      avatar: "🙂",
      stars: 4,
      date: isAr ? "منذ أسبوع" : "1 week ago",
      text: isAr
        ? "موقع رائع ومرافق نظيفة. الحجز سلس عبر التطبيق. نقطة واحدة للمواقف المحدودة أيام العطل."
        : "Great location and clean amenities. Booking was smooth through the app. Minus one star for limited parking on weekends.",
    },
  ];
}
