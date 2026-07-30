import React, { useState } from "react";
import { HomeHero } from "./HomeHero";
import { DestinationCard } from "./DestinationCard";
import { DESTINATIONS_DATA } from "../data/destinations";
import { Sparkles, Flame, Compass, Sun, Mountain, Heart, Shield, Waves, Palmtree, UserCheck, Users, Luggage, Globe } from "lucide-react";

export const HomeView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: "All Destinations", icon: Globe },
    { id: "popular", label: "Popular", icon: Sparkles },
    { id: "trending", label: "Trending", icon: Flame },
    { id: "weekend", label: "Weekend Getaways", icon: Compass },
    { id: "international", label: "International", icon: Luggage },
    { id: "adventure", label: "Adventure", icon: Shield },
    { id: "luxury", label: "Luxury", icon: Sun },
    { id: "beach", label: "Beach Holidays", icon: Palmtree },
    { id: "mountain", label: "Mountain Escapes", icon: Mountain },
    { id: "solo", label: "Solo Travel", icon: UserCheck },
    { id: "family", label: "Family Travel", icon: Users },
    { id: "honeymoon", label: "Honeymoon Packages", icon: Heart },
  ];

  const filteredDestinations = activeCategory === "all"
    ? DESTINATIONS_DATA
    : DESTINATIONS_DATA.filter(d => d.category === activeCategory || d.popularFor.some(p => p.toLowerCase().includes(activeCategory)));

  return (
    <div className="space-y-10 pb-16">
      
      {/* Hero Section */}
      <HomeHero />

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none scroll-smooth">
          {categories.map((cat) => {
            const IconComp = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg scale-105"
                    : "bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-800"
                }`}
              >
                <IconComp className={`w-4 h-4 ${isActive ? "text-rose-400" : "text-slate-400"}`} />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              {categories.find(c => c.id === activeCategory)?.label || "Handcrafted Destinations"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
              Every city displays its own verified famous landmark photos with no incorrect placeholders.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 w-fit">
            Showing {filteredDestinations.length} Destinations
          </span>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDestinations.map((dest) => (
            <DestinationCard key={dest.id} destination={dest} />
          ))}
        </div>

        {/* Bottom Banner Feature */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-xl space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30">
              Personalized Travel AI
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Can't find your destination? Let Gemini AI design it for you!
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Enter any city in the world, set your budget, travelers, travel style, and food preference to generate a customized day-by-day plan in seconds.
            </p>
          </div>

          <div className="relative z-10">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-600 text-white font-extrabold text-sm shadow-xl shadow-rose-500/30 hover:scale-105 transition-transform"
            >
              Start AI Trip Generator
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
