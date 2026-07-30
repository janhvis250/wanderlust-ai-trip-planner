import React, { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface MapPoint {
  id: string;
  name: string;
  category: "hotel" | "attraction" | "restaurant" | "metro" | "airport";
  lat: number;
  lng: number;
  description?: string;
}

interface InteractiveMapProps {
  center: { lat: number; lng: number };
  destinationName: string;
  points?: MapPoint[];
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  center,
  destinationName,
  points = []
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapContainerRef.current) return;

    // Destroy previous instance if re-rendering
    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
    }

    const map = L.map(mapContainerRef.current).setView([center.lat, center.lng], 13);
    mapInstanceRef.current = map;

    // Clean OpenStreetMap TileLayer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Custom Icon Generator
    const createCustomIcon = (color: string, symbol: string) => {
      return L.divIcon({
        className: "custom-leaflet-marker",
        html: `<div style="background-color: ${color}; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; font-weight: bold; border: 2px solid white; box-shadow: 0 4px 10px rgba(0,0,0,0.3); font-size: 14px;">${symbol}</div>`,
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });
    };

    // Center Destination Marker
    const mainIcon = createCustomIcon("#f43f5e", "📍");
    L.marker([center.lat, center.lng], { icon: mainIcon })
      .addTo(map)
      .bindPopup(`<b style="font-size:14px; color:#1e293b;">${destinationName} City Center</b><br/><span style="font-size:12px; color:#64748b;">Primary Destination Hub</span>`)
      .openPopup();

    // Default points if none provided
    const defaultPoints: MapPoint[] = [
      { id: "p1", name: `${destinationName} Grand Hotel`, category: "hotel", lat: center.lat + 0.008, lng: center.lng + 0.005, description: "Luxury Hotel" },
      { id: "p2", name: `${destinationName} Historic Landmark`, category: "attraction", lat: center.lat - 0.006, lng: center.lng + 0.008, description: "Top Sightseeing spot" },
      { id: "p3", name: `Le Gourmet ${destinationName}`, category: "restaurant", lat: center.lat + 0.004, lng: center.lng - 0.007, description: "Famous Dining Place" },
      { id: "p4", name: "Central Metro Terminal", category: "metro", lat: center.lat - 0.003, lng: center.lng - 0.002, description: "Metro & Rapid Transit" },
      { id: "p5", name: "International Airport Shuttle Hub", category: "airport", lat: center.lat + 0.015, lng: center.lng - 0.012, description: "Airport Express" }
    ];

    const displayPoints = points.length > 0 ? points : defaultPoints;

    displayPoints.forEach((pt) => {
      let color = "#3b82f6";
      let symbol = "📌";

      if (pt.category === "hotel") {
        color = "#10b981";
        symbol = "🏨";
      } else if (pt.category === "attraction") {
        color = "#f59e0b";
        symbol = "🏛️";
      } else if (pt.category === "restaurant") {
        color = "#8b5cf6";
        symbol = "🍽️";
      } else if (pt.category === "metro") {
        color = "#06b6d4";
        symbol = "🚇";
      } else if (pt.category === "airport") {
        color = "#ec4899";
        symbol = "✈️";
      }

      const icon = createCustomIcon(color, symbol);
      L.marker([pt.lat, pt.lng], { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family: sans-serif; padding: 2px;">
            <b style="font-size: 13px; color: #0f172a;">${pt.name}</b>
            <p style="font-size: 11px; color: #475569; margin-top: 2px;">${pt.description || pt.category}</p>
          </div>
        `);
    });

    // Handle map resize container bounding
    setTimeout(() => {
      map.invalidateSize();
    }, 200);

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [center.lat, center.lng, destinationName, points]);

  return (
    <div className="relative w-full h-[400px] rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-md">
      <div ref={mapContainerRef} className="w-full h-full z-10" />
      <div className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-slate-900/80 text-white backdrop-blur-md text-[11px] font-bold shadow">
        Interactive Map • OpenStreetMap
      </div>
    </div>
  );
};
