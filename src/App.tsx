// ─── App Entry Point ─────────────────────────────────────────────────────────
// v3: Full tab navigation — Home | Bookings | Explore | Profile
// Wraps with LanguageProvider (EN/AR + RTL) and BookingProvider (state)

import { BookingProvider, useBooking, TabName } from "./controllers/BookingProvider";
import { LanguageProvider, useLanguage } from "./controllers/LanguageProvider";
import { HomeScreen }     from "./views/HomeScreen";
import { DetailsScreen }  from "./views/DetailsScreen";
import { BookingScreen }  from "./views/BookingScreen";
import { BookingsScreen } from "./views/BookingsScreen";
import { ExploreScreen }  from "./views/ExploreScreen";
import { ProfileScreen }  from "./views/ProfileScreen";

// ─── Tab Config ───────────────────────────────────────────────────────────────
interface TabConfig {
  key: TabName;
  icon: string;
  labelKey: string;
}

const TABS: TabConfig[] = [
  { key: "home",     icon: "🏠",  labelKey: "navHome"     },
  { key: "bookings", icon: "🗓️", labelKey: "navBookings"  },
  { key: "explore",  icon: "🗺️", labelKey: "navExplore"   },
  { key: "profile",  icon: "👤",  labelKey: "navProfile"   },
];

// ─── Router — decides which screen to render ──────────────────────────────────
function Router() {
  const { currentScreen, activeTab } = useBooking();

  // Detail and booking screens float above the tab layer
  if (currentScreen === "details")         return <DetailsScreen />;
  if (currentScreen === "booking-confirm") return <BookingScreen />;

  // Tab screens
  return (
    <div className="relative min-h-screen">
      {/* Render all tab screens but only show the active one */}
      <TabPane show={activeTab === "home"}>
        <HomeScreen />
      </TabPane>
      <TabPane show={activeTab === "bookings"}>
        <BookingsScreen />
      </TabPane>
      <TabPane show={activeTab === "explore"}>
        <ExploreScreen />
      </TabPane>
      <TabPane show={activeTab === "profile"}>
        <ProfileScreen />
      </TabPane>

      {/* Shared Bottom Nav — always visible on tab screens */}
      <BottomNavBar />
    </div>
  );
}

// ─── Tab Pane wrapper (preserves scroll on inactive tabs) ─────────────────────
function TabPane({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <div
      className={`transition-opacity duration-300 ${
        show ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none absolute inset-0"
      }`}
    >
      {children}
    </div>
  );
}

// ─── Shared Bottom Navigation Bar ─────────────────────────────────────────────
function BottomNavBar() {
  const { activeTab, setActiveTab, userBookings } = useBooking();
  const { t, isRTL } = useLanguage();

  const upcomingCount = userBookings.filter((b) => b.status === "upcoming").length;

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm z-40">
      {/* Blur backdrop */}
      <div className="absolute inset-0 bg-[#0d0d0d]/90 backdrop-blur-xl border-t border-white/5" />

      <div
        className="relative flex justify-around items-center py-2 px-2"
        style={{ direction: isRTL ? "rtl" : "ltr" }}
      >
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          // Badge count for Bookings tab
          const badge = tab.key === "bookings" && upcomingCount > 0 ? upcomingCount : 0;

          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl relative transition-all duration-200 active:scale-90"
            >
              {/* Active background pill */}
              {isActive && (
                <div className="absolute inset-0 bg-[#39ff14]/8 rounded-2xl border border-[#39ff14]/15" />
              )}

              {/* Icon */}
              <div className="relative">
                <span
                  className={`text-2xl transition-all duration-200 block ${
                    isActive ? "scale-110" : "scale-90 opacity-40 grayscale"
                  }`}
                >
                  {tab.icon}
                </span>
                {/* Badge */}
                {badge > 0 && (
                  <span className="absolute -top-1 -right-1.5 h-4 w-4 rounded-full bg-[#39ff14] text-black text-[9px] font-extrabold flex items-center justify-center shadow-sm shadow-[#39ff14]/30">
                    {badge}
                  </span>
                )}
              </div>

              {/* Label */}
              <span
                className={`text-[9px] font-bold transition-all duration-200 ${
                  isActive ? "text-[#39ff14]" : "text-gray-600"
                }`}
              >
                {t(tab.labelKey)}
              </span>

              {/* Active dot */}
              {isActive && (
                <span className="w-1 h-1 rounded-full bg-[#39ff14]" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
import React from "react";

export function App() {
  return (
    /**
     * LanguageProvider  → mirrors Flutter's MaterialApp(locale:..., supportedLocales:...)
     * BookingProvider   → mirrors Flutter's MultiProvider / ChangeNotifierProvider
     * The `dir` attr on <html> is set dynamically inside LanguageProvider
     */
    <LanguageProvider>
      <div className="bg-[#0d0d0d] min-h-screen flex justify-center">
        {/* Phone frame — mirrors Flutter's mobile viewport constraint */}
        <div className="w-full max-w-sm relative overflow-x-hidden">
          <BookingProvider>
            <Router />
          </BookingProvider>
        </div>
      </div>
    </LanguageProvider>
  );
}
