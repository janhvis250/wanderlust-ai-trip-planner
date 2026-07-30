import { Hotel } from "../types";

export const HOTELS_DATA: Hotel[] = [
  {
    id: "hotel-paris-1",
    name: "Le Meurice Paris",
    city: "Paris",
    country: "France",
    rating: 4.9,
    reviewsCount: 1420,
    pricePerNight: 450,
    amenities: ["Free High-Speed WiFi", "Spa & Wellness Center", "Michelin Dining", "Room Service", "Eiffel View"],
    photos: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 48.8656, lng: 2.3284 },
    address: "228 Rue de Rivoli, 75001 Paris",
    bookingLink: "https://booking.com",
    badge: "Top Luxury Choice"
  },
  {
    id: "hotel-paris-2",
    name: "Hôtel Plaza Athénée",
    city: "Paris",
    country: "France",
    rating: 4.85,
    reviewsCount: 980,
    pricePerNight: 380,
    amenities: ["Free WiFi", "Rooftop Garden", "Bar & Lounge", "Fitness Center"],
    photos: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 48.8661, lng: 2.3045 },
    address: "25 Avenue Montaigne, 75008 Paris",
    bookingLink: "https://booking.com"
  },
  {
    id: "hotel-jaipur-1",
    name: "Rambagh Palace Jaipur",
    city: "Jaipur",
    country: "India",
    rating: 4.95,
    reviewsCount: 3100,
    pricePerNight: 280,
    amenities: ["Royal Peacock Gardens", "Indoor & Outdoor Pools", "Jiva Grand Spa", "Heritage Dining"],
    photos: [
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 26.8982, lng: 75.8080 },
    address: "Bhawani Singh Rd, Jaipur, Rajasthan",
    bookingLink: "https://booking.com",
    badge: "Heritage Palace"
  },
  {
    id: "hotel-dubai-1",
    name: "Atlantis The Royal Dubai",
    city: "Dubai",
    country: "UAE",
    rating: 4.92,
    reviewsCount: 2400,
    pricePerNight: 520,
    amenities: ["Private Beach", "Cloud 22 Infinity Pool", "Aquaventure Access", "Helipad"],
    photos: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 25.1304, lng: 55.1172 },
    address: "Palm Jumeirah, Crescent Rd, Dubai",
    bookingLink: "https://booking.com",
    badge: "5-Star Ultra Luxury"
  },
  {
    id: "hotel-ny-1",
    name: "The Plaza Hotel NYC",
    city: "New York",
    country: "USA",
    rating: 4.88,
    reviewsCount: 4200,
    pricePerNight: 490,
    amenities: ["Central Park Views", "Guerlain Spa", "The Palm Court Dining", "Butler Service"],
    photos: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 40.7645, lng: -73.9744 },
    address: "768 5th Ave, New York, NY 10019",
    bookingLink: "https://booking.com"
  },
  {
    id: "hotel-tokyo-1",
    name: "Aman Tokyo",
    city: "Tokyo",
    country: "Japan",
    rating: 4.96,
    reviewsCount: 1100,
    pricePerNight: 620,
    amenities: ["Panoramic Skyline Views", "30m Swimming Pool", "Traditional Onsen Spa", "Fine Italian & Japanese Dining"],
    photos: [
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80"
    ],
    coordinates: { lat: 35.6869, lng: 139.7634 },
    address: "The Otemachi Tower, Tokyo",
    bookingLink: "https://booking.com",
    badge: "Top Rated Spa Resort"
  }
];
