import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API: Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Wanderlust AI Trip Planner" });
});

// API: AI Trip Generator
app.post("/api/trip/generate", async (req, res) => {
  try {
    const {
      startCity,
      destination,
      budget,
      travelers,
      travelStyle,
      purpose,
      transportation,
      days,
      hotelRating,
      activities,
      foodPreference,
      languagePreference,
      currency = "USD",
    } = req.body;

    if (!destination || !days) {
      return res.status(400).json({ error: "Destination and days are required." });
    }

    const ai = getGeminiClient();
    const prompt = `
You are an expert master travel planner creating a hyper-detailed, luxurious, and realistic trip itinerary for ${days} days in ${destination} starting from ${startCity || "origin"}.

Trip Parameters:
- Starting Location: ${startCity || "User's home city"}
- Destination: ${destination}
- Duration: ${days} Days
- Travelers Count: ${travelers || 2}
- Estimated Total Budget Target: ${budget ? `${budget} ${currency}` : "Flexible standard budget"}
- Travel Style: ${travelStyle || "Standard"}
- Trip Purpose: ${purpose || "Vacation"}
- Transportation Method: ${transportation || "Flight"}
- Preferred Hotel Rating: ${hotelRating || 4} Stars
- Preferred Activities: ${activities ? activities.join(", ") : "Sightseeing, Culture, Local Cuisine"}
- Food Preference: ${foodPreference || "Local Specialties"}
- Preferred Language: ${languagePreference || "English"}

Return a STRICT JSON response ONLY with the following exact structure (no markdown fences, just plain JSON string):
{
  "destination": "${destination}",
  "tagline": "Short evocative headline for this trip",
  "summary": "Detailed 2-3 sentence overview of the curated trip experience.",
  "estimatedCosts": {
    "total": 1250,
    "flightsOrTransit": 400,
    "accommodation": 450,
    "foodAndDining": 250,
    "activitiesAndTours": 150,
    "currency": "${currency}"
  },
  "destinationInfo": {
    "weather": "Sunny, 24°C / 75°F avg",
    "bestSeasonToVisit": "Spring & Autumn",
    "timezone": "GMT+1",
    "currency": "${currency}",
    "exchangeRate": "1 USD ≈ 0.92 EUR",
    "primaryLanguage": "French & English widely spoken",
    "plugType": "Type C / E (230V)"
  },
  "dailyItinerary": [
    {
      "day": 1,
      "title": "Day 1 Theme Title",
      "morning": {
        "title": "Morning Activity Name",
        "description": "Engaging description",
        "time": "09:00 AM - 12:00 PM",
        "location": "Landmark / Place Name",
        "cost": "$25",
        "tips": "Pro tip for visiting"
      },
      "afternoon": {
        "title": "Afternoon Activity Name",
        "description": "Engaging description",
        "time": "01:00 PM - 05:00 PM",
        "location": "Landmark / Place Name",
        "cost": "$40",
        "tips": "Pro tip"
      },
      "evening": {
        "title": "Evening Activity Name",
        "description": "Engaging description",
        "time": "06:30 PM - 10:00 PM",
        "location": "Landmark / Dining Place",
        "cost": "$50",
        "tips": "Pro tip"
      }
    }
  ],
  "recommendedHotels": [
    {
      "name": "Hotel Name",
      "rating": 4.8,
      "stars": 5,
      "pricePerNight": "$180",
      "neighborhood": "Central district",
      "amenities": ["Infinity Pool", "Free WiFi", "Spa", "Breakfast Included"],
      "description": "Why this hotel fits their style"
    },
    {
      "name": "Boutique Hotel Name",
      "rating": 4.6,
      "stars": 4,
      "pricePerNight": "$120",
      "neighborhood": "Historic Quarter",
      "amenities": ["Rooftop Bar", "WiFi", "AC"],
      "description": "Cozy ambiance"
    }
  ],
  "famousAttractions": [
    {
      "name": "Famous Landmark 1",
      "category": "Historical",
      "visitDuration": "2 hours",
      "ticketPrice": "$20",
      "description": "Landmark highlight details"
    },
    {
      "name": "Famous Landmark 2",
      "category": "Culture",
      "visitDuration": "3 hours",
      "ticketPrice": "$15",
      "description": "Landmark highlight details"
    }
  ],
  "recommendedRestaurants": [
    {
      "name": "Restaurant Name",
      "cuisine": "Local Fine Dining",
      "priceRange": "$$$",
      "mustTryDish": "Signature Dish Name",
      "address": "Famous Street Name"
    },
    {
      "name": "Bistro Name",
      "cuisine": "Authentic Street Food / Cafe",
      "priceRange": "$$",
      "mustTryDish": "Popular Local Dish",
      "address": "City Center"
    }
  ],
  "localTransportation": [
    "Metro Card ($15 3-day pass)",
    "Rideshare & Taxi available",
    "Highly walkable central area"
  ],
  "packingChecklist": [
    "Comfortable walking shoes",
    "Universal power adapter",
    "Light jacket / clothing for evening",
    "Sunscreen & sunglasses",
    "Passport & digital copies"
  ],
  "safetyAndEmergency": {
    "safetyScore": "9/10 - Very Safe",
    "safetyTips": ["Keep emergency contacts saved", "Stay aware in crowded transit hubs"],
    "emergencyContacts": {
      "police": "112 / 911",
      "ambulance": "112 / 911",
      "touristHelpline": "+1-800-TRAVEL-HELP"
    }
  },
  "localCustoms": [
    "Tipping: 10% is customary",
    "Greeting: Polite hello in local language is appreciated",
    "Dress Code: Smart casual for high-end venues"
  ]
}
Ensure exactly ${days} day objects in dailyItinerary. Keep content realistic and accurate for ${destination}.
`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          temperature: 0.7,
        },
      });

      const rawText = response.text || "{}";
      const cleanJson = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsedData = JSON.parse(cleanJson);
      return res.json({ success: true, itinerary: parsedData });
    } catch (geminiError: any) {
      console.error("Gemini API call error:", geminiError);
      // Generate realistic fallback response structured appropriately
      return res.json({
        success: true,
        isFallback: true,
        itinerary: generateFallbackItinerary(destination, days, startCity, budget, currency),
      });
    }
  } catch (error: any) {
    console.error("Server Trip Endpoint Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate itinerary" });
  }
});

// API: AI Travel Chatbot
app.post("/api/chatbot", async (req, res) => {
  try {
    const { message, destination, context } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGeminiClient();
    const systemPrompt = `You are WanderAI, a world-class luxury AI Travel Assistant for Wanderlust. 
You answer traveler questions about packing, local cuisine, best seasons, visa requirements, currency exchange rates, safety advice, budget optimizations, nearby hidden gems, and emergency contacts.
Be helpful, concise, friendly, and structure answers with bullet points or clean formatting. Destination context: ${destination || "Global"}.`;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: message,
        config: {
          systemInstruction: systemPrompt,
          temperature: 0.7,
        },
      });

      return res.json({ reply: response.text });
    } catch (geminiError) {
      console.error("Chatbot Gemini error:", geminiError);
      return res.json({
        reply: `I'm here to help with your trip to ${destination || "your destination"}! Based on standard travel guides:
- **Packing**: Bring comfortable walking shoes, weather-appropriate layers, a universal power plug adapter, and a refillable water bottle.
- **Safety**: Keep digital copies of your passport, notify your bank of foreign travel, and stay aware in busy tourist areas.
- **Currency**: Local credit/debit cards work widely, but carry small cash for local street markets and tips.
Feel free to ask more about restaurants, attractions, or transportation!`,
      });
    }
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Chatbot error" });
  }
});

// Helper Fallback Generator if Gemini Key is absent or fails
function generateFallbackItinerary(destination: string, days: number, startCity: string, budget: string, currency: string) {
  const dayList = [];
  for (let i = 1; i <= days; i++) {
    dayList.push({
      day: i,
      title: i === 1 ? `Arrival & Iconic ${destination} Landmarks` : i === days ? "Cultural Treasures & Departure" : `Exploring ${destination} Highlights - Day ${i}`,
      morning: {
        title: `Morning Sightseeing & Landmark Discovery`,
        description: `Start your day at the primary historic square of ${destination}. Enjoy breakfast at a highly rated local cafe.`,
        time: "09:00 AM - 12:00 PM",
        location: `${destination} City Center`,
        cost: "$25",
        tips: "Arrive early to avoid crowd queues."
      },
      afternoon: {
        title: `Guided Cultural Walk & Local Gastronomy`,
        description: `Explore renowned museums, markets, and architecture in ${destination}. Sample regional delicacies.`,
        time: "01:00 PM - 05:00 PM",
        location: `${destination} Old Town`,
        cost: "$45",
        tips: "Book entry tickets in advance online."
      },
      evening: {
        title: `Sunset Viewpoint & Culinary Experience`,
        description: `Watch the sunset over ${destination} from an elevated scenic point followed by dinner at a top-rated restaurant.`,
        time: "06:30 PM - 10:00 PM",
        location: `${destination} Riverside / Promenade`,
        cost: "$60",
        tips: "Reserve table by 06:00 PM for best sunset views."
      }
    });
  }

  return {
    destination,
    tagline: `Unforgettable ${days}-Day Journey through ${destination}`,
    summary: `A curated ${days}-day travel itinerary experiencing the best landmarks, authentic gastronomy, and cultural highlights of ${destination}.`,
    estimatedCosts: {
      total: Math.round(days * 180 + 350),
      flightsOrTransit: 350,
      accommodation: Math.round(days * 90),
      foodAndDining: Math.round(days * 50),
      activitiesAndTours: Math.round(days * 40),
      currency: currency || "USD"
    },
    destinationInfo: {
      weather: "Pleasant, 22°C - 26°C avg",
      bestSeasonToVisit: "Spring & Autumn",
      timezone: "Local Timezone",
      currency: currency || "USD",
      exchangeRate: "1 USD = 1.0 Local Currency",
      primaryLanguage: "English & Local Language",
      plugType: "Universal Type C / G"
    },
    dailyItinerary: dayList,
    recommendedHotels: [
      {
        name: `Grand Palace Hotel ${destination}`,
        rating: 4.8,
        stars: 5,
        pricePerNight: "$190",
        neighborhood: "Downtown Historic District",
        amenities: ["Rooftop Pool", "Free High-Speed WiFi", "Spa & Wellness", "Breakfast Included"],
        description: "Luxury property situated right in the historic heart with panoramic city views."
      },
      {
        name: `Boutique Haven ${destination}`,
        rating: 4.6,
        stars: 4,
        pricePerNight: "$125",
        neighborhood: "Arts & Fashion Quarter",
        amenities: ["Artisan Cafe", "Free WiFi", "24/7 Concierge", "Air Conditioning"],
        description: "Charming boutique hotel with modern design aesthetics and attentive service."
      }
    ],
    famousAttractions: [
      {
        name: `${destination} National Landmark`,
        category: "Historic Site",
        visitDuration: "2.5 hours",
        ticketPrice: "$20",
        description: `The iconic symbol of ${destination} showcasing centuries of heritage and architecture.`
      },
      {
        name: `${destination} Central Square & Gardens`,
        category: "Culture & Nature",
        visitDuration: "2 hours",
        ticketPrice: "Free",
        description: `Vibrant public square surrounded by historic cafes, street artists, and pristine gardens.`
      }
    ],
    recommendedRestaurants: [
      {
        name: `Le Gourmet ${destination}`,
        cuisine: "Fine Dining & Local Fusion",
        priceRange: "$$$",
        mustTryDish: "Chef's Tasting Menu",
        address: "Main Promenade, Central District"
      },
      {
        name: `Heritage Street Cafe`,
        cuisine: "Authentic Local Delicacies",
        priceRange: "$$",
        mustTryDish: "Traditional Specialty Dish",
        address: "Old Town Market Street"
      }
    ],
    localTransportation: [
      "City Transit Metro & Bus Pass ($15 3-Day Unlimited)",
      "Taxi & Rideshare apps available 24/7",
      "Highly walkable historic city center"
    ],
    packingChecklist: [
      "Comfortable walking shoes for cobblestone streets",
      "Universal plug adapter",
      "Breathable daytime clothes & lightweight jacket",
      "Sunscreen & sunglasses",
      "Passport & travel insurance documents"
    ],
    safetyAndEmergency: {
      safetyScore: "9/10 - Very Safe Tourist Destination",
      safetyTips: ["Keep valuables secured in hotel safe", "Use licensed taxis or official transit"],
      emergencyContacts: {
        police: "112 / 911",
        ambulance: "112 / 911",
        touristHelpline: "+1-800-TRIP-INFO"
      }
    },
    localCustoms: [
      "Greetings: A polite greeting in the local language is warmly appreciated",
      "Tipping: 10% is customary for good table service",
      "Punctuality: Valued for tours and reservations"
    ]
  };
}

// Vite Middleware for development / Static Serving for Production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
