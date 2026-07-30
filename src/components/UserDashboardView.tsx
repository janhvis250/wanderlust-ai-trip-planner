import React from "react";
import { useApp } from "../context/AppContext";
import { DESTINATIONS_DATA } from "../data/destinations";
import { Bookmark, Calendar, DollarSign, Trash2, MapPin, Sparkles, TrendingUp, Heart, ArrowRight } from "lucide-react";

export const UserDashboardView: React.FC = () => {
  const { savedTrips, deleteSavedTrip, wishlistIds, setCurrentItinerary, setActiveView, openDestinationModal, formatPrice, expenses } = useApp();

  const wishlistedDestinations = DESTINATIONS_DATA.filter((d) => wishlistIds.includes(d.id));

  const handleViewTrip = (trip: any) => {
    setCurrentItinerary(trip);
    setActiveView("itinerary");
  };

  const totalSpent = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            My Travel Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-500">
            Manage your saved AI itineraries, wishlists, and travel budget expenses.
          </p>
        </div>

        <button
          onClick={() => setActiveView("planner")}
          className="px-6 py-3 rounded-full bg-gradient-to-r from-rose-500 to-indigo-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/25 flex items-center gap-2 hover:scale-105 transition-transform"
        >
          <Sparkles className="w-4 h-4" />
          <span>Plan New Trip</span>
        </button>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-rose-500/10 text-rose-500">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{savedTrips.length}</span>
            <p className="text-xs font-semibold text-slate-400">Saved AI Itineraries</p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-indigo-500/10 text-indigo-500">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">{wishlistIds.length}</span>
            <p className="text-xs font-semibold text-slate-400">Wishlisted Cities</p>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="p-3.5 rounded-2xl bg-emerald-500/10 text-emerald-500">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-black text-slate-900 dark:text-white">${totalSpent}</span>
            <p className="text-xs font-semibold text-slate-400">Tracked Expenses</p>
          </div>
        </div>
      </div>

      {/* SAVED AI TRIPS */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <Bookmark className="w-6 h-6 text-rose-500" />
          Saved AI Itineraries
        </h2>

        {savedTrips.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-3">
            <Sparkles className="w-10 h-10 text-rose-400 mx-auto" />
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">No saved itineraries yet!</p>
            <button
              onClick={() => setActiveView("planner")}
              className="px-5 py-2.5 rounded-full bg-rose-500 text-white font-bold text-xs"
            >
              Generate your first trip
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTrips.map((trip) => (
              <div
                key={trip.id}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300">
                      {trip.days || 4} Days
                    </span>
                    <button
                      onClick={() => deleteSavedTrip(trip.id)}
                      className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                      title="Delete Itinerary"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                    {trip.destination}
                  </h3>
                  <p className="text-xs text-rose-500 font-semibold italic">
                    "{trip.tagline}"
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2 mt-2">
                    {trip.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-medium">Est. Total</span>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      {trip.estimatedCosts?.currency || "$"} {trip.estimatedCosts?.total || "1,200"}
                    </span>
                  </div>

                  <button
                    onClick={() => handleViewTrip(trip)}
                    className="px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs flex items-center gap-1.5 hover:opacity-90"
                  >
                    <span>View Itinerary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* WISHLISTED DESTINATIONS */}
      {wishlistedDestinations.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Heart className="w-6 h-6 text-indigo-500 fill-indigo-500" />
            Wishlisted Destinations
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {wishlistedDestinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => openDestinationModal(dest)}
                className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:shadow-md cursor-pointer flex items-center gap-4"
              >
                <img
                  src={dest.heroImage}
                  alt={dest.name}
                  className="w-16 h-16 rounded-2xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{dest.name}</h3>
                  <p className="text-xs text-slate-400">{dest.country}</p>
                  <span className="text-[11px] font-bold text-indigo-500 mt-1 inline-block">
                    {formatPrice(dest.priceEstimate)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
