import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { User, Mail, Globe, Shield, Moon, Sun, LogOut, CheckCircle2 } from "lucide-react";

export const ProfileView: React.FC = () => {
  const { user, setUser, darkMode, toggleDarkMode, currency, setCurrency, setAuthModalOpen } = useApp();

  const [displayName, setDisplayName] = useState(user?.displayName || "Guest Traveler");
  const [email, setEmail] = useState(user?.email || "guest@wanderlust.ai");
  const [bio, setBio] = useState("Passionate globetrotter exploring hidden gems with AI.");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (user) {
      setUser({ ...user, displayName, email });
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Profile Banner Card */}
      <div className="p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xl relative overflow-hidden space-y-6">
        
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            src={user?.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"}
            alt="Profile Avatar"
            className="w-24 h-24 rounded-full object-cover border-4 border-rose-500 shadow-lg"
            referrerPolicy="no-referrer"
          />

          <div className="text-center sm:text-left space-y-1">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              {displayName}
            </h1>
            <p className="text-xs font-semibold text-rose-500">{email}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md">{bio}</p>
          </div>
        </div>

        {/* Profile Settings Form */}
        <form onSubmit={handleSaveProfile} className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Full Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Travel Bio
            </label>
            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-opacity"
            >
              Save Profile Changes
            </button>

            {savedSuccess && (
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Profile Updated!
              </span>
            )}
          </div>
        </form>

        {/* Global Settings */}
        <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">App Preferences</h3>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              {darkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
              <div>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Dark Mode Theme</p>
                <p className="text-[10px] text-slate-400">Toggle between light and dark UI themes</p>
              </div>
            </div>

            <button
              onClick={toggleDarkMode}
              className="px-4 py-1.5 rounded-full bg-slate-200 dark:bg-slate-700 text-xs font-bold"
            >
              {darkMode ? "Enabled" : "Disabled"}
            </button>
          </div>

          {user ? (
            <button
              onClick={handleSignOut}
              className="w-full py-3 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-rose-100"
            >
              <LogOut className="w-4 h-4" /> Sign Out of Account
            </button>
          ) : (
            <button
              onClick={() => setAuthModalOpen(true)}
              className="w-full py-3 rounded-2xl bg-rose-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              Sign In to Account
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
