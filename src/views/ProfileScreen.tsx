// ─── View: Profile Screen ─────────────────────────────────────────────────────
// User info, stats, settings, language switcher, logout
// Bilingual: EN & AR with full RTL support

import { useState, useEffect } from "react";
import { useBooking } from "../controllers/BookingProvider";
import { useLanguage } from "../controllers/LanguageProvider";

// Mock user data
const MOCK_USER = {
  name_en: "Ahmed Al-Rashid",
  name_ar: "أحمد الراشد",
  email: "ahmed.rashid@email.com",
  phone: "+971 50 123 4567",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
  memberSince_en: "January 2023",
  memberSince_ar: "يناير 2023",
  totalBookings: 28,
  favourites: 7,
  loyaltyPoints: 1240,
};

interface SettingsItem {
  icon: string;
  labelKey: string;
  value?: string;
  chevron?: boolean;
  toggle?: boolean;
  toggleState?: boolean;
  danger?: boolean;
  onPress?: () => void;
}

export function ProfileScreen() {
  const { userBookings, setActiveTab, favouriteIds, offlineQueue, isOnline, retryOfflineQueue } = useBooking();
  const { t, lang, isRTL, toggleLang } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [logoutModal, setLogoutModal] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const userName     = lang === "ar" ? MOCK_USER.name_ar : MOCK_USER.name_en;
  const memberSince  = lang === "ar" ? MOCK_USER.memberSince_ar : MOCK_USER.memberSince_en;
  const upcomingCount  = userBookings.filter((b) => b.status === "upcoming").length;
  const favouriteCount = favouriteIds.size;

  const settingsGroups: { titleKey?: string; items: SettingsItem[] }[] = [
    {
      titleKey: "settingsSection",
      items: [
        {
          icon: "🔔",
          labelKey: "notifications",
          toggle: true,
          toggleState: notificationsOn,
          onPress: () => setNotificationsOn((n) => !n),
        },
        {
          icon: "🌐",
          labelKey: "language",
          value: lang === "ar" ? t("arabic") : t("english"),
          chevron: true,
          onPress: toggleLang,
        },
        {
          icon: "💳",
          labelKey: "paymentMethods",
          value: "Visa ···4821",
          chevron: true,
        },
      ],
    },
    {
      items: [
        {
          icon: "❓",
          labelKey: "helpSupport",
          chevron: true,
        },
        {
          icon: "🔒",
          labelKey: "privacyPolicy",
          chevron: true,
        },
      ],
    },
    {
      items: [
        {
          icon: "🚪",
          labelKey: "logout",
          danger: true,
          onPress: () => setLogoutModal(true),
        },
      ],
    },
  ];

  return (
    <div
      className={`min-h-screen bg-[#0d0d0d] text-white transition-opacity duration-500 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
      dir={isRTL ? "rtl" : "ltr"}
    >
      {/* ── Header ── */}
      <div className="bg-gradient-to-b from-[#0f1f0f] to-[#0d0d0d] px-5 pt-10 pb-6 border-b border-white/5">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-extrabold">{t("profileTitle")}</h1>
          <button className="px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-400 font-semibold hover:border-white/20 transition-all">
            ✏️ {t("editProfile")}
          </button>
        </div>

        {/* Avatar + Name */}
        <div
          className="flex items-center gap-4"
          style={{ flexDirection: isRTL ? "row-reverse" : "row" }}
        >
          {/* Avatar */}
          <div className="relative flex-shrink-0">
            <div className="h-20 w-20 rounded-3xl overflow-hidden border-2 border-[#39ff14]/40 shadow-lg shadow-[#39ff14]/10">
              <img
                src={MOCK_USER.avatar}
                alt={userName}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Online dot */}
            <div className="absolute bottom-1 right-1 h-3.5 w-3.5 rounded-full bg-[#39ff14] border-2 border-[#0d0d0d]" />
          </div>

          {/* Text */}
          <div style={{ textAlign: isRTL ? "right" : "left" }}>
            <h2 className="text-xl font-extrabold leading-tight">{userName}</h2>
            <p className="text-gray-400 text-sm mt-0.5">{MOCK_USER.email}</p>
            <p className="text-gray-600 text-xs mt-0.5">{MOCK_USER.phone}</p>
            <div className="flex items-center gap-1.5 mt-2" style={{ justifyContent: isRTL ? "flex-end" : "flex-start" }}>
              <span className="text-[#39ff14] text-[10px] font-bold bg-[#39ff14]/10 border border-[#39ff14]/25 px-2.5 py-0.5 rounded-full">
                ✅ Verified
              </span>
              <span className="text-gray-600 text-[10px]">
                {t("memberSince")} {memberSince}
              </span>
            </div>
          </div>
        </div>

        {/* ── Stats Row ── */}
        <div className="grid grid-cols-3 gap-3 mt-5">
          <StatCard
            value={String(MOCK_USER.totalBookings)}
            labelKey="totalBookings"
            icon="🏟️"
            accent
          />
          <StatCard
            value={String(upcomingCount)}
            labelKey="upcoming"
            icon="📅"
          />
          <StatCard
            value={String(MOCK_USER.loyaltyPoints)}
            labelKey="loyaltyPoints"
            icon="⭐"
            accent
          />
        </div>
      </div>

      {/* ── Loyalty Card ── */}
      <div className="mx-5 mt-5">
        <div className="relative bg-gradient-to-br from-[#1a2e1a] via-[#0f1f0f] to-[#0d1a0d] border border-[#39ff14]/20 rounded-3xl p-4 overflow-hidden">
          {/* Glow effect */}
          <div className="absolute -top-8 -right-8 h-28 w-28 rounded-full bg-[#39ff14]/5 blur-2xl" />

          <div className="flex items-center justify-between">
            <div style={{ textAlign: isRTL ? "right" : "left" }}>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{t("loyaltyPoints")}</p>
              <p className="text-3xl font-extrabold text-[#39ff14] mt-0.5">
                {MOCK_USER.loyaltyPoints.toLocaleString()}
                <span className="text-sm text-gray-500 font-normal ml-1">pts</span>
              </p>
              <p className="text-gray-400 text-xs mt-1">
                {lang === "ar" ? "يعادل خصم 12$" : "Worth $12 discount"}
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="h-14 w-14 rounded-2xl bg-[#39ff14]/10 border border-[#39ff14]/20 flex items-center justify-center text-2xl">
                🏆
              </div>
              <p className="text-[#39ff14] text-[10px] font-bold mt-1">
                {lang === "ar" ? "ذهبي" : "Gold"}
              </p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mt-3">
            <div className="flex justify-between mb-1">
              <p className="text-[9px] text-gray-600 uppercase tracking-wider">
                {lang === "ar" ? "التقدم نحو البلاتيني" : "Progress to Platinum"}
              </p>
              <p className="text-[9px] text-gray-500">1240 / 2000</p>
            </div>
            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#39ff14] to-[#2de010] rounded-full"
                style={{ width: "62%" }}
              />
            </div>
          </div>
        </div>
      </div>

              {/* ── Offline Queue Banner in Profile ── */}
      {!isOnline && (
        <div className="mx-5 mt-4 flex items-center gap-3 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl px-4 py-3 animate-fade-in">
          <span className="text-lg">📶</span>
          <div className="flex-1">
            <p className="text-yellow-400 text-xs font-bold">
              {lang === "ar" ? "غير متصل" : "Offline Mode"}
            </p>
            <p className="text-gray-600 text-[10px]">
              {offlineQueue.length} {lang === "ar" ? "حجز في قائمة الانتظار" : "booking(s) queued"}
            </p>
          </div>
        </div>
      )}
      {isOnline && offlineQueue.length > 0 && (
        <div className="mx-5 mt-4 flex items-center gap-3 bg-[#39ff14]/10 border border-[#39ff14]/20 rounded-2xl px-4 py-3 animate-fade-in">
          <span className="text-lg">🔄</span>
          <div className="flex-1">
            <p className="text-[#39ff14] text-xs font-bold">
              {lang === "ar" ? `${offlineQueue.length} حجز قيد المزامنة` : `${offlineQueue.length} queued booking(s)`}
            </p>
          </div>
          <button onClick={retryOfflineQueue} className="text-[#39ff14] text-xs font-bold border border-[#39ff14]/30 rounded-lg px-2.5 py-1">
            {lang === "ar" ? "مزامنة" : "Sync"}
          </button>
        </div>
      )}

        {/* ── Quick Actions ── */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { icon: "❤️", labelKey: "favourites", count: favouriteCount },
            { icon: "🗓️", labelKey: "navBookings", count: userBookings.length, onPress: () => setActiveTab("bookings") },
            { icon: "🗺️", labelKey: "navExplore", onPress: () => setActiveTab("explore") },
          ].map((action) => (
            <button
              key={action.labelKey}
              onClick={action.onPress}
              className="flex flex-col items-center gap-1.5 bg-[#1a1a1a] border border-white/5 rounded-2xl py-3.5 hover:border-[#39ff14]/25 transition-all active:scale-95"
            >
              <span className="text-2xl">{action.icon}</span>
              <span className="text-gray-400 text-[10px] font-semibold">{t(action.labelKey)}</span>
              {action.count !== undefined && (
                <span className="text-[#39ff14] font-extrabold text-xs">{action.count}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* ── Settings ── */}
      <div className="px-5 mt-6 pb-28 space-y-4">
        {settingsGroups.map((group, gi) => (
          <div key={gi}>
            {group.titleKey && (
              <p className="text-[10px] font-bold uppercase tracking-widest text-[#39ff14] mb-2.5 px-1">
                {t(group.titleKey)}
              </p>
            )}
            <div className="bg-[#1a1a1a] border border-white/5 rounded-2xl overflow-hidden divide-y divide-white/5">
              {group.items.map((item, ii) => (
                <SettingsRow key={ii} item={item} />
              ))}
            </div>
          </div>
        ))}

        {/* Version */}
        <p className="text-center text-gray-700 text-[10px] mt-2">{t("version")}</p>
      </div>

      {/* ── Logout Modal ── */}
      {logoutModal && (
        <LogoutModal
          onConfirm={() => { setLogoutModal(false); }}
          onCancel={() => setLogoutModal(false)}
        />
      )}
    </div>
  );
}

// ─── Stat Card ───────────────────────────────────────────────────────────────
function StatCard({
  value,
  labelKey,
  icon,
  accent,
}: {
  value: string;
  labelKey: string;
  icon: string;
  accent?: boolean;
}) {
  const { t } = useLanguage();
  return (
    <div
      className={`bg-[#1a1a1a] border rounded-2xl px-3 py-3 text-center ${
        accent ? "border-[#39ff14]/15" : "border-white/5"
      }`}
    >
      <span className="text-xl">{icon}</span>
      <p className={`text-lg font-extrabold mt-0.5 ${accent ? "text-[#39ff14]" : "text-white"}`}>
        {value}
      </p>
      <p className="text-gray-600 text-[9px] font-medium mt-0.5 leading-tight">{t(labelKey)}</p>
    </div>
  );
}

// ─── Settings Row ─────────────────────────────────────────────────────────────
function SettingsRow({ item }: { item: SettingsItem }) {
  const { t, isRTL } = useLanguage();
  const [localToggle, setLocalToggle] = useState(item.toggleState ?? false);

  return (
    <button
      onClick={() => {
        if (item.toggle) setLocalToggle((v) => !v);
        if (item.onPress) item.onPress();
      }}
      className={`w-full flex items-center justify-between px-4 py-3.5 hover:bg-white/3 transition-colors ${
        item.danger ? "text-red-400" : "text-white"
      }`}
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      <div className="flex items-center gap-3">
        <span className="text-lg">{item.icon}</span>
        <span className={`text-sm font-medium ${item.danger ? "text-red-400" : "text-gray-200"}`}>
          {t(item.labelKey)}
        </span>
      </div>

      <div className="flex items-center gap-2">
        {item.value && (
          <span className="text-gray-500 text-xs">{item.value}</span>
        )}
        {item.toggle && (
          <div
            className={`h-5 w-9 rounded-full border transition-all duration-200 flex items-center px-0.5 ${
              localToggle
                ? "bg-[#39ff14] border-[#39ff14]"
                : "bg-white/10 border-white/15"
            }`}
          >
            <div
              className={`h-4 w-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${
                localToggle ? "translate-x-4" : "translate-x-0"
              }`}
            />
          </div>
        )}
        {item.chevron && (
          <span className="text-gray-600 text-sm">{isRTL ? "‹" : "›"}</span>
        )}
      </div>
    </button>
  );
}

// ─── Logout Modal ─────────────────────────────────────────────────────────────
function LogoutModal({ onConfirm, onCancel }: { onConfirm: () => void; onCancel: () => void }) {
  const { t, isRTL } = useLanguage();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-sm bg-[#1a1a1a] border border-white/10 rounded-t-3xl px-5 pt-5 pb-8 animate-fade-in"
        dir={isRTL ? "rtl" : "ltr"}
      >
        {/* Handle */}
        <div className="h-1 w-10 bg-white/20 rounded-full mx-auto mb-5" />
        <div className="text-center mb-5">
          <div className="h-14 w-14 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center text-2xl mx-auto mb-3">
            🚪
          </div>
          <h3 className="text-white font-extrabold text-base">{t("logout")}</h3>
          <p className="text-gray-500 text-sm mt-1">{t("logoutConfirm")}</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 font-bold text-sm hover:border-white/20 transition-all"
          >
            {t("cancelBooking")}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-3 rounded-2xl bg-red-500/80 text-white font-extrabold text-sm hover:bg-red-500 transition-all active:scale-[0.98]"
          >
            {t("logout")}
          </button>
        </div>
      </div>
    </div>
  );
}
