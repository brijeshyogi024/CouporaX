export interface Company {
  id: string;
  name: string;
  slug: string;
  logo: string;
  logoImage: string;
  description: string;
  category: string;
  couponCount: number;
  rating: number;
  website: string;
  brandColor: string;
}

export const companies: Company[] = [
  { id: "1", name: "MakeMyTrip", slug: "makemytrip", logo: "✈️", logoImage: "https://logo.clearbit.com/makemytrip.com", description: "India's leading online travel company for flight, hotel & holiday bookings.", category: "Flights & Hotels", couponCount: 12, rating: 4.5, website: "https://www.makemytrip.com", brandColor: "#EB2026" },
  { id: "2", name: "Yatra", slug: "yatra", logo: "🌍", logoImage: "https://logo.clearbit.com/yatra.com", description: "One-stop shop for all your travel needs including flights, hotels & packages.", category: "Flights & Hotels", couponCount: 8, rating: 4.2, website: "https://www.yatra.com", brandColor: "#EE3124" },
  { id: "3", name: "Cleartrip", slug: "cleartrip", logo: "🛫", logoImage: "https://logo.clearbit.com/cleartrip.com", description: "Simplifying travel with easy booking for flights, trains & hotels.", category: "Flights", couponCount: 6, rating: 4.0, website: "https://www.cleartrip.com", brandColor: "#F58220" },
  { id: "4", name: "Booking.com", slug: "booking", logo: "🏨", logoImage: "https://logo.clearbit.com/booking.com", description: "World's largest selection of hotels, homes & vacation rentals.", category: "Hotels", couponCount: 10, rating: 4.6, website: "https://www.booking.com", brandColor: "#003580" },
  { id: "5", name: "Goibibo", slug: "goibibo", logo: "🎫", logoImage: "https://logo.clearbit.com/goibibo.com", description: "Book cheap flights, hotels, bus & train tickets online.", category: "Flights & Hotels", couponCount: 9, rating: 4.3, website: "https://www.goibibo.com", brandColor: "#F26B38" },
  { id: "6", name: "Agoda", slug: "agoda", logo: "🏠", logoImage: "https://logo.clearbit.com/agoda.com", description: "Best prices on hotels, homes, flights & more worldwide.", category: "Hotels", couponCount: 7, rating: 4.1, website: "https://www.agoda.com", brandColor: "#E03A3E" },
  { id: "7", name: "EaseMyTrip", slug: "easemytrip", logo: "💺", logoImage: "https://logo.clearbit.com/easemytrip.com", description: "Affordable air tickets, hotel rooms & holiday packages.", category: "Flights", couponCount: 5, rating: 3.9, website: "https://www.easemytrip.com", brandColor: "#0F4C8C" },
  { id: "8", name: "Expedia", slug: "expedia", logo: "🗺️", logoImage: "https://logo.clearbit.com/expedia.com", description: "Travel deals on flights, hotels, vacation packages & more.", category: "Packages", couponCount: 11, rating: 4.4, website: "https://www.expedia.com", brandColor: "#FFC72C" },
  { id: "9", name: "RedBus", slug: "redbus", logo: "🚌", logoImage: "https://logo.clearbit.com/redbus.in", description: "India's largest online bus ticketing platform.", category: "Bus", couponCount: 8, rating: 4.2, website: "https://www.redbus.in", brandColor: "#D84E55" },
  { id: "10", name: "IRCTC", slug: "irctc", logo: "🚆", logoImage: "https://logo.clearbit.com/irctc.co.in", description: "Official Indian Railways ticketing and tourism portal.", category: "Trains", couponCount: 4, rating: 3.8, website: "https://www.irctc.co.in", brandColor: "#F58634" },
  { id: "11", name: "Skyscanner", slug: "skyscanner", logo: "🔍", logoImage: "https://logo.clearbit.com/skyscanner.com", description: "Compare cheap flights, hotels & car hire from different providers.", category: "Flights", couponCount: 6, rating: 4.3, website: "https://www.skyscanner.com", brandColor: "#0770E3" },
  { id: "12", name: "TripAdvisor", slug: "tripadvisor", logo: "🦉", logoImage: "https://logo.clearbit.com/tripadvisor.com", description: "World's largest travel guidance platform with reviews & deals.", category: "Reviews & Hotels", couponCount: 5, rating: 4.5, website: "https://www.tripadvisor.com", brandColor: "#00AF87" },
];
