import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { TravelStyle, TripPurpose, TransportationType } from "../types";
import {
  Sparkles,
  MapPin,
  Calendar,
  DollarSign,
  Users,
  Compass,
  Plane,
  Hotel,
  Activity,
  Utensils,
  Languages,
  Loader2,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

export const AITripPlannerView: React.FC = () => {
  const { setCurrentItinerary, setActiveView, currency, formatPrice } = useApp();

  const [startCity, setStartCity] = useState("New York");
  const [destination, setDestination] = useState("Paris");
  const [budget, setBudget] = useState("1500");
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(4);
  const [travelStyle, setTravelStyle] = useState<TravelStyle>("Standard");
  const [purpose, setPurpose] = useState<TripPurpose>("Vacation");
  const [transportation, setTransportation] = useState<TransportationType>("Flight");
  const [hotelRating, setHotelRating] = useState(4);
  const [foodPreference, setFoodPreference] = useState("Local Delicacies");
  const [languagePreference, setLanguagePreference] = useState("English");
  
  const [activities, setActivities] = useState<string[]>([
    "Sightseeing & Landmarks",
    "Food & Gastronomy",
    "Culture & Museums"
  ]);

  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("Analyzing Destination & Landmarks...");

  const activityOptions = [
    "Sightseeing & Landmarks",
    "Food & Gastronomy",
    "Culture & Museums",
    "Shopping & Markets",
    "Beach & Relaxation",
    "Adventure & Hiking",
    "Nightlife & Shows",
    "Photography & Views"
  ];

  const handleActivityToggle = (act: string) => {
    setActivities(prev =>
      prev.includes(act) ? prev.filter(a => a !== act) : [...prev, act]
    );
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination.trim()) return;

    setLoading(true);
    setLoadingStep(`Searching landmark databases for ${destination}...`);

    setTimeout(() => {
      setLoadingStep("Calling Gemini AI Model to organize morning, afternoon, and evening schedules...");
    }, 1500);

    setTimeout(() => {
      setLoadingStep("Curating top rated hotels, restaurants, safety tips, and local transit...");
    }, 3200);

    try {
      const res = await fetch("/api/trip/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          startCity,
          destination,
          budget,
          travelers,
          travelStyle,
          purpose,
          transportation,
          days,
          hotelRating,
          activities,
          foodPreference,
          languagePreference,
          currency
        })
      });

      const data = await res.json();
      if (data.itinerary) {
        data.itinerary.startCity = startCity;
        data.itinerary.days = days;
        data.itinerary.travelers = travelers;
        setCurrentItinerary(data.itinerary);
        setActiveView("itinerary");
      }
    } catch (err) {
      console.error("Failed to generate trip:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Page Title Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 font-bold text-xs border border-rose-200 dark:border-rose-800">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Gemini AI Architect</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Craft Your Customized Itinerary
        </h1>
        <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          Fill in your preferences below to receive an instant day-by-day plan complete with landmark photos, estimated budgets, hotels, dining, and safety guides.
        </p>
      </div>

      {/* Main Form Box */}
      <form
        onSubmit={handleGenerate}
        className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-8"
      >
        
        {/* Step 1: Origins & Destination */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <MapPin className="w-5 h-5 text-rose-500" />
            1. Origin & Destination
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Starting City
              </label>
              <input
                type="text"
                value={startCity}
                onChange={(e) => setStartCity(e.target.value)}
                placeholder="e.g. New York, London, Delhi"
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Destination City / Country
              </label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Paris, Jaipur, Dubai, Tokyo, Rome, Goa"
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Step 2: Duration, Budget & Travelers */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Calendar className="w-5 h-5 text-indigo-500" />
            2. Duration, Budget & Travelers
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Number of Days ({days} Days)
              </label>
              <input
                type="range"
                min={1}
                max={14}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full accent-rose-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 font-semibold mt-1">
                <span>1 Day</span>
                <span>7 Days</span>
                <span>14 Days</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Budget Target ({currency})
              </label>
              <div className="relative">
                <DollarSign className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full pl-9 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  placeholder="e.g. 1500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Travelers
              </label>
              <div className="relative">
                <Users className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={travelers}
                  onChange={(e) => setTravelers(Number(e.target.value))}
                  className="w-full pl-9 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Step 3: Travel Style, Purpose & Transportation */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Compass className="w-5 h-5 text-amber-500" />
            3. Style, Purpose & Transportation
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Travel Style
              </label>
              <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
                {(["Budget", "Standard", "Luxury"] as TravelStyle[]).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setTravelStyle(st)}
                    className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
                      travelStyle === st
                        ? "bg-rose-500 text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Purpose
              </label>
              <select
                value={purpose}
                onChange={(e) => setPurpose(e.target.value as TripPurpose)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="Vacation">Vacation</option>
                <option value="Honeymoon">Honeymoon</option>
                <option value="Family">Family</option>
                <option value="Business">Business</option>
                <option value="Solo">Solo</option>
                <option value="Friends">Friends</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Primary Transportation
              </label>
              <select
                value={transportation}
                onChange={(e) => setTransportation(e.target.value as TransportationType)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="Flight">Flight ✈️</option>
                <option value="Train">Train 🚆</option>
                <option value="Bus">Bus 🚌</option>
                <option value="Car">Car / Road Trip 🚗</option>
              </select>
            </div>
          </div>
        </div>

        {/* Step 4: Accommodation, Food & Preferences */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
            <Hotel className="w-5 h-5 text-emerald-500" />
            4. Preferences & Dining
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Preferred Hotel Rating ({hotelRating} Stars)
              </label>
              <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-2xl border border-slate-200 dark:border-slate-700 justify-around">
                {[3, 4, 5].map((stars) => (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => setHotelRating(stars)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      hotelRating === stars
                        ? "bg-amber-500 text-white"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-200"
                    }`}
                  >
                    ★ {stars} Star
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Food Preference
              </label>
              <select
                value={foodPreference}
                onChange={(e) => setFoodPreference(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="Local Delicacies">Local Specialties & Fine Dining</option>
                <option value="Vegetarian">100% Vegetarian</option>
                <option value="Vegan">Vegan</option>
                <option value="Halal">Halal Certified</option>
                <option value="Street Food">Street Food & Local Markets</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                Language Preference
              </label>
              <input
                type="text"
                value={languagePreference}
                onChange={(e) => setLanguagePreference(e.target.value)}
                placeholder="e.g. English, French, Hindi"
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-rose-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Step 5: Activity Checklist */}
        <div className="space-y-4">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
            Preferred Activities & Interests
          </label>

          <div className="flex flex-wrap gap-2">
            {activityOptions.map((act) => {
              const selected = activities.includes(act);
              return (
                <button
                  key={act}
                  type="button"
                  onClick={() => handleActivityToggle(act)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-2 border ${
                    selected
                      ? "bg-rose-500 text-white border-rose-500 shadow-md"
                      : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <CheckCircle2 className={`w-3.5 h-3.5 ${selected ? "text-white" : "text-slate-400"}`} />
                  {act}
                </button>
              );
            })}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            disabled={loading}
            className="w-full py-5 rounded-2xl bg-gradient-to-r from-rose-500 via-amber-500 to-indigo-600 text-white font-extrabold text-base shadow-xl shadow-rose-500/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-6 h-6 animate-spin text-white" />
                <span className="animate-pulse">{loadingStep}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 text-amber-300" />
                <span>Generate Complete AI Itinerary</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

      </form>
    </div>
  );
};
