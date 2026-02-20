// ─── View: Booking / Date-Time Picker Screen — v4 (Firestore) ────────────────
// Changes from v3:
//   • confirmBooking() now accepts a payload object (written to Firestore)
//   • Shows loading spinner on the CTA button while saving
//   • Toast feedback (success/error) via BookingProvider
//   • bookingError displayed inline

import { useState, useEffect } from "react";
import { useBooking } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";
import { spaceName, spaceLocation, Space as SpaceType } from "../models/Space";
import { Toast } from "../components/LoadingSpinner";

const TIME_SLOTS = [
  "07:00","08:00","09:00","10:00","11:00","12:00",
  "13:00","14:00","15:00","16:00","17:00","18:00",
  "19:00","20:00","21:00","22:00",
];

function getNextDays(n: number, lang: "en" | "ar") {
  const days = [];
  const dayNamesEn = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  const dayNamesAr = ["أحد","اثن","ثلا","أرب","خمي","جمع","سبت"];
  const monthNamesEn = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const monthNamesAr = ["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
  const today = new Date();
  for (let i = 0; i < n; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    days.push({
      key:     d.toISOString().split("T")[0],
      dayName: i === 0
        ? (lang === "ar" ? "اليوم" : "Today")
        : (lang === "ar" ? dayNamesAr[d.getDay()] : dayNamesEn[d.getDay()]),
      dayNum:  d.getDate(),
      month:   lang === "ar" ? monthNamesAr[d.getMonth()] : monthNamesEn[d.getMonth()],
    });
  }
  return days;
}

export function BookingScreen() {
  const {
    selectedSpace,
    selectedDate,
    selectedTime,
    setSelectedDate,
    setSelectedTime,
    navigateBack,
    confirmBooking,
    bookingConfirmed,
    bookingLoading,
    bookingError,
    resetBooking,
    toast,
    dismissToast,
  } = useBooking();

  const { t, lang, isRTL, toggleLang } = useLanguage();

  const DURATIONS = [
    { key: "dur1hr",  hrs: 1 },
    { key: "dur2hrs", hrs: 2 },
    { key: "dur3hrs", hrs: 3 },
    { key: "dur4hrs", hrs: 4 },
  ];

  const [isVisible,        setIsVisible]        = useState(false);
  const [selectedDuration, setSelectedDuration] = useState(0);
  const [playerCount,      setPlayerCount]      = useState(2);

  const days = getNextDays(10, lang);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 40);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!selectedDate && days.length > 0) setSelectedDate(days[0].key);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!selectedSpace) return null;
  const space = selectedSpace;

  const durationHrs = DURATIONS[selectedDuration].hrs;
  const totalPrice  = space.pricePerHour * durationHrs;

  if (bookingConfirmed) {
    return (
      <>
        <ConfirmationScreen onReset={resetBooking} space={space} />
        {/* Global toast overlay */}
        <Toast
          type={toast.type}
          message={toast.message}
          visible={toast.visible}
          onDone={dismissToast}
        />
      </>
    );
  }

  // ── Build payload for Firestore ─────────────────────────────────────────────
  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime) {
      alert(t("selectDateFirst"));
      return;
    }
    await confirmBooking({
      spaceName_en: space.name_en,
      spaceName_ar: space.name_ar,
      category:     space.category,
      imageUrl:     space.imageUrl,
      date:         selectedDate,
      time:         selectedTime,
      duration:     durationHrs,
      totalPrice:   totalPrice + 5,
      currency:     space.currency,
      reference:    Math.random().toString(36).slice(2, 8).toUpperCase(),
    });
  };

  return (
    <>
      {/* ── Global Toast ── */}
      <Toast
        type={toast.type}
        message={toast.message}
        visible={toast.visible}
        onDone={dismissToast}
      />

      <div
        className={`min-h-screen bg-[#0d0d0d] text-white transition-all duration-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* ── App Bar ── */}
        <div className="sticky top-0 z-30 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-white/5 px-5 pt-5 pb-4 flex items-center gap-3">
          <button
            onClick={navigateBack}
            className="h-9 w-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:border-[#39ff14]/50 hover:text-[#39ff14] transition-all flex-shrink-0 text-lg font-bold"
          >
            {isRTL ? "›" : "‹"}
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-extrabold">{t("bookASlot")}</h1>
            <p className="text-gray-500 text-xs truncate">{spaceName(space, lang)}</p>
          </div>
          {/* Lang toggle in AppBar */}
          <button
            onClick={toggleLang}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#39ff14]/10 border border-[#39ff14]/30 text-[#39ff14] text-[11px] font-bold hover:bg-[#39ff14]/20 transition-all"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3">
              <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>
            {t("switchLang")}
          </button>
        </div>

        <div className="px-5 pb-36 pt-6 space-y-7">

          {/* ── Space Mini Preview ── */}
          <div className="flex gap-3 bg-[#1a1a1a] border border-white/5 rounded-2xl p-3 items-center">
            <img
              src={space.imageUrl}
              alt={spaceName(space, lang)}
              className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0" style={{ textAlign: isRTL ? "right" : "left" }}>
              <p className="text-white font-bold text-sm line-clamp-1">{spaceName(space, lang)}</p>
              <p className="text-gray-500 text-xs mt-0.5">📍 {spaceLocation(space, lang)}</p>
              <span className="mt-1.5 inline-block bg-[#39ff14]/10 text-[#39ff14] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                {space.category}
              </span>
            </div>
            <p className="text-[#39ff14] font-extrabold text-base flex-shrink-0">
              {space.currency}{space.pricePerHour}
              <span className="text-[10px] text-gray-500">{lang === "ar" ? "/س" : "/hr"}</span>
            </p>
          </div>

          {/* ── Date Picker ── */}
          <div>
            <SectionLabel>{t("selectDate")}</SectionLabel>
            <div
              className="flex gap-3 overflow-x-auto pb-1 scrollbar-none -mx-5 px-5"
              style={{ direction: isRTL ? "rtl" : "ltr" }}
            >
              {days.map((day) => {
                const active = selectedDate === day.key;
                return (
                  <button
                    key={day.key}
                    onClick={() => setSelectedDate(day.key)}
                    className={`flex-shrink-0 flex flex-col items-center justify-center w-14 h-16 rounded-2xl border transition-all duration-200 ${
                      active
                        ? "bg-[#39ff14] border-[#39ff14] shadow-lg shadow-[#39ff14]/30"
                        : "bg-[#1a1a1a] border-white/5 hover:border-white/20"
                    }`}
                  >
                    <span className={`text-[10px] font-semibold ${active ? "text-black" : "text-gray-500"}`}>
                      {day.dayName}
                    </span>
                    <span className={`text-xl font-extrabold leading-tight ${active ? "text-black" : "text-white"}`}>
                      {day.dayNum}
                    </span>
                    <span className={`text-[9px] ${active ? "text-black/70" : "text-gray-600"}`}>
                      {day.month}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Time Slot Picker ── */}
          <div>
            <SectionLabel>{t("selectTime")}</SectionLabel>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map((slot) => {
                const active      = selectedTime === slot;
                const unavailable = ["09:00","13:00","18:00"].includes(slot);
                return (
                  <button
                    key={slot}
                    disabled={unavailable}
                    onClick={() => setSelectedTime(slot)}
                    className={`py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 ${
                      unavailable
                        ? "bg-white/3 border-white/3 text-gray-700 cursor-not-allowed line-through"
                        : active
                        ? "bg-[#39ff14] border-[#39ff14] text-black shadow-md shadow-[#39ff14]/20"
                        : "bg-[#1a1a1a] border-white/5 text-gray-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Duration ── */}
          <div>
            <SectionLabel>{t("duration")}</SectionLabel>
            <div className="flex gap-2">
              {DURATIONS.map((d, idx) => {
                const active = selectedDuration === idx;
                return (
                  <button
                    key={d.key}
                    onClick={() => setSelectedDuration(idx)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all duration-200 ${
                      active
                        ? "bg-[#39ff14] border-[#39ff14] text-black shadow-md shadow-[#39ff14]/20"
                        : "bg-[#1a1a1a] border-white/5 text-gray-400 hover:border-white/20"
                    }`}
                  >
                    {t(d.key)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── Players / Guests ── */}
          {space.category !== "Office" && (
            <div>
              <SectionLabel>{t("numPlayers")}</SectionLabel>
              <div className="flex items-center gap-5 bg-[#1a1a1a] border border-white/5 rounded-2xl px-5 py-3 w-fit">
                <button
                  onClick={() => setPlayerCount((p) => Math.max(1, p - 1))}
                  className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:border-[#39ff14]/50 hover:text-[#39ff14] transition-all"
                >
                  −
                </button>
                <span className="text-white font-extrabold text-lg w-6 text-center">
                  {playerCount}
                </span>
                <button
                  onClick={() => setPlayerCount((p) => Math.min(22, p + 1))}
                  className="h-8 w-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white font-bold hover:border-[#39ff14]/50 hover:text-[#39ff14] transition-all"
                >
                  +
                </button>
              </div>
            </div>
          )}

          {/* ── Price Summary ── */}
          <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl p-4 space-y-2">
            <SectionLabel>{t("priceBreakdown")}</SectionLabel>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">
                {space.currency}{space.pricePerHour}{lang === "ar" ? "/س" : "/hr"} × {durationHrs}
              </span>
              <span className="text-white font-semibold">{space.currency}{totalPrice}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-400">{t("serviceFee")}</span>
              <span className="text-white font-semibold">{space.currency}5</span>
            </div>
            <div className="h-px bg-white/5 my-1" />
            <div className="flex justify-between">
              <span className="text-white font-bold">{t("total")}</span>
              <span className="text-[#39ff14] font-extrabold text-lg">
                {space.currency}{totalPrice + 5}
              </span>
            </div>
          </div>

          {/* ── Inline Error ── */}
          {bookingError && (
            <div className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/20 rounded-2xl px-4 py-3">
              <span className="text-lg">⚠️</span>
              <p className="text-red-400 text-sm font-medium">{bookingError}</p>
            </div>
          )}

          {/* ── Firestore info badge ── */}
          <div className="flex items-center gap-2 px-1">
            <span className="text-[10px] text-gray-600">
              🔥 {lang === "ar"
                ? "يتم حفظ الحجوزات في Firestore بشكل فوري"
                : "Bookings are saved to Firestore in real-time"}
            </span>
          </div>
        </div>

        {/* ── Confirm Button ── */}
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm z-40 bg-[#0d0d0d]/95 backdrop-blur-xl border-t border-white/5 px-5 py-4">
          <button
            onClick={handleConfirm}
            disabled={bookingLoading}
            className={`w-full text-black font-extrabold text-sm py-4 rounded-2xl shadow-lg transition-all duration-200 active:scale-[0.98] flex items-center justify-center gap-2 ${
              bookingLoading
                ? "bg-[#39ff14]/50 cursor-not-allowed"
                : "bg-[#39ff14] hover:bg-[#2de010] shadow-[#39ff14]/25 hover:shadow-[#39ff14]/40"
            }`}
          >
            {bookingLoading ? (
              <>
                <div className="h-4 w-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                {lang === "ar" ? "جاري الحفظ في Firestore..." : "Saving to Firestore..."}
              </>
            ) : (
              `${t("confirmBooking")} — ${space.currency}${totalPrice + 5}`
            )}
          </button>
        </div>
      </div>
    </>
  );
}

// ─── Confirmation Screen ──────────────────────────────────────────────────────
function ConfirmationScreen({
  onReset,
  space,
}: {
  onReset: () => void;
  space: SpaceType;
}) {
  const { t, lang, isRTL } = useLanguage();

  return (
    <div
      className="min-h-screen bg-[#0d0d0d] flex flex-col items-center justify-center px-6 text-center animate-fade-in"
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* Success Icon */}
      <div className="h-24 w-24 rounded-full bg-[#39ff14]/10 border-2 border-[#39ff14]/40 flex items-center justify-center text-5xl mb-6 animate-bounce">
        ✅
      </div>
      <h1 className="text-2xl font-extrabold text-white">{t("bookingConfirmed")}</h1>
      <p className="text-gray-400 text-sm mt-2 max-w-xs">
        {t("slotReserved")}{" "}
        <span className="text-[#39ff14] font-semibold">{spaceName(space, lang)}</span>{" "}
        {t("slotReserved2")}
      </p>

      {/* Firebase badge */}
      <div className="mt-4 flex items-center gap-2 bg-[#39ff14]/5 border border-[#39ff14]/15 rounded-full px-4 py-2">
        <span className="text-sm">🔥</span>
        <p className="text-[#39ff14] text-xs font-semibold">
          {lang === "ar"
            ? "تم الحفظ في Firebase Firestore"
            : "Saved to Firebase Firestore"}
        </p>
      </div>

      {/* Booking Reference */}
      <div className="mt-4 bg-[#1a1a1a] border border-white/5 rounded-2xl px-6 py-4 w-full max-w-xs">
        <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">
          {t("bookingRef")}
        </p>
        <p className="text-[#39ff14] font-extrabold text-lg tracking-widest">
          #{Math.random().toString(36).slice(2, 8).toUpperCase()}
        </p>
      </div>

      <div className="mt-4 bg-[#1a1a1a] border border-[#39ff14]/10 rounded-2xl px-6 py-4 w-full max-w-xs space-y-2">
        <Row label={t("status")}       value={t("confirmed")}  green />
        <Row label={t("payment")}      value={t("pending")} />
        <Row label={t("cancellation")} value={t("freeWithin")} />
      </div>

      <button
        onClick={onReset}
        className="mt-8 w-full max-w-xs bg-[#39ff14] hover:bg-[#2de010] text-black font-extrabold text-sm py-4 rounded-2xl shadow-lg shadow-[#39ff14]/25 transition-all duration-200 active:scale-[0.98]"
      >
        {t("backToHome")}
      </button>
      <button className="mt-3 text-gray-500 text-xs underline">
        {t("viewMyBookings")}
      </button>
    </div>
  );
}

function Row({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500 text-xs">{label}</span>
      <span className={`text-xs font-semibold ${green ? "text-[#39ff14]" : "text-white"}`}>
        {value}
      </span>
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[11px] font-bold uppercase tracking-wider text-[#39ff14] mb-3">
      {children}
    </p>
  );
}
