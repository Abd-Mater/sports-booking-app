<div align="center">

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                        ENGLISH SECTION                                  -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

# 🏟️ CourtBook
### Sports Courts & Coworking Space Booking App

![Version](https://img.shields.io/badge/Version-1.0.0-39ff14?style=for-the-badge&labelColor=0d0d0d)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&labelColor=0d0d0d)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&labelColor=0d0d0d)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-FF6F00?style=for-the-badge&logo=firebase&labelColor=0d0d0d)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.0-38BDF8?style=for-the-badge&logo=tailwindcss&labelColor=0d0d0d)
![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite&labelColor=0d0d0d)
![License](https://img.shields.io/badge/License-MIT-white?style=for-the-badge&labelColor=0d0d0d)

<br/>

**A production-ready, bilingual (🇬🇧 EN / 🇸🇦 AR) mobile-first booking platform  
for sports courts and coworking spaces — powered by Firebase Firestore with real-time sync.**

<br/>

[▶ Live Demo](#) &nbsp;·&nbsp; [🐛 Report Bug](#) &nbsp;·&nbsp; [✨ Request Feature](#) &nbsp;·&nbsp; [📖 Arabic Version ↓](#arabic-section)

---

</div>

## 📋 Table of Contents

- [Overview](#-overview)
- [Key Features](#-key-features)
- [Tech Stack](#️-tech-stack)
- [Architecture](#-architecture)
- [Firebase Data Model](#-firebase-data-model)
- [Screens & UI](#-screens--ui)
- [Getting Started](#-getting-started)
- [Running Locally](#-running-locally)
- [Firebase Setup](#-firebase-setup)
- [Error Handling](#️-error-handling-strategy)
- [Bilingual & RTL Support](#-bilingual--rtl-support)
- [Design System](#-design-system)
- [Roadmap](#-roadmap)
- [Arabic README ↓](#arabic-section)

---

## 🌟 Overview

**CourtBook** is a full-stack mobile-first web application that allows users to discover, filter, and book sports courts (Football ⚽, Padel 🎾) and coworking office spaces 💼 — all in one seamless, real-time experience.

The app is built with a **Clean Architecture** pattern, separating concerns across Models, Views, and Controllers (mirroring Flutter's Provider pattern in React). All booking data is persisted to **Firebase Firestore** with real-time `onSnapshot` listeners, offline queue fallback, and a complete bilingual UI supporting both **English (LTR)** and **Arabic (RTL)**.

> 🎯 **Built as a portfolio-grade project** demonstrating React 19, Firestore integration, RTL i18n, offline-first design, and production-quality UI/UX.

---

## ✨ Key Features

### 🔍 Search & Discovery
- **Live search** across court names and locations in both English and Arabic
- **Category chips** — filter by Football ⚽, Padel 🎾, Office 💼, or All 🏟️
- **Featured horizontal scroll** cards with image, rating, and price
- **Nearby list** with sort by Distance / Rating / Price

### 🗺️ Explore Screen
- Interactive dark SVG map with an animated user-location pulse
- **Clickable price pins** per court — tap to expand booking CTA
- **Open / Closed / Closing Soon** live status badges
- Distance, Rating, and Price sort modes

### 📅 Smart Booking Flow
- **10-day date picker** with day name and month label
- **16 time slots** with visually disabled unavailable slots
- **Duration selector** — 1, 2, 3, or 4 hours
- **Player counter** (sports only, not office)
- **Price breakdown** with service fee before confirming
- Booking is written to Firestore `/bookings` on confirm

### 🔥 Firebase Firestore Integration
- **Auto-seeding** — `/spaces` collection seeds itself with 6 courts on first launch; no manual setup required
- **Real-time bookings** — `/bookings` uses `onSnapshot()` for live updates across all sessions
- **Server timestamps** — all bookings use `serverTimestamp()` for consistent ordering
- **Firebase Status Badge** — 🟢 Live / 🟡 Connecting / ⚫ Offline / 🔴 Error, shown in every screen header

### 📶 Offline-First Resilience
- If internet disconnects **before** booking: queued locally and auto-synced on reconnect
- If internet disconnects **during** booking: network error detected, queued with retry
- Offline queue persisted to `localStorage` — survives page refresh
- Offline queue count displayed in Home and Profile screens
- "Sync Now" button for manual retry

### ⭐ Favourites / Wishlist
- Heart toggle ❤️ on every space card and featured card
- Favourite IDs persisted to `localStorage`
- Count synced to Profile screen stat card

### 🌐 Bilingual — English & Arabic with RTL
- **One-tap language toggle** from any screen (globe icon in AppBar)
- **Full RTL layout flip** — all cards, chips, icons, nav arrows mirror correctly
- **80+ translation keys** covering every label, button, date name, and status
- Language preference persisted to `localStorage`
- Arabic system fonts auto-applied on switch

### 👤 User Profile
- User stats: Total Bookings, Upcoming, Loyalty Points
- **Loyalty card** with Gold tier and Platinum progress bar
- Settings: Notifications toggle, Language switcher, Payment Methods, Help, Privacy
- Logout confirmation bottom sheet modal

### 🗓️ My Bookings
- **Real-time** Firestore `onSnapshot` listener — no manual refresh needed
- Filter tabs: Upcoming ✅ / Past ✔ / Cancelled ✕ with counts
- Expandable booking cards showing Firestore doc ID, date, time, duration, price
- Cancel and Rebook action buttons
- Firebase 🔥 Live badge in header

---

## 🛠️ Tech Stack

| Layer | Technology | Version | Why |
|---|---|---|---|
| **UI Framework** | React | 19 | Latest concurrent features, Suspense |
| **Language** | TypeScript | 5.9 | End-to-end type safety |
| **Build Tool** | Vite | 7 | Sub-second HMR, single-file output |
| **Styling** | Tailwind CSS | 4 | Utility-first, zero custom CSS needed |
| **Database** | Firebase Firestore | 12 | Real-time NoSQL, offline support |
| **Analytics** | Firebase Analytics | — | GA4 session & event tracking |
| **State Management** | React Context API | — | `BookingProvider` + `LanguageProvider` |
| **Localisation** | Custom i18n | — | 80+ keys, EN/AR, RTL-aware |
| **Icons** | Unicode emoji | — | Zero dependency, cross-platform |
| **Bundler plugin** | vite-plugin-singlefile | — | Single HTML file output for deployment |

---

## 🏗️ Architecture

The project follows a **Clean Architecture** pattern that mirrors Flutter's widget tree and Provider state management:

```
src/
│
├── 🔥 firebase/
│   ├── config.ts                Firebase init + Firestore instance
│   └── firestoreService.ts      Repository layer — all Firestore logic isolated here
│                                 getSpaces() · handleBooking() · subscribeToBookings()
│                                 subscribeToSpaces() · seedSpaces() · formatTimestamp()
│
├── 🧠 controllers/              State Management (≡ Flutter's ChangeNotifierProvider)
│   ├── BookingProvider.tsx      Global app state:
│   │                             • Navigation: currentScreen, activeTab
│   │                             • Data: spaces, userBookings (real-time)
│   │                             • Booking form: date, time, duration
│   │                             • Feature flags: favourites, offlineQueue
│   │                             • UI feedback: toast, firebaseStatus
│   └── LanguageProvider.tsx     Language state:
│                                 • lang: "en" | "ar"
│                                 • isRTL: boolean
│                                 • toggleLang() + t(key) helper
│
├── 🌐 i18n/
│   └── translations.ts          80+ key translation map × 2 languages
│                                 t("bookNow", "ar") → "→ احجز الآن"
│
├── 📦 models/
│   └── Space.ts                 TypeScript interfaces + 6 bilingual mock spaces
│                                 + spaceName() · spaceLocation() · facilityLabel() helpers
│
├── 🎨 views/                    Screens (≡ Flutter Pages / Routes)
│   ├── HomeScreen.tsx           Search + categories + featured cards + nearby list
│   ├── DetailsScreen.tsx        Hero image + facilities + reviews + Book CTA
│   ├── BookingScreen.tsx        Date/time picker + price summary + Firestore write
│   ├── BookingsScreen.tsx       Real-time booking list (onSnapshot)
│   ├── ExploreScreen.tsx        Interactive map + pins + sort + nearby list
│   └── ProfileScreen.tsx        User info + loyalty + settings + logout
│
├── 🧩 components/
│   ├── SpaceCard.tsx            Reusable list card (RTL-aware, with favourite button)
│   └── LoadingSpinner.tsx       LoadingSpinner · Toast · SkeletonCard · FirebaseBadge
│
└── App.tsx                      Router (tab-based) + shared BottomNavBar
```

### Design Patterns Applied

| Pattern | Implementation |
|---|---|
| **Repository Pattern** | `firestoreService.ts` — all Firestore calls isolated from UI components |
| **Provider Pattern** | `BookingProvider` + `LanguageProvider` — mirrors Flutter's MultiProvider |
| **Observer Pattern** | `onSnapshot()` — real-time reactivity, unsubscribed on unmount |
| **Offline-First** | `offlineQueue` — bookings survive network loss via localStorage |
| **Graceful Degradation** | Every Firestore call falls back to local `mockSpaces` on failure |
| **Singleton** | Firebase app initialized once with `getApps()` guard |

---

## 🔥 Firebase Data Model

### `/spaces` Collection — Court & Space Documents

```jsonc
{
  "id": "1",                                     // Firestore doc ID (also "1"–"6" when seeded)
  "name_en": "Arena Pro Football Pitch",
  "name_ar": "ملعب أرينا برو لكرة القدم",
  "category": "Football",                         // "Football" | "Padel" | "Office"
  "location_en": "Downtown District, Block 4",
  "location_ar": "حي وسط المدينة، بلوك 4",
  "rating": 4.9,
  "reviewCount": 218,
  "pricePerHour": 80,
  "currency": "$",
  "imageUrl": "https://images.unsplash.com/...",
  "description_en": "A full-sized FIFA-standard artificial turf pitch...",
  "description_ar": "ملعب عشب صناعي بمواصفات فيفا...",
  "facilities": [
    { "icon": "💡", "label_en": "Floodlights", "label_ar": "إضاءة ليلية" },
    { "icon": "🚿", "label_en": "Showers",     "label_ar": "دوش"          }
  ],
  "tags_en": ["5-a-side", "7-a-side", "Turf"],
  "tags_ar": ["5 لاعبين", "7 لاعبين", "عشب صناعي"],
  "createdAt": "Timestamp"                        // serverTimestamp() on seed
}
```

### `/bookings` Collection — User Booking Documents

```jsonc
{
  "id": "auto-generated-doc-id",                 // Firestore auto-ID via addDoc()
  "spaceId": "1",
  "spaceName_en": "Arena Pro Football Pitch",
  "spaceName_ar": "ملعب أرينا برو لكرة القدم",
  "category": "Football",
  "imageUrl": "https://images.unsplash.com/...",
  "date": "2025-08-15",                           // ISO format YYYY-MM-DD
  "time": "19:00",                                // HH:MM
  "duration": 2,                                  // hours
  "totalPrice": 165,                              // includes $5 service fee
  "currency": "$",
  "status": "upcoming",                           // "upcoming" | "past" | "cancelled"
  "reference": "XK8P2A",                          // 6-char random reference code
  "userId": "guest_user",                         // placeholder (Firebase Auth UID later)
  "createdAt": "ServerTimestamp"                  // serverTimestamp() — used for ordering
}
```

### Firestore Security Rules (Development)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      // ⚠️ Open for development only — replace before production
      allow read, write: if true;
    }
  }
}
```

### Firestore Security Rules (Production-Ready)

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Spaces: public read, admin-only write
    match /spaces/{spaceId} {
      allow read: if true;
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
    // Bookings: user can only read/write their own bookings
    match /bookings/{bookingId} {
      allow read:   if request.auth != null && resource.data.userId == request.auth.uid;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update: if request.auth != null && resource.data.userId == request.auth.uid;
    }
  }
}
```

---

## 📱 Screens & UI

| Screen | Key Elements |
|---|---|
| **🏠 Home** | Greeting + Firebase badge · Search bar · Category chips (All/Football/Padel/Office) · Featured horizontal scroll cards · Offline queue banner · Nearby list |
| **🔍 Details** | Full-screen hero image · Category pill · Rating badge · Tags · Description · Facilities grid · Bilingual reviews · Sticky Book Now footer |
| **📅 Booking** | Space mini-preview · 10-day date picker · 16 time slots (with disabled states) · Duration selector (1–4 hrs) · Player counter · Price breakdown · Firestore save + toast |
| **✅ Confirmation** | Animated success icon · Booking reference · Firebase saved badge · Status/Payment/Cancellation summary |
| **🗓️ My Bookings** | Real-time Firestore listener · Upcoming/Past/Cancelled filter tabs · Expandable cards with Firestore doc ID · Cancel / Rebook actions |
| **🗺️ Explore** | Dark SVG map · Animated user-location pulse · Clickable price pins · Open/Closed/Closing Soon badges · Distance/Rating/Price sort |
| **👤 Profile** | User avatar + verified badge · Stats grid · Gold loyalty card with progress bar · Settings (notifications, language, payment) · Logout modal |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `≥ 18.0`
- **npm** `≥ 9.0` (or Yarn / pnpm)
- A **Firebase project** with Firestore enabled ([console.firebase.google.com](https://console.firebase.google.com))
- Firestore database created in the Firebase console (Native mode)

---

## 💻 Running Locally

```bash
# Step 1 — Clone the repository
git clone https://github.com/yourusername/courtbook.git
cd courtbook

# Step 2 — Install all dependencies
npm install

# Step 3 — Start the development server (with hot reload)
npm run dev
# → App runs at http://localhost:5173

# Step 4 — Build for production
npm run build
# → Output in /dist (single self-contained index.html)

# Step 5 — Preview the production build locally
npm run preview
# → Serves /dist at http://localhost:4173
```

> **✅ First-launch auto-seed:** On first run, if the `/spaces` Firestore collection is empty, the app automatically writes all 6 sample courts to Firestore. No manual database setup required.

> **📶 Offline mode:** The app works without internet. Spaces fall back to local mock data and bookings are queued locally until the connection is restored.

---

## 🔥 Firebase Setup

### Option A — Use the Existing Project (Already Configured)

The app is pre-configured with the following Firebase project. Just clone and run:

| Config Key | Value |
|---|---|
| `projectId` | `courts-booking-app-b3271` |
| `authDomain` | `courts-booking-app-b3271.firebaseapp.com` |
| `storageBucket` | `courts-booking-app-b3271.firebasestorage.app` |
| `measurementId` | `G-1VVT3DZ708` |

### Option B — Connect Your Own Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com) → Create a new project
2. Navigate to **Firestore Database** → Create database → Start in test mode
3. Go to **Project Settings** → Your Apps → Web App → Copy config
4. Replace the config in `src/firebase/config.ts`:

```typescript
// src/firebase/config.ts
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
  measurementId:     "YOUR_MEASUREMENT_ID",   // optional
};
```

5. Run `npm run dev` — the app will auto-seed your new Firestore instance on first load.

---

## 🛡️ Error Handling Strategy

The app implements a **3-layer error resilience model**:

```
┌─────────────────────────────────────────────────────────────────────┐
│  LAYER 1 — Component Level (UI Feedback)                             │
│                                                                       │
│  • Skeleton shimmer cards while loading                              │
│  • Inline red error banners with ⚠️ icon and Retry button           │
│  • Toast notifications: Loading ⏳ → Success ✅ → Error ❌          │
│  • Firebase Status Badge: 🟢 Live / 🟡 Connecting / ⚫ Offline      │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│  LAYER 2 — Provider Level (State Management)                         │
│                                                                       │
│  • spacesError / bookingsError / bookingError state fields           │
│  • firebaseStatus: "connecting" | "connected" | "offline" | "error" │
│  • All async calls wrapped in try/catch with typed error messages    │
│  • offlineQueue[] — bookings preserved when Firestore is unreachable │
│  • window.addEventListener("online"/"offline") — real-time detection │
└──────────────────────────────┬──────────────────────────────────────┘
                               │
┌──────────────────────────────▼──────────────────────────────────────┐
│  LAYER 3 — Service Level (Repository / Firestore)                    │
│                                                                       │
│  • getSpaces() → falls back to local mockSpaces[] on any failure     │
│  • handleBooking() → re-throws error for Layer 2 to handle          │
│  • subscribeToBookings() → forwards errors to onError() callback    │
│  • Network error keywords detected: "network", "offline",            │
│    "unavailable", "Failed to fetch" → triggers offline queue         │
└─────────────────────────────────────────────────────────────────────┘
```

### What Happens When You Book Offline?

| Step | What Happens |
|---|---|
| 1️⃣ | User taps "Confirm Booking" |
| 2️⃣ | `navigator.onLine` check → `false` |
| 3️⃣ | Booking payload saved to `offlineQueue[]` in state |
| 4️⃣ | `offlineQueue` persisted to `localStorage` |
| 5️⃣ | `bookingConfirmed = true` — user sees confirmation screen |
| 6️⃣ | Toast: `📶 Offline — booking #XK8P2A queued. Will sync when online.` |
| 7️⃣ | When internet returns → `window.online` event fires |
| 8️⃣ | `retryOfflineQueueInternal()` loops over queue, calls `handleBooking()` |
| 9️⃣ | Successful items removed from queue, toast: `✅ Queued booking synced!` |

---

## 🌐 Bilingual & RTL Support

### How Language Switching Works

```
User taps Globe 🌐 button
         │
         ▼
LanguageProvider.toggleLang()
  • setLang("ar")
  • document.documentElement.setAttribute("dir", "rtl")
  • document.documentElement.setAttribute("lang", "ar")
  • document.body.style.fontFamily = Arabic system fonts
  • localStorage.setItem("courtbook_lang", "ar")
         │
         ▼
All components re-render using useLanguage()
  • t("bookNow") → "→ احجز الآن"
  • isRTL = true → dir="rtl" on all containers
  • Chevrons flip: "›" → "‹"
  • Flex rows reverse
  • Absolute positions swap (left ↔ right)
```

### Translation File Structure (`src/i18n/translations.ts`)

```typescript
export const translations = {
  bookNow:       { en: "Book Now →",      ar: "→ احجز الآن"     },
  searchPlaceholder: { en: "Search courts...", ar: "ابحث عن ملاعب..." },
  navHome:       { en: "Home",            ar: "الرئيسية"        },
  // 80+ keys covering every screen...
};

// Usage in any component:
const { t, isRTL, lang, toggleLang } = useLanguage();
<button>{t("bookNow")}</button>  // renders correct language automatically
```

### Adding a New Translation Key

```typescript
// 1. Add to src/i18n/translations.ts
myNewKey: { en: "Hello, World!", ar: "مرحباً بالعالم!" },

// 2. Use in any component — no props needed
const { t } = useLanguage();
<p>{t("myNewKey")}</p>
```

---

## 🎨 Design System

| Token | Value | Usage |
|---|---|---|
| **Primary Accent** | `#39ff14` — Electric Green | Buttons, active states, prices, borders |
| **Background** | `#0d0d0d` — Near Black | App background, body |
| **Surface** | `#1a1a1a` — Dark Gray | Cards, modals, inputs |
| **Surface Deep** | `#111111` | Info chips, inner cards |
| **Border** | `rgba(255,255,255,0.05)` | Subtle separators |
| **Text Primary** | `#ffffff` | Headings, values |
| **Text Secondary** | `#6b7280` — gray-500 | Labels, descriptions |
| **Text Muted** | `#4b5563` — gray-600 | Metadata, small labels |
| **Success** | `#39ff14` — Electric Green | Confirmations, upcoming status |
| **Error** | `#f87171` — red-400 | Errors, cancellations |
| **Info** | `#60a5fa` — blue-400 | Past bookings, info toasts |
| **Warning** | `#facc15` — yellow-400 | Offline banners |
| **Glow effect** | `box-shadow: 0 0 24px #39ff14/50` | CTA buttons on hover |

### Typography

| Element | Style |
|---|---|
| App title | `font-extrabold text-2xl tracking-tight` |
| Section headers | `font-bold text-base` |
| Labels (small caps) | `font-bold text-[11px] uppercase tracking-wider text-[#39ff14]` |
| Body text | `text-sm text-gray-400 leading-relaxed` |
| Price | `font-extrabold text-[#39ff14]` |
| Arabic text | `font-family: "Segoe UI", "Tahoma", "Arial"` |

---

## 📋 Roadmap

- [ ] **Firebase Authentication** — Google Sign-In and Phone number OTP
- [ ] **Real Payment Integration** — Stripe (global) or PayTabs (MENA)
- [ ] **Push Notifications** — FCM booking reminders 1 hour before slot
- [ ] **Admin Dashboard** — Analytics, booking management, revenue charts (Recharts)
- [ ] **Real Google Maps** — Replace SVG map with Maps JavaScript API
- [ ] **Slot Availability** — Block already-booked time slots in Firestore
- [ ] **User Reviews** — Submit star ratings written to Firestore sub-collection
- [ ] **PWA Support** — Installable app with offline cache (Workbox)
- [ ] **Dark/Light Mode Toggle** — User-selectable theme
- [ ] **Court Owner Portal** — Dashboard for court managers to manage availability

---

## 👨‍💻 Developer Guide

### Project Scripts

```bash
npm run dev       # Start dev server with HMR at localhost:5173
npm run build     # Build production bundle (single HTML file via vite-plugin-singlefile)
npm run preview   # Preview production build locally
```

### Adding a New Screen

```typescript
// 1. Create src/views/MyNewScreen.tsx
export function MyNewScreen() { ... }

// 2. Add to TabName type in BookingProvider.tsx
export type TabName = "home" | "bookings" | "explore" | "profile" | "mynew";

// 3. Add TabPane in App.tsx Router
<TabPane show={activeTab === "mynew"}>
  <MyNewScreen />
</TabPane>

// 4. Add to TABS config in App.tsx
{ key: "mynew", icon: "🆕", labelKey: "navMyNew" }

// 5. Add translation key
navMyNew: { en: "My New", ar: "جديد" }
```

### Adding a New Firestore Collection

```typescript
// src/firebase/firestoreService.ts
export const myNewCol = collection(db, "myNewCollection");

export async function getMyItems(): Promise<MyItem[]> {
  const snap = await getDocs(myNewCol);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as MyItem));
}
```

---

## 📄 License

MIT © 2025 — Built as a portfolio demonstration project.

Feel free to fork, extend, and use as a starting point for real-world booking applications.

---

<div align="center">

**Built with ❤️ using React 19 · Firebase Firestore · Tailwind CSS 4 · TypeScript 5.9**

⚡ Electric Green. Dark Theme. Real-time. Bilingual. Offline-First.

</div>

---
---

<!-- ═══════════════════════════════════════════════════════════════════════ -->
<!--                        ARABIC SECTION                                   -->
<!-- ═══════════════════════════════════════════════════════════════════════ -->

<div dir="rtl" align="right" id="arabic-section">

# 🏟️ كورت بوك
### تطبيق حجز ملاعب رياضية ومساحات عمل مشتركة

<div align="center">

![الإصدار](https://img.shields.io/badge/الإصدار-1.0.0-39ff14?style=for-the-badge&labelColor=0d0d0d)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&labelColor=0d0d0d)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&labelColor=0d0d0d)
![Firebase](https://img.shields.io/badge/Firebase-Firestore-FF6F00?style=for-the-badge&logo=firebase&labelColor=0d0d0d)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-4.0-38BDF8?style=for-the-badge&logo=tailwindcss&labelColor=0d0d0d)
![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite&labelColor=0d0d0d)

**منصة حجز متكاملة وجاهزة للإنتاج، تدعم اللغتين العربية والإنجليزية بشكل كامل،  
مخصصة لحجز ملاعب رياضية ومساحات عمل مشتركة — مدعومة بـ Firebase Firestore مع مزامنة فورية.**

</div>

---

## 📋 فهرس المحتويات

- [نظرة عامة](#-نظرة-عامة)
- [الميزات الرئيسية](#-الميزات-الرئيسية)
- [التقنيات المستخدمة](#️-التقنيات-المستخدمة)
- [هيكل المشروع](#-هيكل-المشروع)
- [نموذج بيانات Firebase](#-نموذج-بيانات-firebase)
- [الشاشات وواجهة المستخدم](#-الشاشات-وواجهة-المستخدم)
- [تشغيل المشروع محلياً](#-تشغيل-المشروع-محلياً)
- [إعداد Firebase](#-إعداد-firebase)
- [معالجة الأخطاء](#️-معالجة-الأخطاء)
- [دعم اللغة العربية واتجاه RTL](#-دعم-اللغة-العربية-واتجاه-rtl)
- [نظام التصميم](#-نظام-التصميم)
- [خريطة التطوير المستقبلي](#-خريطة-التطوير-المستقبلي)

---

## 🌟 نظرة عامة

**كورت بوك** هو تطبيق ويب متكامل يتيح للمستخدمين اكتشاف وتصفية وحجز ملاعب رياضية (كرة قدم ⚽، بادل 🎾) ومساحات مكتبية مشتركة 💼 — وذلك في تجربة سلسة وفورية.

يعتمد التطبيق على نمط **Clean Architecture** الذي يفصل المسؤوليات بين النماذج (Models) والواجهات (Views) والتحكمات (Controllers)، مُقتبَسًا من نمط Provider في Flutter. جميع بيانات الحجز تُحفظ في **Firebase Firestore** مع مستمعي `onSnapshot` الفوريين، وقائمة انتظار offline للعمل بدون اتصال، وواجهة مستخدم ثنائية اللغة تدعم **الإنجليزية (LTR)** و**العربية (RTL)** بالكامل.

> 🎯 **مُبنى كمشروع محفظة احترافي** يُظهر React 19 وFirestore وRTL i18n والتصميم offline-first وجودة UX الإنتاجية.

---

## ✨ الميزات الرئيسية

### 🔍 البحث والاستكشاف
- **بحث فوري** عبر أسماء الملاعب والمواقع بالعربية والإنجليزية
- **أزرار الفئات** — تصفية حسب كرة القدم ⚽، بادل 🎾، مكتب 💼، أو الكل 🏟️
- **بطاقات أفقية مميزة** مع الصورة والتقييم والسعر
- **قائمة القريبة منك** مع الترتيب حسب المسافة / التقييم / السعر

### 🗺️ شاشة الاستكشاف
- خريطة SVG داكنة تفاعلية مع نبض متحرك لموقع المستخدم
- **أزرار السعر قابلة للنقر** لكل ملعب — اضغط لفتح زر الحجز
- شارات الحالة: مفتوح / مغلق / يغلق قريبًا
- أوضاع الترتيب: مسافة / تقييم / سعر

### 📅 تدفق الحجز الذكي
- **منتقي التاريخ لـ 10 أيام** مع اسم اليوم والشهر
- **16 فترة زمنية** مع تعطيل الفترات غير المتاحة بصريًا
- **محدد المدة** — 1 أو 2 أو 3 أو 4 ساعات
- **عداد اللاعبين** (للرياضة فقط، ليس المكاتب)
- **تفاصيل السعر** مع رسوم الخدمة قبل التأكيد
- يُحفظ الحجز في Firestore `/bookings` عند التأكيد

### 🔥 تكامل Firebase Firestore
- **بذر تلقائي** — تُملأ مجموعة `/spaces` بـ 6 ملاعب تلقائيًا عند أول تشغيل
- **حجوزات فورية** — `/bookings` يستخدم `onSnapshot()` للتحديث الفوري
- **طوابع زمنية** من الخادم لضمان ترتيب صحيح
- **شارة حالة Firebase** — 🟢 متصل / 🟡 جاري الاتصال / ⚫ غير متصل / 🔴 خطأ

### 📶 التصميم Offline-First
- إذا انقطع الإنترنت **قبل** الحجز: يُحفظ محليًا ويُزامن تلقائيًا عند العودة
- إذا انقطع الإنترنت **خلال** الحجز: يُكتشف الخطأ ويُضاف إلى قائمة الانتظار
- قائمة الانتظار محفوظة في `localStorage` وتصمد عند إعادة تحميل الصفحة
- عداد قائمة الانتظار يظهر في شاشة الرئيسية والملف الشخصي
- زر "مزامنة الآن" للمحاولة اليدوية

### ⭐ المفضلة / قائمة الأمنيات
- زر القلب ❤️ على كل بطاقة ملعب وبطاقة مميزة
- معرّفات المفضلة محفوظة في `localStorage`
- العداد مزامن مع بطاقة الإحصاءات في الملف الشخصي

### 🌐 ثنائية اللغة — عربي وإنجليزي مع RTL
- **تبديل اللغة بنقرة واحدة** من أي شاشة (زر الكرة الأرضية 🌐 في شريط التطبيق)
- **تقليب كامل لاتجاه RTL** — جميع البطاقات والأزرار والأيقونات والتنقل تنعكس بشكل صحيح
- **أكثر من 80 مفتاح ترجمة** يغطي كل تسمية وزر واسم يوم وحالة
- تفضيل اللغة محفوظ في `localStorage`
- خطوط عربية للنظام تُطبق تلقائيًا عند التبديل

### 👤 الملف الشخصي
- إحصاءات المستخدم: إجمالي الحجوزات، القادمة، نقاط الولاء
- **بطاقة الولاء** بمستوى ذهبي وشريط التقدم نحو البلاتيني
- الإعدادات: تبديل الإشعارات، تبديل اللغة، طرق الدفع، المساعدة، الخصوصية
- نافذة تأكيد تسجيل الخروج من أسفل الشاشة

### 🗓️ حجوزاتي
- مستمع **فوري** `onSnapshot` من Firestore — لا حاجة لتحديث يدوي
- تبويبات الفلتر: القادمة ✅ / السابقة ✔ / الملغاة ✕ مع أعداد
- بطاقات حجز قابلة للتوسيع تُظهر معرّف مستند Firestore والتاريخ والوقت والمدة والسعر
- أزرار إلغاء وإعادة الحجز
- شارة 🔥 Firebase Live في الرأس

---

## 🛠️ التقنيات المستخدمة

| الطبقة | التقنية | الإصدار | السبب |
|---|---|---|---|
| **إطار عمل UI** | React | 19 | ميزات concurrent الحديثة |
| **لغة البرمجة** | TypeScript | 5.9 | أمان كامل للأنواع |
| **أداة البناء** | Vite | 7 | تحديث فوري sub-second |
| **التنسيق** | Tailwind CSS | 4 | Utility-first، بدون ملفات CSS مخصصة |
| **قاعدة البيانات** | Firebase Firestore | 12 | NoSQL فوري، دعم offline |
| **إدارة الحالة** | React Context API | — | `BookingProvider` + `LanguageProvider` |
| **الترجمة** | نظام i18n مخصص | — | 80+ مفتاح، عربي/إنجليزي، RTL |
| **الأيقونات** | Unicode Emoji | — | بدون مكتبات خارجية |

---

## 🏗️ هيكل المشروع

يتبع المشروع نمط **Clean Architecture** المُستلهَم من Flutter:

```
src/
│
├── 🔥 firebase/
│   ├── config.ts              تهيئة Firebase + Firestore instance
│   └── firestoreService.ts    طبقة Repository — جميع استدعاءات Firestore معزولة هنا
│
├── 🧠 controllers/            إدارة الحالة (= Flutter's ChangeNotifierProvider)
│   ├── BookingProvider.tsx    الحالة الكاملة للتطبيق
│   └── LanguageProvider.tsx   حالة اللغة: lang · isRTL · t() helper
│
├── 🌐 i18n/
│   └── translations.ts        خريطة ترجمة 80+ مفتاح × لغتان
│
├── 📦 models/
│   └── Space.ts               TypeScript interfaces + 6 مساحات وهمية ثنائية اللغة
│
├── 🎨 views/                  الشاشات (= Flutter Pages / Routes)
│   ├── HomeScreen.tsx         البحث + الفئات + البطاقات المميزة + القريبة منك
│   ├── DetailsScreen.tsx      صورة بطولية + مرافق + تقييمات + زر الحجز
│   ├── BookingScreen.tsx      منتقي التاريخ/الوقت + ملخص السعر + Firestore write
│   ├── BookingsScreen.tsx     قائمة الحجوزات الفورية (onSnapshot)
│   ├── ExploreScreen.tsx      خريطة تفاعلية + دبابيس + ترتيب + قائمة قريبة
│   └── ProfileScreen.tsx      معلومات المستخدم + الولاء + الإعدادات + تسجيل الخروج
│
├── 🧩 components/
│   ├── SpaceCard.tsx          بطاقة قابلة لإعادة الاستخدام (RTL-aware، مع زر المفضلة)
│   └── LoadingSpinner.tsx     Spinner · Toast · SkeletonCard · FirebaseBadge
│
└── App.tsx                    الموجّه (Tab-based) + شريط التنقل السفلي المشترك
```

---

## 🔥 نموذج بيانات Firebase

### مجموعة `/spaces` — مستندات الملاعب والمساحات

```jsonc
{
  "id": "1",
  "name_en": "Arena Pro Football Pitch",
  "name_ar": "ملعب أرينا برو لكرة القدم",
  "category": "Football",
  "location_en": "Downtown District, Block 4",
  "location_ar": "حي وسط المدينة، بلوك 4",
  "rating": 4.9,
  "reviewCount": 218,
  "pricePerHour": 80,
  "currency": "$",
  "imageUrl": "https://images.unsplash.com/...",
  "description_en": "...",
  "description_ar": "...",
  "facilities": [
    { "icon": "💡", "label_en": "Floodlights", "label_ar": "إضاءة ليلية" }
  ],
  "tags_en": ["5-a-side", "Turf"],
  "tags_ar": ["5 لاعبين", "عشب صناعي"],
  "createdAt": "Timestamp"
}
```

### مجموعة `/bookings` — مستندات الحجوزات

```jsonc
{
  "id": "auto-generated-doc-id",
  "spaceId": "1",
  "spaceName_en": "Arena Pro Football Pitch",
  "spaceName_ar": "ملعب أرينا برو لكرة القدم",
  "category": "Football",
  "date": "2025-08-15",
  "time": "19:00",
  "duration": 2,
  "totalPrice": 165,
  "currency": "$",
  "status": "upcoming",
  "reference": "XK8P2A",
  "userId": "guest_user",
  "createdAt": "ServerTimestamp"
}
```

---

## 📱 الشاشات وواجهة المستخدم

| الشاشة | العناصر الرئيسية |
|---|---|
| **🏠 الرئيسية** | شريط البحث · أزرار الفئات · البطاقات المميزة · قائمة القريبة منك |
| **🔍 التفاصيل** | صورة بطولية · تقييم · وصف · شبكة المرافق · تقييمات المستخدمين |
| **📅 الحجز** | منتقي التاريخ (10 أيام) · 16 فترة زمنية · مدة · عدد لاعبين · ملخص السعر |
| **✅ التأكيد** | أيقونة نجاح متحركة · رقم الحجز · حالة الدفع |
| **🗓️ حجوزاتي** | مستمع Firestore الفوري · تبويبات الفلتر · بطاقات قابلة للتوسيع |
| **🗺️ الاستكشاف** | خريطة SVG داكنة · دبابيس الأسعار · الترتيب |
| **👤 الملف الشخصي** | إحصاءات · بطاقة الولاء · الإعدادات · تسجيل الخروج |

---

## 💻 تشغيل المشروع محلياً

### المتطلبات الأساسية
- **Node.js** `≥ 18.0`
- **npm** `≥ 9.0`
- مشروع **Firebase** مع تفعيل Firestore

### خطوات التشغيل

```bash
# الخطوة 1 — استنساخ المستودع
git clone https://github.com/yourusername/courtbook.git
cd courtbook

# الخطوة 2 — تثبيت جميع المكتبات
npm install

# الخطوة 3 — تشغيل خادم التطوير (مع HMR)
npm run dev
# → التطبيق يعمل على http://localhost:5173

# الخطوة 4 — بناء نسخة الإنتاج
npm run build
# → المخرجات في /dist (ملف HTML واحد مكتفٍ بذاته)

# الخطوة 5 — معاينة نسخة الإنتاج محلياً
npm run preview
# → يخدم /dist على http://localhost:4173
```

> **✅ البذر التلقائي عند أول تشغيل:** في حال كانت مجموعة `/spaces` فارغة، يكتب التطبيق تلقائيًا جميع الملاعب الستة إلى Firestore. لا يلزم إعداد قاعدة بيانات يدويًا.

> **📶 وضع Offline:** يعمل التطبيق بدون إنترنت. تعود الملاعب إلى البيانات المحلية، وتُضاف الحجوزات إلى قائمة الانتظار حتى يعود الاتصال.

---

## 🔥 إعداد Firebase

### الخيار أ — استخدام المشروع الحالي (مُهيأ مسبقًا)

التطبيق مُهيأ مسبقًا بمشروع Firebase التالي. فقط استنسخ وشغّل:

| مفتاح الإعداد | القيمة |
|---|---|
| `projectId` | `courts-booking-app-b3271` |
| `authDomain` | `courts-booking-app-b3271.firebaseapp.com` |
| `storageBucket` | `courts-booking-app-b3271.firebasestorage.app` |

### الخيار ب — ربط مشروع Firebase الخاص بك

1. اذهب إلى [console.firebase.google.com](https://console.firebase.google.com) → أنشئ مشروعًا جديدًا
2. انتقل إلى **Firestore Database** → أنشئ قاعدة بيانات → ابدأ في وضع الاختبار
3. اذهب إلى **Project Settings** → Your Apps → Web App → انسخ الإعداد
4. استبدل الإعداد في `src/firebase/config.ts`:

```typescript
const firebaseConfig = {
  apiKey:            "YOUR_API_KEY",
  authDomain:        "YOUR_PROJECT_ID.firebaseapp.com",
  projectId:         "YOUR_PROJECT_ID",
  storageBucket:     "YOUR_PROJECT_ID.firebasestorage.app",
  messagingSenderId: "YOUR_SENDER_ID",
  appId:             "YOUR_APP_ID",
};
```

5. شغّل `npm run dev` — سيبذر التطبيق Firestore تلقائيًا عند أول تحميل.

---

## 🛡️ معالجة الأخطاء

يُطبّق التطبيق **نموذج مرونة ثلاثي الطبقات**:

```
┌──────────────────────────────────────────────────────┐
│  الطبقة 1 — مستوى المكوّن (تغذية راجعة للمستخدم)    │
│  • بطاقات Skeleton متحركة أثناء التحميل             │
│  • لافتات خطأ حمراء مع زر "إعادة المحاولة"         │
│  • Toast: جاري الحفظ ⏳ → نجح ✅ → فشل ❌          │
│  • شارة حالة Firebase في كل رأس شاشة               │
└─────────────────────────┬────────────────────────────┘
                          │
┌─────────────────────────▼────────────────────────────┐
│  الطبقة 2 — مستوى Provider (إدارة الحالة)           │
│  • حقول spacesError / bookingsError / bookingError   │
│  • firebaseStatus: connecting | connected | offline  │
│  • offlineQueue[] — حجوزات محفوظة بدون إنترنت      │
│  • كشف حدث online/offline لـ window                │
└─────────────────────────┬────────────────────────────┘
                          │
┌─────────────────────────▼────────────────────────────┐
│  الطبقة 3 — مستوى الخدمة (Repository / Firestore)   │
│  • getSpaces() → تعود إلى mockSpaces عند الفشل      │
│  • handleBooking() → تُعيد الخطأ للطبقة 2           │
│  • subscribeToBookings() → يُمرر الأخطاء لـ onError │
└──────────────────────────────────────────────────────┘
```

### ماذا يحدث عند الحجز بدون إنترنت؟

| الخطوة | ما يحدث |
|---|---|
| 1️⃣ | ينقر المستخدم على "تأكيد الحجز" |
| 2️⃣ | فحص `navigator.onLine` → `false` |
| 3️⃣ | يُحفظ الحجز في `offlineQueue[]` في الحالة |
| 4️⃣ | تُحفظ `offlineQueue` في `localStorage` |
| 5️⃣ | `bookingConfirmed = true` — يرى المستخدم شاشة التأكيد |
| 6️⃣ | Toast: `📶 غير متصل — الحجز #XK8P2A في قائمة الانتظار` |
| 7️⃣ | عند عودة الإنترنت → يُطلق حدث `window.online` |
| 8️⃣ | `retryOfflineQueueInternal()` تحاول كل عنصر في القائمة |
| 9️⃣ | تُحذف العناصر الناجحة، Toast: `✅ تمت مزامنة الحجز!` |

---

## 🌐 دعم اللغة العربية واتجاه RTL

### كيف يعمل تبديل اللغة؟

```
ينقر المستخدم على زر 🌐
         │
         ▼
LanguageProvider.toggleLang()
  • setLang("ar")
  • document.documentElement.setAttribute("dir", "rtl")
  • document.documentElement.setAttribute("lang", "ar")
  • document.body.style.fontFamily = خطوط عربية للنظام
  • localStorage.setItem("courtbook_lang", "ar")
         │
         ▼
جميع المكوّنات تُعيد التصيير باستخدام useLanguage()
  • t("bookNow") → "→ احجز الآن"
  • isRTL = true → dir="rtl" على جميع الحاويات
  • الأسهم تنقلب: "›" → "‹"
  • صفوف Flex تعكس اتجاهها
  • المواضع المطلقة تتبادل (left ↔ right)
```

### هيكل ملف الترجمة

```typescript
// src/i18n/translations.ts
export const translations = {
  bookNow:   { en: "Book Now →",    ar: "→ احجز الآن"  },
  navHome:   { en: "Home",          ar: "الرئيسية"     },
  // 80+ مفتاح...
};

// الاستخدام في أي مكوّن
const { t, isRTL } = useLanguage();
<button>{t("bookNow")}</button>
```

---

## 🎨 نظام التصميم

| الرمز | القيمة | الاستخدام |
|---|---|---|
| **اللون الأساسي** | `#39ff14` — أخضر كهربائي | الأزرار، الحالات النشطة، الأسعار |
| **الخلفية** | `#0d0d0d` — أسود شبه كامل | خلفية التطبيق |
| **السطح** | `#1a1a1a` — رمادي داكن | البطاقات، النوافذ، المدخلات |
| **النص الأساسي** | `#ffffff` | العناوين، القيم |
| **النص الثانوي** | `#6b7280` — رمادي-500 | التسميات، الأوصاف |
| **النجاح** | `#39ff14` — أخضر كهربائي | التأكيدات، الحجوزات القادمة |
| **الخطأ** | `#f87171` — أحمر-400 | الأخطاء، الإلغاءات |
| **المعلومات** | `#60a5fa` — أزرق-400 | الحجوزات السابقة |
| **التحذير** | `#facc15` — أصفر-400 | لافتات offline |

---

## 📋 خريطة التطوير المستقبلي

- [ ] **Firebase Authentication** — تسجيل دخول بـ Google أو رقم الهاتف OTP
- [ ] **تكامل الدفع الفعلي** — Stripe (عالمي) أو PayTabs (منطقة MENA)
- [ ] **الإشعارات الفورية** — FCM تذكيرات الحجز قبل ساعة من الموعد
- [ ] **لوحة تحكم المشرف** — تحليلات، إدارة الحجوزات، مخططات الإيرادات
- [ ] **Google Maps الحقيقي** — استبدال خريطة SVG بـ Maps JavaScript API
- [ ] **توافر الفترات الزمنية** — حجب الفترات المحجوزة في Firestore
- [ ] **تقييمات المستخدمين** — تقييمات نجوم مكتوبة في Firestore
- [ ] **دعم PWA** — تطبيق قابل للتثبيت مع ذاكرة تخزين مؤقت offline
- [ ] **بوابة مالك الملعب** — لوحة تحكم لمديري الملاعب

---

<div align="center">

**مبني بـ ❤️ باستخدام React 19 · Firebase Firestore · Tailwind CSS 4 · TypeScript 5.9**

⚡ أخضر كهربائي. ثيم داكن. فوري. ثنائي اللغة. يعمل بدون إنترنت.

</div>

</div>
