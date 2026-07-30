import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Sparkles, Search, MapPin, Calendar, Users, Compass, Globe, Award, ShieldCheck } from "lucide-react";

export const HomeHero: React.FC = () => {
  const { setActiveView } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveView("planner");
  };

  return (
    <div className="relative overflow-hidden bg-slate-900 text-white rounded-3xl my-4 mx-4 sm:mx-6 lg:mx-8 border border-slate-800 shadow-2xl">
      {/* Background Animated Image / Video Simulation Overlay */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-overlay">
        <img
          src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=80"
          alt="Travel Banner"
          className="w-full h-full object-cover scale-105 animate-pulse transition-transform duration-10000"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-16 sm:py-24 text-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-rose-300 mb-6 shadow-inner">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Next-Gen Gemini AI Powered Trip Architect</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight leading-tight mb-6">
          Plan Your Dream Trip <br />
          <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-indigo-400 bg-clip-text text-transparent">
            In Seconds with AI
          </span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-slate-300 text-base sm:text-lg mb-10 leading-relaxed font-normal">
          Explore curated global destinations with authentic landmark photos, personalized day-by-day itineraries, interactive maps, and live budget optimization.
        </p>

        {/* Main Search Bar (Airbnb Style Floating Bar) */}
        <form
          onSubmit={handleSearchSubmit}
          className="max-w-4xl mx-auto bg-white/95 dark:bg-slate-900/95 p-3 rounded-3xl sm:rounded-full shadow-2xl border border-white/30 text-slate-900 dark:text-white backdrop-blur-xl flex flex-col sm:flex-row items-center gap-3"
        >
          {/* Destination Input */}
          <div className="flex-1 flex items-center gap-3 px-4 py-2 w-full border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-slate-800">
            <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
            <div className="text-left w-full">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Where to?
              </label>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Paris, Jaipur, Dubai, Tokyo, Rome..."
                className="w-full text-sm font-semibold bg-transparent focus:outline-none text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>
          </div>

          {/* Quick Category */}
          <div className="hidden md:flex items-center gap-3 px-4 py-2 border-r border-slate-200 dark:border-slate-800">
            <Compass className="w-5 h-5 text-indigo-500 shrink-0" />
            <div className="text-left">
              <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                Style
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="text-sm font-semibold bg-transparent focus:outline-none text-slate-900 dark:text-white cursor-pointer"
              >
                <option value="all" className="dark:bg-slate-900">All Travel Styles</option>
                <option value="luxury" className="dark:bg-slate-900">Luxury Vacations</option>
                <option value="beach" className="dark:bg-slate-900">Beach Holidays</option>
                <option value="honeymoon" className="dark:bg-slate-900">Honeymoon Specials</option>
                <option value="mountain" className="dark:bg-slate-900">Mountain Escapes</option>
              </select>
            </div>
          </div>

          {/* Search CTA */}
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl sm:rounded-full bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-600 text-white font-extrabold text-sm shadow-lg shadow-rose-500/30 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2 shrink-0"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate Itinerary</span>
          </button>
        </form>

        {/* Floating Trust Indicators */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-slate-300 text-xs font-semibold">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-emerald-400" />
            <span>20+ Iconic Destinations</span>
          </div>
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <span>100% Verified Landmarks</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-400" />
            <span>Smart Budget Optimization</span>
          </div>
        </div>

      </div>
    </div>
  );
};
