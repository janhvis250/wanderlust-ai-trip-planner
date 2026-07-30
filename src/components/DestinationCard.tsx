import React from "react";
import { Destination } from "../types";
import { useApp } from "../context/AppContext";
import { Star, MapPin, Calendar, Heart, Camera, Sparkles } from "lucide-react";

interface DestinationCardProps {
  destination: Destination;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  const { openDestinationModal, formatPrice, wishlistIds, toggleWishlist, setActiveView } = useApp();

  const isWishlisted = wishlistIds.includes(destination.id);

  const handleHeartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(destination.id);
  };

  return (
    <div
      onClick={() => openDestinationModal(destination)}
      className="group relative bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-2xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
    >
      {/* Image Banner */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={destination.heroImage}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

        {/* Wishlist Heart */}
        <button
          onClick={handleHeartClick}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all shadow-md z-10 ${
            isWishlisted
              ? "bg-rose-500 text-white"
              : "bg-slate-900/40 text-white hover:bg-rose-500 hover:text-white"
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? "fill-white" : ""}`} />
        </button>

        {/* Category Pill */}
        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-white/90 text-slate-900 dark:bg-slate-900/90 dark:text-white backdrop-blur-md shadow-sm">
          {destination.category}
        </span>

        {/* Landmarks Badge */}
        <div className="absolute bottom-3 left-4 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/70 text-white backdrop-blur-md text-[11px] font-semibold">
          <Camera className="w-3.5 h-3.5 text-rose-400" />
          <span>{destination.landmarks.length} Famous Landmarks</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-500">
              <MapPin className="w-3.5 h-3.5" />
              <span>{destination.country}</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-amber-500 bg-amber-50 dark:bg-amber-950/60 px-2 py-0.5 rounded-full border border-amber-200 dark:border-amber-800">
              <Star className="w-3.5 h-3.5 fill-amber-500" />
              <span>{destination.rating}</span>
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-rose-500 transition-colors">
            {destination.name}
          </h3>

          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
            {destination.shortDescription}
          </p>
        </div>

        {/* Bottom Details */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
            <Calendar className="w-3.5 h-3.5 text-indigo-500" />
            <span>{destination.bestSeason}</span>
          </div>

          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-medium">Est. Price</span>
            <span className="text-base font-extrabold text-slate-900 dark:text-white">
              {formatPrice(destination.priceEstimate)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
