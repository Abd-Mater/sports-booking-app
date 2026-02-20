// ─── Reusable Space Card (List style) — Bilingual v2 ─────────────────────────
import { Space, spaceName, spaceLocation, facilityLabel } from "../models/Space";
import { useLanguage } from "../controllers/LanguageProvider";
import { useBooking } from "../controllers/BookingProvider";

interface SpaceCardProps {
  space: Space;
  onPress: () => void;
}

export function SpaceCard({ space, onPress }: SpaceCardProps) {
  const { lang, isRTL } = useLanguage();
  const { toggleFavourite, isFavourite } = useBooking();
  const fav = isFavourite(space.id);

  return (
    <button
      onClick={onPress}
      className="w-full flex gap-3 bg-[#1a1a1a] border border-white/5 rounded-2xl p-3 hover:border-[#39ff14]/25 transition-all duration-300 hover:shadow-md hover:shadow-[#39ff14]/5 text-left group"
      style={{ direction: isRTL ? "rtl" : "ltr" }}
    >
      {/* Thumbnail */}
      <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={space.imageUrl}
          alt={spaceName(space, lang)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span
          className="absolute bottom-1.5 bg-[#39ff14] text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full uppercase"
          style={{ [isRTL ? "right" : "left"]: "6px" }}
        >
          {space.category}
        </span>
        {/* ❤️ Favourite button */}
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavourite(space.id); }}
          className="absolute top-1.5 right-1.5 h-6 w-6 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-xs transition-transform active:scale-75 hover:scale-110"
          title={fav ? "Remove from favourites" : "Add to favourites"}
        >
          {fav ? "❤️" : "🤍"}
        </button>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 py-0.5" style={{ textAlign: isRTL ? "right" : "left" }}>
        <p className="text-white font-bold text-sm leading-tight line-clamp-1 group-hover:text-[#39ff14] transition-colors">
          {spaceName(space, lang)}
        </p>
        <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">
          📍 {spaceLocation(space, lang)}
        </p>

        {/* Facilities preview */}
        <div className="flex gap-1.5 mt-2 flex-wrap">
          {space.facilities.slice(0, 3).map((f) => (
            <span
              key={f.label_en}
              className="flex items-center gap-0.5 text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-full"
            >
              {f.icon} {facilityLabel(f, lang)}
            </span>
          ))}
        </div>

        {/* Rating + Price */}
        <div className="flex items-center justify-between mt-2.5">
          <div className="flex items-center gap-1">
            <span className="text-[#39ff14] text-xs">★</span>
            <span className="text-white text-xs font-semibold">{space.rating}</span>
            <span className="text-gray-600 text-xs">({space.reviewCount})</span>
          </div>
          <p className="text-[#39ff14] font-extrabold text-sm">
            {space.currency}{space.pricePerHour}
            <span className="text-gray-500 font-normal text-[10px]">
              {lang === "ar" ? "/س" : "/hr"}
            </span>
          </p>
        </div>
      </div>

      {/* Chevron — flips in RTL */}
      <div className="flex items-center self-center text-gray-600 group-hover:text-[#39ff14] transition-colors text-sm">
        {isRTL ? "‹" : "›"}
      </div>
    </button>
  );
}
