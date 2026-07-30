import React, { useState } from "react";
import { FLIGHTS_DATA } from "../data/flights";
import { useApp } from "../context/AppContext";
import { Plane, Calendar, ArrowRightLeft, Users, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export const FlightsView: React.FC = () => {
  const { formatPrice } = useApp();

  const [origin, setOrigin] = useState("New York (JFK)");
  const [destination, setDestination] = useState("Dubai (DXB)");
  const [departDate, setDepartDate] = useState("2026-08-15");
  const [passengers, setPassengers] = useState(1);
  const [classType, setClassType] = useState("Economy");
  const [selectedFlightId, setSelectedFlightId] = useState<string | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
          Global Flight Finder
        </h1>
        <p className="text-xs sm:text-sm text-slate-500">
          Compare non-stop and multi-city flights across top international airlines.
        </p>
      </div>

      {/* Flight Search Widget */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">From</label>
            <input
              type="text"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">To</label>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Departure Date</label>
            <input
              type="date"
              value={departDate}
              onChange={(e) => setDepartDate(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Class</label>
            <select
              value={classType}
              onChange={(e) => setClassType(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="Economy">Economy</option>
              <option value="Premium Economy">Premium Economy</option>
              <option value="Business">Business</option>
              <option value="First">First Class</option>
            </select>
          </div>

        </div>
      </div>

      {/* Flight Cards List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Available Flights
        </h2>

        <div className="space-y-4">
          {FLIGHTS_DATA.map((flight) => {
            const isSelected = selectedFlightId === flight.id;
            return (
              <div
                key={flight.id}
                className={`p-6 rounded-3xl bg-white dark:bg-slate-900 border transition-all duration-300 flex flex-col md:flex-row items-center justify-between gap-6 ${
                  isSelected
                    ? "border-rose-500 ring-2 ring-rose-500/20 shadow-xl"
                    : "border-slate-200/80 dark:border-slate-800 hover:border-slate-300"
                }`}
              >
                {/* Airline & Number */}
                <div className="flex items-center gap-4 w-full md:w-auto">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-2 shrink-0">
                    <Plane className="w-6 h-6 text-rose-500" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{flight.airline}</h3>
                    <p className="text-xs text-slate-400 font-semibold">{flight.flightNumber} • {flight.classType}</p>
                  </div>
                </div>

                {/* Times & Route */}
                <div className="flex items-center gap-6 w-full md:w-auto justify-between md:justify-center">
                  <div className="text-left">
                    <span className="text-lg font-black text-slate-900 dark:text-white">{flight.departureTime}</span>
                    <span className="text-xs text-slate-400 block font-bold">{flight.departureCode}</span>
                  </div>

                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-slate-400 font-bold flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {flight.duration}
                    </span>
                    <div className="w-24 h-0.5 bg-slate-200 dark:bg-slate-700 relative my-1">
                      <div className="w-2 h-2 rounded-full bg-rose-500 absolute top-[-3px] left-1/2 transform -translate-x-1/2" />
                    </div>
                    <span className="text-[10px] font-bold text-emerald-500">
                      {flight.stops === 0 ? "Non-stop" : `${flight.stops} Stop`}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-black text-slate-900 dark:text-white">{flight.arrivalTime}</span>
                    <span className="text-xs text-slate-400 block font-bold">{flight.arrivalCode}</span>
                  </div>
                </div>

                {/* Price & Action */}
                <div className="flex items-center justify-between md:justify-end gap-6 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                  <div className="text-left md:text-right">
                    <span className="text-[10px] text-slate-400 block font-medium">Per Passenger</span>
                    <span className="text-2xl font-black text-slate-900 dark:text-white">
                      {formatPrice(flight.price)}
                    </span>
                  </div>

                  <button
                    onClick={() => setSelectedFlightId(isSelected ? null : flight.id)}
                    className={`px-6 py-3 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                      isSelected
                        ? "bg-emerald-500 text-white shadow-md"
                        : "bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Selected</span>
                      </>
                    ) : (
                      <>
                        <span>Select Flight</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
