// ─── View: Home Screen — v4 (Firestore) ──────────────────────────────────────
// Changes from v3:
//   • Displays loading skeletons while spaces are fetched from Firestore
//   • Shows Firebase connection status badge in header
//   • Pull-to-refresh via "Refresh" button when spacesError exists
//   • Toast overlay rendered here for global feedback

import { useState, useEffect } from "react";
import { useBooking } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";
import {
  Space,
  Category,
  spaceName,
  spaceLocation,
  spaceTags,
  categoryLabel,
} from "../models/Space";
import { SpaceCard } from "../components/SpaceCard";
import {
  SkeletonCard,
  SkeletonFeaturedCard,
  FirebaseStatusBadge,
  Toast,
} from "../components/LoadingSpinner";

const CATEGORY_EMOJIS: Record<Category | "All", string> = {
  All:      "🏟️",
  Football: "⚽",
  Padel:    "🎾",
  Office:   "💼",
};
const CATEGORY_KEYS: (Category | "All")[] = ["All", "Football", "Padel", "Office"];

export function HomeScreen() {
  const {
    filteredSpaces,
    spacesLoading,
    spacesError,
    refreshSpaces,
    searchQuery,
    setSearchQuery,
    activeCategory,
    setActiveCategory,
    navigateTo,
    firebaseStatus,
    toast,
    dismissToast,
    offlineQueue,
    isOnline,
    retryOfflineQueue,
  } = useBooking();

  const { t, isRTL, toggleLang, lang } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* ── Global Toast (success / error / loading feedback) ── */}
      <Toast
        type={toast.type}
        message={toast.message}
        visible={toast.visible}
        onDone={dismissToast}
      />

      <div
        className={`min-h-screen bg-[#0d0d0d] text-white transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* ── App Bar ── */}
        <div className="sticky top-0 z-30 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/5 px-5 pt-5 pb-4">

          {/* Greeting Row */}
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">
                {t("greeting")}
              </p>
              <h1 className="text-2xl font-extrabold tracking-tight mt-0.5">
                {t("findYour")} <span className="text-[#39ff14]">{t("space")}</span>
              </h1>
            </div>

            {/* Right side: Lang switcher + Firebase badge + Avatar */}
            <div className="flex items-center gap-2">
              {/* Firebase status badge */}
              <FirebaseStatusBadge status={firebaseStatus} />

              {/* Lang Toggle */}
              <button
                onClick={toggleLang}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/30 text-[#39ff14] text-xs font-bold hover:bg-[#39ff14]/20 transition-all duration-200 active:scale-95"
                title={lang === "en" ? "Switch to Arabic" : "التبديل إلى الإنجليزية"}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3.5 h-3.5"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
                {t("switchLang")}
              </button>

              {/* Avatar */}
              <div className="h-10 w-10 rounded-full bg-[#39ff14]/10 border-2 border-[#39ff14]/40 flex items-center justify-center text-lg">
                🧑
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <span
              className="absolute top-1/2 -translate-y-1/2 text-gray-400 text-lg"
              style={{ [isRTL ? "right" : "left"]: "1rem" }}
            >
              🔍
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#39ff14]/50 focus:ring-1 focus:ring-[#39ff14]/30 transition-all"
              style={{
                paddingLeft:  isRTL ? "1rem" : "2.75rem",
                paddingRight: isRTL ? "2.75rem" : "1rem",
                textAlign:    isRTL ? "right" : "left",
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors text-sm"
                style={{ [isRTL ? "left" : "right"]: "1rem" }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Category Chips */}
          <div
            className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-none -mx-5 px-5"
            style={{ direction: isRTL ? "rtl" : "ltr" }}
          >
            {CATEGORY_KEYS.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat as Category | "All")}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 border ${
                    active
                      ? "bg-[#39ff14] text-black border-[#39ff14] shadow-lg shadow-[#39ff14]/20"
                      : "bg-white/5 text-gray-400 border-white/10 hover:border-white/20"
                  }`}
                >
                  <span>{CATEGORY_EMOJIS[cat]}</span>
                  {categoryLabel(cat, lang)}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Body ── */}
        <div className="px-5 pt-6 pb-24">

          {/* ── Feature 2: Offline Queue Banner ── */}
          {!isOnline && (
            <div className="mb-4 flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl px-4 py-3 animate-fade-in">
              <span className="text-lg">📶</span>
              <div className="flex-1">
                <p className="text-yellow-400 text-xs font-bold">
                  {lang === "ar" ? "أنت غير متصل بالإنترنت" : "You're offline"}
                </p>
                <p className="text-gray-600 text-[10px] mt-0.5">
                  {lang === "ar"
                    ? `${offlineQueue.length} حجز في قائمة الانتظار`
                    : `${offlineQueue.length} booking(s) queued — will sync when online`}
                </p>
              </div>
            </div>
          )}
          {isOnline && offlineQueue.length > 0 && (
            <div className="mb-4 flex items-center gap-3 bg-[#39ff14]/10 border border-[#39ff14]/20 rounded-2xl px-4 py-3 animate-fade-in">
              <span className="text-lg">🔄</span>
              <div className="flex-1">
                <p className="text-[#39ff14] text-xs font-bold">
                  {lang === "ar" ? "عدت للاتصال!" : "Back online!"}
                </p>
                <p className="text-gray-500 text-[10px] mt-0.5">
                  {lang === "ar"
                    ? `${offlineQueue.length} حجز قيد المزامنة`
                    : `${offlineQueue.length} queued booking(s) syncing...`}
                </p>
              </div>
              <button
                onClick={retryOfflineQueue}
                className="text-[#39ff14] text-xs font-bold border border-[#39ff14]/30 rounded-lg px-2.5 py-1 hover:bg-[#39ff14]/10 transition-all"
              >
                {lang === "ar" ? "مزامنة" : "Sync Now"}
              </button>
            </div>
          )}

          {/* ── Error State ── */}
          {spacesError && (
            <div className="mb-4 flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-2xl px-4 py-3">
              <span className="text-lg">⚠️</span>
              <div className="flex-1">
                <p className="text-red-400 text-xs font-semibold">{spacesError}</p>
                <p className="text-gray-600 text-[10px] mt-0.5">
                  {lang === "ar" ? "يتم عرض البيانات المحلية" : "Showing local data"}
                </p>
              </div>
              <button
                onClick={() => refreshSpaces()}
                className="text-[#39ff14] text-xs font-bold hover:underline flex-shrink-0"
              >
                {lang === "ar" ? "تحديث" : "Retry"}
              </button>
            </div>
          )}

          {/* Section Header */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-white">
              {activeCategory === "All"
                ? t("featuredSpaces")
                : `${categoryLabel(activeCategory, lang)} ${t("courts")}`}
              {!spacesLoading && (
                <span className="ml-2 text-xs font-normal text-gray-500">
                  ({filteredSpaces.length} {t("found")})
                </span>
              )}
            </h2>
            <button className="text-xs text-[#39ff14] font-semibold">
              {t("viewAll")}
            </button>
          </div>

          {/* ── LOADING STATE: Skeleton shimmer ── */}
          {spacesLoading ? (
            <>
              {/* Skeleton horizontal scroll */}
              <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none -mx-5 px-5">
                {[1, 2, 3].map((i) => <SkeletonFeaturedCard key={i} />)}
              </div>

              {/* Skeleton list */}
              <div className="mt-8 mb-4">
                <div className="h-4 bg-white/5 rounded-full w-32 shimmer" />
              </div>
              <div className="flex flex-col gap-3">
                {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} />)}
              </div>
            </>
          ) : filteredSpaces.length > 0 ? (
            <>
              {/* ── Horizontal Scroll Featured Cards ── */}
              <div
                className="flex gap-4 overflow-x-auto pb-2 scrollbar-none -mx-5 px-5"
                style={{ direction: isRTL ? "rtl" : "ltr" }}
              >
                {filteredSpaces.slice(0, 3).map((space) => (
                  <FeaturedCard
                    key={space.id}
                    space={space}
                    onPress={() => navigateTo("details", space)}
                  />
                ))}
              </div>

              {/* ── Nearby Section ── */}
              <div className="flex items-center justify-between mt-8 mb-4">
                <h2 className="text-base font-bold text-white">{t("nearbyYou")}</h2>
                <button className="text-xs text-[#39ff14] font-semibold">
                  {t("mapView")}
                </button>
              </div>

              <div className="flex flex-col gap-3">
                {filteredSpaces.map((space) => (
                  <SpaceCard
                    key={space.id}
                    space={space}
                    onPress={() => navigateTo("details", space)}
                  />
                ))}
              </div>

              {/* Firestore source tag */}
              <div className="mt-6 flex items-center justify-center gap-2 opacity-40">
                <span className="text-[10px] text-gray-500">
                  🔥 {lang === "ar"
                    ? `${filteredSpaces.length} أماكن من Firebase Firestore`
                    : `${filteredSpaces.length} spaces from Firebase Firestore`}
                </span>
              </div>
            </>
          ) : (
            /* ── Empty State ── */
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <span className="text-5xl mb-4">🔎</span>
              <h3 className="text-white font-semibold text-base">{t("noSpacesFound")}</h3>
              <p className="text-gray-500 text-sm mt-1">{t("tryDifferent")}</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-5 px-6 py-2 bg-[#39ff14]/10 text-[#39ff14] border border-[#39ff14]/30 rounded-full text-sm font-semibold"
              >
                {t("resetFilters")}
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Featured Horizontal Card ─────────────────────────────────────────────────
function FeaturedCard({ space, onPress }: { space: Space; onPress: () => void }) {
  const { lang, isRTL } = useLanguage();
  const { toggleFavourite, isFavourite } = useBooking();
  const fav = isFavourite(space.id);

  return (
    <button
      onClick={onPress}
      className="flex-shrink-0 w-56 rounded-3xl overflow-hidden bg-[#1a1a1a] border border-white/5 hover:border-[#39ff14]/30 transition-all duration-300 hover:shadow-lg hover:shadow-[#39ff14]/10 hover:-translate-y-0.5 text-left"
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      {/* Image */}
      <div className="relative h-36 overflow-hidden">
        <img
          src={space.imageUrl}
          alt={spaceName(space, lang)}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
        {/* Category badge */}
        <div
          className="absolute top-2.5"
          style={{ [isRTL ? "right" : "left"]: "10px" }}
        >
          <span className="bg-[#39ff14] text-black text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide">
            {space.category}
          </span>
        </div>
        {/* Rating badge */}
        <div
          className="absolute top-2.5 bg-black/60 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1"
          style={{ [isRTL ? "left" : "right"]: "10px" }}
        >
          <span className="text-[#39ff14] text-xs">★</span>
          <span className="text-white text-xs font-bold">{space.rating}</span>
        </div>
        {/* ❤️ Favourite button on featured card */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavourite(space.id); }}
          className="absolute bottom-2.5 right-2.5 h-7 w-7 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 flex items-center justify-center text-sm transition-all active:scale-75 hover:scale-110 z-10"
        >
          {fav ? "❤️" : "🤍"}
        </button>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent opacity-80" />
      </div>

      {/* Info */}
      <div className="p-3" style={{ textAlign: isRTL ? "right" : "left" }}>
        <p className="text-white font-bold text-sm leading-tight line-clamp-1">
          {spaceName(space, lang)}
        </p>
        <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">
          📍 {spaceLocation(space, lang)}
        </p>
        <div className="flex items-center justify-between mt-2">
          <p className="text-[#39ff14] font-extrabold text-sm">
            {space.currency}{space.pricePerHour}
            <span className="text-gray-500 font-normal text-[10px]">
              {lang === "ar" ? "/س" : "/hr"}
            </span>
          </p>
          <div className="flex gap-1">
            {spaceTags(space, lang).slice(0, 1).map((tag) => (
              <span
                key={tag}
                className="text-[9px] bg-white/5 text-gray-400 px-1.5 py-0.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </button>
  );
}
