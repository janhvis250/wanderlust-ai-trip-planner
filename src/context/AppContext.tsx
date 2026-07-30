import React, { createContext, useContext, useState, useEffect } from "react";
import { CurrencyCode, GeneratedItinerary, Destination, UserProfile, ExpenseItem } from "../types";
import { DESTINATIONS_DATA } from "../data/destinations";

interface AppContextType {
  activeView: string;
  setActiveView: (view: string) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  toggleDarkMode: () => void;
  currency: CurrencyCode;
  setCurrency: (code: CurrencyCode) => void;
  currencyRate: number;
  formatPrice: (amountInUSD: number) => string;
  selectedDestination: Destination | null;
  setSelectedDestination: (dest: Destination | null) => void;
  openDestinationModal: (dest: Destination) => void;
  currentItinerary: GeneratedItinerary | null;
  setCurrentItinerary: (itinerary: GeneratedItinerary | null) => void;
  savedTrips: GeneratedItinerary[];
  saveTrip: (trip: GeneratedItinerary) => void;
  removeTrip: (id: string) => void;
  wishlistIds: string[];
  toggleWishlist: (destId: string) => void;
  user: UserProfile | null;
  setUser: React.Dispatch<React.SetStateAction<UserProfile | null>>;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  budgetCalcOpen: boolean;
  setBudgetCalcOpen: (open: boolean) => void;
  currencyConverterOpen: boolean;
  setCurrencyConverterOpen: (open: boolean) => void;
  chatbotOpen: boolean;
  setChatbotOpen: (open: boolean) => void;
  expenses: ExpenseItem[];
  addExpense: (expense: Omit<ExpenseItem, "id">) => void;
  removeExpense: (id: string) => void;
  isOffline: boolean;
}

const CURRENCY_RATES: Record<CurrencyCode, { rate: number; symbol: string }> = {
  USD: { rate: 1, symbol: "$" },
  EUR: { rate: 0.92, symbol: "€" },
  GBP: { rate: 0.78, symbol: "£" },
  INR: { rate: 83.5, symbol: "₹" },
  JPY: { rate: 155.2, symbol: "¥" },
  AUD: { rate: 1.52, symbol: "A$" },
  AED: { rate: 3.67, symbol: "AED " }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<string>("home");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [currentItinerary, setCurrentItinerary] = useState<GeneratedItinerary | null>(null);
  const [savedTrips, setSavedTrips] = useState<GeneratedItinerary[]>(() => {
    try {
      const stored = localStorage.getItem("wanderlust_saved_trips");
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem("wanderlust_wishlist");
      return stored ? JSON.parse(stored) : ["paris", "jaipur", "dubai"];
    } catch (e) {
      return ["paris", "jaipur"];
    }
  });

  const [user, setUser] = useState<UserProfile | null>({
    uid: "user-101",
    displayName: "Janhvi Singh",
    email: "singhjanhvi2006@gmail.com",
    photoURL: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    role: "user",
    interests: ["Heritage & History", "Luxury Hotels", "Photography", "Fine Dining"],
    savedTripIds: [],
    wishlistDestinationIds: ["paris", "jaipur"],
    homeCity: "New York",
    notificationsEnabled: true,
    memberSince: "January 2026"
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [budgetCalcOpen, setBudgetCalcOpen] = useState(false);
  const [currencyConverterOpen, setCurrencyConverterOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  const [expenses, setExpenses] = useState<ExpenseItem[]>([
    { id: "e1", category: "Flight", title: "Emirates NYC to Dubai Flight", amount: 780, currency: "USD", date: "2026-07-20" },
    { id: "e2", category: "Hotel", title: "Atlantis The Royal Deposit", amount: 520, currency: "USD", date: "2026-07-21" },
    { id: "e3", category: "Activities", title: "Burj Khalifa Observation Deck", amount: 45, currency: "USD", date: "2026-07-22" }
  ]);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("wanderlust_saved_trips", JSON.stringify(savedTrips));
    } catch (e) {}
  }, [savedTrips]);

  useEffect(() => {
    try {
      localStorage.setItem("wanderlust_wishlist", JSON.stringify(wishlistIds));
    } catch (e) {}
  }, [wishlistIds]);

  const toggleDarkMode = () => {
    setDarkMode(prev => !prev);
  };

  const formatPrice = (amountInUSD: number) => {
    const rateInfo = CURRENCY_RATES[currency] || CURRENCY_RATES.USD;
    const converted = Math.round(amountInUSD * rateInfo.rate);
    return `${rateInfo.symbol}${converted.toLocaleString()}`;
  };

  const openDestinationModal = (dest: Destination) => {
    setSelectedDestination(dest);
  };

  const saveTrip = (trip: GeneratedItinerary) => {
    const tripWithId = { ...trip, id: trip.id || `trip-${Date.now()}`, createdAt: new Date().toLocaleDateString() };
    setSavedTrips(prev => [tripWithId, ...prev.filter(t => t.id !== tripWithId.id)]);
  };

  const removeTrip = (id: string) => {
    setSavedTrips(prev => prev.filter(t => t.id !== id));
  };

  const toggleWishlist = (destId: string) => {
    setWishlistIds(prev =>
      prev.includes(destId) ? prev.filter(id => id !== destId) : [...prev, destId]
    );
  };

  const addExpense = (item: Omit<ExpenseItem, "id">) => {
    const newExpense = { ...item, id: `exp-${Date.now()}` };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const removeExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        activeView,
        setActiveView,
        darkMode,
        setDarkMode,
        toggleDarkMode,
        currency,
        setCurrency,
        currencyRate: CURRENCY_RATES[currency]?.rate || 1,
        formatPrice,
        selectedDestination,
        setSelectedDestination,
        openDestinationModal,
        currentItinerary,
        setCurrentItinerary,
        savedTrips,
        saveTrip,
        removeTrip,
        wishlistIds,
        toggleWishlist,
        user,
        setUser,
        authModalOpen,
        setAuthModalOpen,
        budgetCalcOpen,
        setBudgetCalcOpen,
        currencyConverterOpen,
        setCurrencyConverterOpen,
        chatbotOpen,
        setChatbotOpen,
        expenses,
        addExpense,
        removeExpense,
        isOffline
      }}
    >
      <div className={darkMode ? "dark bg-slate-950 text-slate-100 min-h-screen" : "bg-slate-50 text-slate-900 min-h-screen"}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
