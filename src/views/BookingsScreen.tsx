// ─── View: My Bookings Screen — v4 (Firestore real-time) ─────────────────────
// Changes from v3:
//   • Reads userBookings from Firestore via onSnapshot (real-time)
//   • Shows LoadingSpinner while bookingsLoading === true
//   • Shows bookingsError if Firestore listener fails
//   • "Live" badge when connected to Firestore
//   • Upcoming count syncs to real Firestore data

import { useState, useEffect } from "react";
import { useBooking, BookingRecord } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";
import { LoadingSpinner, FirebaseStatusBadge } from "../components/LoadingSpinner";

type FilterTab = "upcoming" | "past" | "cancelled";

const CATEGORY_EMOJIS: Record<string, string> = {
  Football: "⚽",
  Padel:    "🎾",
  Office:   "💼",
};

function formatDate(dateStr: string, activeLang: "en" | "ar"): string {
  const date = new Date(dateStr);
  const optionsEn: Intl.DateTimeFormatOptions = { weekday: "short", month: "short", day: "numeric" };
  const optionsAr: Intl.DateTimeFormatOptions = { weekday: "short", month: "long",  day: "numeric" };
  try {
    return date.toLocaleDateString(
      activeLang === "ar" ? "ar-SA" : "en-US",
      activeLang === "ar" ? optionsAr : optionsEn
    );
  } catch {
    return dateStr;
  }
}

export function BookingsScreen() {
  const {
    userBookings,
    bookingsLoading,
    bookingsError,
    setActiveTab,
    firebaseStatus,
  } = useBooking();

  const { t, lang, isRTL } = useLanguage();
  const [filterTab, setFilterTab] = useState<FilterTab>("upcoming");
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const filtered       = userBookings.filter((b) => b.status === filterTab);
  const upcomingCount  = userBookings.filter((b) => b.status === "upcoming").length;

  const tabs: { key: FilterTab; labelKey: string; color: string }[] = [
    { key: "upcoming",  labelKey: "upcoming",  color: "#39ff14" },
    { key: "past",      labelKey: "past",       color: "#60a5fa" },
    { key: "cancelled", labelKey: "cancelled",  color: "#f87171" },
  ];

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
            <h1 className="text-2xl font-extrabold tracking-tight">
              {t("myBookings")}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-gray-500 text-xs">
                {bookingsLoading
                  ? (lang === "ar" ? "جاري التحميل..." : "Loading...")
                  : `${upcomingCount} ${t("upcoming")} · ${userBookings.length} ${t("navBookings")}`
                }
              </p>
            </div>
          </div>

          <div className="flex flex-col items-end gap-1.5">
            {/* Firebase live status */}
            <FirebaseStatusBadge status={firebaseStatus} />
            {/* Calendar icon */}
            <div className="h-9 w-9 rounded-xl bg-[#39ff14]/10 border border-[#39ff14]/20 flex items-center justify-center text-lg">
              🗓️
            </div>
          </div>
        </div>

        {/* ── Filter Tabs ── */}
        <div
          className="flex gap-2 mt-4"
          style={{ direction: isRTL ? "rtl" : "ltr" }}
        >
          {tabs.map((tab) => {
            const active = filterTab === tab.key;
            const count  = userBookings.filter((b) => b.status === tab.key).length;
            return (
              <button
                key={tab.key}
                onClick={() => setFilterTab(tab.key)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all duration-200 ${
                  active
                    ? "border-transparent text-black"
                    : "bg-[#1a1a1a] border-white/5 text-gray-400 hover:border-white/15"
                }`}
                style={active ? { backgroundColor: tab.color, color: "#000" } : {}}
              >
                {t(tab.labelKey)}
                {count > 0 && (
                  <span
                    className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                      active ? "bg-black/20" : "bg-white/10 text-gray-400"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Content ── */}
      <div className="px-5 pt-5 pb-28 space-y-4">

        {/* ── Loading state: Firestore fetching ── */}
        {bookingsLoading && (
          <LoadingSpinner
            message={lang === "ar" ? "جاري تحميل الحجوزات من Firestore..." : "Loading bookings from Firestore..."}
          />
        )}

        {/* ── Error state ── */}
        {bookingsError && !bookingsLoading && (
          <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/20 rounded-2xl px-4 py-3 mb-2">
            <span className="text-lg">⚠️</span>
            <div>
              <p className="text-red-400 text-xs font-semibold">{bookingsError}</p>
              <p className="text-gray-600 text-[10px] mt-0.5">
                {lang === "ar"
                  ? "تحقق من اتصالك بالإنترنت"
                  : "Check your internet connection"}
              </p>
            </div>
          </div>
        )}

        {/* ── Firestore real-time info banner ── */}
        {!bookingsLoading && !bookingsError && (
          <div className="flex items-center gap-2 bg-[#39ff14]/5 border border-[#39ff14]/10 rounded-xl px-3 py-2">
            <span className="text-sm">🔥</span>
            <p className="text-[#39ff14] text-[10px] font-semibold">
              {lang === "ar"
                ? "بياناتك محدّثة في الوقت الفعلي من Firebase Firestore"
                : "Live data from Firebase Firestore · updates in real-time"}
            </p>
            <div className="ml-auto h-1.5 w-1.5 rounded-full bg-[#39ff14] animate-pulse" />
          </div>
        )}

        {/* ── Booking List (real-time data) ── */}
        {!bookingsLoading && filtered.length === 0 && (
          <EmptyState filterTab={filterTab} onBrowse={() => setActiveTab("home")} />
        )}

        {!bookingsLoading && filtered.map((booking) => (
          <BookingCard
            key={booking.id}
            booking={booking}
            formatDate={formatDate}
          />
        ))}

        {/* ── Quick CTA ── */}
        {!bookingsLoading && filtered.length > 0 && (
          <button
            onClick={() => setActiveTab("home")}
            className="w-full mt-2 py-3.5 rounded-2xl bg-[#39ff14]/10 border border-[#39ff14]/25 text-[#39ff14] font-bold text-sm hover:bg-[#39ff14]/15 transition-all active:scale-[0.98]"
          >
            + {t("bookNowCta")}
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Booking Card ─────────────────────────────────────────────────────────────
function BookingCard({
  booking,
  formatDate,
}: {
  booking: BookingRecord;
  formatDate: (d: string, lang: "en" | "ar") => string;
}) {
  const { t, lang, isRTL } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  const name = lang === "ar" ? booking.spaceName_ar : booking.spaceName_en;

  const statusConfig = {
    upcoming:  { color: "#39ff14", labelKey: "statusUpcoming",  bg: "bg-[#39ff14]/10 border-[#39ff14]/20" },
    past:      { color: "#60a5fa", labelKey: "statusPast",      bg: "bg-blue-500/10 border-blue-500/20"   },
    cancelled: { color: "#f87171", labelKey: "statusCancelled", bg: "bg-red-500/10 border-red-500/20"     },
  }[booking.status];

  return (
    <div
      className={`bg-[#1a1a1a] border rounded-3xl overflow-hidden transition-all duration-300 ${
        booking.status === "upcoming"
          ? "border-[#39ff14]/15 shadow-sm shadow-[#39ff14]/5"
          : booking.status === "cancelled"
          ? "border-red-500/10 opacity-75"
          : "border-white/5"
      }`}
    >
      {/* ── Card Top ── */}
      <div className="flex gap-3 p-4">
        {/* Image */}
        <div className="relative w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
          <img
            src={booking.imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <span className="absolute bottom-1 left-1 text-base">
            {CATEGORY_EMOJIS[booking.category] ?? "🏟️"}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0" style={{ textAlign: isRTL ? "right" : "left" }}>
          <div className="flex items-start justify-between gap-2">
            <p className="text-white font-bold text-sm leading-tight line-clamp-2 flex-1">
              {name || booking.spaceName_en}
            </p>
            {/* Status badge */}
            <span
              className={`text-[10px] font-bold px-2 py-0.5 rounded-full border flex-shrink-0 ${statusConfig.bg}`}
              style={{ color: statusConfig.color }}
            >
              {t(statusConfig.labelKey)}
            </span>
          </div>

          {/* Date & Time */}
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              📅 {booking.date ? formatDate(booking.date, lang) : "—"}
            </span>
            <span className="text-gray-700">·</span>
            <span className="flex items-center gap-1 text-gray-400 text-xs">
              🕐 {booking.time || "—"}
            </span>
          </div>

          {/* Duration & Price */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-gray-500 text-xs">
              ⏱ {booking.duration} {booking.duration === 1 ? t("hour") : t("hours")}
            </span>
            <span className="text-[#39ff14] font-extrabold text-sm">
              {booking.currency}{booking.totalPrice}
            </span>
          </div>
        </div>
      </div>

      {/* ── Expandable Details ── */}
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full flex items-center justify-between px-4 py-2.5 border-t border-white/5 text-gray-500 text-xs font-medium hover:text-gray-300 transition-colors"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        <span className="flex items-center gap-1.5">
          🔖 {t("ref")}: <span className="text-[#39ff14] font-bold tracking-widest">#{booking.reference}</span>
        </span>
        <span className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>▼</span>
      </button>

      {/* Expanded info */}
      {expanded && (
        <div className="px-4 pb-4 pt-1 border-t border-white/5 space-y-3 animate-fade-in">
          {/* Firestore doc ID badge */}
          <div className="flex items-center gap-2 bg-[#39ff14]/5 border border-[#39ff14]/10 rounded-xl px-3 py-1.5 mt-2">
            <span className="text-xs">🔥</span>
            <p className="text-[10px] text-gray-500 font-mono truncate">
              Firestore ID: {booking.id}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <InfoChip label={t("bookingDate")}     value={booking.date ? formatDate(booking.date, lang) : "—"} />
            <InfoChip label={t("bookingTime")}     value={booking.time || "—"} />
            <InfoChip
              label={t("bookingDuration")}
              value={`${booking.duration} ${booking.duration === 1 ? t("hour") : t("hours")}`}
            />
            <InfoChip
              label={t("bookingTotal")}
              value={`${booking.currency}${booking.totalPrice}`}
              green
            />
          </div>

          {/* Action buttons */}
          <div className="flex gap-2 pt-1">
            {booking.status === "upcoming" && (
              <button className="flex-1 py-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold hover:bg-red-500/20 transition-all">
                ✕ {t("cancelBooking")}
              </button>
            )}
            {booking.status === "past" && (
              <button className="flex-1 py-2.5 rounded-xl bg-[#39ff14]/10 border border-[#39ff14]/25 text-[#39ff14] text-xs font-bold hover:bg-[#39ff14]/15 transition-all">
                🔄 {t("rebookBtn")}
              </button>
            )}
            <button className="flex-1 py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-xs font-bold hover:border-white/20 transition-all">
              {t("viewDetails")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Info Chip ────────────────────────────────────────────────────────────────
function InfoChip({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="bg-[#111] rounded-xl px-3 py-2.5 border border-white/5">
      <p className="text-gray-600 text-[9px] uppercase tracking-wider mb-0.5">{label}</p>
      <p className={`text-xs font-bold ${green ? "text-[#39ff14]" : "text-white"}`}>{value}</p>
    </div>
  );
}

// ─── Empty State ──────────────────────────────────────────────────────────────
function EmptyState({ filterTab, onBrowse }: { filterTab: FilterTab; onBrowse: () => void }) {
  const { t, lang } = useLanguage();

  const config = {
    upcoming:  { icon: "🗓️", messageKey: "noUpcoming" },
    past:      { icon: "📋", messageKey: "noPast"     },
    cancelled: { icon: "✕",  messageKey: "noPast"     },
  }[filterTab];

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="h-20 w-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-4xl mb-5">
        {config.icon}
      </div>
      <h3 className="text-white font-bold text-base">{t(config.messageKey)}</h3>
      <p className="text-gray-600 text-sm mt-1.5">
        {filterTab === "upcoming"
          ? (lang === "ar"
            ? "ستظهر حجوزاتك من Firestore هنا"
            : "Your Firestore bookings will appear here")
          : ""}
      </p>
      {filterTab === "upcoming" && (
        <button
          onClick={onBrowse}
          className="mt-6 px-7 py-3 bg-[#39ff14] text-black font-extrabold text-sm rounded-2xl shadow-lg shadow-[#39ff14]/20 hover:bg-[#2de010] transition-all active:scale-95"
        >
          + {t("bookNowCta")}
        </button>
      )}
    </div>
  );
}
