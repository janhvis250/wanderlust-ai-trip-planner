export type CurrencyCode = "USD" | "EUR" | "GBP" | "INR" | "JPY" | "AUD" | "AED";

export type TravelStyle = "Budget" | "Standard" | "Luxury";

export type TripPurpose = "Vacation" | "Honeymoon" | "Family" | "Business" | "Solo" | "Friends";

export type TransportationType = "Flight" | "Train" | "Bus" | "Car";

export interface Landmark {
  id: string;
  name: string;
  city: string;
  country: string;
  category: string;
  image: string;
  description: string;
  rating: number;
  entryFee?: string;
  bestTimeToVisit?: string;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  category: "popular" | "trending" | "weekend" | "international" | "adventure" | "luxury" | "beach" | "mountain" | "solo" | "family" | "honeymoon";
  rating: number;
  reviewsCount: number;
  priceEstimate: number; // in USD
  bestSeason: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  landmarks: Landmark[];
  coordinates: { lat: number; lng: number };
  popularFor: string[];
}

export interface Hotel {
  id: string;
  name: string;
  city: string;
  country: string;
  rating: number;
  reviewsCount: number;
  pricePerNight: number; // in USD
  amenities: string[];
  photos: string[];
  coordinates: { lat: number; lng: number };
  address: string;
  bookingLink: string;
  badge?: string;
}

export interface Flight {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  departureCity: string;
  departureCode: string;
  departureTime: string;
  arrivalCity: string;
  arrivalCode: string;
  arrivalTime: string;
  duration: string;
  stops: number; // 0 for non-stop
  price: number; // in USD
  classType: "Economy" | "Premium Economy" | "Business" | "First";
}

export interface ItineraryActivity {
  title: string;
  description: string;
  time: string;
  location: string;
  cost: string;
  tips?: string;
}

export interface DayItinerary {
  day: number;
  title: string;
  morning: ItineraryActivity;
  afternoon: ItineraryActivity;
  evening: ItineraryActivity;
}

export interface GeneratedItinerary {
  id?: string;
  destination: string;
  tagline: string;
  summary: string;
  estimatedCosts: {
    total: number;
    flightsOrTransit: number;
    accommodation: number;
    foodAndDining: number;
    activitiesAndTours: number;
    currency: string;
  };
  destinationInfo: {
    weather: string;
    bestSeasonToVisit: string;
    timezone: string;
    currency: string;
    exchangeRate: string;
    primaryLanguage: string;
    plugType: string;
  };
  dailyItinerary: DayItinerary[];
  recommendedHotels: {
    name: string;
    rating: number;
    stars: number;
    pricePerNight: string;
    neighborhood: string;
    amenities: string[];
    description: string;
  }[];
  famousAttractions: {
    name: string;
    category: string;
    visitDuration: string;
    ticketPrice: string;
    description: string;
  }[];
  recommendedRestaurants: {
    name: string;
    cuisine: string;
    priceRange: string;
    mustTryDish: string;
    address: string;
  }[];
  localTransportation: string[];
  packingChecklist: string[];
  safetyAndEmergency: {
    safetyScore: string;
    safetyTips: string[];
    emergencyContacts: {
      police: string;
      ambulance: string;
      touristHelpline: string;
    };
  };
  localCustoms: string[];
  createdAt?: string;
  startCity?: string;
  days?: number;
  travelers?: number;
}

export interface TravelBlog {
  id: string;
  title: string;
  excerpt: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  coverImage: string;
  category: string;
  content: string;
}

export interface TravelReel {
  id: string;
  title: string;
  location: string;
  creator: string;
  creatorAvatar: string;
  likes: string;
  comments: string;
  videoThumbnail: string;
  category: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  role: "user" | "admin";
  interests: string[];
  savedTripIds: string[];
  wishlistDestinationIds: string[];
  homeCity: string;
  notificationsEnabled: boolean;
  memberSince: string;
}

export interface ExpenseItem {
  id: string;
  category: "Flight" | "Hotel" | "Food" | "Activities" | "Shopping" | "Transport" | "Misc";
  title: string;
  amount: number;
  currency: string;
  date: string;
}
