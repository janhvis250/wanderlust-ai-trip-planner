import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { InteractiveMap } from "./InteractiveMap";
import { exportItineraryToPDF } from "../utils/pdfExport";
import { downloadCalendarICS, openGoogleCalendarLink } from "../utils/calendarExport";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Calendar,
  DollarSign,
  Hotel,
  Utensils,
  Camera,
  Bus,
  CheckSquare,
  Shield,
  Phone,
  HelpCircle,
  Globe,
  Download,
  Share2,
  BookmarkCheck,
  Sun,
  Clock,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MapPin,
  FileText
} from "lucide-react";

export const ItineraryDisplay: React.FC = () => {
  const { currentItinerary, saveTrip, savedTrips, setActiveView, formatPrice } = useApp();

  const [activeDayTab, setActiveDayTab] = useState(1);
  const [checkedPacking, setCheckedPacking] = useState<Record<number, boolean>>({});

  if (!currentItinerary) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-8 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800">
        <Sparkles className="w-12 h-12 text-rose-500 mx-auto mb-4 animate-bounce" />
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No Active Itinerary</h2>
        <p className="text-xs sm:text-sm text-slate-500 mb-6">
          Generate a new trip or select a saved trip from your dashboard.
        </p>
        <button
          onClick={() => setActiveView("planner")}
          className="px-6 py-3 rounded-full bg-rose-500 text-white font-bold text-sm shadow-md"
        >
          Create New AI Itinerary
        </button>
      </div>
    );
  }

  const isSaved = savedTrips.some((t) => t.id === currentItinerary.id || t.destination === currentItinerary.destination);

  const handleSave = () => {
    saveTrip(currentItinerary);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const togglePackingItem = (index: number) => {
    setCheckedPacking(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const packingCount = currentItinerary.packingChecklist?.length || 0;
  const checkedCount = Object.values(checkedPacking).filter(Boolean).length;
  const packingProgress = packingCount > 0 ? Math.round((checkedCount / packingCount) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      
      {/* Top Back & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => setActiveView("planner")}
          className="flex items-center gap-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-rose-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Edit Trip Parameters</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSave}
            className={`px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all ${
              isSaved
                ? "bg-emerald-500 text-white shadow-md"
                : "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90"
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>{isSaved ? "Saved to Dashboard" : "Save Itinerary"}</span>
          </button>

          <button
            onClick={() => exportItineraryToPDF(currentItinerary)}
            className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-rose-500" />
            <span>Download PDF</span>
          </button>

          <button
            onClick={() => downloadCalendarICS(currentItinerary)}
            className="px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-indigo-500" />
            <span>Add to Calendar</span>
          </button>
        </div>
      </div>

      {/* Hero Summary Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Gemini AI Curated Itinerary</span>
          </div>

          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/10 text-white backdrop-blur-md">
            {currentItinerary.dailyItinerary.length} Days Trip
          </span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight mb-2">
            {currentItinerary.destination}
          </h1>
          <p className="text-rose-200 font-semibold text-base sm:text-lg">
            "{currentItinerary.tagline}"
          </p>
          <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed max-w-3xl">
            {currentItinerary.summary}
          </p>
        </div>

        {/* Estimated Cost Breakdown Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-6 border-t border-slate-800/80">
          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Est. Cost</span>
            <span className="text-lg font-black text-emerald-400">
              {currentItinerary.estimatedCosts.currency} {currentItinerary.estimatedCosts.total}
            </span>
          </div>

          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Flights / Transit</span>
            <span className="text-sm font-bold text-slate-200">
              {currentItinerary.estimatedCosts.currency} {currentItinerary.estimatedCosts.flightsOrTransit}
            </span>
          </div>

          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Stay</span>
            <span className="text-sm font-bold text-slate-200">
              {currentItinerary.estimatedCosts.currency} {currentItinerary.estimatedCosts.accommodation}
            </span>
          </div>

          <div className="bg-white/5 p-3 rounded-2xl border border-white/10">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Food & Dining</span>
            <span className="text-sm font-bold text-slate-200">
              {currentItinerary.estimatedCosts.currency} {currentItinerary.estimatedCosts.foodAndDining}
            </span>
          </div>

          <div className="bg-white/5 p-3 rounded-2xl border border-white/10 col-span-2 sm:col-span-1">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Activities</span>
            <span className="text-sm font-bold text-slate-200">
              {currentItinerary.estimatedCosts.currency} {currentItinerary.estimatedCosts.activitiesAndTours}
            </span>
          </div>
        </div>
      </div>

      {/* Destination Quick Info Cards */}
      {currentItinerary.destinationInfo && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
            <Sun className="w-8 h-8 text-amber-500 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Weather</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {currentItinerary.destinationInfo.weather}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
            <Globe className="w-8 h-8 text-indigo-500 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Currency & Exchange</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {currentItinerary.destinationInfo.exchangeRate || currentItinerary.destinationInfo.currency}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
            <Clock className="w-8 h-8 text-emerald-500 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Timezone</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {currentItinerary.destinationInfo.timezone}
              </p>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center gap-3">
            <FileText className="w-8 h-8 text-rose-500 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase text-slate-400">Language & Plug</p>
              <p className="text-xs font-bold text-slate-900 dark:text-white">
                {currentItinerary.destinationInfo.primaryLanguage}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* DAY-BY-DAY SCHEDULE */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-6 h-6 text-rose-500" />
              Day-by-Day Schedule
            </h2>
            <p className="text-xs text-slate-500">Morning, Afternoon, and Evening activities</p>
          </div>

          {/* Day Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
            {currentItinerary.dailyItinerary.map((d) => (
              <button
                key={d.day}
                onClick={() => setActiveDayTab(d.day)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold whitespace-nowrap transition-all ${
                  activeDayTab === d.day
                    ? "bg-rose-500 text-white shadow-md"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
                }`}
              >
                Day {d.day}
              </button>
            ))}
          </div>
        </div>

        {/* Active Day Content */}
        {currentItinerary.dailyItinerary
          .filter((d) => d.day === activeDayTab)
          .map((dayData) => (
            <div key={dayData.day} className="space-y-6 animate-fadeIn">
              <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
                <h3 className="text-lg font-bold text-rose-900 dark:text-rose-200">
                  Day {dayData.day}: {dayData.title}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Morning */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden">
                  <div className="w-2 h-full bg-amber-500 absolute top-0 left-0" />
                  <div className="flex items-center justify-between text-xs font-extrabold text-amber-600 dark:text-amber-400">
                    <span>🌅 Morning</span>
                    <span>{dayData.morning.time}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {dayData.morning.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {dayData.morning.description}
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {dayData.morning.location}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{dayData.morning.cost}</span>
                  </div>
                  {dayData.morning.tips && (
                    <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/60 p-2 rounded-xl">
                      💡 Tip: {dayData.morning.tips}
                    </p>
                  )}
                </div>

                {/* Afternoon */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden">
                  <div className="w-2 h-full bg-indigo-500 absolute top-0 left-0" />
                  <div className="flex items-center justify-between text-xs font-extrabold text-indigo-600 dark:text-indigo-400">
                    <span>☀️ Afternoon</span>
                    <span>{dayData.afternoon.time}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {dayData.afternoon.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {dayData.afternoon.description}
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {dayData.afternoon.location}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{dayData.afternoon.cost}</span>
                  </div>
                  {dayData.afternoon.tips && (
                    <p className="text-[11px] font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 p-2 rounded-xl">
                      💡 Tip: {dayData.afternoon.tips}
                    </p>
                  )}
                </div>

                {/* Evening */}
                <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-3 relative overflow-hidden">
                  <div className="w-2 h-full bg-rose-500 absolute top-0 left-0" />
                  <div className="flex items-center justify-between text-xs font-extrabold text-rose-600 dark:text-rose-400">
                    <span>🌙 Evening</span>
                    <span>{dayData.evening.time}</span>
                  </div>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white">
                    {dayData.evening.title}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {dayData.evening.description}
                  </p>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-rose-500" /> {dayData.evening.location}</span>
                    <span className="font-bold text-slate-900 dark:text-white">{dayData.evening.cost}</span>
                  </div>
                  {dayData.evening.tips && (
                    <p className="text-[11px] font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/60 p-2 rounded-xl">
                      💡 Tip: {dayData.evening.tips}
                    </p>
                  )}
                </div>

              </div>
            </div>
          ))}
      </div>

      {/* INTERACTIVE MAP */}
      <div className="space-y-4">
        <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <MapPin className="w-6 h-6 text-indigo-500" />
          Interactive Destination Map
        </h2>
        <p className="text-xs text-slate-500">
          Showing key hotels, attractions, metro stations, and dining points in {currentItinerary.destination}
        </p>
        <InteractiveMap
          center={{ lat: 48.8566, lng: 2.3522 }}
          destinationName={currentItinerary.destination}
        />
      </div>

      {/* RECOMMENDED HOTELS */}
      {currentItinerary.recommendedHotels && currentItinerary.recommendedHotels.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Hotel className="w-6 h-6 text-emerald-500" />
            Recommended Hotels
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {currentItinerary.recommendedHotels.map((hotel, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-amber-500">
                      {"★".repeat(hotel.stars || 4)} ({hotel.rating})
                    </span>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">
                      {hotel.pricePerNight} / night
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">{hotel.name}</h3>
                  <p className="text-xs text-slate-400 font-medium">{hotel.neighborhood}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">{hotel.description}</p>
                </div>

                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex flex-wrap gap-1.5">
                    {hotel.amenities.map((am, i) => (
                      <span key={i} className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                        {am}
                      </span>
                    ))}
                  </div>

                  <a
                    href="https://booking.com"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>Check Availability</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PACKING CHECKLIST WITH PROGRESS BAR */}
      {currentItinerary.packingChecklist && currentItinerary.packingChecklist.length > 0 && (
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-rose-500" />
                Smart Packing Checklist
              </h2>
              <p className="text-xs text-slate-500">
                {checkedCount} of {packingCount} items packed ({packingProgress}%)
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-rose-500 to-indigo-600 transition-all duration-500"
              style={{ width: `${packingProgress}%` }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentItinerary.packingChecklist.map((item, idx) => {
              const checked = !!checkedPacking[idx];
              return (
                <div
                  key={idx}
                  onClick={() => togglePackingItem(idx)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-center gap-3 ${
                    checked
                      ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-slate-500 line-through"
                      : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  <CheckCircle2 className={`w-5 h-5 shrink-0 ${checked ? "text-emerald-500 fill-emerald-500" : "text-slate-300"}`} />
                  <span className="text-xs font-semibold">{item}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SAFETY & EMERGENCY CONTACTS */}
      {currentItinerary.safetyAndEmergency && (
        <div className="p-8 rounded-3xl bg-gradient-to-br from-rose-500/10 via-amber-500/10 to-indigo-500/10 border border-rose-200 dark:border-rose-900/50 space-y-4">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Shield className="w-5 h-5 text-rose-500" />
            Safety Tips & Emergency Contacts
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-700 dark:text-slate-300">
            <div>
              <p className="font-bold mb-2 text-slate-900 dark:text-white">Safety Overview:</p>
              <ul className="space-y-1.5 list-disc list-inside">
                {currentItinerary.safetyAndEmergency.safetyTips?.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-2 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
              <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                <Phone className="w-4 h-4 text-rose-500" /> Emergency Numbers:
              </p>
              <p className="text-xs">
                <strong>Police:</strong> {currentItinerary.safetyAndEmergency.emergencyContacts?.police}
              </p>
              <p className="text-xs">
                <strong>Ambulance:</strong> {currentItinerary.safetyAndEmergency.emergencyContacts?.ambulance}
              </p>
              <p className="text-xs">
                <strong>Tourist Helpline:</strong> {currentItinerary.safetyAndEmergency.emergencyContacts?.touristHelpline}
              </p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
