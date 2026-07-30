import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CurrencyCode } from "../types";
import {
  Compass,
  Sparkles,
  Hotel,
  Plane,
  Compass as ExploreIcon,
  Bookmark,
  User,
  Sun,
  Moon,
  Calculator,
  RefreshCw,
  MessageSquare,
  ShieldCheck,
  Menu,
  X,
  Globe
} from "lucide-react";

export const Navbar: React.FC = () => {
  const {
    activeView,
    setActiveView,
    darkMode,
    toggleDarkMode,
    currency,
    setCurrency,
    user,
    setAuthModalOpen,
    setBudgetCalcOpen,
    setCurrencyConverterOpen,
    setChatbotOpen,
    savedTrips
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currencies: CurrencyCode[] = ["USD", "EUR", "GBP", "INR", "JPY", "AUD", "AED"];

  const handleNavClick = (view: string) => {
    setActiveView(view);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-500 via-amber-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-rose-500/20 group-hover:scale-105 transition-transform">
              <Compass className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Wanderlust
              </span>
              <span className="ml-1 text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                AI
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700">
            <button
              onClick={() => handleNavClick("home")}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-2 ${
                activeView === "home"
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Globe className="w-4 h-4" />
              Destinations
            </button>

            <button
              onClick={() => handleNavClick("planner")}
              className={`px-4 py-2 text-sm font-semibold rounded-full transition-all flex items-center gap-2 ${
                activeView === "planner" || activeView === "itinerary"
                  ? "bg-gradient-to-r from-rose-500 to-indigo-600 text-white shadow-md shadow-rose-500/20"
                  : "text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-slate-800"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              AI Planner
            </button>

            <button
              onClick={() => handleNavClick("explore")}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-2 ${
                activeView === "explore"
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <ExploreIcon className="w-4 h-4" />
              Explore Hub
            </button>

            <button
              onClick={() => handleNavClick("hotels")}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-2 ${
                activeView === "hotels"
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Hotel className="w-4 h-4" />
              Hotels
            </button>

            <button
              onClick={() => handleNavClick("flights")}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-all flex items-center gap-2 ${
                activeView === "flights"
                  ? "bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Plane className="w-4 h-4" />
              Flights
            </button>
          </nav>

          {/* Right Action Tools */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Quick AI Tools Dropdown / Buttons */}
            <button
              onClick={() => setBudgetCalcOpen(true)}
              title="AI Budget Calculator"
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <Calculator className="w-5 h-5" />
            </button>

            <button
              onClick={() => setCurrencyConverterOpen(true)}
              title="Currency Converter"
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
            </button>

            {/* Currency Selector */}
            <div className="relative group">
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="appearance-none bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold py-2 pl-3 pr-7 rounded-full border border-slate-200 dark:border-slate-700 cursor-pointer focus:outline-none focus:ring-2 focus:ring-rose-500"
              >
                {currencies.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Saved Trips Shortcut */}
            <button
              onClick={() => handleNavClick("dashboard")}
              className="relative p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Saved Trips & Dashboard"
            >
              <Bookmark className="w-5 h-5" />
              {savedTrips.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {savedTrips.length}
                </span>
              )}
            </button>

            {/* AI Assistant Chat Launcher */}
            <button
              onClick={() => setChatbotOpen(true)}
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 font-semibold text-xs border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Ask WanderAI</span>
            </button>

            {/* User Profile / Auth */}
            {user ? (
              <div
                onClick={() => handleNavClick("profile")}
                className="flex items-center gap-2 p-1 pl-3 rounded-full border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all cursor-pointer bg-slate-50 dark:bg-slate-800/80"
              >
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {user.displayName.split(" ")[0]}
                </span>
                <img
                  src={user.photoURL}
                  alt={user.displayName}
                  className="w-8 h-8 rounded-full object-cover border-2 border-rose-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <button
                onClick={() => setAuthModalOpen(true)}
                className="px-4 py-2 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
              >
                Sign In
              </button>
            )}

            {/* Admin Portal Quick Access */}
            <button
              onClick={() => handleNavClick("admin")}
              title="Admin Panel"
              className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <ShieldCheck className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full text-slate-600 dark:text-slate-300"
            >
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => handleNavClick("home")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2"
            >
              <Globe className="w-4 h-4 text-rose-500" /> Home
            </button>
            <button
              onClick={() => handleNavClick("planner")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-gradient-to-r from-rose-500 to-indigo-600 text-white flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> AI Planner
            </button>
            <button
              onClick={() => handleNavClick("explore")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2"
            >
              <ExploreIcon className="w-4 h-4 text-indigo-500" /> Explore
            </button>
            <button
              onClick={() => handleNavClick("hotels")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2"
            >
              <Hotel className="w-4 h-4 text-emerald-500" /> Hotels
            </button>
            <button
              onClick={() => handleNavClick("flights")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2"
            >
              <Plane className="w-4 h-4 text-sky-500" /> Flights
            </button>
            <button
              onClick={() => handleNavClick("dashboard")}
              className="p-3 text-left font-medium text-sm rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center gap-2"
            >
              <Bookmark className="w-4 h-4 text-amber-500" /> Dashboard
            </button>
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={() => { setChatbotOpen(true); setMobileMenuOpen(false); }}
              className="px-4 py-2 rounded-full bg-indigo-600 text-white text-xs font-semibold flex items-center gap-2"
            >
              <MessageSquare className="w-4 h-4" /> WanderAI Chat
            </button>
            <button
              onClick={() => handleNavClick("admin")}
              className="px-4 py-2 rounded-full bg-slate-200 dark:bg-slate-800 text-xs font-semibold"
            >
              Admin Panel
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
