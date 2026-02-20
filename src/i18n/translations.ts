// ─── Translation Map ───────────────────────────────────────────────────────────
// Mirrors Flutter's AppLocalizations / ARB files
// Structure: translations[key][lang]

export type Lang = "en" | "ar";

export const translations: Record<string, Record<Lang, string>> = {
  // ── App General ──
  appName:          { en: "CourtBook", ar: "كورت بوك" },
  switchLang:       { en: "عربي", ar: "English" },

  // ── Home Screen ──
  greeting:         { en: "Good Morning 👋", ar: "صباح الخير 👋" },
  findYour:         { en: "Find Your", ar: "ابحث عن" },
  space:            { en: "Space", ar: "مكانك" },
  searchPlaceholder:{ en: "Search courts, offices, padel...", ar: "ابحث عن ملاعب، مكاتب، بادل..." },
  featuredSpaces:   { en: "Featured Spaces", ar: "أماكن مميزة" },
  courts:           { en: "Courts", ar: "ملاعب" },
  found:            { en: "found", ar: "متاح" },
  viewAll:          { en: "View All →", ar: "→ عرض الكل" },
  nearbyYou:        { en: "Nearby You", ar: "بالقرب منك" },
  mapView:          { en: "Map View →", ar: "→ عرض الخريطة" },
  noSpacesFound:    { en: "No spaces found", ar: "لا توجد أماكن" },
  tryDifferent:     { en: "Try a different search or category", ar: "جرّب بحثاً أو فئة مختلفة" },
  resetFilters:     { en: "Reset Filters", ar: "إعادة تعيين" },

  // ── Categories ──
  all:              { en: "All", ar: "الكل" },
  football:         { en: "Football", ar: "كرة قدم" },
  padel:            { en: "Padel", ar: "بادل" },
  office:           { en: "Office", ar: "مكتب" },

  // ── Bottom Nav ──
  navHome:          { en: "Home", ar: "الرئيسية" },
  navBookings:      { en: "Bookings", ar: "حجوزاتي" },
  navExplore:       { en: "Explore", ar: "استكشاف" },
  navProfile:       { en: "Profile", ar: "حسابي" },

  // ── Space Card ──
  perHour:          { en: "/hr", ar: "/س" },
  reviews:          { en: "reviews", ar: "تقييم" },

  // ── Details Screen ──
  aboutSpace:       { en: "About This Space", ar: "عن هذا المكان" },
  facilities:       { en: "Facilities & Amenities", ar: "المرافق والخدمات" },
  reviewsTitle:     { en: "Reviews", ar: "التقييمات" },
  seeAll:           { en: "See All", ar: "عرض الكل" },
  pricePerHour:     { en: "Price per hour", ar: "السعر لكل ساعة" },
  bookNow:          { en: "Book Now →", ar: "→ احجز الآن" },

  // ── Booking Screen ──
  bookASlot:        { en: "Book a Slot", ar: "احجز موعداً" },
  selectDate:       { en: "Select Date", ar: "اختر التاريخ" },
  selectTime:       { en: "Select Start Time", ar: "اختر وقت البدء" },
  duration:         { en: "Duration", ar: "المدة" },
  numPlayers:       { en: "Number of Players", ar: "عدد اللاعبين" },
  priceBreakdown:   { en: "Price Breakdown", ar: "تفاصيل السعر" },
  serviceFee:       { en: "Service Fee", ar: "رسوم الخدمة" },
  total:            { en: "Total", ar: "الإجمالي" },
  confirmBooking:   { en: "Confirm Booking", ar: "تأكيد الحجز" },
  selectDateFirst:  { en: "Please select a date and time slot first.", ar: "يرجى اختيار تاريخ ووقت أولاً." },
  today:            { en: "Today", ar: "اليوم" },

  // Duration labels
  dur1hr:           { en: "1 hr", ar: "ساعة" },
  dur2hrs:          { en: "2 hrs", ar: "ساعتان" },
  dur3hrs:          { en: "3 hrs", ar: "3 ساعات" },
  dur4hrs:          { en: "4 hrs", ar: "4 ساعات" },

  // ── Confirmation Screen ──
  bookingConfirmed: { en: "Booking Confirmed!", ar: "تم تأكيد الحجز!" },
  slotReserved:     { en: "Your slot at", ar: "تم حجز موعدك في" },
  slotReserved2:    { en: "has been successfully reserved.", ar: "بنجاح." },
  bookingRef:       { en: "Booking Reference", ar: "رقم الحجز" },
  status:           { en: "Status", ar: "الحالة" },
  confirmed:        { en: "✅ Confirmed", ar: "✅ مؤكد" },
  payment:          { en: "Payment", ar: "الدفع" },
  pending:          { en: "Pending", ar: "قيد الانتظار" },
  cancellation:     { en: "Cancellation", ar: "الإلغاء" },
  freeWithin:       { en: "Free within 2h", ar: "مجاني خلال ساعتين" },
  backToHome:       { en: "Back to Home", ar: "العودة للرئيسية" },
  viewMyBookings:   { en: "View My Bookings", ar: "عرض حجوزاتي" },

  // ── My Bookings Screen ──
  myBookings:       { en: "My Bookings", ar: "حجوزاتي" },
  upcoming:         { en: "Upcoming", ar: "القادمة" },
  past:             { en: "Past", ar: "السابقة" },
  cancelled:        { en: "Cancelled", ar: "الملغاة" },
  noUpcoming:       { en: "No upcoming bookings", ar: "لا توجد حجوزات قادمة" },
  noPast:           { en: "No past bookings", ar: "لا توجد حجوزات سابقة" },
  bookingDate:      { en: "Date", ar: "التاريخ" },
  bookingTime:      { en: "Time", ar: "الوقت" },
  bookingDuration:  { en: "Duration", ar: "المدة" },
  bookingTotal:     { en: "Total Paid", ar: "المبلغ المدفوع" },
  bookingStatus:    { en: "Status", ar: "الحالة" },
  cancelBooking:    { en: "Cancel", ar: "إلغاء" },
  rebookBtn:        { en: "Rebook", ar: "احجز مجدداً" },
  viewDetails:      { en: "View Details", ar: "عرض التفاصيل" },
  ref:              { en: "Ref", ar: "رقم" },
  hour:             { en: "hr", ar: "س" },
  hours:            { en: "hrs", ar: "ساعات" },
  statusUpcoming:   { en: "✅ Upcoming", ar: "✅ قادم" },
  statusPast:       { en: "✔ Completed", ar: "✔ مكتمل" },
  statusCancelled:  { en: "✕ Cancelled", ar: "✕ ملغي" },
  bookNowCta:       { en: "Book a New Space", ar: "احجز مكاناً جديداً" },

  // ── Explore Screen ──
  exploreTitle:     { en: "Explore Courts", ar: "استكشاف الملاعب" },
  exploreSubtitle:  { en: "Find courts near you", ar: "ابحث عن ملاعب بالقرب منك" },
  mapPlaceholder:   { en: "Interactive Map", ar: "خريطة تفاعلية" },
  nearbySpaces:     { en: "Nearby Spaces", ar: "أماكن قريبة" },
  kmAway:           { en: "km away", ar: "كم" },
  openNow:          { en: "Open Now", ar: "مفتوح الآن" },
  closingSoon:      { en: "Closing Soon", ar: "يغلق قريباً" },
  filterAll:        { en: "All Types", ar: "جميع الأنواع" },
  sortBy:           { en: "Sort by", ar: "ترتيب حسب" },
  distance:         { en: "Distance", ar: "المسافة" },
  rating:           { en: "Rating", ar: "التقييم" },
  price:            { en: "Price", ar: "السعر" },

  // ── Profile Screen ──
  profileTitle:     { en: "My Profile", ar: "حسابي" },
  editProfile:      { en: "Edit Profile", ar: "تعديل الملف" },
  memberSince:      { en: "Member since", ar: "عضو منذ" },
  totalBookings:    { en: "Total Bookings", ar: "إجمالي الحجوزات" },
  favourites:       { en: "Favourites", ar: "المفضلة" },
  loyaltyPoints:    { en: "Loyalty Points", ar: "نقاط الولاء" },
  settingsSection:  { en: "Settings", ar: "الإعدادات" },
  notifications:    { en: "Notifications", ar: "الإشعارات" },
  language:         { en: "Language", ar: "اللغة" },
  paymentMethods:   { en: "Payment Methods", ar: "طرق الدفع" },
  helpSupport:      { en: "Help & Support", ar: "المساعدة والدعم" },
  privacyPolicy:    { en: "Privacy Policy", ar: "سياسة الخصوصية" },
  logout:           { en: "Log Out", ar: "تسجيل الخروج" },
  logoutConfirm:    { en: "Are you sure you want to log out?", ar: "هل تريد تسجيل الخروج؟" },
  version:          { en: "Version 1.0.0", ar: "الإصدار 1.0.0" },
  english:          { en: "English", ar: "الإنجليزية" },
  arabic:           { en: "Arabic", ar: "العربية" },

  // ── Day Names (short) ──
  daySun:  { en: "Sun", ar: "أحد" },
  dayMon:  { en: "Mon", ar: "اثن" },
  dayTue:  { en: "Tue", ar: "ثلا" },
  dayWed:  { en: "Wed", ar: "أرب" },
  dayThu:  { en: "Thu", ar: "خمي" },
  dayFri:  { en: "Fri", ar: "جمع" },
  daySat:  { en: "Sat", ar: "سبت" },

  // ── Month Names ──
  monthJan: { en: "Jan", ar: "يناير" },
  monthFeb: { en: "Feb", ar: "فبراير" },
  monthMar: { en: "Mar", ar: "مارس" },
  monthApr: { en: "Apr", ar: "أبريل" },
  monthMay: { en: "May", ar: "مايو" },
  monthJun: { en: "Jun", ar: "يونيو" },
  monthJul: { en: "Jul", ar: "يوليو" },
  monthAug: { en: "Aug", ar: "أغسطس" },
  monthSep: { en: "Sep", ar: "سبتمبر" },
  monthOct: { en: "Oct", ar: "أكتوبر" },
  monthNov: { en: "Nov", ar: "نوفمبر" },
  monthDec: { en: "Dec", ar: "ديسمبر" },
};

/** Quick lookup helper — t("bookNow", lang) */
export function t(key: string, lang: Lang): string {
  return translations[key]?.[lang] ?? key;
}
