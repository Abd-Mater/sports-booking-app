// ─── Controller / Provider (React Context = Flutter Provider) ─────────────────
// v4: Full Firestore integration
//   • spaces fetched from /spaces collection via getSpaces()
//   • bookings written to /bookings via handleBooking()
//   • real-time booking updates via subscribeToBookings() (onSnapshot)
//   • graceful loading / error states throughout

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from "react";
import { Space, Category, mockSpaces } from "../models/Space";
import {
  getSpaces,
  handleBooking as fsHandleBooking,
  subscribeToBookings,
  type BookingPayload,
} from "../firebase/firestoreService";

// ── Tab Navigation Type ──────────────────────────────────────────────────────
export type TabName = "home" | "bookings" | "explore" | "profile";

// ── Offline Booking Queue Item ────────────────────────────────────────────────
export interface OfflineQueueItem {
  id:        string;   // local temp ID
  spaceId:   string;
  payload:   Omit<BookingPayload, "createdAt" | "userId" | "spaceId" | "status">;
  attempts:  number;
  queuedAt:  string;   // ISO timestamp
}

// ── Booking Record (matches Firestore document shape) ────────────────────────
export interface BookingRecord {
  id:           string;
  spaceId:      string;
  spaceName_en: string;
  spaceName_ar: string;
  category:     Category;
  imageUrl:     string;
  date:         string;
  time:         string;
  duration:     number;
  totalPrice:   number;
  currency:     string;
  status:       "upcoming" | "past" | "cancelled";
  reference:    string;
}

// ── Toast State ───────────────────────────────────────────────────────────────
export interface ToastState {
  visible:  boolean;
  type:     "success" | "error" | "info" | "loading";
  message:  string;
}

// ── State interface ───────────────────────────────────────────────────────────
interface BookingState {
  // Navigation
  currentScreen:  "home" | "details" | "booking-confirm";
  activeTab:      TabName;

  // Space data
  selectedSpace:  Space | null;
  spaces:         Space[];
  filteredSpaces: Space[];
  spacesLoading:  boolean;
  spacesError:    string | null;

  // Filters
  searchQuery:    string;
  activeCategory: Category | "All";

  // Booking form
  selectedDate:      string;
  selectedTime:      string;
  bookingConfirmed:  boolean;
  bookingLoading:    boolean;
  bookingError:      string | null;

  // My Bookings (real-time)
  userBookings:       BookingRecord[];
  bookingsLoading:    boolean;
  bookingsError:      string | null;

  // Firebase status
  firebaseStatus: "connecting" | "connected" | "offline" | "error";

  // ── Feature 1: Favourites ──────────────────────────────────────────────────
  favouriteIds: Set<string>;

  // ── Feature 2: Offline booking queue ──────────────────────────────────────
  offlineQueue:  OfflineQueueItem[];
  isOnline:      boolean;

  // Global toast
  toast: ToastState;
}

// ── Actions interface ─────────────────────────────────────────────────────────
interface BookingActions {
  navigateTo:        (screen: BookingState["currentScreen"], space?: Space) => void;
  navigateBack:      () => void;
  setActiveTab:      (tab: TabName) => void;
  setSearchQuery:    (q: string) => void;
  setActiveCategory: (c: Category | "All") => void;
  setSelectedDate:   (d: string) => void;
  setSelectedTime:   (t: string) => void;
  confirmBooking:    (payload: Omit<BookingPayload, "createdAt" | "userId" | "spaceId" | "status">) => Promise<void>;
  resetBooking:      () => void;
  dismissToast:      () => void;
  refreshSpaces:     () => Promise<void>;
  // Feature 1: Favourites
  toggleFavourite:   (spaceId: string) => void;
  isFavourite:       (spaceId: string) => boolean;
  // Feature 2: Offline queue
  retryOfflineQueue: () => Promise<void>;
}

const BookingContext = createContext<(BookingState & BookingActions) | null>(null);

// ─── Helper: generate a short readable reference code ─────────────────────────
function genRef(): string {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}

// ─── Provider ─────────────────────────────────────────────────────────────────
export function BookingProvider({ children }: { children: React.ReactNode }) {
  // ── Navigation ──
  const [currentScreen, setCurrentScreen] =
    useState<BookingState["currentScreen"]>("home");
  const [activeTab, setActiveTabState] = useState<TabName>("home");

  // ── Space data ──
  const [spaces,        setSpaces]        = useState<Space[]>([]);
  const [spacesLoading, setSpacesLoading] = useState(true);
  const [spacesError,   setSpacesError]   = useState<string | null>(null);
  const [selectedSpace, setSelectedSpace] = useState<Space | null>(null);

  // ── Filters ──
  const [searchQuery,    setSearchQuery]    = useState("");
  const [activeCategory, setActiveCategory] = useState<Category | "All">("All");

  // ── Booking form ──
  const [selectedDate,     setSelectedDate]     = useState("");
  const [selectedTime,     setSelectedTime]     = useState("");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [bookingLoading,   setBookingLoading]   = useState(false);
  const [bookingError,     setBookingError]     = useState<string | null>(null);

  // ── My Bookings (real-time) ──
  const [userBookings,    setUserBookings]    = useState<BookingRecord[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(true);
  const [bookingsError,   setBookingsError]   = useState<string | null>(null);

  // ── Firebase status ──
  const [firebaseStatus, setFirebaseStatus] =
    useState<BookingState["firebaseStatus"]>("connecting");

  // ── Feature 1: Favourites (persisted to localStorage) ──────────────────────
  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem("courtbook_favourites");
      return stored ? new Set<string>(JSON.parse(stored) as string[]) : new Set<string>();
    } catch { return new Set<string>(); }
  });

  // ── Feature 2: Online status + offline booking queue ───────────────────────
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [offlineQueue, setOfflineQueue] = useState<OfflineQueueItem[]>(() => {
    try {
      const stored = localStorage.getItem("courtbook_offline_queue");
      return stored ? (JSON.parse(stored) as OfflineQueueItem[]) : [];
    } catch { return []; }
  });

  // ── Toast ──
  const [toast, setToast] = useState<ToastState>({
    visible: false,
    type:    "info",
    message: "",
  });

  // ── Unsubscribe ref (prevent memory leaks) ──
  const unsubscribeBookings = useRef<(() => void) | null>(null);

  // ── Online / Offline listeners ─────────────────────────────────────────────
  useEffect(() => {
    const handleOnline  = () => {
      setIsOnline(true);
      setFirebaseStatus("connecting");
      // Auto-retry offline queue when connection is restored
      retryOfflineQueueInternal();
    };
    const handleOffline = () => {
      setIsOnline(false);
      setFirebaseStatus("offline");
    };
    window.addEventListener("online",  handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online",  handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Persist favourites to localStorage ────────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem("courtbook_favourites", JSON.stringify([...favouriteIds]));
    } catch { /* ignore */ }
  }, [favouriteIds]);

  // ── Persist offline queue to localStorage ─────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem("courtbook_offline_queue", JSON.stringify(offlineQueue));
    } catch { /* ignore */ }
  }, [offlineQueue]);

  // ══════════════════════════════════════════════════════════════════════════
  // EFFECT 1: Fetch spaces from Firestore on mount
  // Mirrors Flutter: initState() + FutureBuilder
  // ══════════════════════════════════════════════════════════════════════════
  const fetchSpaces = useCallback(async () => {
    setSpacesLoading(true);
    setSpacesError(null);
    try {
      const fetched = await getSpaces();
      setSpaces(fetched.length > 0 ? fetched : mockSpaces);
      setFirebaseStatus("connected");
    } catch (err) {
      console.error("fetchSpaces error:", err);
      setSpacesError("Failed to load spaces. Using local data.");
      setSpaces(mockSpaces); // graceful fallback
      setFirebaseStatus("error");
    } finally {
      setSpacesLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSpaces();
  }, [fetchSpaces]);

  // ══════════════════════════════════════════════════════════════════════════
  // EFFECT 2: Subscribe to /bookings with real-time onSnapshot
  // Mirrors Flutter: StreamBuilder<QuerySnapshot>(stream: bookingsStream)
  // ══════════════════════════════════════════════════════════════════════════
  useEffect(() => {
    setBookingsLoading(true);

    try {
      const unsub = subscribeToBookings(
        (bookings) => {
          setUserBookings(bookings);
          setBookingsLoading(false);
          setBookingsError(null);
          setFirebaseStatus("connected");
        },
        (err) => {
          console.error("Bookings snapshot error:", err);
          setBookingsError("Unable to load bookings in real-time.");
          setBookingsLoading(false);
          setFirebaseStatus("offline");
        }
      );
      unsubscribeBookings.current = unsub;
    } catch (err) {
      console.error("subscribeToBookings failed:", err);
      setBookingsLoading(false);
      setFirebaseStatus("error");
    }

    // Cleanup: unsubscribe on unmount (like dispose() in Flutter)
    return () => {
      if (unsubscribeBookings.current) {
        unsubscribeBookings.current();
      }
    };
  }, []);

  // ── Filtered spaces (derived state) ───────────────────────────────────────
  const filteredSpaces = spaces.filter((s) => {
    const matchesCategory =
      activeCategory === "All" || s.category === activeCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      q === "" ||
      s.name_en.toLowerCase().includes(q) ||
      s.name_ar.includes(searchQuery) ||
      s.location_en.toLowerCase().includes(q) ||
      s.location_ar.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  // ══════════════════════════════════════════════════════════════════════════
  // ACTIONS
  // ══════════════════════════════════════════════════════════════════════════

  const navigateTo = useCallback(
    (screen: BookingState["currentScreen"], space?: Space) => {
      if (space) setSelectedSpace(space);
      setBookingConfirmed(false);
      setBookingError(null);
      setSelectedDate("");
      setSelectedTime("");
      setCurrentScreen(screen);
    },
    []
  );

  const navigateBack = useCallback(() => {
    setCurrentScreen((prev) =>
      prev === "booking-confirm" ? "details" : "home"
    );
  }, []);

  const handleSetActiveTab = useCallback((tab: TabName) => {
    setActiveTabState(tab);
    if (tab === "home") setCurrentScreen("home");
  }, []);

  /**
   * confirmBooking(payload)
   * Calls handleBooking() → writes to Firestore /bookings
   * Shows loading toast → success toast on completion
   *
   * Mirrors Flutter:
   *   final id = await BookingRepository().addBooking(payload);
   *   ScaffoldMessenger.of(ctx).showSnackBar(SnackBar(content: Text("Booking Confirmed!")));
   */
  const confirmBooking = useCallback(
    async (
      payload: Omit<BookingPayload, "createdAt" | "userId" | "spaceId" | "status">
    ) => {
      if (!selectedSpace) return;

      setBookingLoading(true);
      setBookingError(null);

      const reference = payload.reference || genRef();

      // ── Offline: queue locally instead of failing ────────────────────────
      if (!navigator.onLine) {
        const queueItem: OfflineQueueItem = {
          id:       `offline_${Date.now()}`,
          spaceId:  selectedSpace.id,
          payload:  { ...payload, reference },
          attempts: 0,
          queuedAt: new Date().toISOString(),
        };
        setOfflineQueue((q) => [...q, queueItem]);
        setBookingConfirmed(true);
        setBookingLoading(false);
        setToast({
          visible: true,
          type:    "info",
          message: `📶 Offline — booking #${reference} queued. Will sync when online.`,
        });
        return;
      }

      // ── Online: write directly to Firestore ──────────────────────────────
      setToast({ visible: true, type: "loading", message: "Saving your booking to Firestore..." });

      try {
        await fsHandleBooking(selectedSpace.id, { ...payload, reference });

        setBookingConfirmed(true);
        setBookingLoading(false);
        setToast({
          visible: true,
          type:    "success",
          message: `🎉 Booking confirmed! Ref: #${reference}`,
        });
      } catch (err) {
        console.error("confirmBooking error:", err);

        // ── Network error mid-request: also queue it ─────────────────────
        const isNetworkError =
          err instanceof Error &&
          (err.message.includes("network") ||
           err.message.includes("offline") ||
           err.message.includes("unavailable") ||
           err.message.includes("Failed to fetch"));

        if (isNetworkError) {
          const queueItem: OfflineQueueItem = {
            id:       `offline_${Date.now()}`,
            spaceId:  selectedSpace.id,
            payload:  { ...payload, reference },
            attempts: 1,
            queuedAt: new Date().toISOString(),
          };
          setOfflineQueue((q) => [...q, queueItem]);
          setBookingConfirmed(true);
          setBookingLoading(false);
          setToast({
            visible: true,
            type:    "info",
            message: `📶 Connection lost — booking #${reference} saved offline. Will retry when online.`,
          });
        } else {
          // Other errors (permission denied, validation, etc.)
          const msg = err instanceof Error ? err.message : "Booking failed. Please try again.";
          setBookingError(msg);
          setBookingLoading(false);
          setToast({ visible: true, type: "error", message: `❌ ${msg}` });
        }
      }
    },
    [selectedSpace]
  );

  const resetBooking = useCallback(() => {
    setBookingConfirmed(false);
    setBookingError(null);
    setSelectedDate("");
    setSelectedTime("");
    setCurrentScreen("home");
    setSelectedSpace(null);
    setActiveTabState("home");
  }, []);

  const dismissToast = useCallback(() => {
    setToast((prev) => ({ ...prev, visible: false }));
  }, []);

  const refreshSpaces = useCallback(async () => {
    await fetchSpaces();
  }, [fetchSpaces]);

  // ── Feature 1: Toggle Favourite ────────────────────────────────────────────
  const toggleFavourite = useCallback((spaceId: string) => {
    setFavouriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(spaceId)) {
        next.delete(spaceId);
        setToast({ visible: true, type: "info",    message: "Removed from favourites" });
      } else {
        next.add(spaceId);
        setToast({ visible: true, type: "success", message: "❤️ Added to favourites!" });
      }
      return next;
    });
  }, []);

  const isFavourite = useCallback(
    (spaceId: string) => favouriteIds.has(spaceId),
    [favouriteIds]
  );

  // ── Feature 2: Retry offline queue (internal + exported) ──────────────────
  const retryOfflineQueueInternal = async () => {
    setOfflineQueue((queue) => {
      if (queue.length === 0) return queue;
      // Attempt each item silently
      queue.forEach(async (item) => {
        try {
          await fsHandleBooking(item.spaceId, item.payload);
          setOfflineQueue((q) => q.filter((i) => i.id !== item.id));
          setToast({ visible: true, type: "success", message: `✅ Queued booking #${item.payload.reference} synced!` });
        } catch { /* still offline */ }
      });
      return queue;
    });
  };

  const retryOfflineQueue = useCallback(async () => {
    await retryOfflineQueueInternal();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Provide context ───────────────────────────────────────────────────────
  return (
    <BookingContext.Provider
      value={{
        // Navigation
        currentScreen,
        activeTab,
        navigateTo,
        navigateBack,
        setActiveTab: handleSetActiveTab,

        // Space data
        selectedSpace,
        spaces,
        filteredSpaces,
        spacesLoading,
        spacesError,
        refreshSpaces,

        // Filters
        searchQuery,
        setSearchQuery,
        activeCategory,
        setActiveCategory,

        // Booking form
        selectedDate,
        setSelectedDate,
        selectedTime,
        setSelectedTime,
        bookingConfirmed,
        bookingLoading,
        bookingError,
        confirmBooking,
        resetBooking,

        // My Bookings
        userBookings,
        bookingsLoading,
        bookingsError,

        // Firebase
        firebaseStatus,

        // Feature 1: Favourites
        favouriteIds,
        toggleFavourite,
        isFavourite,

        // Feature 2: Offline queue
        offlineQueue,
        isOnline,
        retryOfflineQueue,

        // Toast
        toast,
        dismissToast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be inside BookingProvider");
  return ctx;
}
