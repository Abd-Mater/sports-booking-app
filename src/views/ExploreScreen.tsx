// ─── View: Explore Screen ─────────────────────────────────────────────────────
// Interactive map-style explore view with court pins and nearby list
// Bilingual: EN & AR with full RTL support

import { useState, useEffect } from "react";
import { useBooking } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";
import { mockSpaces, spaceName, spaceLocation, Space, Category } from "../models/Space";

// Mock geo-distance data per space
const SPACE_META: Record<string, { dist: number; open: boolean; closingIn?: number; coords: { x: number; y: number } }> = {
  "1": { dist: 0.8,  open: true,  coords: { x: 28, y: 38 } },
  "2": { dist: 1.4,  open: true,  closingIn: 45, coords: { x: 60, y: 22 } },
  "3": { dist: 2.1,  open: true,  coords: { x: 45, y: 55 } },
  "4": { dist: 3.0,  open: false, coords: { x: 72, y: 65 } },
  "5": { dist: 3.7,  open: true,  coords: { x: 18, y: 70 } },
  "6": { dist: 5.2,  open: true,  coords: { x: 82, y: 42 } },
};

const CATEGORY_EMOJIS: Record<Category | "All", string> = {
  All:      "🏟️",
  Football: "⚽",
  Padel:    "🎾",
  Office:   "💼",
};

const SORT_OPTIONS = ["distance", "rating", "price"] as const;
type SortOption = (typeof SORT_OPTIONS)[number];

export function ExploreScreen() {
  const { navigateTo } = useBooking();
  const { t, lang, isRTL } = useLanguage();

  const [isVisible, setIsVisible] = useState(false);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [filterCat, setFilterCat] = useState<Category | "All">("All");
  const [sortBy, setSortBy] = useState<SortOption>("distance");
  void lang; // consumed in child components

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const filtered = mockSpaces
    .filter((s) => filterCat === "All" || s.category === filterCat)
    .sort((a, b) => {
      if (sortBy === "distance") return (SPACE_META[a.id]?.dist ?? 0) - (SPACE_META[b.id]?.dist ?? 0);
      if (sortBy === "rating")   return b.rating - a.rating;
      if (sortBy === "price")    return a.pricePerHour - b.pricePerHour;
      return 0;
    });

  const selectedSpace = selectedPin ? mockSpaces.find((s) => s.id === selectedPin) : null;

  return (
    <div
      className={`min-h-screen bg-[#0d0d0d] text-white transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* ── App Bar ── */}
      <div className="sticky top-0 z-30 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-white/5 px-5 pt-6 pb-4">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">{t("exploreTitle")}</h1>
            <p className="text-gray-500 text-xs mt-0.5">{t("exploreSubtitle")}</p>
          </div>
          <div className="h-11 w-11 rounded-2xl bg-[#39ff14]/10 border border-[#39ff14]/20 flex items-center justify-center text-xl">
            🗺️
          </div>
        </div>

        {/* Category filter chips */}
        <div
          className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none -mx-5 px-5"
          style={{ direction: isRTL ? "rtl" : "ltr" }}
        >
          {(["All", "Football", "Padel", "Office"] as (Category | "All")[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-all duration-200 ${
                filterCat === cat
                  ? "bg-[#39ff14] text-black border-[#39ff14]"
                  : "bg-white/5 text-gray-400 border-white/10 hover:border-white/20"
              }`}
            >
              {CATEGORY_EMOJIS[cat]}
              {cat === "All" ? t("filterAll") : cat === "Football" ? t("football") : cat === "Padel" ? t("padel") : t("office")}
            </button>
          ))}
        </div>
      </div>

      {/* ── MAP SECTION ── */}
      <div className="relative mx-5 mt-5 h-64 rounded-3xl overflow-hidden border border-white/10 shadow-xl">
        {/* Dark map background with grid lines */}
        <div className="absolute inset-0 bg-[#0f1923]">
          {/* Grid lines */}
          <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
                <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1e3a2f" strokeWidth="0.8" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Simulated roads */}
          <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#1a2e23" strokeWidth="6" />
            <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#1a2e23" strokeWidth="5" />
            <line x1="70%" y1="0" x2="70%" y2="100%" stroke="#1a2e23" strokeWidth="4" />
            <line x1="0" y1="30%" x2="100%" y2="30%" stroke="#1a2e23" strokeWidth="3.5" />
            <line x1="0" y1="72%" x2="100%" y2="72%" stroke="#1a2e23" strokeWidth="3" />
            <path d="M 15% 0 Q 50% 30% 80% 100%" fill="none" stroke="#1a2e23" strokeWidth="4" />
            {/* Green accent roads */}
            <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#39ff14" strokeWidth="1" strokeDasharray="4,8" opacity="0.15" />
            <line x1="35%" y1="0" x2="35%" y2="100%" stroke="#39ff14" strokeWidth="0.8" strokeDasharray="4,8" opacity="0.15" />
          </svg>

          {/* User location pulse */}
          <div className="absolute" style={{ left: "50%", top: "50%", transform: "translate(-50%,-50%)" }}>
            <div className="h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg shadow-blue-500/50 relative z-10" />
            <div className="absolute inset-0 h-4 w-4 rounded-full bg-blue-500/30 animate-ping" />
          </div>

          {/* Court Pins */}
          {filtered.map((space) => {
            const meta = SPACE_META[space.id];
            if (!meta) return null;
            const isSelected = selectedPin === space.id;
            return (
              <button
                key={space.id}
                onClick={() => setSelectedPin(isSelected ? null : space.id)}
                className="absolute transform -translate-x-1/2 -translate-y-full transition-all duration-200 z-20"
                style={{ left: `${meta.coords.x}%`, top: `${meta.coords.y}%` }}
              >
                {/* Pin */}
                <div
                  className={`flex flex-col items-center transition-all duration-200 ${
                    isSelected ? "scale-125" : "hover:scale-110"
                  }`}
                >
                  <div
                    className={`px-2 py-1 rounded-full text-[10px] font-extrabold shadow-lg transition-all ${
                      isSelected
                        ? "bg-[#39ff14] text-black shadow-[#39ff14]/40"
                        : "bg-[#1a1a1a] text-[#39ff14] border border-[#39ff14]/40"
                    }`}
                  >
                    {CATEGORY_EMOJIS[space.category]} {space.currency}{space.pricePerHour}
                  </div>
                  <div
                    className={`w-0 h-0 border-l-4 border-r-4 border-t-6 border-l-transparent border-r-transparent ${
                      isSelected ? "border-t-[#39ff14]" : "border-t-[#1a1a1a]"
                    }`}
                    style={{ borderTopWidth: "6px" }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Map label */}
        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 border border-white/10">
          <span className="text-xs text-gray-400">📍</span>
          <span className="text-xs text-gray-300 font-medium">{t("mapPlaceholder")}</span>
        </div>

        {/* Zoom controls */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-1">
          <button className="h-7 w-7 rounded-lg bg-[#1a1a1a]/90 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:border-[#39ff14]/40 transition-all">
            +
          </button>
          <button className="h-7 w-7 rounded-lg bg-[#1a1a1a]/90 border border-white/10 flex items-center justify-center text-white text-sm font-bold hover:border-[#39ff14]/40 transition-all">
            −
          </button>
        </div>
      </div>

      {/* ── Selected Pin Preview ── */}
      {selectedSpace && (
        <div className="mx-5 mt-3 animate-fade-in">
          <SelectedSpacePreview
            space={selectedSpace}
            meta={SPACE_META[selectedSpace.id]}
            onBook={() => navigateTo("details", selectedSpace)}
            onClose={() => setSelectedPin(null)}
          />
        </div>
      )}

      {/* ── Sort Bar ── */}
      <div className="px-5 mt-5 flex items-center justify-between">
        <h2 className="text-sm font-bold text-white">
          {t("nearbySpaces")}
          <span className="ml-2 text-xs text-gray-500 font-normal">
            ({filtered.length})
          </span>
        </h2>
        <div className="flex items-center gap-1.5">
          <span className="text-gray-600 text-xs">{t("sortBy")}:</span>
          <div
            className="flex gap-1"
            style={{ direction: isRTL ? "rtl" : "ltr" }}
          >
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt}
                onClick={() => setSortBy(opt)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-bold border transition-all ${
                  sortBy === opt
                    ? "bg-[#39ff14]/15 text-[#39ff14] border-[#39ff14]/30"
                    : "bg-white/5 text-gray-500 border-white/5 hover:border-white/15"
                }`}
              >
                {t(opt)}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Nearby List ── */}
      <div className="px-5 mt-3 pb-28 space-y-3">
        {filtered.map((space) => {
          const meta = SPACE_META[space.id];
          return (
            <ExploreCard
              key={space.id}
              space={space}
              meta={meta}
              isSelected={selectedPin === space.id}
              onSelect={() => setSelectedPin(space.id === selectedPin ? null : space.id)}
              onBook={() => navigateTo("details", space)}
            />
          );
        })}
      </div>
    </div>
  );
}

// ─── Selected Space Preview (map callout) ─────────────────────────────────────
function SelectedSpacePreview({
  space,
  meta,
  onBook,
  onClose,
}: {
  space: Space;
  meta: { dist: number; open: boolean; closingIn?: number };
  onBook: () => void;
  onClose: () => void;
}) {
  const { t, lang, isRTL } = useLanguage();

  return (
    <div
      className="flex gap-3 bg-[#1a1a1a] border border-[#39ff14]/20 rounded-2xl p-3 items-center shadow-lg shadow-[#39ff14]/5"
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      <img
        src={space.imageUrl}
        alt={spaceName(space, lang)}
        className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-white font-bold text-sm line-clamp-1">{spaceName(space, lang)}</p>
        <div className="flex items-center gap-2 mt-0.5">
          <span
            className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              meta.open
                ? "bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/25"
                : "bg-red-500/10 text-red-400 border border-red-500/25"
            }`}
          >
            {meta.open ? t("openNow") : "Closed"}
          </span>
          <span className="text-gray-500 text-xs">📍 {meta.dist} {t("kmAway")}</span>
        </div>
      </div>
      <div className="flex flex-col gap-1.5 flex-shrink-0">
        <button
          onClick={onBook}
          className="px-3 py-1.5 bg-[#39ff14] text-black text-xs font-extrabold rounded-xl hover:bg-[#2de010] transition-all active:scale-95"
        >
          {t("bookNow")}
        </button>
        <button
          onClick={onClose}
          className="px-3 py-1 text-gray-500 text-xs border border-white/10 rounded-xl hover:border-white/20 transition-all"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

// ─── Explore Card ─────────────────────────────────────────────────────────────
function ExploreCard({
  space,
  meta,
  isSelected,
  onSelect,
  onBook,
}: {
  space: Space;
  meta: { dist: number; open: boolean; closingIn?: number };
  isSelected: boolean;
  onSelect: () => void;
  onBook: () => void;
}) {
  const { t, lang, isRTL } = useLanguage();

  return (
    <div
      className={`bg-[#1a1a1a] border rounded-2xl overflow-hidden transition-all duration-300 ${
        isSelected ? "border-[#39ff14]/30 shadow-sm shadow-[#39ff14]/10" : "border-white/5"
      }`}
    >
      <button
        onClick={onSelect}
        className="w-full flex gap-3 p-3 text-left"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {/* Image */}
        <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={space.imageUrl}
            alt={spaceName(space, lang)}
            className="w-full h-full object-cover"
          />
          <span
            className="absolute bottom-1 text-xs bg-black/60 rounded-full px-1"
            style={{ [isRTL ? "right" : "left"]: "4px" }}
          >
            {CATEGORY_EMOJIS[space.category]}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0 py-0.5" style={{ textAlign: isRTL ? "right" : "left" }}>
          <p className="text-white font-bold text-sm line-clamp-1">{spaceName(space, lang)}</p>
          <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">📍 {spaceLocation(space, lang)}</p>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            {/* Distance */}
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              🚗 {meta.dist} {t("kmAway")}
            </span>
            {/* Open/Closed */}
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                meta.open
                  ? meta.closingIn
                    ? "bg-yellow-500/10 text-yellow-400 border-yellow-500/25"
                    : "bg-[#39ff14]/10 text-[#39ff14] border-[#39ff14]/25"
                  : "bg-red-500/10 text-red-400 border-red-500/25"
              }`}
            >
              {meta.open ? (meta.closingIn ? t("closingSoon") : t("openNow")) : "Closed"}
            </span>
          </div>

          <div className="flex items-center justify-between mt-1.5">
            <div className="flex items-center gap-1">
              <span className="text-[#39ff14] text-xs">★</span>
              <span className="text-white text-xs font-semibold">{space.rating}</span>
              <span className="text-gray-600 text-xs">({space.reviewCount})</span>
            </div>
            <span className="text-[#39ff14] font-extrabold text-sm">
              {space.currency}{space.pricePerHour}
              <span className="text-gray-500 font-normal text-[10px]">
                {lang === "ar" ? "/س" : "/hr"}
              </span>
            </span>
          </div>
        </div>
      </button>

      {/* Expanded Book Button */}
      {isSelected && (
        <div className="px-3 pb-3 animate-fade-in">
          <button
            onClick={onBook}
            className="w-full py-2.5 bg-[#39ff14] text-black font-extrabold text-sm rounded-xl hover:bg-[#2de010] transition-all active:scale-[0.98] shadow-md shadow-[#39ff14]/20"
          >
            {t("bookNow")}
          </button>
        </div>
      )}
    </div>
  );
}
