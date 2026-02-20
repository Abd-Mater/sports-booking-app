// ─── Reusable UI Components ────────────────────────────────────────────────────
// LoadingSpinner  — shown while fetching Firestore data
// Toast           — success / error feedback after booking
// SkeletonCard    — shimmer placeholder while spaces load

import { useEffect, useState } from "react";

// ══════════════════════════════════════════════════════════════════════════════
// LOADING SPINNER
// Mirrors Flutter's CircularProgressIndicator(color: Color(0xFF39FF14))
// ══════════════════════════════════════════════════════════════════════════════
interface LoadingSpinnerProps {
  message?: string;
  fullScreen?: boolean;
  size?: "sm" | "md" | "lg";
}

export function LoadingSpinner({
  message,
  fullScreen = false,
  size = "md",
}: LoadingSpinnerProps) {
  const spinnerSize = { sm: "h-6 w-6", md: "h-10 w-10", lg: "h-14 w-14" }[size];
  const borderSize  = { sm: "border-2", md: "border-[3px]", lg: "border-4" }[size];

  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Outer glow ring */}
      <div className="relative">
        <div
          className={`${spinnerSize} ${borderSize} rounded-full border-[#39ff14]/20 border-t-[#39ff14] animate-spin`}
        />
        {/* Inner pulse dot */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-1.5 w-1.5 rounded-full bg-[#39ff14] animate-pulse" />
        </div>
      </div>
      {message && (
        <p className="text-gray-400 text-sm font-medium animate-pulse">{message}</p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen bg-[#0d0d0d] flex items-center justify-center">
        {content}
      </div>
    );
  }

  return <div className="py-12 flex items-center justify-center">{content}</div>;
}

// ══════════════════════════════════════════════════════════════════════════════
// TOAST NOTIFICATION
// Mirrors Flutter's ScaffoldMessenger.of(ctx).showSnackBar(...)
// Usage: <Toast type="success" message="Booking confirmed!" visible={show} onDone={() => setShow(false)} />
// ══════════════════════════════════════════════════════════════════════════════
interface ToastProps {
  type:      "success" | "error" | "info" | "loading";
  message:   string;
  visible:   boolean;
  onDone?:   () => void;
  duration?: number; // ms — default 3000
}

export function Toast({
  type,
  message,
  visible,
  onDone,
  duration = 3500,
}: ToastProps) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (visible) {
      setShow(true);
      if (type !== "loading") {
        const t = setTimeout(() => {
          setShow(false);
          if (onDone) setTimeout(onDone, 300);
        }, duration);
        return () => clearTimeout(t);
      }
    } else {
      setShow(false);
    }
  }, [visible, type, duration, onDone]);

  const config = {
    success: {
      icon:    "✅",
      bg:      "bg-[#1a2e1a] border-[#39ff14]/30",
      text:    "text-[#39ff14]",
      glow:    "shadow-[#39ff14]/20",
    },
    error: {
      icon:    "❌",
      bg:      "bg-[#2e1a1a] border-red-500/30",
      text:    "text-red-400",
      glow:    "shadow-red-500/20",
    },
    info: {
      icon:    "ℹ️",
      bg:      "bg-[#1a1f2e] border-blue-500/30",
      text:    "text-blue-400",
      glow:    "shadow-blue-500/20",
    },
    loading: {
      icon:    "⏳",
      bg:      "bg-[#1a1a1a] border-white/10",
      text:    "text-gray-300",
      glow:    "shadow-white/5",
    },
  }[type];

  return (
    <div
      className={`fixed top-5 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-2.5rem)] max-w-sm
        transition-all duration-300 ease-out
        ${show ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none"}
      `}
    >
      <div
        className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl border shadow-lg ${config.bg} ${config.glow}`}
      >
        {/* Icon or mini spinner */}
        {type === "loading" ? (
          <div className="h-5 w-5 border-2 border-gray-600 border-t-[#39ff14] rounded-full animate-spin flex-shrink-0" />
        ) : (
          <span className="text-lg flex-shrink-0">{config.icon}</span>
        )}

        <p className={`text-sm font-semibold flex-1 ${config.text}`}>{message}</p>

        {/* Close button (non-loading) */}
        {type !== "loading" && (
          <button
            onClick={() => {
              setShow(false);
              if (onDone) setTimeout(onDone, 300);
            }}
            className="text-gray-600 hover:text-gray-400 transition-colors text-xs ml-1 flex-shrink-0"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// SKELETON CARD (Shimmer loading placeholder)
// Mirrors Flutter's Shimmer.fromColors(...)
// ══════════════════════════════════════════════════════════════════════════════
export function SkeletonCard() {
  return (
    <div className="w-full flex gap-3 bg-[#1a1a1a] border border-white/5 rounded-2xl p-3 overflow-hidden">
      {/* Thumbnail skeleton */}
      <div className="w-24 h-24 rounded-xl bg-white/5 flex-shrink-0 shimmer" />
      {/* Text skeletons */}
      <div className="flex-1 py-1 space-y-2.5">
        <div className="h-3.5 bg-white/5 rounded-full w-3/4 shimmer" />
        <div className="h-2.5 bg-white/5 rounded-full w-1/2 shimmer" />
        <div className="flex gap-2 pt-1">
          <div className="h-5 bg-white/5 rounded-full w-16 shimmer" />
          <div className="h-5 bg-white/5 rounded-full w-14 shimmer" />
        </div>
        <div className="flex justify-between pt-1">
          <div className="h-3 bg-white/5 rounded-full w-16 shimmer" />
          <div className="h-3 bg-white/5 rounded-full w-12 shimmer" />
        </div>
      </div>
    </div>
  );
}

export function SkeletonFeaturedCard() {
  return (
    <div className="flex-shrink-0 w-56 rounded-3xl overflow-hidden bg-[#1a1a1a] border border-white/5">
      <div className="h-36 bg-white/5 shimmer" />
      <div className="p-3 space-y-2">
        <div className="h-3.5 bg-white/5 rounded-full w-3/4 shimmer" />
        <div className="h-2.5 bg-white/5 rounded-full w-1/2 shimmer" />
        <div className="h-3 bg-white/5 rounded-full w-1/3 shimmer" />
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// FIREBASE CONNECTION STATUS BADGE
// ══════════════════════════════════════════════════════════════════════════════
type FirebaseStatus = "connecting" | "connected" | "offline" | "error";

interface FirebaseStatusBadgeProps {
  status: FirebaseStatus;
}

export function FirebaseStatusBadge({ status }: FirebaseStatusBadgeProps) {
  const config = {
    connecting: { dot: "bg-yellow-400 animate-pulse", text: "text-yellow-400", label: "Connecting..." },
    connected:  { dot: "bg-[#39ff14]",                text: "text-[#39ff14]",   label: "Live"          },
    offline:    { dot: "bg-gray-500",                 text: "text-gray-500",    label: "Offline"       },
    error:      { dot: "bg-red-400 animate-pulse",    text: "text-red-400",     label: "Error"         },
  }[status];

  return (
    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/8">
      <div className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
      <span className={`text-[9px] font-bold uppercase tracking-wide ${config.text}`}>
        🔥 {config.label}
      </span>
    </div>
  );
}
