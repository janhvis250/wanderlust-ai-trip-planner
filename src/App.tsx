import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomeView } from "./components/HomeView";
import { AITripPlannerView } from "./components/AITripPlannerView";
import { ItineraryDisplay } from "./components/ItineraryDisplay";
import { HotelsView } from "./components/HotelsView";
import { FlightsView } from "./components/FlightsView";
import { ExploreView } from "./components/ExploreView";
import { UserDashboardView } from "./components/UserDashboardView";
import { ProfileView } from "./components/ProfileView";
import { AdminPanelView } from "./components/AdminPanelView";

import { DestinationModal } from "./components/DestinationModal";
import { AuthModal } from "./components/AuthModal";
import { AIBudgetCalculatorModal } from "./components/AIBudgetCalculatorModal";
import { CurrencyConverterModal } from "./components/CurrencyConverterModal";
import { ChatbotWidget } from "./components/ChatbotWidget";

const MainContent: React.FC = () => {
  const { activeView } = useApp();

  return (
    <main className="flex-1 min-h-screen">
      {activeView === "home" && <HomeView />}
      {activeView === "planner" && <AITripPlannerView />}
      {activeView === "itinerary" && <ItineraryDisplay />}
      {activeView === "hotels" && <HotelsView />}
      {activeView === "flights" && <FlightsView />}
      {activeView === "explore" && <ExploreView />}
      {activeView === "dashboard" && <UserDashboardView />}
      {activeView === "profile" && <ProfileView />}
      {activeView === "admin" && <AdminPanelView />}
    </main>
  );
};

export function App() {
  return (
    <AppProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans">
        
        {/* Navigation Bar */}
        <Navbar />

        {/* Dynamic View Handler */}
        <MainContent />

        {/* Modals & Drawer Overlays */}
        <DestinationModal />
        <AuthModal />
        <AIBudgetCalculatorModal />
        <CurrencyConverterModal />
        <ChatbotWidget />

        {/* Global Footer */}
        <Footer />

      </div>
    </AppProvider>
  );
}

export default App;
