import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Calculator, DollarSign, PieChart, Sparkles, CheckCircle2 } from "lucide-react";

export const AIBudgetCalculatorModal: React.FC = () => {
  const { isBudgetCalcOpen, setBudgetCalcOpen, formatPrice } = useApp();

  const [destination, setDestination] = useState("Paris");
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(2);
  const [style, setStyle] = useState<"budget" | "standard" | "luxury">("standard");

  if (!isBudgetCalcOpen) return null;

  const multiplier = style === "budget" ? 80 : style === "standard" ? 180 : 450;
  const flightEstimate = travelers * (style === "budget" ? 350 : style === "standard" ? 700 : 1800);
  const stayEstimate = days * (multiplier * 0.45);
  const foodEstimate = days * travelers * (style === "budget" ? 30 : style === "standard" ? 65 : 160);
  const sightEstimate = days * travelers * (style === "budget" ? 20 : style === "standard" ? 45 : 120);
  const bufferEstimate = Math.round((stayEstimate + foodEstimate + sightEstimate) * 0.1);

  const grandTotal = Math.round(flightEstimate + stayEstimate + foodEstimate + sightEstimate + bufferEstimate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={() => setBudgetCalcOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">AI Budget Calculator</h2>
            <p className="text-xs text-slate-500">Estimate your trip expenses instantly</p>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Destination</label>
              <input
                type="text"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Travelers</label>
              <input
                type="number"
                min={1}
                value={travelers}
                onChange={(e) => setTravelers(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Days</label>
              <input
                type="number"
                min={1}
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Style</label>
              <select
                value={style}
                onChange={(e) => setStyle(e.target.value as any)}
                className="w-full px-3.5 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              >
                <option value="budget">Budget</option>
                <option value="standard">Standard</option>
                <option value="luxury">Luxury</option>
              </select>
            </div>
          </div>
        </div>

        {/* Calculated Breakdown */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
            <span className="text-xs font-bold text-slate-500">Estimated Total Cost</span>
            <span className="text-xl font-black text-rose-500">{formatPrice(grandTotal)}</span>
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>✈️ Flights / Transport:</span>
              <span className="font-bold">{formatPrice(flightEstimate)}</span>
            </div>
            <div className="flex justify-between">
              <span>🏨 Stay / Accommodation:</span>
              <span className="font-bold">{formatPrice(stayEstimate)}</span>
            </div>
            <div className="flex justify-between">
              <span>🍽️ Meals & Dining:</span>
              <span className="font-bold">{formatPrice(foodEstimate)}</span>
            </div>
            <div className="flex justify-between">
              <span>🎟️ Sightseeing & Activities:</span>
              <span className="font-bold">{formatPrice(sightEstimate)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>🛡️ Buffer & Miscellaneous:</span>
              <span className="font-bold">{formatPrice(bufferEstimate)}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
