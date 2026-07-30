import React, { useState } from "react";
import { TRAVEL_BLOGS, TRAVEL_REELS } from "../data/explore";
import { DESTINATIONS_DATA } from "../data/destinations";
import { useApp } from "../context/AppContext";
import { Compass, BookOpen, Film, Heart, MessageCircle, Share2, Play, Camera, Star, ArrowRight } from "lucide-react";

export const ExploreView: React.FC = () => {
  const { openDestinationModal } = useApp();
  const [activeTab, setActiveTab] = useState<"all" | "blogs" | "reels" | "hidden_gems">("all");
  const [activeReel, setActiveReel] = useState<string | null>(null);

  const topBeaches = DESTINATIONS_DATA.filter((d) => d.category === "beach");
  const topMountains = DESTINATIONS_DATA.filter((d) => d.category === "mountain");
  const topHistorical = DESTINATIONS_DATA.filter((d) => d.category === "popular" || d.category === "trending");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-200 dark:border-indigo-800">
          <Compass className="w-4 h-4" />
          <span>Wanderlust Explore Hub</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
          Inspiration & Travel Stories
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto">
          Explore travel blogs, popular video reels, top beaches, mountain escapes, and hidden gems around the world.
        </p>
      </div>

      {/* Tabs Filter */}
      <div className="flex items-center justify-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
        {[
          { id: "all", label: "Overview", icon: Compass },
          { id: "blogs", label: "Travel Articles", icon: BookOpen },
          { id: "reels", label: "Popular Reels", icon: Film },
          { id: "hidden_gems", label: "Hidden Gems", icon: Camera },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all flex items-center gap-2 ${
                isActive
                  ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-md"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* POPULAR TRAVEL REELS SECTION */}
      {(activeTab === "all" || activeTab === "reels") && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <Film className="w-6 h-6 text-rose-500" />
              Trending Travel Reels
            </h2>
            <span className="text-xs text-slate-400 font-semibold">Short video snapshots</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRAVEL_REELS.map((reel) => {
              const isPlaying = activeReel === reel.id;
              return (
                <div
                  key={reel.id}
                  onClick={() => setActiveReel(isPlaying ? null : reel.id)}
                  className="group relative rounded-3xl overflow-hidden bg-slate-900 h-96 cursor-pointer border border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between p-4"
                >
                  <img
                    src={reel.videoThumbnail}
                    alt={reel.title}
                    className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${
                      isPlaying ? "scale-105 filter brightness-110" : "group-hover:scale-105 opacity-80"
                    }`}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                  {/* Top Creator Info */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={reel.creatorAvatar}
                        alt={reel.creator}
                        className="w-8 h-8 rounded-full border-2 border-rose-500 object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="text-xs font-extrabold text-white drop-shadow">
                        {reel.creator}
                      </span>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-rose-500/80 text-white backdrop-blur-md">
                      {reel.category}
                    </span>
                  </div>

                  {/* Play Overlay Button */}
                  <div className="relative z-10 mx-auto my-auto w-12 h-12 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center text-white border border-white/40 group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-1" />
                  </div>

                  {/* Bottom Captions */}
                  <div className="relative z-10 space-y-2">
                    <p className="text-xs font-bold text-white leading-snug drop-shadow">
                      {reel.title}
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-slate-300 font-semibold pt-2 border-t border-white/20">
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> {reel.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-3.5 h-3.5 text-indigo-400" /> {reel.comments}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TRAVEL ARTICLES & BLOGS */}
      {(activeTab === "all" || activeTab === "blogs") && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-500" />
              Featured Travel Guides
            </h2>
            <span className="text-xs text-slate-400 font-semibold">Expert insider tips</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TRAVEL_BLOGS.map((blog) => (
              <div
                key={blog.id}
                className="group rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden">
                    <img
                      src={blog.coverImage}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-extrabold bg-slate-900/80 text-white backdrop-blur-md">
                      {blog.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-slate-400 font-semibold">
                      <span>{blog.date}</span>
                      <span>•</span>
                      <span>{blog.readTime}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-rose-500 transition-colors">
                      {blog.title}
                    </h3>

                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                      {blog.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 mt-4">
                  <div className="flex items-center gap-2">
                    <img
                      src={blog.authorAvatar}
                      alt={blog.author}
                      className="w-7 h-7 rounded-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                      {blog.author}
                    </span>
                  </div>

                  <button className="text-xs font-extrabold text-rose-500 flex items-center gap-1 hover:underline">
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TOP HISTORICAL & BEACH DESTINATIONS HIGHLIGHT */}
      {(activeTab === "all" || activeTab === "hidden_gems") && (
        <div className="space-y-6">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <Camera className="w-6 h-6 text-amber-500" />
            Top Historical Places & Hidden Gems
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {topHistorical.slice(0, 3).map((dest) => (
              <div
                key={dest.id}
                onClick={() => openDestinationModal(dest)}
                className="p-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:shadow-lg transition-all cursor-pointer flex items-center gap-4"
              >
                <img
                  src={dest.heroImage}
                  alt={dest.name}
                  className="w-20 h-20 rounded-2xl object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">{dest.name}</h3>
                  <p className="text-xs text-slate-400 font-medium">{dest.country}</p>
                  <span className="text-[11px] font-bold text-rose-500 mt-1 inline-block">
                    {dest.landmarks.length} Famous Landmarks
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
