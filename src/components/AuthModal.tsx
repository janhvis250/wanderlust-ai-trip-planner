import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { X, Lock, Mail, Phone, ShieldCheck, ArrowRight } from "lucide-react";

export const AuthModal: React.FC = () => {
  const { isAuthModalOpen, setAuthModalOpen, setUser } = useApp();
  const [authMethod, setAuthMethod] = useState<"google" | "phone" | "email">("google");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input");

  if (!isAuthModalOpen) return null;

  const handleSimulatedGoogleAuth = () => {
    setUser({
      uid: "usr_google_123",
      displayName: "Alex Morgan",
      email: "alex.morgan@wanderlust.ai",
      photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    });
    setAuthModalOpen(false);
  };

  const handlePhoneSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("otp");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setUser({
      uid: "usr_phone_456",
      displayName: "Traveler " + phone.slice(-4),
      email: `${phone}@wanderlust.ai`,
      photoURL: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    });
    setAuthModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200/80 dark:border-slate-800 space-y-6">
        
        {/* Close Button */}
        <button
          onClick={() => setAuthModalOpen(false)}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center space-y-1">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-rose-500/20">
            <Lock className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 dark:text-white">Sign In to Wanderlust</h2>
          <p className="text-xs text-slate-500">Sync your saved trips, wishlists, and travel preferences.</p>
        </div>

        {/* Method Switcher Tabs */}
        <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            onClick={() => { setAuthMethod("google"); setStep("input"); }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              authMethod === "google" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500"
            }`}
          >
            Google
          </button>
          <button
            onClick={() => { setAuthMethod("phone"); setStep("input"); }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              authMethod === "phone" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500"
            }`}
          >
            Phone OTP
          </button>
          <button
            onClick={() => { setAuthMethod("email"); setStep("input"); }}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
              authMethod === "email" ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm" : "text-slate-500"
            }`}
          >
            Email
          </button>
        </div>

        {/* Google One-Click */}
        {authMethod === "google" && (
          <div className="space-y-4">
            <button
              onClick={handleSimulatedGoogleAuth}
              className="w-full py-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 font-bold text-xs text-slate-800 dark:text-slate-200 flex items-center justify-center gap-3 transition-colors shadow-sm"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google</span>
            </button>
          </div>
        )}

        {/* Phone OTP */}
        {authMethod === "phone" && (
          <div>
            {step === "input" ? (
              <form onSubmit={handlePhoneSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Mobile Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 555-019-2834"
                    required
                    className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-rose-500 text-white font-bold text-xs shadow-md"
                >
                  Send OTP Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Enter 6-Digit OTP</label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="123456"
                    required
                    maxLength={6}
                    className="w-full px-4 py-3 text-center text-lg tracking-widest font-black rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-2xl bg-emerald-500 text-white font-bold text-xs shadow-md"
                >
                  Verify & Sign In
                </button>
              </form>
            )}
          </div>
        )}

        {/* Email */}
        {authMethod === "email" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setUser({
                uid: "usr_email_789",
                displayName: email.split("@")[0],
                email,
                photoURL: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
              });
              setAuthModalOpen(false);
            }}
            className="space-y-4"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-white"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-indigo-600 text-white font-bold text-xs shadow-md"
            >
              Sign In with Email
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
