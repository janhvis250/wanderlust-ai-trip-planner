import React from "react";
import { useApp } from "../context/AppContext";
import { X, Star, Calendar, MapPin, Sparkles, Heart, Share2, DollarSign, Camera, CheckCircle2 } from "lucide-react";

export const DestinationModal: React.FC = () => {
  const { selectedDestination, setSelectedDestination, formatPrice, wishlistIds, toggleWishlist, setActiveView } = useApp();

  if (!selectedDestination) return null;

  const isWishlisted = wishlistIds.includes(selectedDestination.id);

  const handlePlanTripClick = () => {
    setSelectedDestination(null);
    setActiveView("planner");
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Explore ${selectedDestination.name}`,
        text: selectedDestination.shortDescription,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200/80 dark:border-slate-800 my-8 overflow-hidden">
        
        {/* Close Button */}
        <button
          onClick={() => setSelectedDestination(null)}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-900/60 hover:bg-slate-900 text-white backdrop-blur-md transition-all shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Section */}
        <div className="relative h-80 sm:h-96 w-full overflow-hidden">
          <img
            src={selectedDestination.heroImage}
            alt={selectedDestination.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

          {/* Floating Top Actions */}
          <div className="absolute top-4 left-4 z-10 flex gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500 text-white shadow-md">
              {selectedDestination.category}
            </span>
          </div>

          {/* Title & Key Highlights on Hero */}
          <div className="absolute bottom-6 left-6 right-6 text-white z-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-rose-300 text-sm font-medium mb-1">
                <MapPin className="w-4 h-4" />
                <span>{selectedDestination.country}</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight drop-shadow-md">
                {selectedDestination.name}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => toggleWishlist(selectedDestination.id)}
                className={`p-3 rounded-full backdrop-blur-md border transition-all ${
                  isWishlisted
                    ? "bg-rose-500 border-rose-500 text-white"
                    : "bg-white/20 border-white/30 text-white hover:bg-white/30"
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-white" : ""}`} />
              </button>

              <button
                onClick={handleShare}
                className="p-3 rounded-full bg-white/20 hover:bg-white/30 border border-white/30 text-white backdrop-blur-md transition-all"
              >
                <Share2 className="w-5 h-5" />
              </button>

              <button
                onClick={handlePlanTripClick}
                className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-600 text-white font-bold text-sm shadow-xl shadow-rose-500/25 hover:scale-105 transition-transform flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Plan AI Trip
              </button>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-8">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500">
                <Star className="w-5 h-5 fill-amber-500" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Rating</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {selectedDestination.rating} ({selectedDestination.reviewsCount.toLocaleString()} reviews)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Est. Price</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {formatPrice(selectedDestination.priceEstimate)} / person
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Best Season</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {selectedDestination.bestSeason}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-rose-500/10 text-rose-500">
                <Camera className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Landmarks</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">
                  {selectedDestination.landmarks.length} Verified
                </p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              About {selectedDestination.name}
            </h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              {selectedDestination.fullDescription}
            </p>
            
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedDestination.popularFor.map((item, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500" />
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* MUST-SEE FAMOUS LANDMARKS GALLERY */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Camera className="w-5 h-5 text-rose-500" />
                  Famous Landmarks in {selectedDestination.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verified landmark photos matching {selectedDestination.name}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {selectedDestination.landmarks.map((landmark) => (
                <div
                  key={landmark.id}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-44 w-full overflow-hidden">
                    <img
                      src={landmark.image}
                      alt={landmark.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-900/80 text-white backdrop-blur-md">
                      {landmark.category}
                    </span>
                    <span className="absolute bottom-2 left-2 text-xs font-bold text-white drop-shadow">
                      {landmark.name}
                    </span>
                  </div>

                  <div className="p-3 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2 mb-2">
                      {landmark.description}
                    </p>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                      <span>Fee: {landmark.entryFee || "Free"}</span>
                      <span className="text-amber-500 font-bold flex items-center gap-1">
                        ★ {landmark.rating}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Banner */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-600 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-rose-500/20">
            <div>
              <h4 className="text-lg font-extrabold">Ready to explore {selectedDestination.name}?</h4>
              <p className="text-xs text-rose-100 opacity-90">
                Let our Gemini AI generate your day-by-day itinerary with hotel, dining, and transit options!
              </p>
            </div>
            <button
              onClick={handlePlanTripClick}
              className="px-6 py-3 rounded-full bg-white text-slate-900 font-extrabold text-xs hover:bg-slate-100 transition-all whitespace-nowrap shadow-md"
            >
              Generate AI Itinerary
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
