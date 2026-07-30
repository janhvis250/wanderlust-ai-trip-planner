import { TravelBlog, TravelReel } from "../types";

export const TRAVEL_BLOGS: TravelBlog[] = [
  {
    id: "blog-1",
    title: "10 Hidden Gems in Paris You Won't Find in Guidebooks",
    excerpt: "Discover secret courtyards, subterranean jazz clubs, and peaceful canal walks away from the tourist crowds.",
    author: "Elena Rostova",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    date: "July 18, 2026",
    readTime: "5 min read",
    coverImage: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    category: "Hidden Gems",
    content: "Paris is overflowing with world-famous landmarks like the Eiffel Tower and Louvre, but its true soul lies tucked away in secluded cobblestone passages and artisan bakeries..."
  },
  {
    id: "blog-2",
    title: "The Ultimate 3-Day Heritage Route Through Jaipur",
    excerpt: "How to experience the royal palaces, mirror halls, traditional block printing workshops, and sunrise fort viewpoints.",
    author: "Aarav Sharma",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    date: "July 20, 2026",
    readTime: "7 min read",
    coverImage: "https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=80",
    category: "Historical Places",
    content: "Jaipur, the capital of Rajasthan, is a photographer's dream. Starting at sunrise at Hawa Mahal, you'll feel the breeze through 953 honeycombed windows..."
  },
  {
    id: "blog-3",
    title: "A Foodie's Guide to Tokyo Street Food & Michelin Ramen",
    excerpt: "From Tsukiji Outer Market fresh sashimi to secret Golden Gai yakitori alleys.",
    author: "Kenji Sato",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    date: "July 12, 2026",
    readTime: "6 min read",
    coverImage: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1000&q=80",
    category: "Food & Culinary",
    content: "Tokyo possesses more Michelin stars than any other city on earth, yet some of its most memorable meals cost under 1,000 yen in basement train station counters..."
  }
];

export const TRAVEL_REELS: TravelReel[] = [
  {
    id: "reel-1",
    title: "Sunset over Eiffel Tower with Champagne 🥂",
    location: "Paris, France",
    creator: "@parisian_wanderlust",
    creatorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    likes: "142.5K",
    comments: "3.2K",
    videoThumbnail: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=600&q=80",
    category: "Romantic"
  },
  {
    id: "reel-2",
    title: "Unreal Sheesh Mahal Mirror Illusions at Amer Fort! ✨",
    location: "Jaipur, India",
    creator: "@heritage_explorer",
    creatorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    likes: "98.1K",
    comments: "1.8K",
    videoThumbnail: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=600&q=80",
    category: "Culture"
  },
  {
    id: "reel-3",
    title: "Walking through Shibuya Crossing at Midnight 🌆",
    location: "Tokyo, Japan",
    creator: "@tokyo_nights",
    creatorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    likes: "210.4K",
    comments: "4.5K",
    videoThumbnail: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=600&q=80",
    category: "City Lights"
  },
  {
    id: "reel-4",
    title: "Golden Hour at the Colosseum Ruins 🏛️",
    location: "Rome, Italy",
    creator: "@roman_walks",
    creatorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    likes: "115.8K",
    comments: "2.1K",
    videoThumbnail: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?auto=format&fit=crop&w=600&q=80",
    category: "Historical"
  }
];
