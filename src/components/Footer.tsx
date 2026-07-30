import React from "react";
import { useApp } from "../context/AppContext";
import { Compass, Heart, Shield, Globe, Mail } from "lucide-react";

export const Footer: React.FC = () => {
  const { setActiveView } = useApp();

  return (
    <footer className="w-full bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Newsletter & Branding Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-12 border-b border-slate-800">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/20">
                <Compass className="w-6 h-6 animate-spin-slow" />
              </div>
              <span className="text-2xl font-black text-white">Wanderlust AI</span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Next-generation AI trip planner delivering day-by-day itineraries, landmark photos, real hotel prices, interactive maps, and budget optimization.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Subscribe to Travel Insights</h4>
            <div className="flex items-center gap-2 max-w-md">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
              <button className="px-6 py-3 rounded-2xl bg-rose-500 text-white font-bold text-xs hover:bg-rose-600 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-xs">
          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-wider">Top Destinations</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Paris, France</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Jaipur, India</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Dubai, UAE</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Tokyo, Japan</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Rome, Italy</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-wider">Travel Categories</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Luxury Vacations</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Beach Holidays</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Honeymoon Specials</button></li>
              <li><button onClick={() => setActiveView("home")} className="hover:text-white">Mountain Escapes</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-wider">AI Features</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActiveView("planner")} className="hover:text-white">AI Itinerary Architect</button></li>
              <li><button onClick={() => setActiveView("hotels")} className="hover:text-white">Hotel Finder</button></li>
              <li><button onClick={() => setActiveView("flights")} className="hover:text-white">Flight Compare</button></li>
              <li><button onClick={() => setActiveView("dashboard")} className="hover:text-white">Expense Tracker</button></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-bold text-white uppercase tracking-wider">Account & Support</h5>
            <ul className="space-y-2 text-slate-400">
              <li><button onClick={() => setActiveView("profile")} className="hover:text-white">User Profile</button></li>
              <li><button onClick={() => setActiveView("admin")} className="hover:text-white">Admin Portal</button></li>
              <li><button onClick={() => setActiveView("explore")} className="hover:text-white">Travel Guides</button></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Wanderlust AI Trip Planner. Crafted with React & Gemini AI.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
