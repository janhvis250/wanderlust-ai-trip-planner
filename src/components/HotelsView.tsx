import React, { useState } from "react";
import { HOTELS_DATA } from "../data/hotels";
import { useApp } from "../context/AppContext";
import { Hotel as HotelIcon, Star, MapPin, ExternalLink, Check, Search, Filter } from "lucide-react";

export const HotelsView: React.FC = () => {
  const { formatPrice } = useApp();
  const [searchCity, setSearchCity] = useState("");
  const [maxPrice, setMaxPrice] = useState(700);

  const filteredHotels = HOTELS_DATA.filter((h) => {
    const matchesCity = searchCity ? h.city.toLowerCase().includes(searchCity.toLowerCase()) || h.country.toLowerCase().includes(searchCity.toLowerCase()) : true;
    const matchesPrice = h.pricePerNight <= maxPrice;
    return matchesCity && matchesPrice;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Luxury Hotels & Boutique Stays
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Handpicked accommodation options verified with top amenities, guest ratings, and direct booking links.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="flex-1 flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-full">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            placeholder="Search by city (e.g. Paris, Jaipur, Dubai, Tokyo, NYC)..."
            className="w-full text-xs font-semibold bg-transparent focus:outline-none text-slate-900 dark:text-white"
          />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto">
          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 whitespace-nowrap">
            Max Price: ${maxPrice}/night
          </label>
          <input
            type="range"
            min={100}
            max={1000}
            step={50}
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="w-36 accent-rose-500 cursor-pointer"
          />
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredHotels.map((hotel) => (
          <div
            key={hotel.id}
            className="group rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
          >
            {/* Image */}
            <div className="relative h-56 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={hotel.photos[0]}
                alt={hotel.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              {hotel.badge && (
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase bg-rose-500 text-white shadow-md">
                  {hotel.badge}
                </span>
              )}
              <div className="absolute bottom-3 left-3 text-white flex items-center gap-1 text-xs font-bold bg-slate-900/60 backdrop-blur-md px-2.5 py-1 rounded-full">
                <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                <span>{hotel.rating} ({hotel.reviewsCount} reviews)</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-1 text-xs font-semibold text-rose-500 mb-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{hotel.city}, {hotel.country}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{hotel.name}</h3>
                <p className="text-xs text-slate-400 font-medium">{hotel.address}</p>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-1.5">
                {hotel.amenities.map((am, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center gap-1"
                  >
                    <Check className="w-3 h-3 text-emerald-500" />
                    {am}
                  </span>
                ))}
              </div>

              {/* Footer Price & Booking */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Starting at</span>
                  <span className="text-lg font-black text-slate-900 dark:text-white">
                    {formatPrice(hotel.pricePerNight)} / night
                  </span>
                </div>

                <a
                  href={hotel.bookingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-opacity flex items-center gap-1.5"
                >
                  <span>Book Stay</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
