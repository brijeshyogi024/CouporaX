export interface Coupon {
  id: string;
  companySlug: string;
  companyName: string;
  title: string;
  description: string;
  code: string | null;
  discount: string;
  isExclusive: boolean;
  isVerified: boolean;
  isNewUser?: boolean;
  validTill: string;
  category: string;
  image: string;
  dealUrl: string;
  tag: "New" | "Verified" | "Trending" | "Limited Time";
  terms: string[];
}

const categoryQueryMap: Record<string, string[]> = {
  flights: ["airplane", "flight", "airport", "sky"],
  international: ["airport", "airplane", "flight", "sky"],
  hotels: ["hotel", "resort", "luxury room"],
  bus: ["bus", "highway"],
  trains: ["train", "railway"],
  packages: ["beach", "travel", "vacation", "island"],
  cabs: ["travel", "highway", "airport"],
  cars: ["travel", "highway", "vacation"],
  cashback: ["shopping", "payment", "travel"],
  activities: ["travel", "vacation", "beach"],
  cruises: ["vacation", "island", "travel"],
  visa: ["travel", "airport", "flight"],
  fallback: ["travel", "vacation", "sky", "island"],
};

const queryKeyFor = (category: string, title: string) => {
  const value = `${category} ${title}`.toLowerCase();
  if (value.includes("cashback") || value.includes("wallet") || value.includes("payment")) return "cashback";
  if (value.includes("intl") || value.includes("international")) return "international";
  if (value.includes("flight") || value.includes("air")) return "flights";
  if (value.includes("hotel") || value.includes("stay") || value.includes("resort")) return "hotels";
  if (value.includes("bus")) return "bus";
  if (value.includes("train") || value.includes("rail")) return "trains";
  if (value.includes("package") || value.includes("holiday") || value.includes("vacation")) return "packages";
  if (value.includes("cab") || value.includes("taxi")) return "cabs";
  if (value.includes("car")) return "cars";
  if (value.includes("activit") || value.includes("tour") || value.includes("restaurant")) return "activities";
  if (value.includes("cruise")) return "cruises";
  if (value.includes("visa")) return "visa";
  return "fallback";
};

const buildCouponKeyword = (category: string, title: string, uniqueNumber: number, variant = 0) => {
  const queryKey = queryKeyFor(category, title);
  const queries = categoryQueryMap[queryKey] ?? categoryQueryMap.fallback;
  return queries[(uniqueNumber + variant) % queries.length];
};

const buildUnsplashCouponUrl = (keyword: string, uniqueNumber: number) =>
  `https://source.unsplash.com/400x300/?${encodeURIComponent(keyword)}&t=${uniqueNumber}`;

export const getCouponImageUrl = (category: string, title: string, uniqueNumber: number) =>
  buildUnsplashCouponUrl(buildCouponKeyword(category, title, uniqueNumber), uniqueNumber);

export const getCouponFallbackImageUrl = (category: string, title: string, uniqueNumber: number) =>
  buildUnsplashCouponUrl(buildCouponKeyword(category, title, uniqueNumber, 1), uniqueNumber + 1000);

const getCouponTag = (seed: Seed): Coupon["tag"] => {
  if (seed.isNewUser) return "New";
  if (seed.isExclusive) return "Trending";
  if (/today|weekend|last minute|limited/i.test(`${seed.title} ${seed.description}`)) return "Limited Time";
  return "Verified";
};

// Expiry helpers — auto-mark stale coupons
export const isExpired = (validTill: string): boolean => {
  if (!validTill || /ongoing/i.test(validTill)) return false;
  const d = new Date(validTill);
  if (isNaN(d.getTime())) return false;
  return d.getTime() < Date.now();
};

export const daysUntilExpiry = (validTill: string): number | null => {
  if (!validTill || /ongoing/i.test(validTill)) return null;
  const d = new Date(validTill);
  if (isNaN(d.getTime())) return null;
  return Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
};

type Seed = Omit<Coupon, "id" | "image" | "dealUrl" | "companyName" | "tag"> & { companyName: string; dealUrl: string };

const seeds: Seed[] = [
  // ========== MakeMyTrip — 12 coupons ==========
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Domestic Flight Bookings", description: "Save on domestic flights across all major Indian airlines.", code: "MMTFLY", discount: "Up To ₹1200 OFF", isExclusive: true, isVerified: true, validTill: "May 31, 2026", category: "Flights", terms: ["Valid on domestic flights only", "Min booking ₹3000", "One use per customer"], dealUrl: "https://www.makemytrip.com/flights/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Hotel Booking Discount", description: "Enjoy savings on hotel stays across India and internationally.", code: "MMTHOTEL", discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Jun 15, 2026", category: "Hotels", terms: ["Valid on select hotels", "Min booking ₹2000"], dealUrl: "https://www.makemytrip.com/hotels/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "International Flight Deals", description: "Explore international destinations with amazing discounts.", code: "MMTINTL", discount: "Up To ₹5000 OFF", isExclusive: true, isVerified: true, isNewUser: true, validTill: "Aug 15, 2026", category: "International Flights", terms: ["International routes only", "Min booking ₹15000"], dealUrl: "https://www.makemytrip.com/international-flights/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Holiday Package Sale", description: "Discounts on curated holiday packages worldwide.", code: "MMTHOLI", discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Jul 30, 2026", category: "Packages", terms: ["Select destinations", "Min 3-night stay"], dealUrl: "https://www.makemytrip.com/holidays-india/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Bus Ticket Offer", description: "Discounts on bus ticket bookings across India.", code: "MMTBUS", discount: "Flat ₹150 OFF", isExclusive: false, isVerified: true, validTill: "May 25, 2026", category: "Bus", terms: ["Min booking ₹500"], dealUrl: "https://www.makemytrip.com/bus-tickets/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Train Ticket Cashback", description: "Get cashback on train ticket bookings.", code: "MMTTRAIN", discount: "Up To ₹100 Cashback", isExclusive: false, isVerified: true, validTill: "Jun 20, 2026", category: "Trains", terms: ["UPI payments only"], dealUrl: "https://www.makemytrip.com/railways/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Goa Weekend Getaway", description: "Special Goa weekend packages with hotel + flight.", code: "MMTGOA", discount: "Flat ₹2500 OFF", isExclusive: true, isVerified: true, validTill: "Jul 15, 2026", category: "Packages", terms: ["Goa packages only", "Weekend stays"], dealUrl: "https://www.makemytrip.com/holidays-india/holidays/goa-tourism.html" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "First Booking Discount", description: "Welcome offer for new MakeMyTrip users.", code: "MMTNEW", discount: "Flat ₹500 OFF", isExclusive: false, isVerified: true, isNewUser: true, validTill: "Dec 31, 2026", category: "Flights", terms: ["New users only", "Min booking ₹2500"], dealUrl: "https://www.makemytrip.com/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Premium Hotel Stays", description: "Luxury hotel bookings at unbeatable prices.", code: "MMTLUX", discount: "Up To 35% OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Hotels", terms: ["5-star properties only"], dealUrl: "https://www.makemytrip.com/hotels/luxury-hotels.html" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Cab Booking Deal", description: "Book outstation and airport cabs at discounted rates.", code: "MMTCAB", discount: "Up To ₹300 OFF", isExclusive: false, isVerified: true, validTill: "Jun 10, 2026", category: "Cabs", terms: ["Outstation cabs", "Min ₹1500"], dealUrl: "https://www.makemytrip.com/cabs/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Visa Service Discount", description: "Get assistance and discount on visa applications.", code: "MMTVISA", discount: "Flat ₹500 OFF", isExclusive: false, isVerified: true, validTill: "Sep 30, 2026", category: "Visa", terms: ["Per applicant"], dealUrl: "https://www.makemytrip.com/visa/" },
  { companySlug: "makemytrip", companyName: "MakeMyTrip", title: "Honeymoon Specials", description: "Romantic honeymoon packages with extra savings.", code: null, discount: "Up To 25% OFF", isExclusive: true, isVerified: true, validTill: "Oct 31, 2026", category: "Packages", terms: ["Auto-applied on honeymoon packages"], dealUrl: "https://www.makemytrip.com/holidays-india/honeymoon-packages.html" },

  // ========== Yatra — 8 coupons ==========
  { companySlug: "yatra", companyName: "Yatra", title: "Domestic Flight Discount", description: "Save on your next flight booking with this special offer.", code: "YTSAVE", discount: "Flat ₹500 OFF", isExclusive: true, isVerified: true, isNewUser: true, validTill: "Apr 30, 2026", category: "Flights", terms: ["New users only", "All domestic routes"], dealUrl: "https://www.yatra.com/flights" },
  { companySlug: "yatra", companyName: "Yatra", title: "Holiday Package Deals", description: "Affordable holiday packages to top destinations.", code: null, discount: "Up To 40% OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Packages", terms: ["Select packages", "Auto-applied"], dealUrl: "https://www.yatra.com/holidays" },
  { companySlug: "yatra", companyName: "Yatra", title: "Hotel Stay Savings", description: "Discounted rates on premium hotel bookings.", code: "YTHOTEL", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Jun 15, 2026", category: "Hotels", terms: ["Min booking ₹3000"], dealUrl: "https://www.yatra.com/hotels" },
  { companySlug: "yatra", companyName: "Yatra", title: "International Flights", description: "Best deals on international flight bookings.", code: "YTINTL", discount: "Flat ₹3000 OFF", isExclusive: true, isVerified: true, validTill: "Aug 30, 2026", category: "International Flights", terms: ["Min booking ₹20000"], dealUrl: "https://www.yatra.com/international-flights" },
  { companySlug: "yatra", companyName: "Yatra", title: "Bus Ticket Offer", description: "Discount on bus ticket bookings across India.", code: "YTBUS", discount: "Up To ₹100 OFF", isExclusive: false, isVerified: true, validTill: "May 25, 2026", category: "Bus", terms: ["Min booking ₹500"], dealUrl: "https://www.yatra.com/bus-booking" },
  { companySlug: "yatra", companyName: "Yatra", title: "Weekend Getaways", description: "Quick weekend escape packages within India.", code: "YTWEEK", discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Jul 10, 2026", category: "Packages", terms: ["2-3 night stays"], dealUrl: "https://www.yatra.com/holidays/weekend-getaways" },
  { companySlug: "yatra", companyName: "Yatra", title: "Train Ticket Cashback", description: "Cashback on IRCTC train ticket bookings via Yatra.", code: "YTTRAIN", discount: "Up To ₹50 Cashback", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Trains", terms: ["Wallet cashback"], dealUrl: "https://www.yatra.com/indian-railways" },
  { companySlug: "yatra", companyName: "Yatra", title: "Yatra Prime Membership", description: "Extra discount for Yatra Prime members on all bookings.", code: "YTPRIME", discount: "Flat 10% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Flights", terms: ["Prime members only"], dealUrl: "https://www.yatra.com/yatra-prime" },

  // ========== Cleartrip — 6 coupons ==========
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "Domestic Flights Offer", description: "Special discounts on all domestic flight routes.", code: "CTDOM25", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "May 15, 2026", category: "Flights", terms: ["Max discount ₹5000", "One-way & round trips"], dealUrl: "https://www.cleartrip.com/flights" },
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "Hotel Booking Discount", description: "Save on hotel bookings across India.", code: "CTHOTEL", discount: "Flat ₹1000 OFF", isExclusive: true, isVerified: true, validTill: "Jun 20, 2026", category: "Hotels", terms: ["Min booking ₹4000"], dealUrl: "https://www.cleartrip.com/hotels" },
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "International Travel", description: "Discounted international flight bookings.", code: "CTINTL", discount: "Up To ₹4000 OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "International Flights", terms: ["Min booking ₹18000"], dealUrl: "https://www.cleartrip.com/flights/international" },
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "Train Booking Service", description: "Hassle-free train ticket booking with cashback.", code: "CTTRAIN", discount: "Up To ₹75 Cashback", isExclusive: false, isVerified: true, validTill: "Jul 15, 2026", category: "Trains", terms: ["Wallet cashback"], dealUrl: "https://www.cleartrip.com/trains" },
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "Activities & Experiences", description: "Discount on tours, activities and local experiences.", code: "CTACT", discount: "Flat 15% OFF", isExclusive: false, isVerified: true, validTill: "Sep 30, 2026", category: "Activities", terms: ["Select activities only"], dealUrl: "https://www.cleartrip.com/activities" },
  { companySlug: "cleartrip", companyName: "Cleartrip", title: "First Time User Offer", description: "Welcome discount for first-time Cleartrip users.", code: "CTNEW", discount: "Flat ₹400 OFF", isExclusive: false, isVerified: true, isNewUser: true, validTill: "Dec 31, 2026", category: "Flights", terms: ["New users only"], dealUrl: "https://www.cleartrip.com/" },

  // ========== Booking.com — 10 coupons ==========
  { companySlug: "booking", companyName: "Booking.com", title: "Hotel Stay Savings", description: "Save on your next hotel reservation worldwide.", code: null, discount: "Up To 35% OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Hotels", terms: ["Auto-applied", "Participating properties"], dealUrl: "https://www.booking.com/" },
  { companySlug: "booking", companyName: "Booking.com", title: "Last Minute Deals", description: "Amazing last-minute hotel deals for spontaneous travelers.", code: null, discount: "Up To 50% OFF", isExclusive: false, isVerified: true, validTill: "Ongoing", category: "Hotels", terms: ["Subject to availability"], dealUrl: "https://www.booking.com/last-minute.html" },
  { companySlug: "booking", companyName: "Booking.com", title: "Genius Member Discount", description: "Extra savings for Genius loyalty program members.", code: null, discount: "Flat 10-20% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Hotels", terms: ["Genius members"], dealUrl: "https://www.booking.com/genius.html" },
  { companySlug: "booking", companyName: "Booking.com", title: "Apartment & Homestays", description: "Discounted apartment and homestay bookings.", code: "BKHOME", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Hotels", terms: ["Apartments & homes"], dealUrl: "https://www.booking.com/apartments.html" },
  { companySlug: "booking", companyName: "Booking.com", title: "Beach Holiday Hotels", description: "Discount on beach destination hotels worldwide.", code: "BKBEACH", discount: "Up To 30% OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Hotels", terms: ["Beach properties"], dealUrl: "https://www.booking.com/beach.html" },
  { companySlug: "booking", companyName: "Booking.com", title: "Car Rental Discount", description: "Save on car rentals at destinations worldwide.", code: "BKCAR", discount: "Up To 15% OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Cars", terms: ["Min 2-day rental"], dealUrl: "https://www.booking.com/cars/" },
  { companySlug: "booking", companyName: "Booking.com", title: "Airport Taxi Service", description: "Pre-book airport taxis at fixed prices.", code: null, discount: "Flat 10% OFF", isExclusive: false, isVerified: true, validTill: "Sep 30, 2026", category: "Cabs", terms: ["Auto-applied"], dealUrl: "https://taxis.booking.com/" },
  { companySlug: "booking", companyName: "Booking.com", title: "Mobile App Exclusive", description: "Special rates available only on the mobile app.", code: null, discount: "Up To 20% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Hotels", terms: ["App bookings only"], dealUrl: "https://www.booking.com/" },
  { companySlug: "booking", companyName: "Booking.com", title: "Long Stay Discount", description: "Better rates for stays of 7 nights or more.", code: "BKLONG", discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Aug 15, 2026", category: "Hotels", terms: ["Min 7-night stay"], dealUrl: "https://www.booking.com/" },
  { companySlug: "booking", companyName: "Booking.com", title: "City Break Offers", description: "Discounted city hotels for short urban escapes.", code: "BKCITY", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Jul 30, 2026", category: "Hotels", terms: ["City properties"], dealUrl: "https://www.booking.com/city.html" },

  // ========== Goibibo — 9 coupons ==========
  { companySlug: "goibibo", companyName: "Goibibo", title: "Bus Ticket Offer", description: "Discounts on bus ticket bookings across all routes.", code: "GOBUS", discount: "Flat ₹150 OFF", isExclusive: true, isVerified: true, isNewUser: true, validTill: "May 20, 2026", category: "Bus", terms: ["Min booking ₹200", "First-time users"], dealUrl: "https://www.goibibo.com/bus-booking/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Flights & Hotels Combo", description: "Bundle your flight and hotel for extra savings.", code: "GOCOMB", discount: "Up To ₹3000 OFF", isExclusive: false, isVerified: true, validTill: "Jul 15, 2026", category: "Packages", terms: ["Combo bookings only", "Min ₹8000"], dealUrl: "https://www.goibibo.com/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Domestic Flight Deals", description: "Affordable domestic flights with goCash rewards.", code: "GOFLY", discount: "Up To ₹1500 OFF", isExclusive: true, isVerified: true, validTill: "Jun 30, 2026", category: "Flights", terms: ["Min ₹3500"], dealUrl: "https://www.goibibo.com/flights/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Hotel Booking Cashback", description: "Earn goCash on every hotel booking.", code: "GOHOTEL", discount: "Up To 20% goCash", isExclusive: false, isVerified: true, validTill: "Aug 15, 2026", category: "Hotels", terms: ["Wallet cashback"], dealUrl: "https://www.goibibo.com/hotels/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "International Flights", description: "Best fares on international flight bookings.", code: "GOINTL", discount: "Flat ₹4000 OFF", isExclusive: true, isVerified: true, validTill: "Sep 30, 2026", category: "International Flights", terms: ["Min ₹18000"], dealUrl: "https://www.goibibo.com/international-flights/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Train Booking", description: "Quick train ticket bookings with cashback.", code: "GOTRAIN", discount: "Up To ₹50 Cashback", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Trains", terms: ["Wallet only"], dealUrl: "https://www.goibibo.com/trains/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Holiday Packages", description: "Pre-built and customizable holiday packages.", code: "GOHOLI", discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Aug 31, 2026", category: "Packages", terms: ["Select destinations"], dealUrl: "https://www.goibibo.com/holidays/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Cab Booking Service", description: "Book outstation cabs at competitive rates.", code: "GOCAB", discount: "Flat ₹200 OFF", isExclusive: false, isVerified: true, validTill: "Jun 25, 2026", category: "Cabs", terms: ["Outstation cabs"], dealUrl: "https://www.goibibo.com/cabs/" },
  { companySlug: "goibibo", companyName: "Goibibo", title: "Mobile App Booking", description: "Extra savings when you book via the Goibibo app.", code: "GOAPP", discount: "Flat ₹250 OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Flights", terms: ["App-only offer"], dealUrl: "https://www.goibibo.com/" },

  // ========== Agoda — 7 coupons ==========
  { companySlug: "agoda", companyName: "Agoda", title: "Worldwide Hotel Deals", description: "Best prices on hotels and accommodations globally.", code: "AGOSAVE", discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Jun 1, 2026", category: "Hotels", terms: ["Select properties"], dealUrl: "https://www.agoda.com/" },
  { companySlug: "agoda", companyName: "Agoda", title: "Asia Hotel Discount", description: "Special rates on hotels across Asia.", code: "AGOASIA", discount: "Up To 30% OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Hotels", terms: ["Asia properties"], dealUrl: "https://www.agoda.com/asia.html" },
  { companySlug: "agoda", companyName: "Agoda", title: "Last Minute Bookings", description: "Discounted last-minute hotel rates.", code: null, discount: "Up To 40% OFF", isExclusive: false, isVerified: true, validTill: "Ongoing", category: "Hotels", terms: ["Auto-applied"], dealUrl: "https://www.agoda.com/lastminute.html" },
  { companySlug: "agoda", companyName: "Agoda", title: "AgodaCash Rewards", description: "Earn AgodaCash on every booking, redeem on next stay.", code: null, discount: "Up To 7% Cashback", isExclusive: false, isVerified: true, validTill: "Dec 31, 2026", category: "Hotels", terms: ["AgodaCash wallet"], dealUrl: "https://www.agoda.com/agodacash" },
  { companySlug: "agoda", companyName: "Agoda", title: "Flight + Hotel Bundle", description: "Bundle flights and hotels for extra discounts.", code: "AGOBUN", discount: "Up To ₹2500 OFF", isExclusive: true, isVerified: true, validTill: "Jul 31, 2026", category: "Packages", terms: ["Bundle bookings"], dealUrl: "https://www.agoda.com/flights" },
  { companySlug: "agoda", companyName: "Agoda", title: "Mobile App Offer", description: "Better prices when booking through the Agoda app.", code: "AGOAPP", discount: "Up To 15% OFF", isExclusive: true, isVerified: true, validTill: "Sep 30, 2026", category: "Hotels", terms: ["App bookings only"], dealUrl: "https://www.agoda.com/" },
  { companySlug: "agoda", companyName: "Agoda", title: "VIP Member Pricing", description: "Exclusive VIP rates for Agoda VIP members.", code: null, discount: "Up To 25% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Hotels", terms: ["VIP members"], dealUrl: "https://www.agoda.com/vip.html" },

  // ========== EaseMyTrip — 5 coupons ==========
  { companySlug: "easemytrip", companyName: "EaseMyTrip", title: "Budget Flight Deals", description: "Affordable air tickets for budget-conscious travelers.", code: "EMTFLY", discount: "Flat ₹400 OFF", isExclusive: false, isVerified: true, validTill: "May 31, 2026", category: "Flights", terms: ["No min order", "All routes"], dealUrl: "https://www.easemytrip.com/flights.html" },
  { companySlug: "easemytrip", companyName: "EaseMyTrip", title: "Hotel Booking Offer", description: "Save on hotel bookings with EaseMyTrip.", code: "EMTHOTEL", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Hotels", terms: ["Min booking ₹2500"], dealUrl: "https://www.easemytrip.com/hotels/" },
  { companySlug: "easemytrip", companyName: "EaseMyTrip", title: "International Flight Deal", description: "Discount on international flight bookings.", code: "EMTINTL", discount: "Flat ₹2500 OFF", isExclusive: true, isVerified: true, validTill: "Aug 15, 2026", category: "International Flights", terms: ["Min ₹15000"], dealUrl: "https://www.easemytrip.com/international-flights.html" },
  { companySlug: "easemytrip", companyName: "EaseMyTrip", title: "Holiday Package Sale", description: "Affordable holiday packages within India and abroad.", code: "EMTHOLI", discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Packages", terms: ["Select packages"], dealUrl: "https://www.easemytrip.com/holidays/" },
  { companySlug: "easemytrip", companyName: "EaseMyTrip", title: "Bus Ticket Cashback", description: "Cashback on bus ticket bookings.", code: "EMTBUS", discount: "Up To ₹100 Cashback", isExclusive: false, isVerified: true, validTill: "Jun 20, 2026", category: "Bus", terms: ["Wallet cashback"], dealUrl: "https://www.easemytrip.com/bus/" },

  // ========== Expedia — 11 coupons ==========
  { companySlug: "expedia", companyName: "Expedia", title: "Vacation Package Sale", description: "Save big on vacation packages to top destinations.", code: null, discount: "Up To 45% OFF", isExclusive: false, isVerified: true, validTill: "Aug 31, 2026", category: "Packages", terms: ["Auto-applied"], dealUrl: "https://www.expedia.com/Vacation-Packages" },
  { companySlug: "expedia", companyName: "Expedia", title: "Flight + Hotel Bundle", description: "Book flight and hotel together for maximum savings.", code: "EXPBUN", discount: "Up To ₹8000 OFF", isExclusive: true, isVerified: true, validTill: "Jul 31, 2026", category: "Packages", terms: ["Bundle bookings only", "Min ₹20000"], dealUrl: "https://www.expedia.com/Vacation-Packages" },
  { companySlug: "expedia", companyName: "Expedia", title: "Hotel Booking Discount", description: "Discounted hotel rates worldwide.", code: "EXPHOTEL", discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Hotels", terms: ["Select hotels"], dealUrl: "https://www.expedia.com/Hotels" },
  { companySlug: "expedia", companyName: "Expedia", title: "International Flights", description: "Best fares on international flight routes.", code: "EXPINTL", discount: "Up To ₹5000 OFF", isExclusive: true, isVerified: true, validTill: "Sep 30, 2026", category: "International Flights", terms: ["Min ₹20000"], dealUrl: "https://www.expedia.com/Flights" },
  { companySlug: "expedia", companyName: "Expedia", title: "Cruise Booking Deal", description: "Discount on cruise vacation bookings.", code: "EXPCRUISE", discount: "Up To 30% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Cruises", terms: ["Select cruises"], dealUrl: "https://www.expedia.com/Cruises" },
  { companySlug: "expedia", companyName: "Expedia", title: "Car Rental Savings", description: "Save on car rentals at major destinations.", code: "EXPCAR", discount: "Up To 15% OFF", isExclusive: false, isVerified: true, validTill: "Aug 15, 2026", category: "Cars", terms: ["Min 3 days"], dealUrl: "https://www.expedia.com/Cars" },
  { companySlug: "expedia", companyName: "Expedia", title: "Activities & Tours", description: "Discount on tours, attractions and experiences.", code: "EXPACT", discount: "Flat 10% OFF", isExclusive: false, isVerified: true, validTill: "Sep 30, 2026", category: "Activities", terms: ["Select activities"], dealUrl: "https://www.expedia.com/things-to-do" },
  { companySlug: "expedia", companyName: "Expedia", title: "Member-Only Pricing", description: "Exclusive lower rates for Expedia members.", code: null, discount: "Up To 20% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "Hotels", terms: ["Login required"], dealUrl: "https://www.expedia.com/" },
  { companySlug: "expedia", companyName: "Expedia", title: "App Exclusive Deal", description: "Special prices when booking via the Expedia app.", code: "EXPAPP", discount: "Up To ₹2000 OFF", isExclusive: true, isVerified: true, validTill: "Jul 31, 2026", category: "Hotels", terms: ["App bookings only"], dealUrl: "https://www.expedia.com/app" },
  { companySlug: "expedia", companyName: "Expedia", title: "Last Minute Hotels", description: "Late-booking discounts on available rooms.", code: null, discount: "Up To 40% OFF", isExclusive: false, isVerified: true, validTill: "Ongoing", category: "Hotels", terms: ["Auto-applied"], dealUrl: "https://www.expedia.com/Hotels" },
  { companySlug: "expedia", companyName: "Expedia", title: "Beach Resort Package", description: "Beachfront resort packages with great savings.", code: "EXPBEACH", discount: "Up To 35% OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Packages", terms: ["Beach destinations"], dealUrl: "https://www.expedia.com/Vacation-Packages" },

  // ========== RedBus — 8 coupons ==========
  { companySlug: "redbus", companyName: "RedBus", title: "Bus Booking Discount", description: "Get discounts on bus tickets across India.", code: "RBSAVE", discount: "Up To ₹500 OFF", isExclusive: true, isVerified: true, validTill: "May 25, 2026", category: "Bus", terms: ["Min ₹200", "Once per user"], dealUrl: "https://www.redbus.in/" },
  { companySlug: "redbus", companyName: "RedBus", title: "First Time User Offer", description: "Welcome offer for new RedBus users.", code: "RBNEW", discount: "Flat ₹150 OFF", isExclusive: false, isVerified: true, isNewUser: true, validTill: "Dec 31, 2026", category: "Bus", terms: ["First booking only"], dealUrl: "https://www.redbus.in/" },
  { companySlug: "redbus", companyName: "RedBus", title: "AC Bus Discount", description: "Save on AC sleeper and seater bus bookings.", code: "RBAC", discount: "Up To ₹200 OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Bus", terms: ["AC buses only"], dealUrl: "https://www.redbus.in/" },
  { companySlug: "redbus", companyName: "RedBus", title: "Weekend Travel Deal", description: "Special discount for weekend bus bookings.", code: "RBWEEK", discount: "Flat ₹100 OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Bus", terms: ["Fri-Sun travel"], dealUrl: "https://www.redbus.in/" },
  { companySlug: "redbus", companyName: "RedBus", title: "Hotel Booking via RedBus", description: "Book hotels through RedBus and save big.", code: "RBHOTEL", discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Jul 15, 2026", category: "Hotels", terms: ["Min ₹2000"], dealUrl: "https://www.redbus.in/hotels" },
  { companySlug: "redbus", companyName: "RedBus", title: "Mobile App Offer", description: "Extra discount on RedBus app bookings.", code: "RBAPP", discount: "Up To ₹250 OFF", isExclusive: true, isVerified: true, validTill: "Sep 30, 2026", category: "Bus", terms: ["App-only"], dealUrl: "https://www.redbus.in/" },
  { companySlug: "redbus", companyName: "RedBus", title: "Cab Booking Service", description: "Discount on outstation and rental cab bookings.", code: "RBCAB", discount: "Flat ₹150 OFF", isExclusive: false, isVerified: true, validTill: "Jun 25, 2026", category: "Cabs", terms: ["Outstation cabs"], dealUrl: "https://www.redbus.in/cabs" },
  { companySlug: "redbus", companyName: "RedBus", title: "rPool Carpooling", description: "Save more by carpooling via RedBus rPool.", code: null, discount: "Up To 50% OFF", isExclusive: false, isVerified: true, validTill: "Dec 31, 2026", category: "Cabs", terms: ["Auto-applied to rPool"], dealUrl: "https://www.rpool.in/" },

  // ========== IRCTC — 4 coupons ==========
  { companySlug: "irctc", companyName: "IRCTC", title: "Train Booking Offers", description: "Special offers on train ticket bookings.", code: null, discount: "Up To 10% OFF", isExclusive: false, isVerified: true, validTill: "Jun 30, 2026", category: "Trains", terms: ["Select routes only"], dealUrl: "https://www.irctc.co.in/" },
  { companySlug: "irctc", companyName: "IRCTC", title: "IRCTC Tourism Packages", description: "Discount on official IRCTC tourism packages.", code: "IRCTOUR", discount: "Up To 15% OFF", isExclusive: true, isVerified: true, validTill: "Aug 31, 2026", category: "Packages", terms: ["IRCTC tourism only"], dealUrl: "https://www.irctctourism.com/" },
  { companySlug: "irctc", companyName: "IRCTC", title: "Air Booking via IRCTC", description: "Book flights through the IRCTC platform.", code: "IRCAIR", discount: "Flat ₹300 OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Flights", terms: ["IRCTC air portal"], dealUrl: "https://www.air.irctc.co.in/" },
  { companySlug: "irctc", companyName: "IRCTC", title: "Hotel Bookings", description: "Discount on hotel bookings via IRCTC.", code: "IRCHOTEL", discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Sep 15, 2026", category: "Hotels", terms: ["Select hotels"], dealUrl: "https://www.irctctourism.com/Hotels" },

  // ========== Skyscanner — 6 coupons ==========
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "Cheap Flight Finder", description: "Compare and find the cheapest flights available.", code: null, discount: "Up To 35% OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Flights", terms: ["Auto price comparison"], dealUrl: "https://www.skyscanner.com/" },
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "Hotel Comparison", description: "Find best hotel deals across multiple providers.", code: null, discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Aug 31, 2026", category: "Hotels", terms: ["Provider comparison"], dealUrl: "https://www.skyscanner.com/hotels" },
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "Car Hire Deals", description: "Compare and book car rentals worldwide.", code: null, discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Sep 30, 2026", category: "Cars", terms: ["Auto-applied"], dealUrl: "https://www.skyscanner.com/carhire" },
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "International Flights", description: "Best comparison rates for international travel.", code: null, discount: "Up To 40% OFF", isExclusive: true, isVerified: true, validTill: "Dec 31, 2026", category: "International Flights", terms: ["All destinations"], dealUrl: "https://www.skyscanner.com/" },
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "Multi-City Flight Search", description: "Save on complex multi-city itineraries.", code: null, discount: "Up To 25% OFF", isExclusive: false, isVerified: true, validTill: "Aug 15, 2026", category: "Flights", terms: ["Multi-city only"], dealUrl: "https://www.skyscanner.com/" },
  { companySlug: "skyscanner", companyName: "Skyscanner", title: "Price Alerts Service", description: "Get notified when fares drop on your route.", code: null, discount: "Free Service", isExclusive: false, isVerified: true, validTill: "Ongoing", category: "Flights", terms: ["Free signup"], dealUrl: "https://www.skyscanner.com/" },

  // ========== TripAdvisor — 5 coupons ==========
  { companySlug: "tripadvisor", companyName: "TripAdvisor", title: "Best Hotel Prices", description: "Find the lowest hotel prices with our comparison tool.", code: null, discount: "Up To 30% OFF", isExclusive: false, isVerified: true, validTill: "Jun 15, 2026", category: "Hotels", terms: ["Compare across providers"], dealUrl: "https://www.tripadvisor.com/Hotels" },
  { companySlug: "tripadvisor", companyName: "TripAdvisor", title: "Things to Do Tickets", description: "Discount on tour and activity bookings.", code: "TADO", discount: "Up To 15% OFF", isExclusive: false, isVerified: true, validTill: "Aug 31, 2026", category: "Activities", terms: ["Select activities"], dealUrl: "https://www.tripadvisor.com/Attractions" },
  { companySlug: "tripadvisor", companyName: "TripAdvisor", title: "Restaurant Reservations", description: "Save on dining bookings at top restaurants.", code: null, discount: "Up To 20% OFF", isExclusive: false, isVerified: true, validTill: "Jul 31, 2026", category: "Activities", terms: ["Participating restaurants"], dealUrl: "https://www.tripadvisor.com/Restaurants" },
  { companySlug: "tripadvisor", companyName: "TripAdvisor", title: "Vacation Rentals", description: "Discounted vacation rental properties worldwide.", code: "TARENT", discount: "Up To 25% OFF", isExclusive: true, isVerified: true, validTill: "Sep 30, 2026", category: "Hotels", terms: ["Vacation rentals only"], dealUrl: "https://www.tripadvisor.com/VacationRentals" },
  { companySlug: "tripadvisor", companyName: "TripAdvisor", title: "Flight Comparison Tool", description: "Compare flight prices across major airlines.", code: null, discount: "Best Price Guarantee", isExclusive: false, isVerified: true, validTill: "Ongoing", category: "Flights", terms: ["Free comparison"], dealUrl: "https://www.tripadvisor.com/Flights" },
];

// Per-category rotating image assignment + dedupe by (companySlug+title+code)
const seen = new Set<string>();
const catCounter: Record<string, number> = {};
export const coupons: Coupon[] = seeds
  .filter((s) => {
    const key = `${s.companySlug}|${s.title}|${s.code ?? ""}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  })
  .map((s, i) => {
    const idx = (catCounter[s.category] = (catCounter[s.category] ?? -1) + 1);
    return {
      ...s,
      id: String(i + 1),
      image: getCouponImageUrl(s.category, s.title, i + idx),
      tag: getCouponTag(s),
    };
  });

// Live (non-expired) coupons — use this for public listings
export const activeCoupons = (): Coupon[] => coupons.filter((c) => !isExpired(c.validTill));
