// ─── Firebase Configuration ────────────────────────────────────────────────────
// Project: courts-booking-app-b3271
// SDK: Firebase JS SDK v9+ (modular)
//
// Mirrors Flutter's:
//   Firebase.initializeApp(options: DefaultFirebaseOptions.currentPlatform)

import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

// ── Firebase project config ────────────────────────────────────────────────────
const firebaseConfig = {
  apiKey:            "AIzaSyDuFzvZW-7YqpcbDsKti3p6FBtndtAYypc",
  authDomain:        "courts-booking-app-b3271.firebaseapp.com",
  projectId:         "courts-booking-app-b3271",
  storageBucket:     "courts-booking-app-b3271.firebasestorage.app",
  messagingSenderId: "250816299727",
  appId:             "1:250816299727:web:27ce7bce2966d9f867adba",
  measurementId:     "G-1VVT3DZ708",
};

// ── Initialize app (guard against hot-reload double init) ─────────────────────
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// ── Firestore instance (mirrors Flutter's FirebaseFirestore.instance) ──────────
export const db = getFirestore(app);

// ── Analytics (optional — only loads in browser environments) ─────────────────
isSupported().then((yes) => {
  if (yes) getAnalytics(app);
});

export default app;
