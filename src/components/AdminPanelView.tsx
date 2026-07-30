import React, { useState } from "react";
import { DESTINATIONS_DATA } from "../data/destinations";
import { TRAVEL_BLOGS } from "../data/explore";
import { ShieldCheck, Users, MapPin, BookOpen, Package, Plus, Trash2, Edit, Check } from "lucide-react";

export const AdminPanelView: React.FC = () => {
  const [activeAdminTab, setActiveAdminTab] = useState<"destinations" | "users" | "blogs" | "packages">("destinations");

  const [destinations, setDestinations] = useState(DESTINATIONS_DATA);
  const [newCityName, setNewCityName] = useState("");
  const [newCountry, setNewCountry] = useState("");

  const handleAddDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCityName.trim()) return;

    const newDest: any = {
      id: "dest_" + Date.now(),
      name: newCityName,
      country: newCountry || "Global",
      heroImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
      shortDescription: `New destination added via Admin panel.`,
      fullDescription: `Full description for ${newCityName}.`,
      rating: 4.8,
      reviewsCount: 120,
      priceEstimate: 1200,
      category: "popular",
      bestSeason: "Oct - Mar",
      landmarks: [],
      popularFor: ["Sightseeing"]
    };

    setDestinations([newDest, ...destinations]);
    setNewCityName("");
    setNewCountry("");
  };

  const handleDeleteDestination = (id: string) => {
    setDestinations(destinations.filter(d => d.id !== id));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 text-xs font-bold mb-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Admin Management Portal</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white">Wanderlust Dashboard</h1>
        </div>

        <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1">
          {[
            { id: "destinations", label: "Destinations", icon: MapPin },
            { id: "users", label: "Users", icon: Users },
            { id: "blogs", label: "Blogs", icon: BookOpen },
            { id: "packages", label: "Packages", icon: Package },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeAdminTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveAdminTab(tab.id as any)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${
                  isActive
                    ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Destinations Management */}
      {activeAdminTab === "destinations" && (
        <div className="space-y-6">
          
          {/* Add Form */}
          <form
            onSubmit={handleAddDestination}
            className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4"
          >
            <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-rose-500" /> Add New Destination
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                value={newCityName}
                onChange={(e) => setNewCityName(e.target.value)}
                placeholder="City Name (e.g. Kyoto)"
                className="px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                required
              />
              <input
                type="text"
                value={newCountry}
                onChange={(e) => setNewCountry(e.target.value)}
                placeholder="Country (e.g. Japan)"
                className="px-4 py-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-2xl bg-rose-500 text-white font-bold text-xs shadow-md"
              >
                Save Destination
              </button>
            </div>
          </form>

          {/* List Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
            <div className="p-4 bg-slate-50 dark:bg-slate-800 font-bold text-xs text-slate-500 grid grid-cols-12 gap-4">
              <span className="col-span-4">Destination</span>
              <span className="col-span-3">Category</span>
              <span className="col-span-3">Rating & Price</span>
              <span className="col-span-2 text-right">Actions</span>
            </div>

            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {destinations.map((d) => (
                <div key={d.id} className="p-4 grid grid-cols-12 gap-4 items-center text-xs font-semibold">
                  <div className="col-span-4 flex items-center gap-3">
                    <img src={d.heroImage} alt={d.name} className="w-10 h-10 rounded-xl object-cover" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white">{d.name}</p>
                      <p className="text-[10px] text-slate-400">{d.country}</p>
                    </div>
                  </div>

                  <span className="col-span-3 text-slate-600 dark:text-slate-300 capitalize">{d.category}</span>
                  <span className="col-span-3 text-slate-600 dark:text-slate-300">★ {d.rating} • ${d.priceEstimate}</span>

                  <div className="col-span-2 text-right">
                    <button
                      onClick={() => handleDeleteDestination(d.id)}
                      className="p-2 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Users Management */}
      {activeAdminTab === "users" && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white">Active Registered Users</h3>
          <p className="text-xs text-slate-400">Total 1,420 registered travelers on Wanderlust AI</p>

          <div className="space-y-3">
            {[
              { name: "Alex Morgan", email: "alex.morgan@wanderlust.ai", status: "Active", trips: 4 },
              { name: "Sarah Jenkins", email: "sarah.j@gmail.com", status: "Active", trips: 2 },
              { name: "David Chen", email: "david.c@tech.co", status: "Pro Plan", trips: 8 }
            ].map((usr, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 flex items-center justify-between text-xs font-semibold">
                <div>
                  <p className="font-bold text-slate-900 dark:text-white">{usr.name}</p>
                  <p className="text-slate-400">{usr.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-emerald-100 text-emerald-700 font-bold">{usr.status}</span>
                  <span className="text-slate-500">{usr.trips} Trips Planned</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
