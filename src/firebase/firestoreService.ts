// ─── Firestore Service Layer ───────────────────────────────────────────────────
// Mirrors Flutter's Repository pattern:
//   class SpaceRepository { Future<List<Space>> getSpaces() {...} }
//   class BookingRepository { Future<void> addBooking(...) {...} }
//
// Collections:
//   /spaces    — court & coworking space documents
//   /bookings  — booking documents (user-submitted)

import {
  collection,
  getDocs,
  addDoc,
  onSnapshot,
  serverTimestamp,
  query,
  orderBy,
  Timestamp,
  type Unsubscribe,
  type QuerySnapshot,
  type DocumentData,
  setDoc,
  doc,
} from "firebase/firestore";
import { db } from "./config";
import { Space, mockSpaces, type Category } from "../models/Space";
import { type BookingRecord } from "../controllers/BookingProvider";

// ─── Collection References ─────────────────────────────────────────────────────
export const spacesCol   = collection(db, "spaces");
export const bookingsCol = collection(db, "bookings");

// ══════════════════════════════════════════════════════════════════════════════
// SPACES
// ══════════════════════════════════════════════════════════════════════════════

/**
 * getSpaces()
 * Fetches all court/space documents from Firestore.
 * Falls back to local mockSpaces if Firestore is empty (first run).
 *
 * Mirrors Flutter:
 *   Future<List<Space>> getSpaces() async {
 *     final snap = await FirebaseFirestore.instance.collection('spaces').get();
 *     return snap.docs.map((d) => Space.fromMap(d.data())).toList();
 *   }
 */
export async function getSpaces(): Promise<Space[]> {
  try {
    const snap = await getDocs(spacesCol);

    if (snap.empty) {
      // ── First run: seed the collection with mock data ─────────────────────
      console.info("[Firestore] 'spaces' collection is empty — seeding with mock data...");
      await seedSpaces();
      return mockSpaces;
    }

    return snap.docs.map((d) => firestoreDocToSpace(d.id, d.data()));
  } catch (err) {
    console.error("[Firestore] getSpaces() failed — using local fallback:", err);
    return mockSpaces; // graceful offline fallback
  }
}

/** Map Firestore document → Space model */
function firestoreDocToSpace(id: string, data: DocumentData): Space {
  return {
    id,
    name_en:        data.name_en       ?? "",
    name_ar:        data.name_ar       ?? "",
    category:       (data.category     ?? "Football") as Category,
    location_en:    data.location_en   ?? "",
    location_ar:    data.location_ar   ?? "",
    rating:         data.rating        ?? 0,
    reviewCount:    data.reviewCount   ?? 0,
    pricePerHour:   data.pricePerHour  ?? 0,
    currency:       data.currency      ?? "$",
    imageUrl:       data.imageUrl      ?? "",
    description_en: data.description_en ?? "",
    description_ar: data.description_ar ?? "",
    facilities:     data.facilities    ?? [],
    tags_en:        data.tags_en       ?? [],
    tags_ar:        data.tags_ar       ?? [],
  };
}

/**
 * seedSpaces()
 * Writes all 6 mockSpaces to Firestore using their existing IDs.
 * Called automatically on first run if the collection is empty.
 *
 * Mirrors Flutter:
 *   batch.set(ref, space.toMap());
 */
export async function seedSpaces(): Promise<void> {
  const writes = mockSpaces.map((space) => {
    // Use deterministic doc IDs (same as mock IDs "1"–"6")
    const ref = doc(spacesCol, space.id);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: _id, ...data } = space; // strip local `id` field — Firestore uses doc ID
    return setDoc(ref, { ...data, createdAt: serverTimestamp() });
  });
  await Promise.all(writes);
  console.info("[Firestore] Seeded 6 spaces successfully ✅");
}

// ══════════════════════════════════════════════════════════════════════════════
// BOOKINGS
// ══════════════════════════════════════════════════════════════════════════════

/** Shape of a booking document written to Firestore */
export interface BookingPayload {
  spaceId:       string;
  spaceName_en:  string;
  spaceName_ar:  string;
  category:      Category;
  imageUrl:      string;
  date:          string;   // ISO "YYYY-MM-DD"
  time:          string;   // "HH:MM"
  duration:      number;   // hours
  totalPrice:    number;
  currency:      string;
  status:        "upcoming" | "past" | "cancelled";
  reference:     string;
  userId:        string;   // placeholder (no auth yet)
  createdAt?:    unknown;  // serverTimestamp()
}

/**
 * handleBooking(spaceId, bookingDetails)
 * Adds a new document to the /bookings Firestore collection.
 * Returns the generated booking reference code.
 *
 * Mirrors Flutter:
 *   Future<String> addBooking(BookingPayload payload) async {
 *     final ref = await FirebaseFirestore.instance.collection('bookings').add(payload.toMap());
 *     return ref.id;
 *   }
 */
export async function handleBooking(
  spaceId: string,
  bookingDetails: Omit<BookingPayload, "createdAt" | "userId" | "spaceId" | "status">
): Promise<{ success: boolean; docId: string; reference: string }> {
  try {
    const payload: BookingPayload = {
      ...bookingDetails,
      spaceId,
      userId:    "guest_user",          // will be replaced with real auth UID later
      status:    "upcoming",
      createdAt: serverTimestamp(),
    };

    const docRef = await addDoc(bookingsCol, payload);

    console.info(`[Firestore] Booking created: ${docRef.id} ✅`);
    return { success: true, docId: docRef.id, reference: bookingDetails.reference };
  } catch (err) {
    console.error("[Firestore] handleBooking() failed:", err);
    throw err; // re-throw so the UI can show an error state
  }
}

/**
 * subscribeToBookings(callback)
 * Real-time listener on /bookings collection using onSnapshot.
 * Returns an unsubscribe function (call on component unmount).
 *
 * Mirrors Flutter:
 *   StreamBuilder<QuerySnapshot>(
 *     stream: FirebaseFirestore.instance.collection('bookings').snapshots(),
 *     builder: (ctx, snap) { ... }
 *   )
 */
export function subscribeToBookings(
  onData: (bookings: BookingRecord[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const q = query(bookingsCol, orderBy("createdAt", "desc"));

  const unsubscribe = onSnapshot(
    q,
    (snap: QuerySnapshot<DocumentData>) => {
      const bookings: BookingRecord[] = snap.docs.map((d) => {
        const data = d.data();
        return {
          id:           d.id,
          spaceId:      data.spaceId      ?? "",
          spaceName_en: data.spaceName_en ?? "",
          spaceName_ar: data.spaceName_ar ?? "",
          category:     (data.category    ?? "Football") as Category,
          imageUrl:     data.imageUrl     ?? "",
          date:         data.date         ?? "",
          time:         data.time         ?? "",
          duration:     data.duration     ?? 1,
          totalPrice:   data.totalPrice   ?? 0,
          currency:     data.currency     ?? "$",
          status:       (data.status      ?? "upcoming") as BookingRecord["status"],
          reference:    data.reference    ?? "",
        };
      });
      onData(bookings);
    },
    (err) => {
      console.error("[Firestore] subscribeToBookings() error:", err);
      if (onError) onError(err);
    }
  );

  return unsubscribe;
}

/**
 * subscribeToSpaces(callback)
 * Real-time listener on /spaces — useful for live availability updates.
 */
export function subscribeToSpaces(
  onData: (spaces: Space[]) => void,
  onError?: (err: Error) => void
): Unsubscribe {
  const unsubscribe = onSnapshot(
    spacesCol,
    (snap: QuerySnapshot<DocumentData>) => {
      if (snap.empty) {
        // Seed on first real-time snapshot
        seedSpaces().then(() => onData(mockSpaces));
        return;
      }
      onData(snap.docs.map((d) => firestoreDocToSpace(d.id, d.data())));
    },
    (err) => {
      console.error("[Firestore] subscribeToSpaces() error:", err);
      if (onError) onError(err);
    }
  );
  return unsubscribe;
}

/**
 * formatTimestamp(ts)
 * Converts a Firestore Timestamp to a JS Date string.
 */
export function formatTimestamp(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString();
  }
  return "";
}
